const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./editor-4iQyfniU.js","./editor-BJSQDGUr.css","./scan-CRMQcIPp.js","./scan-DrPONqNR.css","./console-BbTMUr9A.js","./console-keppEKOa.css","./island-CEaRt-0a.js","./island-C4gifq8i.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const xm="modulepreload",ym=function(n,t){return new URL(n,t).href},_h={},da=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let r=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=r(e.map(d=>{if(d=ym(d,i),d in _h)return;_h[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const p=a[_];if(p.href===d&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${u}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":xm,h||(g.as="script"),g.crossOrigin="",g.href=d,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((_,p)=>{g.addEventListener("load",_),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Cu="homeassistant";function $e(){if(window.__HASS__)return window.__HASS__;try{return(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.hass||null}catch{return null}}const ll=(n,t,e)=>Math.min(e,Math.max(t,n)),Mm=(n,t,e)=>"#"+[n,t,e].map(i=>Math.round(ll(i,0,255)).toString(16).padStart(2,"0")).join(""),bm=n=>{const t=/^#?([0-9a-f]{6})$/i.exec(n||"");if(!t)return null;const e=parseInt(t[1],16);return[e>>16&255,e>>8&255,e&255]},Ul=n=>!n||n.state==="unavailable"||n.state==="unknown";function Wp(n=[]){const t={};for(const[e,i]of[["cool",["cool"]],["heat",["heat"]],["dry",["dry"]],["fan",["fan_only"]],["auto",["auto","heat_cool"]]]){const s=i.find(o=>n.includes(o));s&&(t[e]=s)}return t}const wm=["auto","low","medium","high","turbo"],Sm={auto:["auto"],low:["low","quiet","circulate"],medium:["medium","mid","middle"],high:["high","on"],turbo:["turbo","top","highest","strong"]};function Xp(n=[]){const t={};for(const[e,i]of Object.entries(Sm)){const s=n.find(o=>i.includes(String(o).toLowerCase()));s&&(t[e]=s)}return t}function Em(n){if(Ul(n))return null;const t=n.attributes||{};if(n.entity_id?.startsWith("media_player."))return{on:!["off","standby"].includes(n.state)};if(n.entity_id?.startsWith("cover.")){const i=Number(t.current_position),s=Number.isFinite(i)?i/100:["open","opening"].includes(n.state)?1:0;return s>.01?{on:!0,brightness:ll(s,.05,1)}:{on:!1}}if(n.entity_id?.startsWith("valve."))return{on:["open","opening"].includes(n.state)};if(n.entity_id?.startsWith("sensor.")){const i=Number(n.state);return Number.isFinite(i)?{on:i>=1200,value:i}:null}const e={on:n.state==="on"};return n.state==="on"&&Number.isFinite(t.brightness)&&(e.brightness=ll(t.brightness/255,.05,1)),t.color_mode==="color_temp"&&Number.isFinite(t.color_temp_kelvin)?(e.temp=ll(t.color_temp_kelvin,2200,6500),e.color=null):["hs","xy","rgb","rgbw","rgbww"].includes(t.color_mode)&&Array.isArray(t.rgb_color)&&(e.color=Mm(...t.rgb_color)),e}function Tm(n){if(Ul(n))return null;const t=n.attributes||{},e=Wp(t.hvac_modes),i={on:n.state!=="off"};i.idle=n.state!=="off"&&(t.hvac_action==="idle"||t.hvac_action==="off");const s=Object.entries(e).find(([,d])=>d===n.state)?.[0];s&&(i.mode=s),Number.isFinite(t.temperature)?i.target=t.temperature:Number.isFinite(t.target_temp_low)&&Number.isFinite(t.target_temp_high)&&(i.target=Math.round((t.target_temp_low+t.target_temp_high)/2)),Number.isFinite(t.current_temperature)&&(i.roomTemp=t.current_temperature);const o=Xp(t.fan_modes),r=Object.entries(o).find(([,d])=>d===t.fan_mode)?.[0];r&&(i.fan=r);const a=t.swing_modes||[];t.swing_mode&&a.length&&(i.swing=t.swing_mode==="off"?"off":"swing");const l=t.preset_modes||[];l.includes("sleep")&&(i.sleep=t.preset_mode==="sleep"),l.includes("eco")&&(i.eco=t.preset_mode==="eco");const c={modes:["cool","heat","dry","fan","auto"].filter(d=>e[d]),fans:wm.filter(d=>o[d]),swing:a.includes("off")&&a.length>1,sleep:l.includes("sleep"),eco:l.includes("eco")};return{ac:i,features:c}}function Am(n){if(Ul(n))return null;const t=Number(n.state);return Number.isFinite(t)?n.attributes?.unit_of_measurement==="°F"?(t-32)*5/9:t:null}const xh="script.light_soft_fade",Cm=.6;function Rm([n,t,e]){const i=Math.max(n,t,e)/255,s=Math.min(n,t,e)/255,o=i-s,[r,a,l]=[n/255,t/255,e/255];let c=0;return o>0&&(c=i===r?(60*(a-l)/o+360)%360:i===a?60*(l-r)/o+120:60*(r-a)/o+240),[Math.round(c*10)/10,Math.round((i>0?o/i:0)*1e3)/10]}function Lm(n,t,e,i){const s=t?.attributes||{},o={};if(e)o.hs=Rm(e);else if(Number.isFinite(n.temp))o.kelvin=Math.round(n.temp);else if(t?.state==="on"&&s.color_mode==="color_temp"&&s.color_temp_kelvin)o.kelvin=s.color_temp_kelvin;else if(t?.state==="on"&&Array.isArray(s.hs_color)&&["hs","xy","rgb","rgbw","rgbww"].includes(s.color_mode))o.hs=s.hs_color;else return null;const r=Number.isFinite(n.brightness)?n.brightness:Number.isFinite(i?.brightness)?i.brightness:t?.state==="on"&&Number.isFinite(s.brightness)?s.brightness/255:1;return o.brightness=Math.max(1,Math.min(255,Math.round(r*255))),o}function Pm(n,t,e,i,s=null){const o=n.split(".")[0],r={entity_id:n},a=(u,f={},g=o)=>[g,u,{...r,...f}];if(o==="valve")return typeof t.on!="boolean"?[]:[a(t.on?"open_valve":"close_valve")];if(o==="binary_sensor"||o==="sensor")return[];if(o==="switch"||o==="fan"||o==="input_boolean"||o==="media_player"||o==="siren")return typeof t.on!="boolean"?[]:[a(t.on?"turn_on":"turn_off")];if(o==="cover")return t.on===!1?[a("close_cover")]:Number.isFinite(t.brightness)&&i?.attributes?.supported_features&4?[a("set_cover_position",{position:Math.round(t.brightness*100)})]:t.on===!0||Number.isFinite(t.brightness)?[a("open_cover")]:[];if(o==="light"){if(t.on===!1)return[a("turn_off")];const u={};Number.isFinite(t.brightness)&&(u.brightness_pct=Math.round(t.brightness*100)),Number.isFinite(t.temp)&&(u.color_temp_kelvin=Math.round(t.temp));const f=bm(t.color);if(f&&(u.rgb_color=f),!Object.keys(u).length&&t.on!==!0)return[];const g=Object.keys(u).length&&s?.[xh]?Lm(t,i,f,e):null;return g?[["script","turn_on",{entity_id:xh,variables:{lights:n,to:g,seconds:Cm}}]]:[a("turn_on",u)]}if(o!=="climate")return[];const l=i?.attributes||{},c=Wp(l.hvac_modes),d=Xp(l.fan_modes),h=[];if(t.on===!1)return[a("set_hvac_mode",{hvac_mode:"off"})];if(t.on===!0||t.mode){const u=!i||i.state==="off",f=Number.isFinite(e?.roomTemp)&&Number.isFinite(e?.target)&&e.roomTemp<e.target?"heat":"cool",g=t.mode||(u?f:e?.mode)||f,_=c[g]||Object.values(c)[0];_&&h.push(a("set_hvac_mode",{hvac_mode:_}))}Number.isFinite(t.target)&&h.push(a("set_temperature",{temperature:t.target})),t.fan&&d[t.fan]&&h.push(a("set_fan_mode",{fan_mode:d[t.fan]})),t.swing&&h.push(a("set_swing_mode",{swing_mode:t.swing==="off"?"off":"on"}));for(const u of["sleep","eco"])typeof t[u]=="boolean"&&h.push(a("set_preset_mode",{preset_mode:t[u]?u:"none"}));return h}const Or=new Map;function Dm(n){Or.clear();const t=e=>e?.service===Cu&&e.id?e.id:null;for(const e of n.lights)t(e.link)&&Or.set(e.id,{kind:"light",entity:e.link.id});for(const e of n.acs)(t(e.link)||t(e.sensor))&&Or.set(e.id,{kind:"ac",entity:t(e.link),sensor:t(e.sensor)})}async function Im({id:n,patch:t,state:e}){const i=Or.get(n),s=$e();if(!i?.entity||!s)return;const o=Pm(i.entity,t,e,s.states[i.entity],s.states);for(const[r,a,l]of o){const{entity_id:c,...d}=l;await s.callService(r,a,d,{entity_id:c})}}const qp=new Set,Nm=n=>{qp.add(n)};function Um(n,{interval:t=250}={}){const e=new Map;let i=!0;const s=()=>{const r=$e();if(!r)return;const a={lights:{},acs:{},features:{}};let l=!1;for(const[c,d]of Or){const h=d.entity?r.states[d.entity]:null,u=d.sensor?r.states[d.sensor]:null,f=e.get(c);if(qp.delete(c)||i||!f||f.s!==h||f.t!==u)if(e.set(c,{s:h,t:u}),d.kind==="light"){const p=Em(h);p&&(a.lights[c]=p,l=!0)}else{const p=h?Tm(h):null,m=p?{...p.ac}:{},b=Am(u);b!=null&&(m.roomTemp=b),Object.keys(m).length&&(a.acs[c]=m,l=!0),p&&(a.features[c]=p.features)}}i=!1,l&&n(a)};s();const o=setInterval(s,t);return()=>clearInterval(o)}function Om(){const n=$e();if(!n)return[];const t=i=>{const s=n.entities?.[i],o=s?.area_id||n.devices?.[s?.device_id]?.area_id;return o?n.areas?.[o]?.name||o:null},e=[];for(const[i,s]of Object.entries(n.states)){const o=n.entities?.[i];if(o?.hidden||o?.entity_category)continue;const r=i.split(".")[0],a=s.attributes||{},l={service:Cu,id:i,name:a.friendly_name||i,room:t(i),online:!Ul(s)};if(r==="light"){const c=a.supported_color_modes||[],d=[];c.some(h=>h!=="onoff")&&d.push("brightness"),c.includes("color_temp")&&d.push("temp"),c.some(h=>["hs","xy","rgb","rgbw","rgbww"].includes(h))&&d.push("color"),e.push({...l,kind:"light",capabilities:d,detail:`light · ${c.join(", ")||"on/off"}`})}else if(["switch","fan","input_boolean"].includes(r))e.push({...l,kind:"light",capabilities:[],detail:`${r} · ${a.device_class||"on/off"}`});else if(r==="cover"){const c=a.supported_features&4?["brightness"]:[];e.push({...l,kind:"light",capabilities:c,detail:`cover · ${a.device_class||"cover"}${c.length?" · position":""}`})}else r==="media_player"?e.push({...l,kind:"light",capabilities:[],detail:`media player · ${a.device_class||"on/off"}`}):r==="valve"||r==="siren"?e.push({...l,kind:"light",capabilities:[],detail:r==="valve"?`valve · ${a.device_class||"open/close"}`:"siren"}):r==="binary_sensor"&&["moisture","gas","smoke","carbon_monoxide","safety","problem"].includes(a.device_class)?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class} sensor`}):r==="sensor"&&(a.device_class==="carbon_dioxide"||/ppm/i.test(a.unit_of_measurement||""))?e.push({...l,kind:"light",capabilities:[],detail:`${a.device_class||"air"} sensor · ${a.unit_of_measurement||""}`}):r==="climate"?e.push({...l,kind:"ac",min:a.min_temp,max:a.max_temp,detail:`climate · ${(a.hvac_modes||[]).join(", ")}`}):r==="sensor"&&(a.device_class==="temperature"||["°C","°F"].includes(a.unit_of_measurement))&&e.push({...l,kind:"sensor",detail:"temperature sensor"})}return e.sort((i,s)=>i.name.localeCompare(s.name,void 0,{sensitivity:"base",numeric:!0})||i.id.localeCompare(s.id))}const hd="house3d-data";async function Yp(){const n=$e();if(!n?.callWS)return null;try{return(await n.callWS({type:"lovelace/config",url_path:hd}))?.house3d_plan||null}catch{return null}}async function fd(n){const t=$e();if(!t?.callWS)throw new Error("Open this page from Home Assistant to save");if(!t.user?.is_admin)throw new Error("Only a Home Assistant admin can change the plan");let e=null;try{e=(await t.callWS({type:"lovelace/config",url_path:hd}))?.house3d_plan||null}catch{}await t.callWS({type:"lovelace/config/save",url_path:hd,config:{views:[],house3d_plan:n,house3d_plan_prev:e,saved:new Date().toISOString(),by:t.user?.name||null}})}function Fm(n){const t=$e();if(!t)return[];const e=new Map;for(const o of n.lights)o.link?.service===Cu&&o.link.id&&e.set(o.link.id,[...e.get(o.link.id)||[],o.id]);const i=(o,r=new Set)=>{if(r.has(o))return[];r.add(o);const a=t.states[o]?.attributes?.entity_id;return Array.isArray(a)?a.flatMap(l=>i(l,r)):[o]},s=[];for(const[o,r]of Object.entries(t.states)){if(!Array.isArray(r.attributes?.entity_id)||!["light","switch","group","fan","media_player"].includes(o.split(".")[0]))continue;const a=[...new Set(i(o).flatMap(l=>e.get(l)||[]))];a.length>=2&&s.push({id:o,name:r.attributes.friendly_name||o,members:a})}return s.sort((o,r)=>o.members.length-r.members.length||o.name.localeCompare(r.name))}async function km(n,t){const e=$e();if(!e)return;const i=n.split(".")[0]==="group"?"homeassistant":n.split(".")[0];await e.callService(i,t?"turn_on":"turn_off",{},{entity_id:n})}function Bm(n,{interval:t=5e3}={}){let e=null;const i=()=>{const o=$e()?.states?.["sun.sun"];!o||o===e||(e=o,n({azimuth:Number(o.attributes.azimuth),elevation:Number(o.attributes.elevation),state:o.state}))};i();const s=setInterval(i,t);return()=>clearInterval(s)}function yh(){const n=$e()?.config||{},t=(n.location_name||"").trim();if(t&&!/^(home|my home|house)$/i.test(t))return t;const e=n.time_zone||"";return e.includes("/")?e.split("/").pop().replace(/_/g," "):""}function zm(n,{entity:t=null,interval:e=3e4}={}){let i=null,s=null,o=null,r=null;const a=()=>{const u=$e()?.states||{};return t&&u[t]?t:Object.keys(u).find(f=>f.startsWith("weather."))||null},l=()=>{const u=r&&$e()?.states?.[r];if(!u){n(null);return}if(u.state==="unavailable"||u.state==="unknown"){let _=null;try{_=JSON.parse(localStorage.getItem("house3d.lastWeather")||"null")}catch{}n(_&&Date.now()-_.at<12*36e5?{..._,stale:!0,city:yh()}:null);return}const f=u.attributes||{},g={entity:r,condition:u.state,temperature:f.temperature,unit:f.temperature_unit||"°C",humidity:f.humidity,windSpeed:f.wind_speed,windUnit:f.wind_speed_unit||"km/h",windBearing:f.wind_bearing,pressure:f.pressure,pressureUnit:f.pressure_unit||"hPa",uv:f.uv_index,high:s?.temperature,low:s?.templow,rain:s?.precipitation_probability??null,name:f.friendly_name,city:yh()};try{localStorage.setItem("house3d.lastWeather",JSON.stringify({...g,at:Date.now()}))}catch{}n(g)},c=async()=>{const u=$e()?.connection;if(!(!u||!r||o))try{o=await u.subscribeMessage(f=>{s=f?.forecast?.[0]||null,l()},{type:"weather/subscribe_forecast",forecast_type:"daily",entity_id:r})}catch{}},d=()=>{const u=a();if(u!==r){r=u;try{o?.()}catch{}o=null,s=null,c()}const f=r&&$e()?.states?.[r];f!==i&&(i=f,l())};d();const h=setInterval(d,e);return()=>{clearInterval(h);try{o?.()}catch{}}}const cn=n=>$e()?.states?.[n]||null;function Mh(n){const t=$e();return t?.devices?.[t?.entities?.[n]?.device_id]?.model||""}async function ua(n,t,e={}){const i=$e();if(!i)throw new Error("Not connected to Home Assistant");await i.callService("media_player",t,e,{entity_id:n})}async function Rs(n,t,e={},i=null){const s=$e();if(!s)throw new Error("Not connected to Home Assistant");await s.callService(n,t,e,i?{entity_id:i}:void 0)}function Hm(n,t,{interval:e=500}={}){const i=n.lights.filter(l=>l.type==="presence"&&(l.presence||l.inBed));if(!i.length)return()=>{};const s=new Map,o=l=>l?.state==="on",r=()=>{const l=$e()?.states;if(l)for(const c of i){const d=l[c.distance];let h=d?Number(d.state):NaN;const u=d?.attributes?.unit_of_measurement;u==="cm"?h/=100:u==="mm"?h/=1e3:u==="ft"&&(h*=.3048);const f={present:o(l[c.presence]),moving:o(l[c.moving]),distance:Number.isFinite(h)?Math.round(h*20)/20:null,inBed:o(l[c.inBed])},g=JSON.stringify(f);s.get(c.id)!==g&&(s.set(c.id,g),t(c.id,f))}};r();const a=setInterval(r,e);return()=>clearInterval(a)}const pd=["ceiling","pendant","spots","floor","table","strip","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","car","evCharger","curtain","shutter","switch","outlet","ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","leak","gas","co2","valve","siren","spike","stepLed","facadeLed","updown","poolLight","slidingGate"],Gm=["switch","outlet"],Vm=["ceiling","pendant","spots","floor","table","strip","ceilingFan","chandelier","sconce","track","linear","cove","mirror","garden","downlight","pictureLight","stepLight","uplight","lantern","cluster","ring","flood","spike","stepLed","facadeLed","updown","poolLight"],O3=["strip","track","linear","cove","mirror","pictureLight","ring","curtain","shutter","stepLed","facadeLed","slidingGate"],bh=["sconce","mirror","pictureLight","stepLight","lantern","flood","evCharger","curtain","shutter","gas","co2","valve","siren","facadeLed","updown"],$m=["curtain","shutter","slidingGate"],Wm=n=>Vm.includes(n.type)&&!(n.type==="ceilingFan"&&n.hasLight===!1)&&!(n.capabilities||[]).some(t=>t==="color"||t==="temp"),Xm=n=>typeof n.led=="string"&&/^#[0-9a-f]{6}$/i.test(n.led)?{color:n.led}:{temp:Number.isFinite(n.led)?Math.min(6500,Math.max(2200,n.led)):3e3,color:null},wh=["ceilingFan","fan","tv","soundbar","speaker","appliance","washer","dryer","fridge","presence","bike","floorFan","car","evCharger","curtain","shutter","leak","gas","co2","valve","siren","slidingGate"],Kp=["leak","gas","co2"],qm=[...Kp,"valve","siren"],Ym={switch:1.2,outlet:.3},ha={coffeeTable:.4,tv:.46,tvStand:.46,nightstand:.5,sideboard:.76,desk:.76,diningSet:.76,dresser:.84,vanity:.86,kitchen:.9,island:.93,fridge:1.92,bookshelf:n=>n.height??1.8,wardrobe:n=>n.height??2.1},Km={coffeeTable:.58,tv:.4,tvStand:.4,nightstand:.4,sideboard:.42,desk:.65,diningSet:1,dresser:.45,vanity:.5,kitchen:.62,island:.86,fridge:.68,bookshelf:.32,wardrobe:.6},Zm={nightstand:.46,fridge:.7,coffeeTable:1.1,tv:1.7,tvStand:1.5,sideboard:1.6,desk:1.4,diningSet:1.8,dresser:1.3,vanity:1,kitchen:3,island:2,bookshelf:1,wardrobe:1.6},Sh={presence:()=>.025,soundbar:()=>.035,tv:n=>.03+(n.length??1.25)*.29,table:()=>0,appliance:()=>0,speaker:()=>.1,floorFan:()=>0};function jm([n,t],e=[],i=null){let s=null;for(const o of e){if(!(o.type in ha)||!Array.isArray(o.pos)||i&&o.level&&o.level!==i)continue;const r=(o.width??Zm[o.type])+.04,a=Km[o.type]+.04,l=(o.rot||0)*Math.PI/180,c=n-o.pos[0],d=t-o.pos[1],h=c*Math.cos(l)-d*Math.sin(l),u=c*Math.sin(l)+d*Math.cos(l);if(Math.abs(h)>r/2||Math.abs(u)>a/2)continue;const f=typeof ha[o.type]=="function"?ha[o.type](o):ha[o.type];(!s||f>s.top)&&(s={type:o.type,top:f})}return s}function Zl([n,t],e,i=[]){const s=(l,c)=>e.some(d=>l>d.x&&l<d.x+d.w&&c>d.z&&c<d.z+d.d),o=(l,c)=>i.some(d=>(d.type==="open"||d.type==="door")&&l>=Math.min(d.from[0],d.to[0])-.01&&l<=Math.max(d.from[0],d.to[0])+.01&&c>=Math.min(d.from[1],d.to[1])-.01&&c<=Math.max(d.from[1],d.to[1])+.01);let r=null;const a=.05;for(const l of e){const c=[[l.x,l.x+l.w,l.z,"x",[0,-1],0],[l.x,l.x+l.w,l.z+l.d,"x",[0,1],180],[l.z,l.z+l.d,l.x,"z",[-1,0],90],[l.z,l.z+l.d,l.x+l.w,"z",[1,0],-90]];for(const[d,h,u,f,[g,_],p]of c)for(let m=d+.1;m<=h-.1+1e-6;m+=a){const[b,T]=f==="x"?[m,u]:[u,m];if(s(b+g*.06,T+_*.06)||o(b,T))continue;const y=Math.hypot(n-b,t-T);(!r||y<r.d)&&(r={d:y,pos:[Math.round(b*1e3)/1e3,Math.round(T*1e3)/1e3],rot:p})}}return r}const Eh=["north","south","east","west"];class md extends Error{}const gd=pd,qr=["tuya","link","sensor"];function Jm(n){return n?.link?.service&&n.link.id?{service:n.link.service,id:n.link.id}:n?.tuya?.deviceId?{service:"smartlife",id:n.tuya.deviceId}:null}const kn=n=>!!Jm(n),F3={smartlife:{name:"Smart Life",short:"Smart Life"},homeassistant:{name:"Home Assistant",short:"Home Assistant"},hue:{name:"Philips Hue",short:"Hue"},homekit:{name:"Apple Home",short:"Apple Home"}},Pr=["oak","walnut","tile","stone","marble","carpet","paving","grass"],Fr=.3;function Ru(n){const t=Array.isArray(n?.levels)?n.levels.filter(e=>e&&typeof e.id=="string"&&e.id):[];return t.length?t:[{id:"main",name:"Ground floor"}]}async function Lu(){const n=window.__HOUSE_BOOT__;if(n?.config)return n.config;if(!new URLSearchParams(location.search).get("plan")){const i=await Yp();if(i)return i}const t=n?.plan!=="custom"&&n?.plan||new URLSearchParams(location.search).get("plan")||"demo",e=await fetch(`./plans/${t}.json`,{cache:"no-cache"});if(!e.ok)throw new md(`Plan "${t}" not found (HTTP ${e.status})`);try{return await e.json()}catch(i){throw new md(`Plan "${t}" is not valid JSON: ${i.message}`)}}async function k3(){return Pu(await Lu())}function wn(n,t){if(!n)throw new md(t)}const fa=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite);function Pu(n){wn(n&&typeof n=="object","Plan must be a JSON object"),wn(Array.isArray(n.rooms)&&n.rooms.length>0,'Plan needs at least one room in "rooms"');const t=new Set,e=(M,D)=>{wn(typeof M=="string"&&M,`${D} is missing an "id"`),wn(!t.has(M),`Duplicate id "${M}"`),t.add(M)},i=n.wallHeight??2.6,s=new Set;let o=0;const r=Ru(n).map(M=>{wn(!s.has(M.id),`Duplicate floor id "${M.id}"`),s.add(M.id);const D=Number.isFinite(M.wallHeight)&&M.wallHeight>0?M.wallHeight:i,E=M.landscape===!0,k={id:M.id,name:M.name||M.id,wallHeight:D,elevation:E?0:o,landscape:E,groundOnly:E&&M.floors==="ground",wallColor:[M.wallColor,n.wallColor].find(x=>typeof x=="string"&&/^#[0-9a-f]{6}$/i.test(x))||null};return E||(o+=D+Fr),k});for(const M of r)M.landscape&&(M.wallHeight=M.groundOnly?(r.find(D=>!D.landscape)?.wallHeight??i)+.6:Math.max(i,o-Fr));const a=(r.find(M=>!M.landscape)||r[0]).id,l=new Set(r.filter(M=>M.landscape).map(M=>M.id)),c=(Array.isArray(n.levels)?n.levels:[]).find(M=>M?.landscape===!0),d=c?Number.isFinite(c.raise)?Math.max(0,c.raise):.48:0,h=(M,D)=>M.level==null?a:(wn(s.has(M.level),`${D} is on unknown floor "${M.level}"`),M.level),u=[],f=n.rooms.map(M=>{e(M.id,"A room"),wn(Array.isArray(M.rect)&&M.rect.length===4&&M.rect.every(Number.isFinite),`Room "${M.id}" needs "rect": [x, z, width, depth]`);const[D,E,k,x]=M.rect;return wn(k>0&&x>0,`Room "${M.id}" has an empty rect`),{id:M.id,partOf:M.partOf||null,name:M.name||M.id,x:D,z:E,w:k,d:x,floor:M.floor||"oak",level:h(M,`Room "${M.id}"`),hidden:M.hidden===!0,active:M.active!==!1,showHuman:M.showHuman!==!1,outdoor:M.outdoor===!0||l.has(h(M,`Room "${M.id}"`))}}),g=new Map(f.filter(M=>!M.partOf).map(M=>[M.id,M]));for(const M of f){const D=M.partOf?g.get(M.partOf):M;wn(D,`Room "${M.id}" is part of unknown room "${M.partOf}"`),u.push({id:D.id,part:M.id,name:D.name,x:M.x,z:M.z,w:M.w,d:M.d,floor:M.partOf?D.floor:M.floor,level:D.level,active:D.active,outdoor:D.outdoor})}const _=[...g.values()].map(M=>{const D=u.filter(C=>C.id===M.id),E=Math.min(...D.map(C=>C.x)),k=Math.min(...D.map(C=>C.z)),x=Math.max(...D.map(C=>C.x+C.w)),L=Math.max(...D.map(C=>C.z+C.d));return{id:M.id,name:M.name,x:E,z:k,w:x-E,d:L-k,floor:M.floor,level:M.level,hidden:M.hidden,active:M.active,showHuman:M.showHuman}}),p=new Set(_.map(M=>M.id)),m=new Map(f.map(M=>[M.id,M.partOf||M.id])),b=new Map(_.map(M=>[M.id,M.level])),T=(n.openings||[]).map((M,D)=>(wn(fa(M.from)&&fa(M.to),`Opening #${D+1} needs "from" and "to" points`),wn(M.from[0]===M.to[0]||M.from[1]===M.to[1],`Opening #${D+1} must be axis-aligned`),{type:M.type||"door",from:M.from,to:M.to,sill:M.sill??.85,head:M.head??2.1,level:h(M,`Opening #${D+1}`)})),y=(n.lights||[]).map(M=>{const D={...M,room:m.get(M.room)??M.room};return e(D.id,"A light"),wn(p.has(D.room),`Light "${D.id}" refers to unknown room "${D.room}"`),wn(pd.includes(D.type),`Light "${D.id}" has unknown type "${D.type}" (use ${pd.join(", ")})`),wn(fa(D.pos),`Light "${D.id}" needs "pos": [x, z]`),{...D,name:D.name||D.id,rot:D.rot||0,capabilities:D.capabilities||[],level:b.get(D.room),...R(D)}}),w=new Set(y.map(M=>M.id));for(const M of y)wn(!M.poweredBy||w.has(M.poweredBy),`"${M.id}" is powered by unknown "${M.poweredBy}"`),wn(M.poweredBy!==M.id,`"${M.id}" cannot power itself`);function R(M){const D=Gm.includes(M.type),E=!!(M.link?.id||M.tuya?.deviceId),k=$m.includes(M.type),x={plate:D,dumb:!D&&!k&&!E&&(!!M.poweredBy||wh.includes(M.type)),device:wh.includes(M.type),poweredBy:M.poweredBy||null};if(D){x.capabilities=[];const L=Zl(M.pos,u.filter(C=>C.id===M.room),T);L&&L.d<.6&&(x.pos=L.pos,x.rot=L.rot),x.y=M.y??Ym[M.type]}if(bh.includes(M.type)&&l.has(b.get(M.room))){const L=M.y??2.2,C=r.filter(K=>!K.landscape&&K.elevation+d<=L+.01).pop()||r.find(K=>!K.landscape),B=u.filter(K=>K.level===C?.id&&!K.outdoor),Y=B.length&&Zl(M.pos,B,T.filter(K=>K.level===C.id));Y&&Y.d<.8&&(x.pos=Y.pos,x.rot=Y.rot+180)}else if(bh.includes(M.type)){const L=Zl(M.pos,u.filter(C=>C.id===M.room),T);L&&L.d<.6&&(x.pos=L.pos,x.rot=L.rot)}if((x.dumb||x.device)&&!k&&(x.capabilities=[]),k&&(x.cover=!0),M.type==="tv"&&(x.color=M.color||"#7fb0ff"),M.type==="washer"&&(x.color=M.color||"#9cc8ff"),M.type==="dryer"&&(x.color=M.color||"#ffb27a"),M.type==="bike"&&(x.color=M.color||"#5dff9a"),(M.type==="car"||M.type==="evCharger")&&(x.color=M.color||"#4dff9a"),M.type==="leak"&&(x.color="#3fa0ff"),M.type==="gas"&&(x.color="#ff3b2f"),M.type==="valve"&&(x.color=M.medium==="gas"?"#ffd24a":"#4dd2ff"),M.type==="siren"&&(x.color="#ff2020"),qm.includes(M.type)&&(x.safety=M.type),Sh[M.type]&&M.ySnap!==!1){const L=jm(M.pos,n.furniture||[],M.level);L&&(x.surface=L,x.y=Math.round((L.top+Sh[M.type](M))*1e3)/1e3)}return x}const z=(n.acs||[]).map(M=>{const D={...M,room:m.get(M.room)??M.room};e(D.id,"An AC"),wn(p.has(D.room),`AC "${D.id}" refers to unknown room "${D.room}"`),wn(fa(D.pos),`AC "${D.id}" needs "pos": [x, z]`),wn(Eh.includes(D.wall),`AC "${D.id}" needs "wall": one of ${Eh.join(", ")}`);const E=["thermostat","cassette","ducted","floor"].includes(D.type)?D.type:"ac",k=n.wallHeight??2.6,x={thermostat:1.5,cassette:k,ducted:k,floor:0,ac:2.2}[E];return{...D,name:D.name||D.id,type:E,y:D.y??x,min:D.min??16,max:D.max??30,level:b.get(D.room)}}),S=(n.scenes||[]).map(M=>(wn(typeof M.id=="string"&&M.id,'A scene is missing an "id"'),{id:M.id,name:M.name||M.id,icon:M.icon||"sun",lights:M.lights||{},acs:M.acs||{},toggle:M.toggle===!0,allOff:M.allOff===!0,routine:M.routine||null})),P=(n.furniture||[]).map((M,D)=>{const E=h(M,`Furniture #${D+1}`),k=r.find(x=>x.id===E).wallHeight;return M.type==="stairs"&&M.height==null?{...M,level:E,height:k+Fr}:{...M,level:E}}),F=M=>({minX:Math.min(...M.map(D=>D.x)),minZ:Math.min(...M.map(D=>D.z)),maxX:Math.max(...M.map(D=>D.x+D.w)),maxZ:Math.max(...M.map(D=>D.z+D.d))}),V=F(_),H=new Set(r.filter(M=>M.landscape).map(M=>M.id)),tt=_.filter(M=>!H.has(M.level)),X=tt.length?F(tt):V;for(const M of r){const D=_.filter(E=>E.level===M.id);M.bounds=M.landscape?V:D.length?F(D):X}return{name:n.name||"Home",wallHeight:i,interiorWallHeight:n.interiorWallHeight??1.25,camera:{azimuth:n.camera?.azimuth??34,elevation:n.camera?.elevation??47},outdoorTemp:n.outdoorTemp??27,hideRoomList:n.hideRoomList===!0,explainSwitches:n.explainSwitches===!0,theme:typeof n.theme=="string"?n.theme:null,showWeather:n.showWeather!==!1,weatherFx:n.weatherFx!==!1,city:typeof n.city=="string"?n.city.trim():"",weather:typeof n.weather=="string"&&n.weather.startsWith("weather.")?n.weather:null,scenesDock:["top","right","rightTop","rail","bottomRight"].includes(n.scenesDock)?n.scenesDock:"top",north:Number.isFinite(n.north)?n.north:0,levels:r,rooms:_,roomParts:u,openings:T,furniture:P,lights:y,acs:z,scenes:S,bounds:V,houseBounds:X,raise:d,network:tg(n.network)}}const Qm=["isp","router","switch","ap","camera","nvr","server","device"];function tg(n){if(!n||!Array.isArray(n.nodes)||!n.nodes.length)return null;const t=new Set,e=n.nodes.filter(s=>s&&s.id&&!t.has(s.id)&&t.add(s.id)).map(s=>({id:String(s.id),name:s.name||s.id,type:Qm.includes(s.type)?s.type:"device",parent:s.parent||"internet",ip:s.ip||"",entity:s.entity||null,model:s.model||""}));for(const s of e)s.parent!=="internet"&&!t.has(s.parent)&&(s.parent="internet");const i=s=>typeof s=="string"&&s.includes(".")?s:null;return{provider:n.provider||"",internet:i(n.internet),download:i(n.download),upload:i(n.upload),nodes:e}}const B3=!1,Th=new URLSearchParams(location.search),eg=Th.get("platform")||(Th.get("mode")==="editor"&&innerWidth>=900?"web":"ios"),ri=eg==="ios",Zp=()=>!!$e();function z3(){}function H3(){}const Ai=window.house=window.house||{};async function ng(n,t={}){if(n==="command")return Im(t);if(n==="services.info")return{homeassistant:{connected:Zp(),name:"This Home Assistant"}};if(n==="devices.all")return{devices:Om(),errors:{}};if(n==="savePlan")return await fd(t.config),{ok:!0};throw new Error("Not available in Home Assistant")}const Ah="house-control:state:v1",jp=["cool","heat","dry","fan","auto"],Jp=["auto","low","medium","high","turbo"],ig=["swing","l1","l2","l3","l4","l5","off"],jl=(n,t,e)=>Math.min(e,Math.max(t,n));function sg(n){return{on:!1,brightness:.8,temp:3e3,color:n.color||null}}const Qp=n=>!n.plate&&!n.dumb&&!n.device,Jl=n=>Qp(n)&&!n.critical;function og(n,t){return{on:!1,target:24,mode:"cool",fan:"auto",swing:"swing",sleep:!1,eco:!1,roomTemp:Math.min(t-2,27),idle:!1}}function rg(n){const t=new Set,e=new Map(n.lights.map(M=>[M.id,M])),i=new Map(n.acs.map(M=>[M.id,M])),s={lights:{},acs:{},scene:null};for(const M of n.lights)s.lights[M.id]=sg(M);for(const M of n.acs)s.acs[M.id]=og(M,n.outdoorTemp);const o={};let r=!1;try{const M=JSON.parse(localStorage.getItem(Ah)||"null");for(const D of n.lights)D.type==="valve"&&!(M?.lights||{})[D.id]&&(s.lights[D.id].on=!0);for(const D of n.lights)D.type==="shutter"&&!(M?.lights||{})[D.id]&&Object.assign(s.lights[D.id],{on:!0,brightness:1});if(M&&M.home===n.name){for(const[D,E]of Object.entries(M.lights||{}))s.lights[D]&&Object.assign(s.lights[D],E);for(const[D,E]of Object.entries(M.acs||{}))s.acs[D]&&Object.assign(s.acs[D],E);for(const[D,E]of Object.entries(M.features||{}))s.acs[D]&&(o[D]=E);s.scene=M.scene||null,r=!0}}catch{}for(const M of n.lights)Wm(M)&&Object.assign(s.lights[M.id],Xm(M));let a=0;function l(){clearTimeout(a),a=setTimeout(()=>{try{localStorage.setItem(Ah,JSON.stringify({home:n.name,...s,features:o}))}catch{}},200)}const c=n.lights.filter(M=>M.dumb&&M.poweredBy);function d(){for(const M of c)s.lights[M.id].on=!!s.lights[M.poweredBy]?.on}function h(M){d();for(const D of t)D(M);M.type!=="tick"&&(l(),tt(),M.adopted||(s.lights,s.acs,s.scene,M.source??X.source,void 0))}const u={light:300,ac:900},f=new Map,g={light:2500,ac:6e3},_=new Map,p=M=>typeof M=="string"&&/^#[0-9a-f]{6}$/i.test(M)?[1,3,5].map(D=>parseInt(M.slice(D,D+2),16)):null,m=(M,D,E)=>{if(M===D)return!0;if(typeof M=="number"&&typeof D=="number")return Math.abs(M-D)<(E==="temp"?60:E==="target"?.5:.015);const k=p(M),x=p(D);return!!(k&&x&&k.every((L,C)=>Math.abs(L-x[C])<=8))};function b(M,D){const E=_.get(M)||{want:{},timer:0};Object.assign(E.want,D),clearTimeout(E.timer),E.timer=0,_.set(M,E)}function T(M,D){const E=_.get(D);E&&(clearTimeout(E.timer),E.timer=setTimeout(()=>{_.get(D)===E&&_.delete(D),X.onSettled?.(D)},g[M]))}function y(M,D){const E=_.get(M);if(!E)return D;const k={};for(const[x,L]of Object.entries(D))x in E.want?m(L,E.want[x],x)&&(delete E.want[x],k[x]=L):k[x]=L;return k}function w(M,D,E){if(!Zp())return Promise.resolve();const k=M==="light"?s.lights[D]:s.acs[D],x=ng("command",{id:D,patch:E,state:{...k}});return Promise.race([x,new Promise(L=>setTimeout(L,2e4))])}function R(M,D,E,k){const x=f.get(D);if(x){x.pending={...x.pending,...E},x.before={...k,...x.before};return}const L={pending:null,before:null};f.set(D,L),z(M,D,E,k,L)}function z(M,D,E,k,x){const L=performance.now();w(M,D,E).catch(C=>S(M,D,E,k,x,C)).then(()=>setTimeout(()=>{if(!x.pending){f.delete(D),T(M,D);return}const[C,B]=[x.pending,x.before];x.pending=x.before=null,z(M,D,C,B,x)},Math.max(0,u[M]-(performance.now()-L))))}function S(M,D,E,k,x,L){const C=M==="light"?s.lights[D]:s.acs[D];let B=!1;for(const Y of L.detail?.failed||Object.keys(E))if(Y in E){if(x.pending&&Y in x.pending){x.before[Y]=k[Y];continue}C[Y]===E[Y]&&(C[Y]=k[Y],B=!0)}B&&h({type:M,id:D,reverted:!0}),X.onDeviceError?.(D,L.message)}function P(M,D){const E=e.get(M).capabilities,k={};return"on"in D&&(k.on=!!D.on),"brightness"in D&&E.includes("brightness")&&(k.brightness=jl(D.brightness,.05,1)),"temp"in D&&E.includes("temp")&&(k.temp=jl(D.temp,2200,6500),k.color=null),"color"in D&&E.includes("color")&&(k.color=D.color),"value"in D&&(k.value=Number.isFinite(D.value)?D.value:null),k}function F(M,D,{remote:E=!1}={}){const k=s.lights[M];if(!k)return!1;const x=P(M,D),L=Object.fromEntries(Object.entries(x).filter(([B,Y])=>k[B]!==Y));if(!E&&e.get(M).tuya?.sceneSwitch&&"on"in x&&(L.on=x.on),!Object.keys(L).length)return!1;const C=Object.fromEntries(Object.keys(L).map(B=>[B,k[B]]));return Object.assign(k,x),E||(b(M,L),R("light",M,L,C)),!0}function V(M,D,{remote:E=!1}={}){const k=s.acs[M],x=i.get(M);if(!k)return!1;const L={...D};"target"in L&&(L.target=jl(Math.round(L.target),x.min,x.max)),!E&&L.on===!0&&!k.on&&(L.idle=!1);const C=Object.fromEntries(Object.entries(L).filter(([xt,W])=>k[xt]!==W));if(!Object.keys(C).length)return!1;const B=Object.fromEntries(Object.keys(C).map(xt=>[xt,k[xt]]));Object.assign(k,L);const{roomTemp:Y,idle:K,...at}=C;return!E&&Object.keys(at).length&&(b(M,at),R("ac",M,at,B)),!0}function H(M,D="lights"){const E=M[D]||{},k=Object.keys(D==="lights"?s.lights:s.acs),x=L=>D==="lights"?Jl(e.get(L))?E["*"]?.on:void 0:i.get(L)?.critical?void 0:E["*"]?.on;return k.filter(L=>(E[L]?.on??x(L))===!0)}function tt(){const M=Object.entries(s.lights).filter(([E])=>Qp(e.get(E))).map(([,E])=>E),D=Object.entries(s.acs).filter(([,E])=>E.on);return{lightsOn:M.filter(E=>E.on).length,lightsTotal:M.length,acOn:D.length,acTarget:D.length?D[0][1].target:null,acMode:D.length?D[0][1].mode:null}}const X={state:s,config:n,restored:r,lightCfg:e,acCfg:i,summary:tt,onDeviceError:null,source:null,acFeatures(M){return o[M]||{modes:jp,fans:Jp,sleep:!0,eco:!0,swing:!0}},on(M){return t.add(M),()=>t.delete(M)},setLight(M,D){const E=e.get(M);if(E?.dumb&&E.poweredBy){"on"in D&&X.setLight(E.poweredBy,{on:D.on});return}if(E?.circuit&&!D.solo){let k=!1;const x={};for(const L of["on","brightness"])L in D&&(x[L]=D[L]);for(const L of e.values())L.circuit!==E.circuit||L.dumb||(k=F(L.id,L.id===M?D:x)||k);k&&(s.scene=null,h({type:"bulk"}));return}F(M,D)&&(s.scene=null,h({type:"light",id:M}))},toggleLight(M){X.setLight(M,{on:!s.lights[M].on})},setAllLights(M){let D=!1;for(const E of Object.keys(s.lights))Jl(e.get(E))&&(D=F(E,{on:M})||D);D&&(s.scene=null,h({type:"bulk"}))},setAC(M,D){V(M,D)&&h({type:"ac",id:M})},sceneActive(M){const D=n.scenes.find(E=>E.id===M);return D?.toggle?H(D).some(E=>s.lights[E]?.on):s.scene===M},applyScene(M){const D=n.scenes.find(x=>x.id===M);if(!D)return;if(D.toggle&&X.sceneActive(M)){for(const x of H(D))F(x,{on:!1});for(const x of H(D,"acs"))V(x,{on:!1});s.scene===M&&(s.scene=null),h({type:"bulk"});return}const E=["valve","leak","gas","co2","siren","presence"],k=x=>D.allOff&&!x.critical&&!E.includes(x.type);for(const x of Object.keys(s.lights)){const L=e.get(x);if(k(L)&&!L.dumb&&!(x in D.lights)){F(x,{on:!1});continue}if(k(L)&&L.dumb&&!L.poweredBy){F(x,{on:!1});continue}if(e.get(x).dumb)continue;const C={...Jl(e.get(x))?D.lights["*"]||{}:{},...D.lights[x]||{}};!("color"in C)&&"temp"in C&&(C.color=null),F(x,C)}for(const x of Object.keys(s.acs)){if(D.allOff&&!i.get(x).critical){V(x,{on:!1});continue}const L={...i.get(x).critical?{}:D.acs["*"]||{},...D.acs[x]||{}};Object.keys(L).length&&V(x,L)}s.scene=M,h({type:"bulk",scene:M})},share(){s.lights,s.acs,s.scene},adopt(M){let D=!1;for(const[k,x]of Object.entries(M.lights||{}))D=F(k,x,{remote:!0})||D;for(const[k,x]of Object.entries(M.acs||{}))D=V(k,x,{remote:!0})||D;const E=M.scene??null;E!==s.scene&&(s.scene=E,D=!0),D&&h({type:"bulk",remote:!0,adopted:!0,source:M.source||null})},applyRemote(M){let D=!1;for(const[E,k]of Object.entries(M.lights||{}))D=F(E,y(E,k),{remote:!0})||D;for(const[E,k]of Object.entries(M.acs||{}))D=V(E,y(E,k),{remote:!0})||D;for(const[E,k]of Object.entries(M.features||{}))!s.acs[E]||JSON.stringify(o[E])===JSON.stringify(k)||(o[E]=k,D=!0);D&&h({type:"bulk",remote:!0})}};return setInterval(()=>{let M=!1;for(const[D,E]of Object.entries(s.acs)){const k=i.get(D);if(k.tuya?.sensorId||k.sensor?.id||k.link?.id)continue;const x=Math.min(n.outdoorTemp-2,27),L=E.on&&E.mode!=="fan"?E.target:x,C=E.on?.2:.1,B=Math.abs(L-E.roomTemp)<=C?L:E.roomTemp+Math.sign(L-E.roomTemp)*C;B!==E.roomTemp&&(E.roomTemp=Math.round(B*10)/10,M=!0)}if(M){for(const D of t)D({type:"tick"});l()}},3e3),X}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Du="186",ag=0,Ch=1,lg=2,kr=1,cg=2,Dr=3,ao=0,ci=1,qn=2,ss=0,Br=1,Jo=2,Rh=3,Lh=4,dg=5,Wo=100,ug=101,hg=102,fg=103,pg=104,mg=200,gg=201,vg=202,_g=203,t0=204,e0=205,xg=206,yg=207,Mg=208,bg=209,wg=210,Sg=211,Eg=212,Tg=213,Ag=214,vd=0,_d=1,xd=2,Yr=3,yd=4,Md=5,bd=6,wd=7,n0=0,Cg=1,Rg=2,os=0,Iu=1,Nu=2,Uu=3,Ol=4,Ou=5,Fu=6,ku=7,i0=300,lo=301,Qo=302,Ql=303,tc=304,Fl=306,tr=1e3,ys=1001,Sd=1002,Bn=1003,Lg=1004,pa=1005,In=1006,ec=1007,io=1008,wi=1009,s0=1010,o0=1011,Kr=1012,Bu=1013,rs=1014,es=1015,Kn=1016,zu=1017,Hu=1018,Zr=1020,r0=35902,a0=35899,l0=1021,c0=1022,Gi=1023,Es=1026,so=1027,d0=1028,Gu=1029,co=1030,Vu=1031,$u=1033,cl=33776,dl=33777,ul=33778,hl=33779,Ed=35840,Td=35841,Ad=35842,Cd=35843,Rd=36196,Ld=37492,Pd=37496,Dd=37488,Id=37489,_l=37490,Nd=37491,Ud=37808,Od=37809,Fd=37810,kd=37811,Bd=37812,zd=37813,Hd=37814,Gd=37815,Vd=37816,$d=37817,Wd=37818,Xd=37819,qd=37820,Yd=37821,Kd=36492,Zd=36494,jd=36495,Jd=36283,Qd=36284,xl=36285,tu=36286,Pg=3200,eu=0,Dg=1,ks="",vn="srgb",yl="srgb-linear",Ml="linear",Je="srgb",nc=7680,Ig=519,Ng=512,Ug=513,Og=514,Wu=515,Fg=516,kg=517,Xu=518,Bg=519,u0=35044,bl=35048,Ph="300 es",ns=2e3,jr=2001;function zg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hg(){const n=Jr("canvas");return n.style.display="block",n}const Dh={};function wl(...n){const t="THREE."+n.shift();console.log(t,...n)}function h0(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ye(...n){n=h0(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xe(...n){n=h0(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yo(...n){const t=n.join(" ");t in Dh||(Dh[t]=!0,ye(...n))}function Gg(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Vg={[vd]:_d,[xd]:bd,[yd]:wd,[Yr]:Md,[_d]:vd,[bd]:xd,[wd]:yd,[Md]:Yr};class po{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const zr=Math.PI/180,er=180/Math.PI;function Ms(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function qu(n,t){return(n%t+t)%t}function $g(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Wg(n,t,e){return n!==t?(e-n)/(t-n):0}function Hr(n,t,e){return(1-e)*n+e*t}function Xg(n,t,e,i){return Hr(n,t,1-Math.exp(-e*i))}function qg(n,t=1){return t-Math.abs(qu(n,t*2)-t)}function Yg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Kg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Zg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jg(n,t){return n+Math.random()*(t-n)}function Jg(n){return n*(.5-Math.random())}function Qg(n){n!==void 0&&(Ih=n);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function t1(n){return n*zr}function e1(n){return n*er}function n1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function i1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function s1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o1(n,t,e,i,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),d=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),f=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*d,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*d,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*d,a*c);break;case"XZX":n.set(a*d,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*d,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*d,a*c);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function tn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const as={DEG2RAD:zr,RAD2DEG:er,generateUUID:Ms,clamp:Ne,euclideanModulo:qu,mapLinear:$g,inverseLerp:Wg,lerp:Hr,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Kg,randInt:Zg,randFloat:jg,randFloatSpread:Jg,seededRandom:Qg,degToRad:t1,radToDeg:e1,isPowerOfTwo:n1,ceilPowerOfTwo:i1,floorPowerOfTwo:s1,setQuaternionFromProperEuler:o1,normalize:tn,denormalize:zi};class de{static{de.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class or{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(h!==_||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const b=Math.acos(p),T=Math.sin(b);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T,l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a}else{l=l*m+u*a,c=c*m+f*a,d=d*m+g*a,h=h*m+_*a;const b=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=b,c*=b,d*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*f-c*u,t[e+1]=l*g+d*u+c*h-a*f,t[e+2]=c*g+d*f+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{static{j.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ic=new j,Nh=new or;class Re{static{Re.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],b=s[1],T=s[4],y=s[7],w=s[2],R=s[5],z=s[8];return o[0]=r*_+a*b+l*w,o[3]=r*p+a*T+l*R,o[6]=r*m+a*y+l*z,o[1]=c*_+d*b+h*w,o[4]=c*p+d*T+h*R,o[7]=c*m+d*y+h*z,o[2]=u*_+f*b+g*w,o[5]=u*p+f*T+g*R,o[8]=u*m+f*y+g*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Yo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return Yo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return Yo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sc=new Re,Uh=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){const n={enabled:!0,workingColorSpace:yl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Je&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Je&&(s.r=Ko(s.r),s.g=Ko(s.g),s.b=Ko(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?Ml:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return Yo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return Yo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yl]:{primaries:t,whitePoint:i,transfer:Ml,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:Uh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const He=r1();function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yo;class a1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yo===void 0&&(yo=Jr("canvas")),yo.width=t.width,yo.height=t.height;const s=yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=yo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=bs(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let l1=0;class Yu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(oc(s[r].image)):o.push(oc(s[r]))}else o=oc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?a1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}let c1=0;const rc=new j;class zn extends po{constructor(t=zn.DEFAULT_IMAGE,e=zn.DEFAULT_MAPPING,i=ys,s=ys,o=In,r=io,a=Gi,l=wi,c=zn.DEFAULT_ANISOTROPY,d=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Ms(),this.name="",this.source=new Yu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==i0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case Sd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case Sd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=i0;zn.DEFAULT_ANISOTROPY=1;class on{static{on.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,y=(f+1)/2,w=(m+1)/2,R=(d+u)/4,z=(h+_)/4,S=(g+p)/4;return T>y&&T>w?T<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(T),s=R/i,o=z/i):y>w?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=R/s,o=S/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=z/o,s=S/o),this.set(i,s,o,e),this}let b=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(h-_)/b,this.z=(u-d)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class d1 extends po{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new on(0,0,t,e),this.scissorTest=!1,this.viewport=new on(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:i.depth},o=new zn(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends d1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class f0 extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class u1 extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class nn{static{nn.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p)}set(t,e,i,s,o,r,a,l,c,d,h,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),o=1/Mo.setFromMatrixColumn(t,1).length(),r=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,g=c*d,_=c*h;e[0]=u-_*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+g,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h1,t,f1)}lookAt(t,e,i){const s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Ls.crossVectors(i,xi),Ls.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Ls.crossVectors(i,xi)),Ls.normalize(),ma.crossVectors(xi,Ls),s[0]=Ls.x,s[4]=ma.x,s[8]=xi.x,s[1]=Ls.y,s[5]=ma.y,s[9]=xi.y,s[2]=Ls.z,s[6]=ma.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],b=i[3],T=i[7],y=i[11],w=i[15],R=s[0],z=s[4],S=s[8],P=s[12],F=s[1],V=s[5],H=s[9],tt=s[13],X=s[2],M=s[6],D=s[10],E=s[14],k=s[3],x=s[7],L=s[11],C=s[15];return o[0]=r*R+a*F+l*X+c*k,o[4]=r*z+a*V+l*M+c*x,o[8]=r*S+a*H+l*D+c*L,o[12]=r*P+a*tt+l*E+c*C,o[1]=d*R+h*F+u*X+f*k,o[5]=d*z+h*V+u*M+f*x,o[9]=d*S+h*H+u*D+f*L,o[13]=d*P+h*tt+u*E+f*C,o[2]=g*R+_*F+p*X+m*k,o[6]=g*z+_*V+p*M+m*x,o[10]=g*S+_*H+p*D+m*L,o[14]=g*P+_*tt+p*E+m*C,o[3]=b*R+T*F+y*X+w*k,o[7]=b*z+T*V+y*M+w*x,o[11]=b*S+T*H+y*D+w*L,o[15]=b*P+T*tt+y*E+w*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],b=l*f-c*u,T=a*f-c*h,y=a*u-l*h,w=r*f-c*d,R=r*u-l*d,z=r*h-a*d;return e*(_*b-p*T+m*y)-i*(g*b-p*w+m*R)+s*(g*T-_*w+m*z)-o*(g*y-_*R+p*z)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-a*c)-i*(o*d-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=e*a-i*r,T=e*l-s*r,y=e*c-o*r,w=i*l-s*a,R=i*c-o*a,z=s*c-o*l,S=d*_-h*g,P=d*p-u*g,F=d*m-f*g,V=h*p-u*_,H=h*m-f*_,tt=u*m-f*p,X=b*tt-T*H+y*V+w*F-R*P+z*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/X;return t[0]=(a*tt-l*H+c*V)*M,t[1]=(s*H-i*tt-o*V)*M,t[2]=(_*z-p*R+m*w)*M,t[3]=(u*R-h*z-f*w)*M,t[4]=(l*F-r*tt-c*P)*M,t[5]=(e*tt-s*F+o*P)*M,t[6]=(p*y-g*z-m*T)*M,t[7]=(d*z-u*y+f*T)*M,t[8]=(r*H-a*F+c*S)*M,t[9]=(i*F-e*H-o*S)*M,t[10]=(g*R-_*y+m*b)*M,t[11]=(h*y-d*R-f*b)*M,t[12]=(a*P-r*V-l*S)*M,t[13]=(e*V-i*P+s*S)*M,t[14]=(_*T-g*w-p*b)*M,t[15]=(d*w-h*T+u*b)*M,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,g=o*h,_=r*d,p=r*h,m=a*h,b=l*c,T=l*d,y=l*h,w=i.x,R=i.y,z=i.z;return s[0]=(1-(_+m))*w,s[1]=(f+y)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(u+m))*R,s[6]=(p+b)*R,s[7]=0,s[8]=(g+T)*z,s[9]=(p-b)*z,s[10]=(1-(u+_))*z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Mo.set(s[0],s[1],s[2]).length();const a=Mo.set(s[4],s[5],s[6]).length(),l=Mo.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Ni.copy(this);const c=1/r,d=1/a,h=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,e.setFromRotationMatrix(Ni),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=ns,l=!1){const c=this.elements,d=2*o/(e-t),h=2*o/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===ns)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===jr)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=ns,l=!1){const c=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===ns)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===jr)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mo=new j,Ni=new nn,h1=new j(0,0,0),f1=new j(1,1,1),Ls=new j,ma=new j,xi=new j,Fh=new nn,kh=new or;class Bs{constructor(t=0,e=0,i=0,s=Bs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bs.DEFAULT_ORDER="XYZ";let Ku=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p1=0;const Bh=new j,bo=new or,ds=new nn,ga=new j,hr=new j,m1=new j,g1=new or,zh=new j(1,0,0),Hh=new j(0,1,0),Gh=new j(0,0,1),Vh={type:"added"},v1={type:"removed"},wo={type:"childadded",child:null},ac={type:"childremoved",child:null};class _n extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new j,e=new Bs,i=new or,s=new j(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nn},normalMatrix:{value:new Re}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ku,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(hr,ga,this.up):ds.lookAt(ga,hr,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(ds),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),wo.child=t,this.dispatchEvent(wo),wo.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v1),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),wo.child=t,this.dispatchEvent(wo),wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,m1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,g1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}_n.DEFAULT_UP=new j(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class be extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _1={type:"move"};class lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},va={h:0,s:0,l:0};function cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=i,He.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=He.workingColorSpace){if(t=qu(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=cc(r,o,t+1/3),this.g=cc(r,o,t),this.b=cc(r,o,t-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(o){o!==void 0&&parseFloat(o)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=p0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return He.workingToColorSpace(Vn.copy(this),t),Math.round(Ne(Vn.r*255,0,255))*65536+Math.round(Ne(Vn.g*255,0,255))*256+Math.round(Ne(Vn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.workingToColorSpace(Vn.copy(this),e);const i=Vn.r,s=Vn.g,o=Vn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=He.workingColorSpace){return He.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=vn){He.workingToColorSpace(Vn.copy(this),t);const e=Vn.r,i=Vn.g,s=Vn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(va);const i=Hr(Ps.h,va.h,e),s=Hr(Ps.s,va.s,e),o=Hr(Ps.l,va.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new Zt;Zt.NAMES=p0;class x1 extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bs,this.environmentIntensity=1,this.environmentRotation=new Bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ui=new j,us=new j,dc=new j,hs=new j,So=new j,Eo=new j,$h=new j,uc=new j,hc=new j,fc=new j,pc=new on,mc=new on,gc=new on;class Li{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Ui.subVectors(s,e),us.subVectors(i,e),dc.subVectors(t,e);const r=Ui.dot(Ui),a=Ui.dot(us),l=Ui.dot(dc),c=us.dot(us),d=us.dot(dc),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,hs.x),l.addScaledVector(r,hs.y),l.addScaledVector(a,hs.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,i),gc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(pc,o.x),r.addScaledVector(mc,o.y),r.addScaledVector(gc,o.z),r}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),us.subVectors(t,e),Ui.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ui.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Li.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;So.subVectors(s,i),Eo.subVectors(o,i),uc.subVectors(t,i);const l=So.dot(uc),c=Eo.dot(uc);if(l<=0&&c<=0)return e.copy(i);hc.subVectors(t,s);const d=So.dot(hc),h=Eo.dot(hc);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(So,r);fc.subVectors(t,o);const f=So.dot(fc),g=Eo.dot(fc);if(g>=0&&f<=g)return e.copy(o);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Eo,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return $h.subVectors(o,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector($h,a);const m=1/(p+_+u);return r=_*m,a=u*m,e.copy(i).addScaledVector(So,r).addScaledVector(Eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class $i{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Oi):Oi.fromBufferAttribute(o,r),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),xa.subVectors(this.max,fr),To.subVectors(t.a,fr),Ao.subVectors(t.b,fr),Co.subVectors(t.c,fr),Ds.subVectors(Ao,To),Is.subVectors(Co,Ao),$s.subVectors(To,Co);let e=[0,-Ds.z,Ds.y,0,-Is.z,Is.y,0,-$s.z,$s.y,Ds.z,0,-Ds.x,Is.z,0,-Is.x,$s.z,0,-$s.x,-Ds.y,Ds.x,0,-Is.y,Is.x,0,-$s.y,$s.x,0];return!vc(e,To,Ao,Co,xa)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,To,Ao,Co,xa))?!1:(ya.crossVectors(Ds,Is),e=[ya.x,ya.y,ya.z],vc(e,To,Ao,Co,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fs=[new j,new j,new j,new j,new j,new j,new j,new j],Oi=new j,_a=new $i,To=new j,Ao=new j,Co=new j,Ds=new j,Is=new j,$s=new j,fr=new j,xa=new j,ya=new j,Ws=new j;function vc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ws.fromArray(n,o);const a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),d=i.dot(Ws);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Sn=new j,Ma=new de;let y1=0;class Yn extends po{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=u0,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array),o=tn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class m0 extends Yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class g0 extends Yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ze extends Yn{constructor(t,e,i){super(new Float32Array(t),e,i)}}const M1=new $i,pr=new j,_c=new j;class mo{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):M1.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);const e=pr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(_c)),this.expandByPoint(pr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let b1=0;const Ci=new nn,xc=new _n,Ro=new j,yi=new $i,mr=new $i,Dn=new j;class dn extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zg(t)?g0:m0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return xc.lookAt(t),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){const i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dn.addVectors(yi.min,mr.min),yi.expandByPoint(Dn),Dn.addVectors(yi.max,mr.max),yi.expandByPoint(Dn)):(yi.expandByPoint(mr.min),yi.expandByPoint(mr.max))}yi.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Dn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Dn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Dn.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(t,c),Dn.add(Ro)),s=Math.max(s,i.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[];for(let S=0;S<i.count;S++)a[S]=new j,l[S]=new j;const c=new j,d=new j,h=new j,u=new de,f=new de,g=new de,_=new j,p=new j;function m(S,P,F){c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,F),u.fromBufferAttribute(o,S),f.fromBufferAttribute(o,P),g.fromBufferAttribute(o,F),d.sub(c),h.sub(c),f.sub(u),g.sub(u);const V=1/(f.x*g.y-g.x*f.y);isFinite(V)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(V),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(V),a[S].add(_),a[P].add(_),a[F].add(_),l[S].add(p),l[P].add(p),l[F].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,P=b.length;S<P;++S){const F=b[S],V=F.start,H=F.count;for(let tt=V,X=V+H;tt<X;tt+=3)m(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const T=new j,y=new j,w=new j,R=new j;function z(S){w.fromBufferAttribute(s,S),R.copy(w);const P=a[S];T.copy(P),T.sub(w.multiplyScalar(w.dot(P))).normalize(),y.crossVectors(R,P);const V=y.dot(l[S])<0?-1:1;r.setXYZW(S,T.x,T.y,T.z,V)}for(let S=0,P=b.length;S<P;++S){const F=b[S],V=F.start,H=F.count;for(let tt=V,X=V+H;tt<X;tt+=3)z(t.getX(tt+0)),z(t.getX(tt+1)),z(t.getX(tt+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new j,o=new j,r=new j,a=new j,l=new j,c=new j,d=new j,h=new j;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new Yn(u,d,h)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new dn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class v0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=u0,this.updateRanges=[],this.version=0,this.uuid=Ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ms()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const Jn=new j;class is{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=tn(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=tn(e,this.array),i=tn(i,this.array),s=tn(s,this.array),o=tn(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){wl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new is(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const yc=new j,w1=new j,S1=new Re;class Fs{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=yc.subVectors(i,e).cross(w1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(yc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||S1.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let E1=0;class zs extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=Br,this.side=ao,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=t0,this.blendDst=e0,this.blendEquation=Wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class nr extends zs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Lo;const gr=new j,Po=new j,Do=new j,Io=new de,vr=new de,_0=new nn,ba=new j,_r=new j,wa=new j,Wh=new de,Mc=new de,Xh=new de;class Qr extends _n{constructor(t=new nr){if(super(),this.isSprite=!0,this.type="Sprite",Lo===void 0){Lo=new dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new v0(e,5);Lo.setIndex([0,1,2,0,2,3]),Lo.setAttribute("position",new is(i,3,0,!1)),Lo.setAttribute("uv",new is(i,2,3,!1))}this.geometry=Lo,this.material=t,this.center=new de(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Po.setFromMatrixScale(this.matrixWorld),_0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Po.multiplyScalar(-Do.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;Sa(ba.set(-.5,-.5,0),Do,r,Po,s,o),Sa(_r.set(.5,-.5,0),Do,r,Po,s,o),Sa(wa.set(.5,.5,0),Do,r,Po,s,o),Wh.set(0,0),Mc.set(1,0),Xh.set(1,1);let a=t.ray.intersectTriangle(ba,_r,wa,!1,gr);if(a===null&&(Sa(_r.set(-.5,.5,0),Do,r,Po,s,o),Mc.set(0,1),a=t.ray.intersectTriangle(ba,wa,_r,!1,gr),a===null))return;const l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:Li.getInterpolation(gr,ba,_r,wa,Wh,Mc,Xh,new de),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sa(n,t,e,i,s,o){Io.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(vr.x=o*Io.x-s*Io.y,vr.y=s*Io.x+o*Io.y):vr.copy(Io),n.copy(t),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(_0)}const ps=new j,bc=new j,Ea=new j,Ta=new j;class kl{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bc.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(bc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ea),a=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bc).addScaledVector(Ea,u),f}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);const i=ps.dot(this.direction),s=ps.dot(ps)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,g=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=i.x-r.x,b=i.y-r.y,T=i.z-r.z,y=Math.abs(l),w=Math.abs(c),R=Math.abs(d);let z,S,P,F,V,H,tt,X,M,D,E,k;if(y>=w&&y>=R?(P=l,H=h,M=g,k=m,l>=0?(z=c,S=d,F=u,V=f,tt=_,X=p,D=b,E=T):(z=d,S=c,F=f,V=u,tt=p,X=_,D=T,E=b)):w>=R?(P=c,H=u,M=_,k=b,c>=0?(z=d,S=l,F=f,V=h,tt=p,X=g,D=T,E=m):(z=l,S=d,F=h,V=f,tt=g,X=p,D=m,E=T)):(P=d,H=f,M=p,k=T,d>=0?(z=l,S=c,F=h,V=u,tt=g,X=_,D=m,E=b):(z=c,S=l,F=u,V=h,tt=_,X=g,D=b,E=m)),P===0)return null;const x=z/P,L=S/P,C=1/P,B=F-x*H,Y=V-L*H,K=tt-x*M,at=X-L*M,xt=D-x*k,W=E-L*k,Q=xt*at-W*K,Tt=B*W-Y*xt,Pt=K*Y-at*B;if(s){if(Q<0||Tt<0||Pt<0)return null}else if((Q<0||Tt<0||Pt<0)&&(Q>0||Tt>0||Pt>0))return null;const ct=Q+Tt+Pt;if(ct===0)return null;const zt=C*(Q*H+Tt*M+Pt*k);return(ct>0?zt<0:zt>0)?null:this.at(zt/ct,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class di extends zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.combine=n0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qh=new nn,Xs=new kl,Aa=new mo,Yh=new j,Ca=new j,Ra=new j,La=new j,wc=new j,Pa=new j,Kh=new j,Da=new j;class ne extends _n{constructor(t=new dn,e=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Pa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(wc.fromBufferAttribute(h,t),r?Pa.addScaledVector(wc,d):Pa.addScaledVector(wc.sub(e),d))}e.add(Pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(o),Xs.copy(t.ray).recast(t.near),!(Aa.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Aa,Yh)===null||Xs.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(qh.copy(o).invert(),Xs.copy(t.ray).applyMatrix4(qh),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,w=T;y<w;y+=3){const R=a.getX(y),z=a.getX(y+1),S=a.getX(y+2);s=Ia(this,m,t,i,c,d,h,R,z,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=a.getX(p),T=a.getX(p+1),y=a.getX(p+2);s=Ia(this,r,t,i,c,d,h,b,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,w=T;y<w;y+=3){const R=y,z=y+1,S=y+2;s=Ia(this,m,t,i,c,d,h,R,z,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const b=p,T=p+1,y=p+2;s=Ia(this,r,t,i,c,d,h,b,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function T1(n,t,e,i,s,o,r,a){let l;if(t.side===ci?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===ao,a),l===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:n}}function Ia(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,Ca),n.getVertexPosition(l,Ra),n.getVertexPosition(c,La);const d=T1(n,t,e,i,Ca,Ra,La,Kh);if(d){const h=new j;Li.getBarycoord(Kh,Ca,Ra,La,h),s&&(d.uv=Li.getInterpolatedAttribute(s,a,l,c,h,new de)),o&&(d.uv1=Li.getInterpolatedAttribute(o,a,l,c,h,new de)),r&&(d.normal=Li.getInterpolatedAttribute(r,a,l,c,h,new j),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new j,materialIndex:0};Li.getNormal(Ca,Ra,La,u.normal),d.face=u,d.barycoord=h}return d}class A1 extends zn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Bn,d=Bn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qs=new mo,C1=new de(.5,.5),Na=new j;class Zu{constructor(t=new Fs,e=new Fs,i=new Fs,s=new Fs,o=new Fs,r=new Fs){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],d=o[4],h=o[5],u=o[6],f=o[7],g=o[8],_=o[9],p=o[10],m=o[11],b=o[12],T=o[13],y=o[14],w=o[15];if(s[0].setComponents(c-r,f-d,m-g,w-b).normalize(),s[1].setComponents(c+r,f+d,m+g,w+b).normalize(),s[2].setComponents(c+a,f+h,m+_,w+T).normalize(),s[3].setComponents(c-a,f-h,m-_,w-T).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,w-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-y).normalize(),e===ns)s[5].setComponents(c+l,f+u,m+p,w+y).normalize();else if(e===jr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);const e=C1.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class x0 extends zs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Sl=new j,El=new j,Zh=new nn,xr=new kl,Ua=new mo,Sc=new j,jh=new j;class R1 extends _n{constructor(t=new dn,e=new x0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Sl.fromBufferAttribute(e,s-1),El.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sl.distanceTo(El);t.setAttribute("lineDistance",new ze(i,1))}else ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=o,t.ray.intersectsSphere(Ua)===!1)return;Zh.copy(s).invert(),xr.copy(t.ray).applyMatrix4(Zh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=d.getX(_),b=d.getX(_+1),T=Oa(this,t,xr,l,m,b,_);T&&e.push(T)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(f),m=Oa(this,t,xr,l,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=Oa(this,t,xr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Oa(this,t,xr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Oa(n,t,e,i,s,o,r){const a=n.geometry.attributes.position;if(Sl.fromBufferAttribute(a,s),El.fromBufferAttribute(a,o),e.distanceSqToSegment(Sl,El,Sc,jh)>i)return;Sc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Sc);if(!(c<t.near||c>t.far))return{distance:c,point:jh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Jh=new j,Qh=new j;class L1 extends R1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Jh.fromBufferAttribute(e,s),Qh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jh.distanceTo(Qh);t.setAttribute("lineDistance",new ze(i,1))}else ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class y0 extends zs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const tf=new nn,nu=new kl,Fa=new mo,ka=new j;class P1 extends _n{constructor(t=new dn,e=new y0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=o,t.ray.intersectsSphere(Fa)===!1)return;tf.copy(s).invert(),nu.copy(t.ray).applyMatrix4(tf);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const p=c.getX(g);ka.fromBufferAttribute(h,p),ef(ka,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,_=f;g<_;g++)ka.fromBufferAttribute(h,g),ef(ka,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ef(n,t,e,i,s,o,r){const a=nu.distanceSqToPoint(n);if(a<e){const l=new j;nu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class M0 extends zn{constructor(t=[],e=lo,i,s,o,r,a,l,c,d){super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pi extends zn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ta extends zn{constructor(t,e,i=rs,s,o,r,a=Bn,l=Bn,c,d=Es,h=1){if(d!==Es&&d!==so)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class D1 extends ta{constructor(t,e=rs,i=lo,s,o,r=Bn,a=Bn,l,c=Es){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,o,r,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class b0 extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zn extends dn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(h,2));function g(_,p,m,b,T,y,w,R,z,S,P){const F=y/z,V=w/S,H=y/2,tt=w/2,X=R/2,M=z+1,D=S+1;let E=0,k=0;const x=new j;for(let L=0;L<D;L++){const C=L*V-tt;for(let B=0;B<M;B++){const Y=B*F-H;x[_]=Y*b,x[p]=C*T,x[m]=X,c.push(x.x,x.y,x.z),x[_]=0,x[p]=0,x[m]=R>0?1:-1,d.push(x.x,x.y,x.z),h.push(B/z),h.push(1-L/S),E+=1}}for(let L=0;L<S;L++)for(let C=0;C<z;C++){const B=u+C+M*L,Y=u+C+M*(L+1),K=u+(C+1)+M*(L+1),at=u+(C+1)+M*L;l.push(B,Y,at),l.push(Y,K,at),k+=6}a.addGroup(f,k,P),f+=k,u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ju extends dn{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],d=e/2,h=Math.PI/2*t,u=e,f=2*h+u,g=i*2+o,_=s+1,p=new j,m=new j;for(let b=0;b<=g;b++){let T=0,y=0,w=0,R=0;if(b<=i){const P=b/i,F=P*Math.PI/2;y=-d-t*Math.cos(F),w=t*Math.sin(F),R=-t*Math.cos(F),T=P*h}else if(b<=i+o){const P=(b-i)/o;y=-d+P*e,w=t,R=0,T=h+P*u}else{const P=(b-i-o)/i,F=P*Math.PI/2;y=d+t*Math.sin(F),w=t*Math.cos(F),R=t*Math.sin(F),T=h+u+P*h}const z=Math.max(0,Math.min(1,T/f));let S=0;b===0?S=.5/s:b===g&&(S=-.5/s);for(let P=0;P<=s;P++){const F=P/s,V=F*Math.PI*2,H=Math.sin(V),tt=Math.cos(V);m.x=-w*tt,m.y=y,m.z=w*H,a.push(m.x,m.y,m.z),p.set(-w*tt,R,w*H),p.normalize(),l.push(p.x,p.y,p.z),c.push(F+S,z)}if(b>0){const P=(b-1)*_;for(let F=0;F<s;F++){const V=P+F,H=P+F+1,tt=b*_+F,X=b*_+F+1;r.push(V,H,tt),r.push(H,X,tt)}}}this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ju(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Bl extends dn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new j,d=new de;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class En extends dn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const _=[],p=i/2;let m=0;b(),r===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(f,2));function b(){const y=new j,w=new j;let R=0;const z=(e-t)/i;for(let S=0;S<=o;S++){const P=[],F=S/o,V=F*(e-t)+t;for(let H=0;H<=s;H++){const tt=H/s,X=tt*l+a,M=Math.sin(X),D=Math.cos(X);w.x=V*M,w.y=-F*i+p,w.z=V*D,h.push(w.x,w.y,w.z),y.set(M,z,D).normalize(),u.push(y.x,y.y,y.z),f.push(tt,1-F),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<o;P++){const F=_[P][S],V=_[P+1][S],H=_[P+1][S+1],tt=_[P][S+1];(t>0||P!==0)&&(d.push(F,V,tt),R+=3),(e>0||P!==o-1)&&(d.push(V,H,tt),R+=3)}c.addGroup(m,R,0),m+=R}function T(y){const w=g,R=new de,z=new j;let S=0;const P=y===!0?t:e,F=y===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,p*F,0),u.push(0,F,0),f.push(.5,.5),g++;const V=g;for(let H=0;H<=s;H++){const X=H/s*l+a,M=Math.cos(X),D=Math.sin(X);z.x=P*D,z.y=p*F,z.z=P*M,h.push(z.x,z.y,z.z),u.push(0,F,0),R.x=M*.5+.5,R.y=D*.5*F+.5,f.push(R.x,R.y),g++}for(let H=0;H<s;H++){const tt=w+H,X=V+H;y===!0?d.push(X,X+1,tt):d.push(X+1,X,tt),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ju extends En{constructor(t=1,e=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ju(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zl extends dn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),d(),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(o.slice(),3)),this.setAttribute("uv",new ze(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const T=new j,y=new j,w=new j;for(let R=0;R<e.length;R+=3)f(e[R+0],T),f(e[R+1],y),f(e[R+2],w),l(T,y,w,b)}function l(b,T,y,w){const R=w+1,z=[];for(let S=0;S<=R;S++){z[S]=[];const P=b.clone().lerp(y,S/R),F=T.clone().lerp(y,S/R),V=R-S;for(let H=0;H<=V;H++)H===0&&S===R?z[S][H]=P:z[S][H]=P.clone().lerp(F,H/V)}for(let S=0;S<R;S++)for(let P=0;P<2*(R-S)-1;P++){const F=Math.floor(P/2);P%2===0?(u(z[S][F+1]),u(z[S+1][F]),u(z[S][F])):(u(z[S][F+1]),u(z[S+1][F+1]),u(z[S+1][F]))}}function c(b){const T=new j;for(let y=0;y<o.length;y+=3)T.x=o[y+0],T.y=o[y+1],T.z=o[y+2],T.normalize().multiplyScalar(b),o[y+0]=T.x,o[y+1]=T.y,o[y+2]=T.z}function d(){const b=new j;for(let T=0;T<o.length;T+=3){b.x=o[T+0],b.y=o[T+1],b.z=o[T+2];const y=p(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;r.push(y,1-w)}g(),h()}function h(){for(let b=0;b<r.length;b+=6){const T=r[b+0],y=r[b+2],w=r[b+4],R=Math.max(T,y,w),z=Math.min(T,y,w);R>.9&&z<.1&&(T<.2&&(r[b+0]+=1),y<.2&&(r[b+2]+=1),w<.2&&(r[b+4]+=1))}}function u(b){o.push(b.x,b.y,b.z)}function f(b,T){const y=b*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){const b=new j,T=new j,y=new j,w=new j,R=new de,z=new de,S=new de;for(let P=0,F=0;P<o.length;P+=9,F+=6){b.set(o[P+0],o[P+1],o[P+2]),T.set(o[P+3],o[P+4],o[P+5]),y.set(o[P+6],o[P+7],o[P+8]),R.set(r[F+0],r[F+1]),z.set(r[F+2],r[F+3]),S.set(r[F+4],r[F+5]),w.copy(b).add(T).add(y).divideScalar(3);const V=p(w);_(R,F+0,b,V),_(z,F+2,T,V),_(S,F+4,y,V)}}function _(b,T,y,w){w<0&&b.x===1&&(r[T]=b.x-1),y.x===0&&y.z===0&&(r[T]=w/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.vertices,t.indices,t.radius,t.detail)}}class ea extends zl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ea(t.radius,t.detail)}}class Qu extends zl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qu(t.radius,t.detail)}}class si extends dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<d;m++){const b=m*u-r;for(let T=0;T<c;T++){const y=T*h-o;g.push(y,-b,0),_.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){const T=b+c*m,y=b+c*(m+1),w=b+1+c*(m+1),R=b+1+c*m;f.push(T,y,R),f.push(y,w,R)}this.setIndex(f),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class th extends dn{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let h=t;const u=(e-t)/s,f=new j,g=new de;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=o+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const b=m+p,T=b,y=b+i+1,w=b+i+2,R=b+1;a.push(T,y,R),a.push(y,w,R)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new th(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Hi extends dn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new j,u=new j,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const b=[],T=m/i,y=r+T*a,w=t*Math.cos(y),R=Math.sqrt(t*t-w*w);let z=0;m===0&&r===0?z=.5/e:m===i&&l===Math.PI&&(z=-.5/e);for(let S=0;S<=e;S++){const P=S/e,F=s+P*o;h.x=-R*Math.cos(F),h.y=w,h.z=R*Math.sin(F),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(P+z,1-T),b.push(c++)}d.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){const T=d[m][b+1],y=d[m][b],w=d[m+1][b],R=d[m+1][b+1];(m!==0||r>0)&&f.push(T,y,R),(m!==i-1||l<Math.PI)&&f.push(y,w,R)}this.setIndex(f),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fi extends dn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new j,f=new j,g=new j;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let m=0;m<=s;m++){const b=m/s*o;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,b=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(m,b,y),l.push(b,T,y)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class I1 extends dn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new j,o=new j;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,d=l.length;c<d;++c){const h=l[c],u=h.start,f=h.count;for(let g=u,_=u+f;g<_;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),b=a.getX(g+(p+1)%3);s.fromBufferAttribute(r,m),o.fromBufferAttribute(r,b),nf(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const d=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(r,d),o.fromBufferAttribute(r,h),nf(s,o,i)===!0&&(e.push(s.x,s.y,s.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new ze(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function nf(n,t,e){const i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function ir(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(sf(s))s.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sf(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ti(n){const t={};for(let e=0;e<n.length;e++){const i=ir(n[e]);for(const s in i)t[s]=i[s]}return t}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function N1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function w0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}const uo={clone:ir,merge:ti};var U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=O1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=N1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new de().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new on().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class S0 extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ii extends zs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class F1 extends zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class k1 extends zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ec={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(of(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!of(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function of(n){try{const t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class B1{constructor(t,e,i){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const z1=new B1;class eh{constructor(t){this.manager=t!==void 0?t:z1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}eh.DEFAULT_MATERIAL_NAME="__DEFAULT";const No=new WeakMap;class H1 extends eh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Ec.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let h=No.get(r);h===void 0&&(h=[],No.set(r,h)),h.push({onLoad:e,onError:s})}return r}const a=Jr("img");function l(){d(),e&&e(this);const h=No.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}No.delete(this),o.manager.itemEnd(t)}function c(h){d(),s&&s(h),Ec.remove(`image:${t}`);const u=No.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}No.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ec.add(`image:${t}`,a),o.manager.itemStart(t),a.src=t,a}}class G1 extends eh{constructor(t){super(t)}load(t,e,i,s){const o=new zn,r=new H1(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},i,s),o}}class Hl extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class V1 extends Hl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Tc=new nn,rf=new j,af=new j;class nh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zu,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ba=new j,za=new or,Ki=new j;let E0=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ba,za,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Ns=new j,lf=new de,cf=new de;class ai extends E0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return er*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,lf,cf),e.subVectors(cf,lf)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class $1 extends nh{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=er*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,o=t.distance||e.far;(i!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=i,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Tl extends Hl{constructor(t,e,i=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new $1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class W1 extends nh{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class Gl extends Hl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new W1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Vl extends E0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class X1 extends nh{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class df extends Hl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new X1}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class q1 extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Uo=-90,Oo=1;class Y1 extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ai(Uo,Oo,t,e);s.layers=this.layers,this.add(s);const o=new ai(Uo,Oo,t,e);o.layers=this.layers,this.add(o);const r=new ai(Uo,Oo,t,e);r.layers=this.layers,this.add(r);const a=new ai(Uo,Oo,t,e);a.layers=this.layers,this.add(a);const l=new ai(Uo,Oo,t,e);l.layers=this.layers,this.add(l);const c=new ai(Uo,Oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class K1 extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Z1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=j1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function j1(){this._document.hidden===!1&&this.reset()}class iu extends v0{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const uf=new nn;class J1{constructor(t,e,i=0,s=1/0){this.ray=new kl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ku,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uf),this}intersectObject(t,e=!0,i=[]){return su(t,this,i,e),i.sort(hf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)su(t[s],this,i,e);return i.sort(hf),i}}function hf(n,t){return n.distance-t.distance}function su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)su(o[r],t,e,!0)}}class T0{static{T0.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}}const ff=new j,Ha=new j,Fo=new j,ko=new j,Ac=new j,Q1=new j,tv=new j;class ev{constructor(t=new j,e=new j){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ff.subVectors(t,this.start),Ha.subVectors(this.end,this.start);const i=Ha.dot(Ha);if(i===0)return 0;let o=Ha.dot(ff)/i;return e&&(o=Ne(o,0,1)),o}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Q1,i=tv){const s=10000000000000001e-32;let o,r;const a=this.start,l=t.start,c=this.end,d=t.end;Fo.subVectors(c,a),ko.subVectors(d,l),Ac.subVectors(a,l);const h=Fo.dot(Fo),u=ko.dot(ko),f=ko.dot(Ac);if(h<=s&&u<=s)return e.copy(a),i.copy(l),e.sub(i),e.dot(e);if(h<=s)o=0,r=f/u,r=Ne(r,0,1);else{const g=Fo.dot(Ac);if(u<=s)r=0,o=Ne(-g/h,0,1);else{const _=Fo.dot(ko),p=h*u-_*_;p!==0?o=Ne((_*f-g*u)/p,0,1):o=0,r=(_*o+f)/u,r<0?(r=0,o=Ne(-g/h,0,1)):r>1&&(r=1,o=Ne((_-g)/h,0,1))}}return e.copy(a).addScaledVector(Fo,o),i.copy(l).addScaledVector(ko,r),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function pf(n,t,e,i){const s=nv(i);switch(e){case l0:return n*t;case d0:return n*t/s.components*s.byteLength;case Gu:return n*t/s.components*s.byteLength;case co:return n*t*2/s.components*s.byteLength;case Vu:return n*t*2/s.components*s.byteLength;case c0:return n*t*3/s.components*s.byteLength;case Gi:return n*t*4/s.components*s.byteLength;case $u:return n*t*4/s.components*s.byteLength;case cl:case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Td:case Cd:return Math.max(n,16)*Math.max(t,8)/4;case Ed:case Ad:return Math.max(n,8)*Math.max(t,8)/2;case Rd:case Ld:case Dd:case Id:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pd:case _l:case Nd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Od:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $d:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kd:case Zd:case jd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jd:case Qd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xl:case tu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nv(n){switch(n){case wi:case s0:return{byteLength:1,components:1};case Kr:case o0:case Kn:return{byteLength:2,components:1};case zu:case Hu:return{byteLength:2,components:4};case rs:case Bu:case es:return{byteLength:4,components:1};case r0:case a0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Du}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Du);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function A0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function iv(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dv=`#ifdef USE_AOMAP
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
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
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
#endif`,fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rv=`vec3 transformedNormal = objectNormal;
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
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,Xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zv=`#ifdef USE_ENVMAP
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
#endif`,jv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,n_=`uniform sampler2D dfgLUT;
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Px=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:sv,alphahash_pars_fragment:ov,alphamap_fragment:rv,alphamap_pars_fragment:av,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:dv,aomap_pars_fragment:uv,batching_pars_vertex:hv,batching_vertex:fv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:vv,bumpmap_pars_fragment:_v,clipping_planes_fragment:xv,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:Mv,clipping_planes_vertex:bv,color_fragment:wv,color_pars_fragment:Sv,color_pars_vertex:Ev,color_vertex:Tv,common:Av,cube_uv_reflection_fragment:Cv,defaultnormal_vertex:Rv,displacementmap_pars_vertex:Lv,displacementmap_vertex:Pv,emissivemap_fragment:Dv,emissivemap_pars_fragment:Iv,colorspace_fragment:Nv,colorspace_pars_fragment:Uv,envmap_fragment:Ov,envmap_common_pars_fragment:Fv,envmap_pars_fragment:kv,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:Zv,envmap_vertex:zv,fog_vertex:Hv,fog_pars_vertex:Gv,fog_fragment:Vv,fog_pars_fragment:$v,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:Xv,lights_lambert_fragment:qv,lights_lambert_pars_fragment:Yv,lights_pars_begin:Kv,lights_toon_fragment:jv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Qv,lights_phong_pars_fragment:t_,lights_physical_fragment:e_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:o_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:l_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:d_,map_fragment:u_,map_pars_fragment:h_,map_particle_fragment:f_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:v_,morphcolor_vertex:__,morphnormal_vertex:x_,morphtarget_pars_vertex:y_,morphtarget_vertex:M_,normal_fragment_begin:b_,normal_fragment_maps:w_,normal_pars_fragment:S_,normal_pars_vertex:E_,normal_vertex:T_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:P_,opaque_fragment:D_,packing:I_,premultiplied_alpha_fragment:N_,project_vertex:U_,dithering_fragment:O_,dithering_pars_fragment:F_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:H_,shadowmap_vertex:G_,shadowmask_pars_fragment:V_,skinbase_vertex:$_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:K_,tonemapping_fragment:Z_,tonemapping_pars_fragment:j_,transmission_fragment:J_,transmission_pars_fragment:Q_,uv_pars_fragment:tx,uv_pars_vertex:ex,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:ox,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:lx,cube_frag:cx,depth_vert:dx,depth_frag:ux,distance_vert:hx,distance_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:vx,meshbasic_vert:_x,meshbasic_frag:xx,meshlambert_vert:yx,meshlambert_frag:Mx,meshmatcap_vert:bx,meshmatcap_frag:wx,meshnormal_vert:Sx,meshnormal_frag:Ex,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Lx,meshtoon_frag:Px,points_vert:Dx,points_frag:Ix,shadow_vert:Nx,shadow_frag:Ux,sprite_vert:Ox,sprite_frag:Fx},Kt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new j},probesMax:{value:new j},probesResolution:{value:new j}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},li={basic:{uniforms:ti([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ti([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ti([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ti([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ti([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ti([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ti([Kt.points,Kt.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ti([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ti([Kt.common,Kt.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ti([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ti([Kt.sprite,Kt.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:ti([Kt.common,Kt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:ti([Kt.lights,Kt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};li.physical={uniforms:ti([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const Ga={r:0,b:0,g:0},kx=new nn,C0=new Re;C0.set(-1,0,0,0,1,0,0,0,1);function Bx(n,t,e,i,s,o){const r=new Zt(0);let a=s===!0?0:1,l,c,d=null,h=0,u=null;function f(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){const y=b.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(b){let T=!1;const y=f(b);y===null?p(r,a):y&&y.isColor&&(p(y,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,T){const y=f(T);y&&(y.isCubeTexture||y.mapping===Fl)?(c===void 0&&(c=new ne(new Zn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:ir(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(C0),c.material.toneMapped=He.getTransfer(y.colorSpace)!==Je,(d!==y||h!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ne(new si(2,2),new Mn({name:"BackgroundMaterial",uniforms:ir(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ao,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=He.getTransfer(y.colorSpace)!==Je,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=y,h=y.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,T){b.getRGB(Ga,w0(n)),e.buffers.color.setClear(Ga.r,Ga.g,Ga.b,T,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(b,T=1){r.set(b),a=T,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(r,a)},render:g,addToRenderList:_,dispose:m}}function zx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(V,H,tt,X,M){let D=!1;const E=h(V,X,tt,H);o!==E&&(o=E,c(o.object)),D=f(V,X,tt,M),D&&g(V,X,tt,M),M!==null&&t.update(M,n.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,y(V,H,tt,X),M!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))}function l(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function d(V){return n.deleteVertexArray(V)}function h(V,H,tt,X){const M=X.wireframe===!0;let D=i[H.id];D===void 0&&(D={},i[H.id]=D);const E=V.isInstancedMesh===!0?V.id:0;let k=D[E];k===void 0&&(k={},D[E]=k);let x=k[tt.id];x===void 0&&(x={},k[tt.id]=x);let L=x[M];return L===void 0&&(L=u(l()),x[M]=L),L}function u(V){const H=[],tt=[],X=[];for(let M=0;M<e;M++)H[M]=0,tt[M]=0,X[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:tt,attributeDivisors:X,object:V,attributes:{},index:null}}function f(V,H,tt,X){const M=o.attributes,D=H.attributes;let E=0;const k=tt.getAttributes();for(const x in k)if(k[x].location>=0){const C=M[x];let B=D[x];if(B===void 0&&(x==="instanceMatrix"&&V.instanceMatrix&&(B=V.instanceMatrix),x==="instanceColor"&&V.instanceColor&&(B=V.instanceColor)),C===void 0||C.attribute!==B||B&&C.data!==B.data)return!0;E++}return o.attributesNum!==E||o.index!==X}function g(V,H,tt,X){const M={},D=H.attributes;let E=0;const k=tt.getAttributes();for(const x in k)if(k[x].location>=0){let C=D[x];C===void 0&&(x==="instanceMatrix"&&V.instanceMatrix&&(C=V.instanceMatrix),x==="instanceColor"&&V.instanceColor&&(C=V.instanceColor));const B={};B.attribute=C,C&&C.data&&(B.data=C.data),M[x]=B,E++}o.attributes=M,o.attributesNum=E,o.index=X}function _(){const V=o.newAttributes;for(let H=0,tt=V.length;H<tt;H++)V[H]=0}function p(V){m(V,0)}function m(V,H){const tt=o.newAttributes,X=o.enabledAttributes,M=o.attributeDivisors;tt[V]=1,X[V]===0&&(n.enableVertexAttribArray(V),X[V]=1),M[V]!==H&&(n.vertexAttribDivisor(V,H),M[V]=H)}function b(){const V=o.newAttributes,H=o.enabledAttributes;for(let tt=0,X=H.length;tt<X;tt++)H[tt]!==V[tt]&&(n.disableVertexAttribArray(tt),H[tt]=0)}function T(V,H,tt,X,M,D,E){E===!0?n.vertexAttribIPointer(V,H,tt,M,D):n.vertexAttribPointer(V,H,tt,X,M,D)}function y(V,H,tt,X){_();const M=X.attributes,D=tt.getAttributes(),E=H.defaultAttributeValues;for(const k in D){const x=D[k];if(x.location>=0){let L=M[k];if(L===void 0&&(k==="instanceMatrix"&&V.instanceMatrix&&(L=V.instanceMatrix),k==="instanceColor"&&V.instanceColor&&(L=V.instanceColor)),L!==void 0){const C=L.normalized,B=L.itemSize,Y=t.get(L);if(Y===void 0)continue;const K=Y.buffer,at=Y.type,xt=Y.bytesPerElement,W=at===n.INT||at===n.UNSIGNED_INT||L.gpuType===Bu;if(L.isInterleavedBufferAttribute){const Q=L.data,Tt=Q.stride,Pt=L.offset;if(Q.isInstancedInterleavedBuffer){for(let ct=0;ct<x.locationSize;ct++)m(x.location+ct,Q.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ct=0;ct<x.locationSize;ct++)p(x.location+ct);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ct=0;ct<x.locationSize;ct++)T(x.location+ct,B/x.locationSize,at,C,Tt*xt,(Pt+B/x.locationSize*ct)*xt,W)}else{if(L.isInstancedBufferAttribute){for(let Q=0;Q<x.locationSize;Q++)m(x.location+Q,L.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let Q=0;Q<x.locationSize;Q++)p(x.location+Q);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Q=0;Q<x.locationSize;Q++)T(x.location+Q,B/x.locationSize,at,C,B*xt,B/x.locationSize*Q*xt,W)}}else if(E!==void 0){const C=E[k];if(C!==void 0)switch(C.length){case 2:n.vertexAttrib2fv(x.location,C);break;case 3:n.vertexAttrib3fv(x.location,C);break;case 4:n.vertexAttrib4fv(x.location,C);break;default:n.vertexAttrib1fv(x.location,C)}}}}b()}function w(){P();for(const V in i){const H=i[V];for(const tt in H){const X=H[tt];for(const M in X){const D=X[M];for(const E in D)d(D[E].object),delete D[E];delete X[M]}}delete i[V]}}function R(V){if(i[V.id]===void 0)return;const H=i[V.id];for(const tt in H){const X=H[tt];for(const M in X){const D=X[M];for(const E in D)d(D[E].object),delete D[E];delete X[M]}}delete i[V.id]}function z(V){for(const H in i){const tt=i[H];for(const X in tt){const M=tt[X];if(M[V.id]===void 0)continue;const D=M[V.id];for(const E in D)d(D[E].object),delete D[E];delete M[V.id]}}}function S(V){for(const H in i){const tt=i[H],X=V.isInstancedMesh===!0?V.id:0,M=tt[X];if(M!==void 0){for(const D in M){const E=M[D];for(const k in E)d(E[k].object),delete E[k];delete M[D]}delete tt[X],Object.keys(tt).length===0&&delete i[H]}}}function P(){F(),r=!0,o!==s&&(o=s,c(o.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:F,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function Hx(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Gx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(z){return!(z!==Gi&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(z){const S=z===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==wi&&z!==es&&!S&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(ye("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:R}}function Vx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Fs,a=new Re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||o&&!p)o?d(null):c();else{const b=o?0:i,T=b*4;let y=m.clippingState||null;l.value=y,y=d(g,u,T,f);for(let w=0;w!==T;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==_;++T,y+=4)r.copy(h[T]).applyMatrix4(b,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}const Xo=4,$x=6,Wx=20,Xx=256,yr=new Vl,mf=new Zt;let Cc=null,Rc=0,Lc=0,Pc=!1;const qx=new j,Ys=new j;class gf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=qx}=o;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Rc,Lc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lo||t.mapping===Qo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:Kn,format:Gi,colorSpace:yl,depthBuffer:!1},s=vf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(t,e,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Yx(o)),this._blurMaterial=Zx(o,t,e),this._ggxMaterial=Kx(o,t,e)}return s}_compileMaterial(t){const e=new ne(new dn,t);this._renderer.compile(e,yr)}_sceneToCubeUV(t,e,i,s,o){const l=new ai(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(mf),h.toneMapping=os,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ne(new Zn,new di({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,p=_.material;let m=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,m=!0):(p.color.copy(mf),m=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[T],o.y,o.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[T],o.z)):(l.up.set(0,c[T],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[T]));const w=this._cubeSize;Bo(s,y*w,T>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(_,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===lo||t.mapping===Qo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Bo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,yr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=i}_applyGGXFilter(t,e,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:g}=this,_=this._sizeLods[i],p=3*_*(i>g-Xo?i-g+Xo:0),m=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Bo(o,p,m,3*_,2*_),s.setRenderTarget(o),s.render(a,yr),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,Bo(t,p,m,3*_,2*_),s.setRenderTarget(t),s.render(a,yr)}_blur(t,e,i,s){const o=this._pingPongRenderTarget,r=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,o,e,i,r),this._blurPass(o,t,i,i,r)}_blurPass(t,e,i,s,o){const r=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=o,c.mipInt.value=this._lodMax-i;const d=this._sizeLods[s],h=3*d*(s>this._lodMax-Xo?s-this._lodMax+Xo:0),u=4*(this._cubeSize-d);Bo(e,h,u,3*d,2*d),r.setRenderTarget(e),r.render(l,yr)}}function Yx(n){const t=[],e=[];let i=n;const s=n-Xo+1+$x;for(let o=0;o<s;o++){const r=Math.pow(2,i);t.push(r);const a=1/(r-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,g=new Float32Array(f*u*h),_=new Float32Array(f*u*h);for(let m=0;m<h;m++){const b=m%3*2/3-1,T=m>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];g.set(y,f*u*m);for(let w=0;w<u;w++){const R=d[w*2]*2-1,z=d[w*2+1]*2-1;m===0?Ys.set(1,z,R):m===1?Ys.set(-R,1,-z):m===2?Ys.set(-R,z,1):m===3?Ys.set(-1,z,-R):m===4?Ys.set(-R,-1,z):Ys.set(R,z,-1),Ys.toArray(_,(m*u+w)*f)}}const p=new dn;p.setAttribute("position",new Yn(g,f)),p.setAttribute("outputDirection",new Yn(_,f)),e.push(new ne(p,null)),i>Xo&&i--}return{lodMeshes:e,sizeLods:t}}function vf(n,t,e){const i=new Hn(n,t,e);return i.texture.mapping=Fl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Kx(n,t,e){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$l(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Zx(n,t,e){return new Mn({name:"SphericalGaussianBlur",defines:{SAMPLES:Wx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:$l(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function _f(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function xf(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function $l(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class R0 extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new M0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),o=new Mn({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:ss});o.uniforms.tEquirect.value=e;const r=new ne(s,o),a=e.minFilter;return e.minFilter===io&&(e.minFilter=In),new Y1(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}function jx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):o(u)}function o(u){if(u&&u.isTexture){const f=u.mapping;if(f===Ql||f===tc)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new R0(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const f=u.mapping,g=f===Ql||f===tc,_=f===lo||f===Qo;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new gf(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new gf(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function a(u,f){return f===Ql?u.mapping=lo:f===tc&&(u.mapping=Qo),u}function l(u){let f=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Jx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Yo("WebGLRenderer: "+i+" extension not supported."),s}}}function Qx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)t.update(u[f],n.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,g=h.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const b=f.array;_=f.version;for(let T=0,y=b.length;T<y;T+=3){const w=b[T+0],R=b[T+1],z=b[T+2];u.push(w,R,R,z,z,w)}}else{const b=g.array;_=g.version;for(let T=0,y=b.length/3-1;T<y;T+=3){const w=T+0,R=T+1,z=T+2;u.push(w,R,R,z,z,w)}}const p=new(g.count>=65535?g0:m0)(u,1);p.version=_;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function t2(n,t,e){let i;function s(h){i=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,o,h*r),e.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,o,h*r,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,h,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function e2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:Xe("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n2(n,t,e){const i=new WeakMap,s=new on;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let P=function(){z.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*w*4*h),z=new f0(R,y,w,h);z.type=es,z.needsUpdate=!0;const S=T*4;for(let F=0;F<h;F++){const V=p[F],H=m[F],tt=b[F],X=y*w*4*F;for(let M=0;M<V.count;M++){const D=M*S;f===!0&&(s.fromBufferAttribute(V,M),R[X+D+0]=s.x,R[X+D+1]=s.y,R[X+D+2]=s.z,R[X+D+3]=0),g===!0&&(s.fromBufferAttribute(H,M),R[X+D+4]=s.x,R[X+D+5]=s.y,R[X+D+6]=s.z,R[X+D+7]=0),_===!0&&(s.fromBufferAttribute(tt,M),R[X+D+8]=s.x,R[X+D+9]=s.y,R[X+D+10]=s.z,R[X+D+11]=tt.itemSize===4?s.w:1)}}u={count:h,texture:z,size:new de(y,w)},i.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function i2(n,t,e,i,s){let o=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==d&&(f.update(),o.set(f,d))}return u}function a(){o=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:a}}const s2={[Iu]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Ol]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function o2(n,t,e,i,s,o){const r=new Hn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new dn;c.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ze([0,2,0,0,2,0],2));const d=new S0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ne(c,d),u=new Vl(-1,1,1,-1,0,1);let f=null,g=null,_=!1,p,m=null,b=[],T=!1;this.setSize=function(y,w){r.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let R=0;R<b.length;R++){const z=b[R];z.setSize&&z.setSize(y,w)}},this.setEffects=function(y){b=y,T=b.length>0&&b[0].isRenderPass===!0;const w=r.width,R=r.height;b.length>0&&a===null&&(a=new Hn(w,R,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(w,R,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));for(let z=0;z<b.length;z++){const S=b[z];S.setSize&&S.setSize(w,R)}},this.begin=function(y,w){if(_||y.toneMapping===os&&b.length===0)return!1;if(m=w,w!==null){const R=w.width,z=w.height;(r.width!==R||r.height!==z)&&this.setSize(R,z)}return T===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=os,!0},this.hasRenderPass=function(){return T},this.end=function(y,w){y.toneMapping=p,_=!0;let R=r,z=a;for(let S=0;S<b.length;S++){const P=b[S];P.enabled!==!1&&(P.render(y,z,R,w),P.needsSwap!==!1&&(R=z,z=z===a?l:a))}if(f!==y.outputColorSpace||g!==y.toneMapping){f=y.outputColorSpace,g=y.toneMapping,d.defines={},He.getTransfer(f)===Je&&(d.defines.SRGB_TRANSFER="");const S=s2[g];S&&(d.defines[S]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(m),y.render(h,u),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const L0=new zn,ou=new ta(1,1),P0=new f0,D0=new u1,I0=new M0,yf=[],Mf=[],bf=new Float32Array(16),wf=new Float32Array(9),Sf=new Float32Array(4);function rr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=yf[s];if(o===void 0&&(o=new Float32Array(s),yf[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function An(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wl(n,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function l2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function c2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function d2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,i))return;Sf.set(i),n.uniformMatrix2fv(this.addr,!1,Sf),Cn(e,i)}}function u2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),Cn(e,i)}}function h2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(An(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,i))return;bf.set(i),n.uniformMatrix4fv(this.addr,!1,bf),Cn(e,i)}}function f2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function m2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function g2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function v2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function x2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function y2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function M2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(ou.compareFunction=e.isReversedDepthBuffer()?Xu:Wu,o=ou):o=L0,e.setTexture2D(t||o,s)}function b2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||D0,s)}function w2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||I0,s)}function S2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||P0,s)}function E2(n){switch(n){case 5126:return r2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return d2;case 35675:return u2;case 35676:return h2;case 5124:case 35670:return f2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return _2;case 36295:return x2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return S2}}function T2(n,t){n.uniform1fv(this.addr,t)}function A2(n,t){const e=rr(t,this.size,2);n.uniform2fv(this.addr,e)}function C2(n,t){const e=rr(t,this.size,3);n.uniform3fv(this.addr,e)}function R2(n,t){const e=rr(t,this.size,4);n.uniform4fv(this.addr,e)}function L2(n,t){const e=rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P2(n,t){const e=rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D2(n,t){const e=rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I2(n,t){n.uniform1iv(this.addr,t)}function N2(n,t){n.uniform2iv(this.addr,t)}function U2(n,t){n.uniform3iv(this.addr,t)}function O2(n,t){n.uniform4iv(this.addr,t)}function F2(n,t){n.uniform1uiv(this.addr,t)}function k2(n,t){n.uniform2uiv(this.addr,t)}function B2(n,t){n.uniform3uiv(this.addr,t)}function z2(n,t){n.uniform4uiv(this.addr,t)}function H2(n,t,e){const i=this.cache,s=t.length,o=Wl(e,s);An(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=ou:r=L0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function G2(n,t,e){const i=this.cache,s=t.length,o=Wl(e,s);An(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||D0,o[r])}function V2(n,t,e){const i=this.cache,s=t.length,o=Wl(e,s);An(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||I0,o[r])}function $2(n,t,e){const i=this.cache,s=t.length,o=Wl(e,s);An(i,o)||(n.uniform1iv(this.addr,o),Cn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||P0,o[r])}function W2(n){switch(n){case 5126:return T2;case 35664:return A2;case 35665:return C2;case 35666:return R2;case 35674:return L2;case 35675:return P2;case 35676:return D2;case 5124:case 35670:return I2;case 35667:case 35671:return N2;case 35668:case 35672:return U2;case 35669:case 35673:return O2;case 5125:return F2;case 36294:return k2;case 36295:return B2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return $2}}class X2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E2(e.type)}}class q2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W2(e.type)}}class Y2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function Ef(n,t){n.seq.push(t),n.map[t.id]=t}function K2(n,t,e){const i=n.name,s=i.length;for(Dc.lastIndex=0;;){const o=Dc.exec(i),r=Dc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Ef(e,c===void 0?new X2(a,n,t):new q2(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Y2(a),Ef(e,h)),e=h}}}class fl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);K2(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Tf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Z2=37297;let j2=0;function J2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Af=new Re;function Q2(n){He._getMatrix(Af,He.workingColorSpace,n);const t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(He.getTransfer(n)){case Ml:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+J2(n.getShaderSource(t),a)}else return o}function ty(n,t){const e=Q2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const ey={[Iu]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[Ol]:"ACESFilmic",[Fu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function ny(n,t){const e=ey[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new j;function iy(){He.getLuminanceCoefficients(Va);const n=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function oy(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ry(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ir(n){return n!==""}function Rf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(ay,cy)}const ly=new Map;function cy(n,t){let e=Ue[t];if(e===void 0){const i=ly.get(t);if(i!==void 0)e=Ue[i],ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ru(e)}const dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(dy,uy)}function uy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Df(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}const hy={[kr]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function fy(n){return hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const py={[lo]:"ENVMAP_TYPE_CUBE",[Qo]:"ENVMAP_TYPE_CUBE",[Fl]:"ENVMAP_TYPE_CUBE_UV"};function my(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":py[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const gy={[Qo]:"ENVMAP_MODE_REFRACTION"};function vy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _y={[n0]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Rg]:"ENVMAP_BLENDING_ADD"};function xy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_y[n.combine]||"ENVMAP_BLENDING_NONE"}function yy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function My(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=fy(e),c=my(e),d=vy(e),h=xy(e),u=yy(e),f=sy(e),g=oy(o),_=s.createProgram();let p,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ir).join(`
`),m.length>0&&(m+=`
`)):(p=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),m=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?Ue.tonemapping_pars_fragment:"",e.toneMapping!==os?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),r=ru(r),r=Rf(r,e),r=Lf(r,e),a=ru(a),a=Rf(a,e),a=Lf(a,e),r=Pf(r),a=Pf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=b+p+r,y=b+m+a,w=Tf(s,s.VERTEX_SHADER,T),R=Tf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function z(V){if(n.debug.checkShaderErrors){const H=s.getProgramInfoLog(_)||"",tt=s.getShaderInfoLog(w)||"",X=s.getShaderInfoLog(R)||"",M=H.trim(),D=tt.trim(),E=X.trim();let k=!0,x=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,R);else{const L=Cf(s,w,"vertex"),C=Cf(s,R,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+M+`
`+L+`
`+C)}else M!==""?ye("WebGLProgram: Program Info Log:",M):(D===""||E==="")&&(x=!1);x&&(V.diagnostics={runnable:k,programLog:M,vertexShader:{log:D,prefix:p},fragmentShader:{log:E,prefix:m}})}s.deleteShader(w),s.deleteShader(R),S=new fl(s,_),P=ry(s,_)}let S;this.getUniforms=function(){return S===void 0&&z(this),S};let P;this.getAttributes=function(){return P===void 0&&z(this),P};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,Z2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}let by=0;class wy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Sy(t),e.set(t,i)),i}}class Sy{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}}function Ey(n){return n===co||n===_l||n===xl}function Ty(n,t,e,i,s,o){const r=new Ku,a=new wy,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function _(S,P,F,V,H,tt){const X=V.fog,M=H.geometry,D=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?V.environment:null,E=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,k=t.get(S.envMap||D,E),x=k&&k.mapping===Fl?k.image.height:null,L=f[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&ye("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const C=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,B=C!==void 0?C.length:0;let Y=0;M.morphAttributes.position!==void 0&&(Y=1),M.morphAttributes.normal!==void 0&&(Y=2),M.morphAttributes.color!==void 0&&(Y=3);let K,at,xt,W;if(L){const Ye=li[L];K=Ye.vertexShader,at=Ye.fragmentShader}else{K=S.vertexShader,at=S.fragmentShader;const Ye=a.getVertexShaderStage(S),Ge=a.getFragmentShaderStage(S);a.update(S,Ye,Ge),xt=Ye.id,W=Ge.id}const Q=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Pt=H.isInstancedMesh===!0,ct=H.isBatchedMesh===!0,zt=!!S.map,ie=!!S.matcap,fe=!!k,Me=!!S.aoMap,Oe=!!S.lightMap,Ee=!!S.bumpMap&&S.wireframe===!1,We=!!S.normalMap,un=!!S.displacementMap,fn=!!S.emissiveMap,Ce=!!S.metalnessMap,Qe=!!S.roughnessMap,it=S.anisotropy>0,pn=S.clearcoat>0,ke=S.dispersion>0,G=S.retroreflectivity>0,A=S.iridescence>0,ot=S.sheen>0,rt=S.transmission>0,_t=it&&!!S.anisotropyMap,Ct=pn&&!!S.clearcoatMap,Ut=pn&&!!S.clearcoatNormalMap,yt=pn&&!!S.clearcoatRoughnessMap,bt=A&&!!S.iridescenceMap,kt=A&&!!S.iridescenceThicknessMap,Xt=ot&&!!S.sheenColorMap,Gt=ot&&!!S.sheenRoughnessMap,It=!!S.specularMap,ce=!!S.specularColorMap,ue=!!S.specularIntensityMap,ge=rt&&!!S.transmissionMap,nt=rt&&!!S.thicknessMap,Bt=!!S.gradientMap,vt=!!S.alphaMap,Nt=S.alphaTest>0,$t=!!S.alphaHash,wt=!!S.extensions;let oe=os;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(oe=n.toneMapping);const re={shaderID:L,shaderType:S.type,shaderName:S.name,vertexShader:K,fragmentShader:at,defines:S.defines,customVertexShaderID:xt,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:ct,batchingColor:ct&&H._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&H.instanceColor!==null,instancingMorph:Pt&&H.morphTexture!==null,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:zt,matcap:ie,envMap:fe,envMapMode:fe&&k.mapping,envMapCubeUVHeight:x,aoMap:Me,lightMap:Oe,bumpMap:Ee,normalMap:We,displacementMap:un,emissiveMap:fn,normalMapObjectSpace:We&&S.normalMapType===Dg,normalMapTangentSpace:We&&S.normalMapType===eu,packedNormalMap:We&&S.normalMapType===eu&&Ey(S.normalMap.format),metalnessMap:Ce,roughnessMap:Qe,anisotropy:it,anisotropyMap:_t,clearcoat:pn,clearcoatMap:Ct,clearcoatNormalMap:Ut,clearcoatRoughnessMap:yt,dispersion:ke,retroreflection:G,iridescence:A,iridescenceMap:bt,iridescenceThicknessMap:kt,sheen:ot,sheenColorMap:Xt,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:ce,specularIntensityMap:ue,transmission:rt,transmissionMap:ge,thicknessMap:nt,gradientMap:Bt,opaque:S.transparent===!1&&S.blending===Br&&S.alphaToCoverage===!1,alphaMap:vt,alphaTest:Nt,alphaHash:$t,combine:S.combine,mapUv:zt&&g(S.map.channel),aoMapUv:Me&&g(S.aoMap.channel),lightMapUv:Oe&&g(S.lightMap.channel),bumpMapUv:Ee&&g(S.bumpMap.channel),normalMapUv:We&&g(S.normalMap.channel),displacementMapUv:un&&g(S.displacementMap.channel),emissiveMapUv:fn&&g(S.emissiveMap.channel),metalnessMapUv:Ce&&g(S.metalnessMap.channel),roughnessMapUv:Qe&&g(S.roughnessMap.channel),anisotropyMapUv:_t&&g(S.anisotropyMap.channel),clearcoatMapUv:Ct&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&g(S.sheenRoughnessMap.channel),specularMapUv:It&&g(S.specularMap.channel),specularColorMapUv:ce&&g(S.specularColorMap.channel),specularIntensityMapUv:ue&&g(S.specularIntensityMap.channel),transmissionMapUv:ge&&g(S.transmissionMap.channel),thicknessMapUv:nt&&g(S.thicknessMap.channel),alphaMapUv:vt&&g(S.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(We||it),vertexNormals:!!M.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!M.attributes.uv&&(zt||vt),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||M.attributes.normal===void 0&&We===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Tt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Y,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:tt.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:zt&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:fn&&S.emissiveMap.isVideoTexture===!0&&He.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===qn,flipSided:S.side===ci,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function p(S){const P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)P.push(F),P.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(m(P,S),b(P,S),P.push(n.outputColorSpace)),P.push(S.customProgramCacheKey),P.join()}function m(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapCubeUVHeight),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.morphAttributeCount),S.push(P.numSunLights),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numSunLightShadows),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbes),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function b(S,P){r.disableAll(),P.instancing&&r.enable(0),P.instancingColor&&r.enable(1),P.instancingMorph&&r.enable(2),P.matcap&&r.enable(3),P.envMap&&r.enable(4),P.normalMapObjectSpace&&r.enable(5),P.normalMapTangentSpace&&r.enable(6),P.clearcoat&&r.enable(7),P.iridescence&&r.enable(8),P.alphaTest&&r.enable(9),P.vertexColors&&r.enable(10),P.vertexAlphas&&r.enable(11),P.vertexUv1s&&r.enable(12),P.vertexUv2s&&r.enable(13),P.vertexUv3s&&r.enable(14),P.vertexTangents&&r.enable(15),P.anisotropy&&r.enable(16),P.alphaHash&&r.enable(17),P.batching&&r.enable(18),P.dispersion&&r.enable(19),P.retroreflection&&r.enable(24),P.batchingColor&&r.enable(20),P.gradientMap&&r.enable(21),P.packedNormalMap&&r.enable(22),P.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),P.fog&&r.enable(0),P.useFog&&r.enable(1),P.flatShading&&r.enable(2),P.logarithmicDepthBuffer&&r.enable(3),P.reversedDepthBuffer&&r.enable(4),P.skinning&&r.enable(5),P.morphTargets&&r.enable(6),P.morphNormals&&r.enable(7),P.morphColors&&r.enable(8),P.premultipliedAlpha&&r.enable(9),P.shadowMapEnabled&&r.enable(10),P.doubleSided&&r.enable(11),P.flipSided&&r.enable(12),P.useDepthPacking&&r.enable(13),P.dithering&&r.enable(14),P.transmission&&r.enable(15),P.sheen&&r.enable(16),P.opaque&&r.enable(17),P.pointsUvs&&r.enable(18),P.decodeVideoTexture&&r.enable(19),P.decodeVideoTextureEmissive&&r.enable(20),P.alphaToCoverage&&r.enable(21),P.numLightProbeGrids>0&&r.enable(22),P.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function T(S){const P=f[S.type];let F;if(P){const V=li[P];F=uo.clone(V.uniforms)}else F=S.uniforms;return F}function y(S,P){let F=d.get(P);return F!==void 0?++F.usedTimes:(F=new My(n,P,S,s),c.push(F),d.set(P,F)),F}function w(S){if(--S.usedTimes===0){const P=c.indexOf(S);c[P]=c[c.length-1],c.pop(),d.delete(S.cacheKey),S.destroy()}}function R(S){a.remove(S)}function z(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:y,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:z}}function Ay(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Cy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function If(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,_,p,m){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=r(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=p,b.group=m),t++,b}function l(u,f,g,_,p,m,b){b.reversedDepth===!0&&(p=-p);const T=a(u,f,g,_,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,f,g,_,p,m){const b=a(u,f,g,_,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function d(u,f){e.length>1&&e.sort(u||Cy),i.length>1&&i.sort(f||If),s.length>1&&s.sort(f||If)}function h(){for(let u=t,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:h,sort:d}}function Ry(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Nf,n.set(i,[r])):s>=o.length?(r=new Nf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ly(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Zt};break;case"SpotLight":e={position:new j,direction:new j,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function Py(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Dy=0;function Iy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ny(n){const t=new Ly,e=Py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);const s=new j,o=new nn,r=new nn;function a(c){let d=0,h=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,T=0,y=0,w=0,R=0,z=0,S=0,P=0,F=0;c.sort(Iy);for(let H=0,tt=c.length;H<tt;H++){const X=c[H],M=X.color,D=X.intensity,E=X.distance;let k=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===co?k=X.shadow.map.texture:k=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)d+=M.r*D,h+=M.g*D,u+=M.b*D;else if(X.isLightProbe){for(let x=0;x<9;x++)i.probe[x].addScaledVector(X.sh.coefficients[x],D);F++}else if(X.isSunLight){const x=t.get(X);if(x.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const L=X.shadow,C=e.get(X);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[g]=C,i.sunShadowMap[g]=k;const B=L.getViewportCount();for(let Y=0;Y<B;Y++)i.sunShadowMatrix[_+Y]=L.getMatrix(Y),i.sunShadowCascade[_+Y]=L._cascadeData[Y];_+=B,g++}i.sun[f]=x,f++}else if(X.isDirectionalLight){const x=t.get(X);if(x.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const L=X.shadow,C=e.get(X);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,i.directionalShadow[p]=C,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=X.shadow.matrix,w++}i.directional[p]=x,p++}else if(X.isSpotLight){const x=t.get(X);x.position.setFromMatrixPosition(X.matrixWorld),x.color.copy(M).multiplyScalar(D),x.distance=E,x.coneCos=Math.cos(X.angle),x.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),x.decay=X.decay,i.spot[b]=x;const L=X.shadow;if(X.map&&(i.spotLightMap[S]=X.map,S++,L.updateMatrices(X),X.castShadow&&P++),i.spotLightMatrix[b]=L.matrix,X.castShadow){const C=e.get(X);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,i.spotShadow[b]=C,i.spotShadowMap[b]=k,z++}b++}else if(X.isRectAreaLight){const x=t.get(X);x.color.copy(M).multiplyScalar(D),x.halfWidth.set(X.width*.5,0,0),x.halfHeight.set(0,X.height*.5,0),i.rectArea[T]=x,T++}else if(X.isPointLight){const x=t.get(X);if(x.color.copy(X.color).multiplyScalar(X.intensity),x.distance=X.distance,x.decay=X.decay,X.castShadow){const L=X.shadow,C=e.get(X);C.shadowIntensity=L.intensity,C.shadowBias=L.bias,C.shadowNormalBias=L.normalBias,C.shadowRadius=L.radius,C.shadowMapSize=L.mapSize,C.shadowCameraNear=L.camera.near,C.shadowCameraFar=L.camera.far,i.pointShadow[m]=C,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=X.shadow.matrix,R++}i.point[m]=x,m++}else if(X.isHemisphereLight){const x=t.get(X);x.skyColor.copy(X.color).multiplyScalar(D),x.groundColor.copy(X.groundColor).multiplyScalar(D),i.hemi[y]=x,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Kt.LTC_FLOAT_1,i.rectAreaLTC2=Kt.LTC_FLOAT_2):(i.rectAreaLTC1=Kt.LTC_HALF_1,i.rectAreaLTC2=Kt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const V=i.hash;(V.sunLength!==f||V.directionalLength!==p||V.pointLength!==m||V.spotLength!==b||V.rectAreaLength!==T||V.hemiLength!==y||V.numSunShadows!==g||V.numDirectionalShadows!==w||V.numPointShadows!==R||V.numSpotShadows!==z||V.numSpotMaps!==S||V.numLightProbes!==F)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=z,i.spotShadowMap.length=z,i.spotLightMatrix.length=z+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=F,V.sunLength=f,V.directionalLength=p,V.pointLength=m,V.spotLength=b,V.rectAreaLength=T,V.hemiLength=y,V.numSunShadows=g,V.numDirectionalShadows=w,V.numPointShadows=R,V.numSpotShadows=z,V.numSpotMaps=S,V.numLightProbes=F,i.version=Dy++)}function l(c,d){let h=0,u=0,f=0,g=0,_=0,p=0;const m=d.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){const y=c[b];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Uf(n){const t=new Ny(n),e=[],i=[],s=[];function o(u){h.camera=u,e.length=0,i.length=0,s.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:r,pushShadow:a,pushLightProbeGrid:l}}function Uy(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Uf(n),t.set(s,[a])):o>=r.length?(a=new Uf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`,ky=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],By=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Of=new nn,Mr=new j,Ic=new j;function zy(n,t,e){let i=new Zu;const s=new de,o=new de,r=new on,a=new F1,l=new k1,c={},d=e.maxTextureSize,h={[ao]:ci,[ci]:ao,[qn]:qn},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Oy,fragmentShader:Fy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new dn;g.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ne(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let m=this.type;this.render=function(R,z,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===cg&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);const P=n.getRenderTarget(),F=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),H=n.state;H.setBlending(ss),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const tt=m!==this.type;tt&&z.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(M=>M.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,M=R.length;X<M;X++){const D=R[X],E=D.shadow;if(E===void 0){ye("WebGLShadowMap:",D,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);const k=E.getFrameExtents();s.multiply(k),o.copy(E.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/k.x),s.x=o.x*k.x,E.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/k.y),s.y=o.y*k.y,E.mapSize.y=o.y));const x=n.state.buffers.depth.getReversed();if(E.camera._reversedDepth=x,E.map===null||tt===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Dr){if(D.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Hn(s.x,s.y,{format:co,type:Kn,minFilter:In,magFilter:In,generateMipmaps:!1}),E.map.texture.name=D.name+".shadowMap",E.map.depthTexture=new ta(s.x,s.y,es),E.map.depthTexture.name=D.name+".shadowMapDepth",E.map.depthTexture.format=Es,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Bn,E.map.depthTexture.magFilter=Bn}else D.isPointLight?(E.map=new R0(s.x),E.map.depthTexture=new D1(s.x,rs)):(E.map=new Hn(s.x,s.y),E.map.depthTexture=new ta(s.x,s.y,rs)),E.map.depthTexture.name=D.name+".shadowMap",E.map.depthTexture.format=Es,this.type===kr?(E.map.depthTexture.compareFunction=x?Xu:Wu,E.map.depthTexture.minFilter=In,E.map.depthTexture.magFilter=In):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=Bn,E.map.depthTexture.magFilter=Bn);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==s.x||E.map.height!==s.y)&&E.map.setSize(s.x,s.y);const L=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();D.isPointLight!==!0&&E.updateMatrices(D,S);for(let C=0;C<L;C++){const B=E.getCamera(C);if(D.isPointLight){const Y=E.camera,K=E.matrix,at=D.distance||Y.far;at!==Y.far&&(Y.far=at,Y.updateProjectionMatrix()),Mr.setFromMatrixPosition(D.matrixWorld),Y.position.copy(Mr),Ic.copy(Y.position),Ic.add(ky[C]),Y.up.copy(By[C]),Y.lookAt(Ic),Y.updateMatrixWorld(),K.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Of.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),E._frustum.setFromProjectionMatrix(Of,Y.coordinateSystem,Y.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)n.setRenderTarget(E.map,C),n.clear();else{C===0&&(n.setRenderTarget(E.map),n.clear());const Y=E.getViewport(C);r.set(o.x*Y.x,o.y*Y.y,o.x*Y.z,o.y*Y.w),H.viewport(r)}i=E.getFrustum(C),y(z,S,B,D,this.type)}E.isPointLightShadow!==!0&&this.type===Dr&&b(E,S),E.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(P,F,V)};function b(R,z){const S=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Hn(s.x,s.y,{format:co,type:Kn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(z,null,S,u,_,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(z,null,S,f,_,null)}function T(R,z,S,P){let F=null;const V=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)F=V;else if(F=S.isPointLight===!0?l:a,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const H=F.uuid,tt=z.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let M=X[tt];M===void 0&&(M=F.clone(),X[tt]=M,z.addEventListener("dispose",w)),F=M}if(F.visible=z.visible,F.wireframe=z.wireframe,P===Dr?F.side=z.shadowSide!==null?z.shadowSide:z.side:F.side=z.shadowSide!==null?z.shadowSide:h[z.side],F.alphaMap=z.alphaMap,F.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,F.map=z.map,F.clipShadows=z.clipShadows,F.clippingPlanes=z.clippingPlanes,F.clipIntersection=z.clipIntersection,F.displacementMap=z.displacementMap,F.displacementScale=z.displacementScale,F.displacementBias=z.displacementBias,F.wireframeLinewidth=z.wireframeLinewidth,F.linewidth=z.linewidth,S.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const H=n.properties.get(F);H.light=S}return F}function y(R,z,S,P,F){if(R.visible===!1)return;if(R.layers.test(z.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===Dr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);const tt=t.update(R),X=R.material;if(Array.isArray(X)){const M=tt.groups;for(let D=0,E=M.length;D<E;D++){const k=M[D],x=X[k.materialIndex];if(x&&x.visible){const L=T(R,x,P,F);R.onBeforeShadow(n,R,z,S,tt,L,k),n.renderBufferDirect(S,null,tt,L,R,k),R.onAfterShadow(n,R,z,S,tt,L,k)}}}else if(X.visible){const M=T(R,X,P,F);R.onBeforeShadow(n,R,z,S,tt,M,null),n.renderBufferDirect(S,null,tt,M,R,null),R.onAfterShadow(n,R,z,S,tt,M,null)}}const H=R.children;for(let tt=0,X=H.length;tt<X;tt++)y(H[tt],z,S,P,F)}function w(R){R.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],F=R.target.uuid;F in P&&(P[F].dispose(),delete P[F])}}}function Hy(n,t){function e(){let nt=!1;const Bt=new on;let vt=null;const Nt=new on(0,0,0,0);return{setMask:function($t){vt!==$t&&!nt&&(n.colorMask($t,$t,$t,$t),vt=$t)},setLocked:function($t){nt=$t},setClear:function($t,wt,oe,re,Ye){Ye===!0&&($t*=re,wt*=re,oe*=re),Bt.set($t,wt,oe,re),Nt.equals(Bt)===!1&&(n.clearColor($t,wt,oe,re),Nt.copy(Bt))},reset:function(){nt=!1,vt=null,Nt.set(-1,0,0,0)}}}function i(){let nt=!1,Bt=!1,vt=null,Nt=null,$t=null;return{setReversed:function(wt){if(Bt!==wt){const oe=t.get("EXT_clip_control");wt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Bt=wt;const re=$t;$t=null,this.setClear(re)}},getReversed:function(){return Bt},setTest:function(wt){wt?Q(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(wt){vt!==wt&&!nt&&(n.depthMask(wt),vt=wt)},setFunc:function(wt){if(Bt&&(wt=Vg[wt]),Nt!==wt){switch(wt){case vd:n.depthFunc(n.NEVER);break;case _d:n.depthFunc(n.ALWAYS);break;case xd:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case yd:n.depthFunc(n.EQUAL);break;case Md:n.depthFunc(n.GEQUAL);break;case bd:n.depthFunc(n.GREATER);break;case wd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=wt}},setLocked:function(wt){nt=wt},setClear:function(wt){$t!==wt&&($t=wt,Bt&&(wt=1-wt),n.clearDepth(wt))},reset:function(){nt=!1,vt=null,Nt=null,$t=null,Bt=!1}}}function s(){let nt=!1,Bt=null,vt=null,Nt=null,$t=null,wt=null,oe=null,re=null,Ye=null;return{setTest:function(Ge){nt||(Ge?Q(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(Ge){Bt!==Ge&&!nt&&(n.stencilMask(Ge),Bt=Ge)},setFunc:function(Ge,bn,Rn){(vt!==Ge||Nt!==bn||$t!==Rn)&&(n.stencilFunc(Ge,bn,Rn),vt=Ge,Nt=bn,$t=Rn)},setOp:function(Ge,bn,Rn){(wt!==Ge||oe!==bn||re!==Rn)&&(n.stencilOp(Ge,bn,Rn),wt=Ge,oe=bn,re=Rn)},setLocked:function(Ge){nt=Ge},setClear:function(Ge){Ye!==Ge&&(n.clearStencil(Ge),Ye=Ge)},reset:function(){nt=!1,Bt=null,vt=null,Nt=null,$t=null,wt=null,oe=null,re=null,Ye=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,y=null,w=null,R=null,z=null,S=new Zt(0,0,0),P=0,F=!1,V=null,H=null,tt=null,X=null,M=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,k=0;const x=n.getParameter(n.VERSION);x.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(x)[1]),E=k>=1):x.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),E=k>=2);let L=null,C={};const B=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),K=new on().fromArray(B),at=new on().fromArray(Y);function xt(nt,Bt,vt,Nt){const $t=new Uint8Array(4),wt=n.createTexture();n.bindTexture(nt,wt),n.texParameteri(nt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(nt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let oe=0;oe<vt;oe++)nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?n.texImage3D(Bt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(Bt+oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return wt}const W={};W[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(Yr),Ee(!1),We(Ch),Q(n.CULL_FACE),Me(ss);function Q(nt){d[nt]!==!0&&(n.enable(nt),d[nt]=!0)}function Tt(nt){d[nt]!==!1&&(n.disable(nt),d[nt]=!1)}function Pt(nt,Bt){return u[nt]!==Bt?(n.bindFramebuffer(nt,Bt),u[nt]=Bt,nt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Bt),nt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Bt),!0):!1}function ct(nt,Bt){let vt=g,Nt=!1;if(nt){vt=f.get(Bt),vt===void 0&&(vt=[],f.set(Bt,vt));const $t=nt.textures;if(vt.length!==$t.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,oe=$t.length;wt<oe;wt++)vt[wt]=n.COLOR_ATTACHMENT0+wt;vt.length=$t.length,Nt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(vt)}function zt(nt){return _!==nt?(n.useProgram(nt),_=nt,!0):!1}const ie={[Wo]:n.FUNC_ADD,[ug]:n.FUNC_SUBTRACT,[hg]:n.FUNC_REVERSE_SUBTRACT};ie[fg]=n.MIN,ie[pg]=n.MAX;const fe={[mg]:n.ZERO,[gg]:n.ONE,[vg]:n.SRC_COLOR,[t0]:n.SRC_ALPHA,[wg]:n.SRC_ALPHA_SATURATE,[Mg]:n.DST_COLOR,[xg]:n.DST_ALPHA,[_g]:n.ONE_MINUS_SRC_COLOR,[e0]:n.ONE_MINUS_SRC_ALPHA,[bg]:n.ONE_MINUS_DST_COLOR,[yg]:n.ONE_MINUS_DST_ALPHA,[Sg]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Tg]:n.CONSTANT_ALPHA,[Ag]:n.ONE_MINUS_CONSTANT_ALPHA};function Me(nt,Bt,vt,Nt,$t,wt,oe,re,Ye,Ge){if(nt===ss){p===!0&&(Tt(n.BLEND),p=!1);return}if(p===!1&&(Q(n.BLEND),p=!0),nt!==dg){if(nt!==m||Ge!==F){if((b!==Wo||w!==Wo)&&(n.blendEquation(n.FUNC_ADD),b=Wo,w=Wo),Ge)switch(nt){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",nt);break}else switch(nt){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",nt);break}T=null,y=null,R=null,z=null,S.set(0,0,0),P=0,m=nt,F=Ge}return}$t=$t||Bt,wt=wt||vt,oe=oe||Nt,(Bt!==b||$t!==w)&&(n.blendEquationSeparate(ie[Bt],ie[$t]),b=Bt,w=$t),(vt!==T||Nt!==y||wt!==R||oe!==z)&&(n.blendFuncSeparate(fe[vt],fe[Nt],fe[wt],fe[oe]),T=vt,y=Nt,R=wt,z=oe),(re.equals(S)===!1||Ye!==P)&&(n.blendColor(re.r,re.g,re.b,Ye),S.copy(re),P=Ye),m=nt,F=!1}function Oe(nt,Bt){nt.side===qn?Tt(n.CULL_FACE):Q(n.CULL_FACE);let vt=nt.side===ci;Bt&&(vt=!vt),Ee(vt),nt.blending===Br&&nt.transparent===!1?Me(ss):Me(nt.blending,nt.blendEquation,nt.blendSrc,nt.blendDst,nt.blendEquationAlpha,nt.blendSrcAlpha,nt.blendDstAlpha,nt.blendColor,nt.blendAlpha,nt.premultipliedAlpha),r.setFunc(nt.depthFunc),r.setTest(nt.depthTest),r.setMask(nt.depthWrite),o.setMask(nt.colorWrite);const Nt=nt.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(nt.stencilWriteMask),a.setFunc(nt.stencilFunc,nt.stencilRef,nt.stencilFuncMask),a.setOp(nt.stencilFail,nt.stencilZFail,nt.stencilZPass)),fn(nt.polygonOffset,nt.polygonOffsetFactor,nt.polygonOffsetUnits),nt.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(nt){V!==nt&&(nt?n.frontFace(n.CW):n.frontFace(n.CCW),V=nt)}function We(nt){nt!==ag?(Q(n.CULL_FACE),nt!==H&&(nt===Ch?n.cullFace(n.BACK):nt===lg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),H=nt}function un(nt){nt!==tt&&(E&&n.lineWidth(nt),tt=nt)}function fn(nt,Bt,vt){nt?(Q(n.POLYGON_OFFSET_FILL),(X!==Bt||M!==vt)&&(X=Bt,M=vt,r.getReversed()&&(Bt=-Bt),n.polygonOffset(Bt,vt))):Tt(n.POLYGON_OFFSET_FILL)}function Ce(nt){nt?Q(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Qe(nt){nt===void 0&&(nt=n.TEXTURE0+D-1),L!==nt&&(n.activeTexture(nt),L=nt)}function it(nt,Bt,vt){vt===void 0&&(L===null?vt=n.TEXTURE0+D-1:vt=L);let Nt=C[vt];Nt===void 0&&(Nt={type:void 0,texture:void 0},C[vt]=Nt),(Nt.type!==nt||Nt.texture!==Bt)&&(L!==vt&&(n.activeTexture(vt),L=vt),n.bindTexture(nt,Bt||W[nt]),Nt.type=nt,Nt.texture=Bt)}function pn(){const nt=C[L];nt!==void 0&&nt.type!==void 0&&(n.bindTexture(nt.type,null),nt.type=void 0,nt.texture=void 0)}function ke(){try{n.compressedTexImage2D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function A(){try{n.texSubImage2D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function ot(){try{n.texSubImage3D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function _t(){try{n.compressedTexSubImage3D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function Ct(){try{n.texStorage2D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function Ut(){try{n.texStorage3D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function yt(){try{n.texImage2D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function bt(){try{n.texImage3D(...arguments)}catch(nt){Xe("WebGLState:",nt)}}function kt(nt){return h[nt]!==void 0?h[nt]:n.getParameter(nt)}function Xt(nt,Bt){h[nt]!==Bt&&(n.pixelStorei(nt,Bt),h[nt]=Bt)}function Gt(nt){K.equals(nt)===!1&&(n.scissor(nt.x,nt.y,nt.z,nt.w),K.copy(nt))}function It(nt){at.equals(nt)===!1&&(n.viewport(nt.x,nt.y,nt.z,nt.w),at.copy(nt))}function ce(nt,Bt){let vt=c.get(Bt);vt===void 0&&(vt=new WeakMap,c.set(Bt,vt));let Nt=vt.get(nt);Nt===void 0&&(Nt=n.getUniformBlockIndex(Bt,nt.name),vt.set(nt,Nt))}function ue(nt,Bt){const Nt=c.get(Bt).get(nt);l.get(Bt)!==Nt&&(n.uniformBlockBinding(Bt,Nt,nt.__bindingPointIndex),l.set(Bt,Nt))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},L=null,C={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,T=null,y=null,w=null,R=null,z=null,S=new Zt(0,0,0),P=0,F=!1,V=null,H=null,tt=null,X=null,M=null,K.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:Tt,bindFramebuffer:Pt,drawBuffers:ct,useProgram:zt,setBlending:Me,setMaterial:Oe,setFlipSided:Ee,setCullFace:We,setLineWidth:un,setPolygonOffset:fn,setScissorTest:Ce,activeTexture:Qe,bindTexture:it,unbindTexture:pn,compressedTexImage2D:ke,compressedTexImage3D:G,texImage2D:yt,texImage3D:bt,pixelStorei:Xt,getParameter:kt,updateUBOMapping:ce,uniformBlockBinding:ue,texStorage2D:Ct,texStorage3D:Ut,texSubImage2D:A,texSubImage3D:ot,compressedTexSubImage2D:rt,compressedTexSubImage3D:_t,scissor:Gt,viewport:It,reset:ge}}function Gy(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,d=new WeakMap,h=new Set;let u;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(G,A){return g?new OffscreenCanvas(G,A):Jr("canvas")}function p(G,A,ot){let rt=1;const _t=ke(G);if((_t.width>ot||_t.height>ot)&&(rt=ot/Math.max(_t.width,_t.height)),rt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){const Ct=Math.floor(rt*_t.width),Ut=Math.floor(rt*_t.height);u===void 0&&(u=_(Ct,Ut));const yt=A?_(Ct,Ut):u;return yt.width=Ct,yt.height=Ut,yt.getContext("2d").drawImage(G,0,0,Ct,Ut),ye("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Ct+"x"+Ut+")."),yt}else return"data"in G&&ye("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),G;return G}function m(G){return G.generateMipmaps}function b(G){n.generateMipmap(G)}function T(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(G,A,ot,rt,_t,Ct=!1){if(G!==null){if(n[G]!==void 0)return n[G];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ut;rt&&(Ut=t.get("EXT_texture_norm16"),Ut||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=A;if(A===n.RED&&(ot===n.FLOAT&&(yt=n.R32F),ot===n.HALF_FLOAT&&(yt=n.R16F),ot===n.UNSIGNED_BYTE&&(yt=n.R8),ot===n.UNSIGNED_SHORT&&Ut&&(yt=Ut.R16_EXT),ot===n.SHORT&&Ut&&(yt=Ut.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ot===n.UNSIGNED_BYTE&&(yt=n.R8UI),ot===n.UNSIGNED_SHORT&&(yt=n.R16UI),ot===n.UNSIGNED_INT&&(yt=n.R32UI),ot===n.BYTE&&(yt=n.R8I),ot===n.SHORT&&(yt=n.R16I),ot===n.INT&&(yt=n.R32I)),A===n.RG&&(ot===n.FLOAT&&(yt=n.RG32F),ot===n.HALF_FLOAT&&(yt=n.RG16F),ot===n.UNSIGNED_BYTE&&(yt=n.RG8),ot===n.UNSIGNED_SHORT&&Ut&&(yt=Ut.RG16_EXT),ot===n.SHORT&&Ut&&(yt=Ut.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ot===n.UNSIGNED_BYTE&&(yt=n.RG8UI),ot===n.UNSIGNED_SHORT&&(yt=n.RG16UI),ot===n.UNSIGNED_INT&&(yt=n.RG32UI),ot===n.BYTE&&(yt=n.RG8I),ot===n.SHORT&&(yt=n.RG16I),ot===n.INT&&(yt=n.RG32I)),A===n.RGB_INTEGER&&(ot===n.UNSIGNED_BYTE&&(yt=n.RGB8UI),ot===n.UNSIGNED_SHORT&&(yt=n.RGB16UI),ot===n.UNSIGNED_INT&&(yt=n.RGB32UI),ot===n.BYTE&&(yt=n.RGB8I),ot===n.SHORT&&(yt=n.RGB16I),ot===n.INT&&(yt=n.RGB32I)),A===n.RGBA_INTEGER&&(ot===n.UNSIGNED_BYTE&&(yt=n.RGBA8UI),ot===n.UNSIGNED_SHORT&&(yt=n.RGBA16UI),ot===n.UNSIGNED_INT&&(yt=n.RGBA32UI),ot===n.BYTE&&(yt=n.RGBA8I),ot===n.SHORT&&(yt=n.RGBA16I),ot===n.INT&&(yt=n.RGBA32I)),A===n.RGB&&(ot===n.UNSIGNED_SHORT&&Ut&&(yt=Ut.RGB16_EXT),ot===n.SHORT&&Ut&&(yt=Ut.RGB16_SNORM_EXT),ot===n.UNSIGNED_INT_5_9_9_9_REV&&(yt=n.RGB9_E5),ot===n.UNSIGNED_INT_10F_11F_11F_REV&&(yt=n.R11F_G11F_B10F)),A===n.RGBA){const bt=Ct?Ml:He.getTransfer(_t);ot===n.FLOAT&&(yt=n.RGBA32F),ot===n.HALF_FLOAT&&(yt=n.RGBA16F),ot===n.UNSIGNED_BYTE&&(yt=bt===Je?n.SRGB8_ALPHA8:n.RGBA8),ot===n.UNSIGNED_SHORT&&Ut&&(yt=Ut.RGBA16_EXT),ot===n.SHORT&&Ut&&(yt=Ut.RGBA16_SNORM_EXT),ot===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),ot===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function w(G,A){let ot;return G?A===null||A===rs||A===Zr?ot=n.DEPTH24_STENCIL8:A===es?ot=n.DEPTH32F_STENCIL8:A===Kr&&(ot=n.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===Zr?ot=n.DEPTH_COMPONENT24:A===es?ot=n.DEPTH_COMPONENT32F:A===Kr&&(ot=n.DEPTH_COMPONENT16),ot}function R(G,A){return m(G)===!0||G.isFramebufferTexture&&G.minFilter!==Bn&&G.minFilter!==In?Math.log2(Math.max(A.width,A.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?A.mipmaps.length:1}function z(G){const A=G.target;A.removeEventListener("dispose",z),P(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&h.delete(A)}function S(G){const A=G.target;A.removeEventListener("dispose",S),V(A)}function P(G){const A=i.get(G);if(A.__webglInit===void 0)return;const ot=G.source,rt=f.get(ot);if(rt){const _t=rt[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&F(G),Object.keys(rt).length===0&&f.delete(ot)}i.remove(G)}function F(G){const A=i.get(G);n.deleteTexture(A.__webglTexture);const ot=G.source,rt=f.get(ot);delete rt[A.__cacheKey],r.memory.textures--}function V(G){const A=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let _t=0;_t<A.__webglFramebuffer[rt].length;_t++)n.deleteFramebuffer(A.__webglFramebuffer[rt][_t]);else n.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)n.deleteFramebuffer(A.__webglFramebuffer[rt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ot=G.textures;for(let rt=0,_t=ot.length;rt<_t;rt++){const Ct=i.get(ot[rt]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),r.memory.textures--),i.remove(ot[rt])}i.remove(G)}let H=0;function tt(){H=0}function X(){return H}function M(G){H=G}function D(){const G=H;return G>=s.maxTextures&&ye("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,G}function E(G){const A=[];return A.push(G.wrapS),A.push(G.wrapT),A.push(G.wrapR||0),A.push(G.magFilter),A.push(G.minFilter),A.push(G.anisotropy),A.push(G.internalFormat),A.push(G.format),A.push(G.type),A.push(G.generateMipmaps),A.push(G.premultiplyAlpha),A.push(G.flipY),A.push(G.unpackAlignment),A.push(G.colorSpace),A.join()}function k(G,A){const ot=i.get(G);if(G.isVideoTexture&&it(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&ot.__version!==G.version){const rt=G.image;if(rt===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(ot,G,A);return}}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture,n.TEXTURE0+A)}function x(G,A){const ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){Tt(ot,G,A);return}else G.isExternalTexture&&(ot.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ot.__webglTexture,n.TEXTURE0+A)}function L(G,A){const ot=i.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&ot.__version!==G.version){Tt(ot,G,A);return}e.bindTexture(n.TEXTURE_3D,ot.__webglTexture,n.TEXTURE0+A)}function C(G,A){const ot=i.get(G);if(G.isCubeDepthTexture!==!0&&G.version>0&&ot.__version!==G.version){Pt(ot,G,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture,n.TEXTURE0+A)}const B={[tr]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[Sd]:n.MIRRORED_REPEAT},Y={[Bn]:n.NEAREST,[Lg]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[io]:n.LINEAR_MIPMAP_LINEAR},K={[Ng]:n.NEVER,[Bg]:n.ALWAYS,[Ug]:n.LESS,[Wu]:n.LEQUAL,[Og]:n.EQUAL,[Xu]:n.GEQUAL,[Fg]:n.GREATER,[kg]:n.NOTEQUAL};function at(G,A){if(A.type===es&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===In||A.magFilter===ec||A.magFilter===pa||A.magFilter===io||A.minFilter===In||A.minFilter===ec||A.minFilter===pa||A.minFilter===io)&&ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,B[A.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,B[A.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,B[A.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Y[A.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bn||A.minFilter!==pa&&A.minFilter!==io||A.type===es&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const ot=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function xt(G,A){let ot=!1;G.__webglInit===void 0&&(G.__webglInit=!0,A.addEventListener("dispose",z));const rt=A.source;let _t=f.get(rt);_t===void 0&&(_t={},f.set(rt,_t));const Ct=E(A);if(Ct!==G.__cacheKey){_t[Ct]===void 0&&(_t[Ct]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ot=!0),_t[Ct].usedTimes++;const Ut=_t[G.__cacheKey];Ut!==void 0&&(_t[G.__cacheKey].usedTimes--,Ut.usedTimes===0&&F(A)),G.__cacheKey=Ct,G.__webglTexture=_t[Ct].texture}return ot}function W(G,A,ot){return Math.floor(Math.floor(G/ot)/A)}function Q(G,A,ot,rt){const Ct=G.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ot,rt,A.data);else{Ct.sort((Xt,Gt)=>Xt.start-Gt.start);let Ut=0;for(let Xt=1;Xt<Ct.length;Xt++){const Gt=Ct[Ut],It=Ct[Xt],ce=Gt.start+Gt.count,ue=W(It.start,A.width,4),ge=W(Gt.start,A.width,4);It.start<=ce+1&&ue===ge&&W(It.start+It.count-1,A.width,4)===ue?Gt.count=Math.max(Gt.count,It.start+It.count-Gt.start):(++Ut,Ct[Ut]=It)}Ct.length=Ut+1;const yt=e.getParameter(n.UNPACK_ROW_LENGTH),bt=e.getParameter(n.UNPACK_SKIP_PIXELS),kt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Xt=0,Gt=Ct.length;Xt<Gt;Xt++){const It=Ct[Xt],ce=Math.floor(It.start/4),ue=Math.ceil(It.count/4),ge=ce%A.width,nt=Math.floor(ce/A.width),Bt=ue,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,ge,nt,Bt,vt,ot,rt,A.data)}G.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,yt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt)}}function Tt(G,A,ot){let rt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=n.TEXTURE_3D);const _t=xt(G,A),Ct=A.source;e.bindTexture(rt,G.__webglTexture,n.TEXTURE0+ot);const Ut=i.get(Ct);if(Ct.version!==Ut.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+ot),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const vt=He.getPrimaries(He.workingColorSpace),Nt=A.colorSpace===ks?null:He.getPrimaries(A.colorSpace),$t=A.colorSpace===ks||vt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let bt=p(A.image,!1,s.maxTextureSize);bt=pn(A,bt);const kt=o.convert(A.format,A.colorSpace),Xt=o.convert(A.type);let Gt=y(A.internalFormat,kt,Xt,A.normalized,A.colorSpace,A.isVideoTexture);at(rt,A);let It;const ce=A.mipmaps,ue=A.isVideoTexture!==!0,ge=Ut.__version===void 0||_t===!0,nt=Ct.dataReady,Bt=R(A,bt);if(A.isDepthTexture)Gt=w(A.format===so,A.type),ge&&(ue?e.texStorage2D(n.TEXTURE_2D,1,Gt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,bt.width,bt.height,0,kt,Xt,null));else if(A.isDataTexture)if(ce.length>0){ue&&ge&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,ce[0].width,ce[0].height);for(let vt=0,Nt=ce.length;vt<Nt;vt++)It=ce[vt],ue?nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,kt,Xt,It.data):e.texImage2D(n.TEXTURE_2D,vt,Gt,It.width,It.height,0,kt,Xt,It.data);A.generateMipmaps=!1}else ue?(ge&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,bt.width,bt.height),nt&&Q(A,bt,kt,Xt)):e.texImage2D(n.TEXTURE_2D,0,Gt,bt.width,bt.height,0,kt,Xt,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Gt,ce[0].width,ce[0].height,bt.depth);for(let vt=0,Nt=ce.length;vt<Nt;vt++)if(It=ce[vt],A.format!==Gi)if(kt!==null)if(ue){if(nt)if(A.layerUpdates.size>0){const $t=pf(It.width,It.height,A.format,A.type);for(const wt of A.layerUpdates){const oe=It.data.subarray(wt*$t/It.data.BYTES_PER_ELEMENT,(wt+1)*$t/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,wt,It.width,It.height,1,kt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,bt.depth,kt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Gt,It.width,It.height,bt.depth,0,It.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,bt.depth,kt,Xt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Gt,It.width,It.height,bt.depth,0,kt,Xt,It.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ue&&ge&&e.texStorage2D(n.TEXTURE_2D,Bt,Gt,ce[0].width,ce[0].height);for(let vt=0,Nt=ce.length;vt<Nt;vt++)It=ce[vt],A.format!==Gi?kt!==null?ue?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,kt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Gt,It.width,It.height,0,It.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,It.width,It.height,kt,Xt,It.data):e.texImage2D(n.TEXTURE_2D,vt,Gt,It.width,It.height,0,kt,Xt,It.data)}else if(A.isDataArrayTexture)if(ue){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Bt,Gt,bt.width,bt.height,bt.depth),nt)if(A.layerUpdates.size>0){const vt=pf(bt.width,bt.height,A.format,A.type);for(const Nt of A.layerUpdates){const $t=bt.data.subarray(Nt*vt/bt.data.BYTES_PER_ELEMENT,(Nt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,bt.width,bt.height,1,kt,Xt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,kt,Xt,bt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,bt.width,bt.height,bt.depth,0,kt,Xt,bt.data);else if(A.isData3DTexture)ue?(ge&&e.texStorage3D(n.TEXTURE_3D,Bt,Gt,bt.width,bt.height,bt.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,kt,Xt,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,bt.width,bt.height,bt.depth,0,kt,Xt,bt.data);else if(A.isFramebufferTexture){if(ge)if(ue)e.texStorage2D(n.TEXTURE_2D,Bt,Gt,bt.width,bt.height);else{let vt=bt.width,Nt=bt.height;for(let $t=0;$t<Bt;$t++)e.texImage2D(n.TEXTURE_2D,$t,Gt,vt,Nt,0,kt,Xt,null),vt>>=1,Nt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),bt.parentNode!==vt){vt.appendChild(bt),h.add(A),vt.onpaint=Nt=>{const $t=Nt.changedElements;for(const wt of h)$t.includes(wt.image)&&(wt.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,bt);else{const $t=n.RGBA,wt=n.RGBA,oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$t,wt,oe,bt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ue&&ge){const vt=ke(ce[0]);e.texStorage2D(n.TEXTURE_2D,Bt,Gt,vt.width,vt.height)}for(let vt=0,Nt=ce.length;vt<Nt;vt++)It=ce[vt],ue?nt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,kt,Xt,It):e.texImage2D(n.TEXTURE_2D,vt,Gt,kt,Xt,It);A.generateMipmaps=!1}else if(ue){if(ge){const vt=ke(bt);e.texStorage2D(n.TEXTURE_2D,Bt,Gt,vt.width,vt.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Xt,bt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,kt,Xt,bt);m(A)&&b(rt),Ut.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function Pt(G,A,ot){if(A.image.length!==6)return;const rt=xt(G,A),_t=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+ot);const Ct=i.get(_t);if(_t.version!==Ct.__version||rt===!0){e.activeTexture(n.TEXTURE0+ot);const Ut=He.getPrimaries(He.workingColorSpace),yt=A.colorSpace===ks?null:He.getPrimaries(A.colorSpace),bt=A.colorSpace===ks||Ut===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const kt=A.isCompressedTexture||A.image[0].isCompressedTexture,Xt=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let wt=0;wt<6;wt++)!kt&&!Xt?Gt[wt]=p(A.image[wt],!0,s.maxCubemapSize):Gt[wt]=Xt?A.image[wt].image:A.image[wt],Gt[wt]=pn(A,Gt[wt]);const It=Gt[0],ce=o.convert(A.format,A.colorSpace),ue=o.convert(A.type),ge=y(A.internalFormat,ce,ue,A.normalized,A.colorSpace),nt=A.isVideoTexture!==!0,Bt=Ct.__version===void 0||rt===!0,vt=_t.dataReady;let Nt=R(A,It);at(n.TEXTURE_CUBE_MAP,A);let $t;if(kt){nt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ge,It.width,It.height);for(let wt=0;wt<6;wt++){$t=Gt[wt].mipmaps;for(let oe=0;oe<$t.length;oe++){const re=$t[oe];A.format!==Gi?ce!==null?nt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,re.width,re.height,ce,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,ge,re.width,re.height,0,re.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,0,0,re.width,re.height,ce,ue,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe,ge,re.width,re.height,0,ce,ue,re.data)}}}else{if($t=A.mipmaps,nt&&Bt){$t.length>0&&Nt++;const wt=ke(Gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,ge,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Xt){nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Gt[wt].width,Gt[wt].height,ce,ue,Gt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ge,Gt[wt].width,Gt[wt].height,0,ce,ue,Gt[wt].data);for(let oe=0;oe<$t.length;oe++){const Ye=$t[oe].image[wt].image;nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,Ye.width,Ye.height,ce,ue,Ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,ge,Ye.width,Ye.height,0,ce,ue,Ye.data)}}else{nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ce,ue,Gt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ge,ce,ue,Gt[wt]);for(let oe=0;oe<$t.length;oe++){const re=$t[oe];nt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,0,0,ce,ue,re.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,oe+1,ge,ce,ue,re.image[wt])}}}m(A)&&b(n.TEXTURE_CUBE_MAP),Ct.__version=_t.version,A.onUpdate&&A.onUpdate(A)}G.__version=A.version}function ct(G,A,ot,rt,_t,Ct){const Ut=o.convert(ot.format,ot.colorSpace),yt=o.convert(ot.type),bt=y(ot.internalFormat,Ut,yt,ot.normalized,ot.colorSpace),kt=i.get(A),Xt=i.get(ot);if(Xt.__renderTarget=A,!kt.__hasExternalTextures){const Gt=Math.max(1,A.width>>Ct),It=Math.max(1,A.height>>Ct);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,Ct,bt,Gt,It,A.depth,0,Ut,yt,null):e.texImage2D(_t,Ct,bt,Gt,It,0,Ut,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),Qe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,_t,Xt.__webglTexture,0,Ce(A)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,_t,Xt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(G,A,ot){if(n.bindRenderbuffer(n.RENDERBUFFER,G),A.depthBuffer){const rt=A.depthTexture,_t=rt&&rt.isDepthTexture?rt.type:null,Ct=w(A.stencilBuffer,_t),Ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(A),Ct,A.width,A.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(A),Ct,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,G)}else{const rt=A.textures;for(let _t=0;_t<rt.length;_t++){const Ct=rt[_t],Ut=o.convert(Ct.format,Ct.colorSpace),yt=o.convert(Ct.type),bt=y(Ct.internalFormat,Ut,yt,Ct.normalized,Ct.colorSpace);Qe(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(A),bt,A.width,A.height):ot?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(A),bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,bt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(G,A,ot){const rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _t=i.get(A.depthTexture);if(_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),rt){if(_t.__webglInit===void 0&&(_t.__webglInit=!0,A.depthTexture.addEventListener("dispose",z)),_t.__webglTexture===void 0){_t.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),at(n.TEXTURE_CUBE_MAP,A.depthTexture);const kt=o.convert(A.depthTexture.format),Xt=o.convert(A.depthTexture.type);let Gt;A.depthTexture.format===Es?Gt=n.DEPTH_COMPONENT24:A.depthTexture.format===so&&(Gt=n.DEPTH24_STENCIL8);for(let It=0;It<6;It++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Gt,A.width,A.height,0,kt,Xt,null)}}else k(A.depthTexture,0);const Ct=_t.__webglTexture,Ut=Ce(A),yt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ot:n.TEXTURE_2D,bt=A.depthTexture.format===so?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Es)Qe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,yt,Ct,0,Ut):n.framebufferTexture2D(n.FRAMEBUFFER,bt,yt,Ct,0);else if(A.depthTexture.format===so)Qe(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,yt,Ct,0,Ut):n.framebufferTexture2D(n.FRAMEBUFFER,bt,yt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(G){const A=i.get(G),ot=G.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==G.depthTexture){const rt=G.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",_t)};rt.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=rt}if(G.depthTexture&&!A.__autoAllocateDepthBuffer)if(ot)for(let rt=0;rt<6;rt++)ie(A.__webglFramebuffer[rt],G,rt);else{const rt=G.texture.mipmaps;rt&&rt.length>0?ie(A.__webglFramebuffer[0],G,0):ie(A.__webglFramebuffer,G,0)}else if(ot){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=n.createRenderbuffer(),zt(A.__webglDepthbuffer[rt],G,!1);else{const _t=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Ct)}}else{const rt=G.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),zt(A.__webglDepthbuffer,G,!1);else{const _t=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(G,A,ot){const rt=i.get(G);A!==void 0&&ct(rt.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ot!==void 0&&fe(G)}function Oe(G){const A=G.texture,ot=i.get(G),rt=i.get(A);G.addEventListener("dispose",S);const _t=G.textures,Ct=G.isWebGLCubeRenderTarget===!0,Ut=_t.length>1;if(Ut||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=A.version,r.memory.textures++),Ct){ot.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(A.mipmaps&&A.mipmaps.length>0){ot.__webglFramebuffer[yt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)ot.__webglFramebuffer[yt][bt]=n.createFramebuffer()}else ot.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ot.__webglFramebuffer=[];for(let yt=0;yt<A.mipmaps.length;yt++)ot.__webglFramebuffer[yt]=n.createFramebuffer()}else ot.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let yt=0,bt=_t.length;yt<bt;yt++){const kt=i.get(_t[yt]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),r.memory.textures++)}if(G.samples>0&&Qe(G)===!1){ot.__webglMultisampledFramebuffer=n.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let yt=0;yt<_t.length;yt++){const bt=_t[yt];ot.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ot.__webglColorRenderbuffer[yt]);const kt=o.convert(bt.format,bt.colorSpace),Xt=o.convert(bt.type),Gt=y(bt.internalFormat,kt,Xt,bt.normalized,bt.colorSpace,G.isXRRenderTarget===!0),It=Ce(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Gt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,ot.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(ot.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),at(n.TEXTURE_CUBE_MAP,A);for(let yt=0;yt<6;yt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ct(ot.__webglFramebuffer[yt][bt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,bt);else ct(ot.__webglFramebuffer[yt],G,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(A)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let yt=0,bt=_t.length;yt<bt;yt++){const kt=_t[yt],Xt=i.get(kt);let Gt=n.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(Gt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Gt,Xt.__webglTexture),at(Gt,kt),ct(ot.__webglFramebuffer,G,kt,n.COLOR_ATTACHMENT0+yt,Gt,0),m(kt)&&b(Gt)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(yt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,rt.__webglTexture),at(yt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)ct(ot.__webglFramebuffer[bt],G,A,n.COLOR_ATTACHMENT0,yt,bt);else ct(ot.__webglFramebuffer,G,A,n.COLOR_ATTACHMENT0,yt,0);m(A)&&b(yt),e.unbindTexture()}G.depthBuffer&&fe(G)}function Ee(G){const A=G.textures;for(let ot=0,rt=A.length;ot<rt;ot++){const _t=A[ot];if(m(_t)){const Ct=T(G),Ut=i.get(_t).__webglTexture;e.bindTexture(Ct,Ut),b(Ct),e.unbindTexture()}}}const We=[],un=[];function fn(G){if(G.samples>0){if(Qe(G)===!1){const A=G.textures,ot=G.width,rt=G.height;let _t=n.COLOR_BUFFER_BIT;const Ct=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(G),yt=A.length>1;if(yt)for(let kt=0;kt<A.length;kt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const bt=G.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let kt=0;kt<A.length;kt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[kt]);const Xt=i.get(A[kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xt,0)}n.blitFramebuffer(0,0,ot,rt,0,0,ot,rt,_t,n.NEAREST),l===!0&&(We.length=0,un.length=0,We.push(n.COLOR_ATTACHMENT0+kt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&(We.push(Ct),un.push(Ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,un)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let kt=0;kt<A.length;kt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[kt]);const Xt=i.get(A[kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+kt,n.TEXTURE_2D,Xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&l){const A=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Ce(G){return Math.min(s.maxSamples,G.samples)}function Qe(G){const A=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function it(G){const A=r.render.frame;d.get(G)!==A&&(d.set(G,A),G.update())}function pn(G,A){const ot=G.colorSpace,rt=G.format,_t=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||ot!==yl&&ot!==ks&&(He.getTransfer(ot)===Je?(rt!==Gi||_t!==wi)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",ot)),A}function ke(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=tt,this.getTextureUnits=X,this.setTextureUnits=M,this.setTexture2D=k,this.setTexture2DArray=x,this.setTexture3D=L,this.setTextureCube=C,this.rebindTextures=Me,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Qe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Vy(n,t){function e(i,s=ks){let o;const r=He.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===zu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===r0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===a0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===s0)return n.BYTE;if(i===o0)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===Bu)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===es)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===l0)return n.ALPHA;if(i===c0)return n.RGB;if(i===Gi)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===d0)return n.RED;if(i===Gu)return n.RED_INTEGER;if(i===co)return n.RG;if(i===Vu)return n.RG_INTEGER;if(i===$u)return n.RGBA_INTEGER;if(i===cl||i===dl||i===ul||i===hl)if(r===Je)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===cl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===cl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===dl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ul)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ed||i===Td||i===Ad||i===Cd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ed)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Td)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ad)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rd||i===Ld||i===Pd||i===Dd||i===Id||i===_l||i===Nd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Rd||i===Ld)return r===Je?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Pd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dd)return o.COMPRESSED_R11_EAC;if(i===Id)return o.COMPRESSED_SIGNED_R11_EAC;if(i===_l)return o.COMPRESSED_RG11_EAC;if(i===Nd)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ud||i===Od||i===Fd||i===kd||i===Bd||i===zd||i===Hd||i===Gd||i===Vd||i===$d||i===Wd||i===Xd||i===qd||i===Yd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ud)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Od)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yd)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kd||i===Zd||i===jd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Kd)return r===Je?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jd||i===Qd||i===xl||i===tu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Jd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const $y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`;class Xy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new b0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Mn({vertexShader:$y,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qy extends po{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new Xy,m={},b=e.getContextAttributes();let T=null,y=null;const w=[],R=[],z=new de;let S=null,P=null;const F=new ai;F.viewport=new on;const V=new ai;V.viewport=new on;const H=[F,V],tt=new K1;let X=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=w[W];return Q===void 0&&(Q=new lc,w[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=w[W];return Q===void 0&&(Q=new lc,w[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=w[W];return Q===void 0&&(Q=new lc,w[W]=Q),Q.getHandSpace()};function D(W){const Q=R.indexOf(W.inputSource);if(Q===-1)return;const Tt=w[Q];Tt!==void 0&&(Tt.update(W.inputSource,W.frame,c||r),Tt.dispatchEvent({type:W.type,data:W.inputSource}))}function E(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",E),s.removeEventListener("inputsourceschange",k);for(let W=0;W<w.length;W++){const Q=R[W];Q!==null&&(R[W]=null,w[W].disconnect(Q))}X=null,M=null,p.reset();for(const W in m)delete m[W];if(t.setRenderTarget(T),f=null,u=null,h=null,s=null,y=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(z.width,z.height,!1),P!==null){const W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,i.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",E),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(z),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Pt=null,ct=null;b.depth&&(ct=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=b.stencil?so:Es,Pt=b.stencil?Zr:rs);const zt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Hn(u.textureWidth,u.textureHeight,{format:Gi,type:wi,depthTexture:new ta(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Hn(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(W){for(let Q=0;Q<W.removed.length;Q++){const Tt=W.removed[Q],Pt=R.indexOf(Tt);Pt>=0&&(R[Pt]=null,w[Pt].disconnect(Tt))}for(let Q=0;Q<W.added.length;Q++){const Tt=W.added[Q];let Pt=R.indexOf(Tt);if(Pt===-1){for(let zt=0;zt<w.length;zt++)if(zt>=R.length){R.push(Tt),Pt=zt;break}else if(R[zt]===null){R[zt]=Tt,Pt=zt;break}if(Pt===-1)break}const ct=w[Pt];ct&&ct.connect(Tt)}}const x=new j,L=new j;function C(W,Q,Tt){x.setFromMatrixPosition(Q.matrixWorld),L.setFromMatrixPosition(Tt.matrixWorld);const Pt=x.distanceTo(L),ct=Q.projectionMatrix.elements,zt=Tt.projectionMatrix.elements,ie=ct[14]/(ct[10]-1),fe=ct[14]/(ct[10]+1),Me=(ct[9]+1)/ct[5],Oe=(ct[9]-1)/ct[5],Ee=(ct[8]-1)/ct[0],We=(zt[8]+1)/zt[0],un=ie*Ee,fn=ie*We,Ce=Pt/(-Ee+We),Qe=Ce*-Ee;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Qe),W.translateZ(Ce),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ct[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const it=ie+Ce,pn=fe+Ce,ke=un-Qe,G=fn+(Pt-Qe),A=Me*fe/pn*it,ot=Oe*fe/pn*it;W.projectionMatrix.makePerspective(ke,G,A,ot,it,pn),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function B(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,Tt=W.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(Tt=p.depthFar)),tt.near=V.near=F.near=Q,tt.far=V.far=F.far=Tt,(X!==tt.near||M!==tt.far)&&(s.updateRenderState({depthNear:tt.near,depthFar:tt.far}),X=tt.near,M=tt.far),tt.layers.mask=W.layers.mask|6,F.layers.mask=tt.layers.mask&-5,V.layers.mask=tt.layers.mask&-3;const Pt=W.parent,ct=tt.cameras;B(tt,Pt);for(let zt=0;zt<ct.length;zt++)B(ct[zt],Pt);ct.length===2?C(tt,F,V):tt.projectionMatrix.copy(F.projectionMatrix),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,tt,Pt)};function Y(W,Q,Tt){Tt===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(Tt.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=er*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(tt)},this.getCameraTexture=function(W){return m[W]};let K=null;function at(W,Q){if(d=Q.getViewerPose(c||r),g=Q,d!==null){const Tt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;Tt.length!==tt.cameras.length&&(tt.cameras.length=0,Pt=!0);for(let fe=0;fe<Tt.length;fe++){const Me=Tt[fe];let Oe=null;if(f!==null)Oe=f.getViewport(Me);else{const We=h.getViewSubImage(u,Me);Oe=We.viewport,fe===0&&(t.setRenderTargetTextures(y,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(y))}let Ee=H[fe];Ee===void 0&&(Ee=new ai,Ee.layers.enable(fe),Ee.viewport=new on,H[fe]=Ee),Ee.matrix.fromArray(Me.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Me.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),fe===0&&(tt.matrix.copy(Ee.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Pt===!0&&tt.cameras.push(Ee)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const fe=h.getDepthInformation(Tt[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<Tt.length;fe++){const Me=Tt[fe].camera;if(Me){let Oe=m[Me];Oe||(Oe=new b0,m[Me]=Oe);const Ee=h.getCameraImage(Me);Oe.sourceTexture=Ee}}}}for(let Tt=0;Tt<w.length;Tt++){const Pt=R[Tt],ct=w[Tt];Pt!==null&&ct!==void 0&&ct.update(Pt,Q,c||r)}K&&K(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const xt=new A0;xt.setAnimationLoop(at),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}}const Yy=new nn,N0=new Re;N0.set(-1,0,0,0,1,0,0,0,1);function Ky(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,w0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),_(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,b,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ci&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ci&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const b=t.get(m),T=b.envMap,y=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(N0),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zy(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const R=w.program;i.uniformBlockBinding(y,R)}function c(y,w){let R=s[y.id];R===void 0&&(p(y),R=d(y),s[y.id]=R,y.addEventListener("dispose",b));const z=w.program;i.updateUBOMapping(y,z);const S=t.render.frame;o[y.id]!==S&&(u(y),o[y.id]=S)}function d(y){const w=h();y.__bindingPointIndex=w;const R=n.createBuffer(),z=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,z,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,R),R}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const w=s[y.id],R=y.uniforms,z=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,P=R.length;S<P;S++){const F=R[S];if(Array.isArray(F))for(let V=0,H=F.length;V<H;V++)f(F[V],S,V,z);else f(F,S,0,z)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,w,R,z){if(_(y,w,R,z)===!0){const S=y.__offset,P=y.value;if(Array.isArray(P)){let F=0;for(let V=0;V<P.length;V++){const H=P[V],tt=m(H);g(H,y.__data,F),typeof H!="number"&&typeof H!="boolean"&&!H.isMatrix3&&!ArrayBuffer.isView(H)&&(F+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(P,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function g(y,w,R){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,R)}function _(y,w,R,z){const S=y.value,P=w+"_"+R;if(z[P]===void 0)return typeof S=="number"||typeof S=="boolean"?z[P]=S:ArrayBuffer.isView(S)?z[P]=S.slice():z[P]=S.clone(),!0;{const F=z[P];if(typeof S=="number"||typeof S=="boolean"){if(F!==S)return z[P]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(F.equals(S)===!1)return F.copy(S),!0}}return!1}function p(y){const w=y.uniforms;let R=0;const z=16;for(let P=0,F=w.length;P<F;P++){const V=Array.isArray(w[P])?w[P]:[w[P]];for(let H=0,tt=V.length;H<tt;H++){const X=V[H],M=Array.isArray(X.value)?X.value:[X.value];for(let D=0,E=M.length;D<E;D++){const k=M[D],x=m(k),L=R%z,C=L%x.boundary,B=L+C;R+=C,B!==0&&z-B<x.storage&&(R+=z-B),X.__data=new Float32Array(x.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=R,R+=x.storage}}}const S=R%z;return S>0&&(R+=z-S),y.__size=R,y.__cache={},this}function m(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",y),w}function b(y){const w=y.target;w.removeEventListener("dispose",b);const R=r.indexOf(w.__bindingPointIndex);r.splice(R,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function T(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:T}}const jy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zi=null;function Jy(){return Zi===null&&(Zi=new A1(jy,16,16,co,Kn),Zi.name="DFG_LUT",Zi.minFilter=In,Zi.magFilter=In,Zi.wrapS=ys,Zi.wrapT=ys,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}class Qy{constructor(t={}){const{canvas:e=Hg(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=wi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=f,p=new Set([$u,Vu,Gu]),m=new Set([wi,rs,Kr,Zr,zu,Hu]),b=new Uint32Array(4),T=new Int32Array(4),y=new j;let w=null,R=null;const z=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let V=!1,H=null,tt=null,X=null,M=null;this._outputColorSpace=vn;let D=0,E=0,k=null,x=-1,L=null;const C=new on,B=new on;let Y=null;const K=new Zt(0);let at=0,xt=e.width,W=e.height,Q=1,Tt=null,Pt=null;const ct=new on(0,0,xt,W),zt=new on(0,0,xt,W);let ie=!1;const fe=new Zu;let Me=!1,Oe=!1;const Ee=new nn,We=new j,un=new on,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ce=!1;function Qe(){return k===null?Q:1}let it=i;function pn(U,et){return e.getContext(U,et)}let ke,G,A,ot,rt,_t,Ct,Ut,yt,bt,kt,Xt,Gt,It,ce,ue,ge,nt,Bt,vt,Nt,$t,wt;try{const U={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Du}`),e.addEventListener("webglcontextlost",Ye,!1),e.addEventListener("webglcontextrestored",Ge,!1),e.addEventListener("webglcontextcreationerror",bn,!1),it===null){const et="webgl2";if(it=pn(et,U),it===null)throw pn(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(U){throw e.removeEventListener("webglcontextlost",Ye,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",bn,!1),Xe("WebGLRenderer: "+U.message),U}function oe(){ke=new Jx(it),ke.init(),Nt=new Vy(it,ke),G=new Gx(it,ke,t,Nt),A=new Hy(it,ke),G.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),tt=it.createFramebuffer(),X=it.createFramebuffer(),M=it.createFramebuffer(),ot=new e2(it),rt=new Ay,_t=new Gy(it,ke,A,rt,G,Nt,ot),Ct=new jx(F),Ut=new iv(it),$t=new zx(it,Ut),yt=new Qx(it,Ut,ot,$t),bt=new i2(it,yt,Ut,$t,ot),nt=new n2(it,G,_t),ce=new Vx(rt),kt=new Ty(F,Ct,ke,G,$t,ce),Xt=new Ky(F,rt),Gt=new Ry,It=new Uy(ke),ge=new Bx(F,Ct,A,bt,g,l),ue=new zy(F,bt,G),wt=new Zy(it,ot,G,A),Bt=new Hx(it,ke,ot),vt=new t2(it,ke,ot),ot.programs=kt.programs,F.capabilities=G,F.extensions=ke,F.properties=rt,F.renderLists=Gt,F.shadowMap=ue,F.state=A,F.info=ot}_!==wi&&(P=new o2(_,e.width,e.height,a,s,o));const re=new qy(F,it);this.xr=re,this.getContext=function(){return it},this.getContextAttributes=function(){return it.getContextAttributes()},this.forceContextLoss=function(){const U=ke.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=ke.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(U){U!==void 0&&(Q=U,this.setSize(xt,W,!1))},this.getSize=function(U){return U.set(xt,W)},this.setSize=function(U,et,mt=!0){if(re.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=U,W=et,e.width=Math.floor(U*Q),e.height=Math.floor(et*Q),mt===!0&&(e.style.width=U+"px",e.style.height=et+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,U,et)},this.getDrawingBufferSize=function(U){return U.set(xt*Q,W*Q).floor()},this.setDrawingBufferSize=function(U,et,mt){xt=U,W=et,Q=mt,e.width=Math.floor(U*mt),e.height=Math.floor(et*mt),this.setViewport(0,0,U,et)},this.setEffects=function(U){if(_===wi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let et=0;et<U.length;et++)if(U[et].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(C)},this.getViewport=function(U){return U.copy(ct)},this.setViewport=function(U,et,mt,ut){U.isVector4?ct.set(U.x,U.y,U.z,U.w):ct.set(U,et,mt,ut),A.viewport(C.copy(ct).multiplyScalar(Q).round())},this.getScissor=function(U){return U.copy(zt)},this.setScissor=function(U,et,mt,ut){U.isVector4?zt.set(U.x,U.y,U.z,U.w):zt.set(U,et,mt,ut),A.scissor(B.copy(zt).multiplyScalar(Q).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(U){A.setScissorTest(ie=U)},this.setOpaqueSort=function(U){Tt=U},this.setTransparentSort=function(U){Pt=U},this.getClearColor=function(U){return U.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(U=!0,et=!0,mt=!0){let ut=0;if(U){let ht=!1;if(k!==null){const Ot=k.texture.format;ht=p.has(Ot)}if(ht){const Ot=k.texture.type,te=m.has(Ot),Wt=ge.getClearColor(),se=ge.getClearAlpha(),le=Wt.r,ve=Wt.g,I=Wt.b;te?(b[0]=le,b[1]=ve,b[2]=I,b[3]=se,it.clearBufferuiv(it.COLOR,0,b)):(T[0]=le,T[1]=ve,T[2]=I,T[3]=se,it.clearBufferiv(it.COLOR,0,T))}else ut|=it.COLOR_BUFFER_BIT}et&&(ut|=it.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ut|=it.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&it.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),H=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Ye,!1),e.removeEventListener("webglcontextrestored",Ge,!1),e.removeEventListener("webglcontextcreationerror",bn,!1),ge.dispose(),Gt.dispose(),It.dispose(),rt.dispose(),Ct.dispose(),bt.dispose(),$t.dispose(),wt.dispose(),kt.dispose(),re.dispose(),re.removeEventListener("sessionstart",Xi),re.removeEventListener("sessionend",ui),hi.stop()};function Ye(U){U.preventDefault(),wl("WebGLRenderer: Context Lost."),V=!0}function Ge(){wl("WebGLRenderer: Context Restored."),V=!1;const U=ot.autoReset,et=ue.enabled,mt=ue.autoUpdate,ut=ue.needsUpdate,ht=ue.type;oe(),ot.autoReset=U,ue.enabled=et,ue.autoUpdate=mt,ue.needsUpdate=ut,ue.type=ht}function bn(U){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Rn(U){const et=U.target;et.removeEventListener("dispose",Rn),go(et)}function go(U){Di(U),rt.remove(U)}function Di(U){const et=rt.get(U).programs;et!==void 0&&(et.forEach(function(mt){kt.releaseProgram(mt)}),U.isShaderMaterial&&kt.releaseShaderCache(U))}this.renderBufferDirect=function(U,et,mt,ut,ht,Ot){et===null&&(et=fn);const te=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Wt=vo(U,et,mt,ut,ht);A.setMaterial(ut,te);let se=mt.index,le=1;if(ut.wireframe===!0){if(se=yt.getWireframeAttribute(mt),se===void 0)return;le=2}const ve=mt.drawRange,I=mt.attributes.position;let q=ve.start*le,dt=(ve.start+ve.count)*le;Ot!==null&&(q=Math.max(q,Ot.start*le),dt=Math.min(dt,(Ot.start+Ot.count)*le)),se!==null?(q=Math.max(q,0),dt=Math.min(dt,se.count)):I!=null&&(q=Math.max(q,0),dt=Math.min(dt,I.count));const St=dt-q;if(St<0||St===1/0)return;$t.setup(ht,ut,Wt,mt,se);let lt,gt=Bt;if(se!==null&&(lt=Ut.get(se),gt=vt,gt.setIndex(lt)),ht.isMesh)ut.wireframe===!0?(A.setLineWidth(ut.wireframeLinewidth*Qe()),gt.setMode(it.LINES)):gt.setMode(it.TRIANGLES);else if(ht.isLine){let Mt=ut.linewidth;Mt===void 0&&(Mt=1),A.setLineWidth(Mt*Qe()),ht.isLineSegments?gt.setMode(it.LINES):ht.isLineLoop?gt.setMode(it.LINE_LOOP):gt.setMode(it.LINE_STRIP)}else ht.isPoints?gt.setMode(it.POINTS):ht.isSprite&&gt.setMode(it.TRIANGLES);if(ht.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))gt.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{const Mt=ht._multiDrawStarts,ft=ht._multiDrawCounts,Rt=ht._multiDrawCount,Dt=se?Ut.get(se).bytesPerElement:1,Jt=rt.get(ut).currentProgram.getUniforms();for(let Vt=0;Vt<Rt;Vt++)Jt.setValue(it,"_gl_DrawID",Vt),gt.render(Mt[Vt]/Dt,ft[Vt])}else if(ht.isInstancedMesh)gt.renderInstances(q,St,ht.count);else if(mt.isInstancedBufferGeometry){const Mt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ft=Math.min(mt.instanceCount,Mt);gt.renderInstances(q,St,ft)}else gt.render(q,St)};function Ts(U,et,mt,ut){H!==null&&U.isNodeMaterial&&H.setObject(ut,U),Me===!0&&ce.setState(U,mt,!1),U.transparent===!0&&U.side===qn&&U.forceSinglePass===!1?(U.side=ci,U.needsUpdate=!0,gi(U,et,ut),U.side=ao,U.needsUpdate=!0,gi(U,et,ut),U.side=qn):gi(U,et,ut)}this.compile=function(U,et,mt=null){mt===null&&(mt=U),H!==null&&H.renderStart(U,et,mt),R=It.get(mt),R.init(et),S.push(R),mt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(R.pushLight(ht),ht.castShadow&&R.pushShadow(ht))}),U!==mt&&U.traverseVisible(function(ht){ht.isLight&&ht.layers.test(et.layers)&&(R.pushLight(ht),ht.castShadow&&R.pushShadow(ht))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),Oe=this.localClippingEnabled,Me=ce.init(this.clippingPlanes,Oe),Me===!0&&ce.setGlobalState(this.clippingPlanes,et),H!==null&&ue.render(R.state.shadowsArray,mt,et);const ut=new Set;return U.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;const Ot=ht.material;if(Ot)if(Array.isArray(Ot))for(let te=0;te<Ot.length;te++){const Wt=Ot[te];Ts(Wt,mt,et,ht),ut.add(Wt)}else Ts(Ot,mt,et,ht),ut.add(Ot)}),R=S.pop(),H!==null&&H.renderEnd(),ut},this.compileAsync=function(U,et,mt=null){const ut=this.compile(U,et,mt);return new Promise(ht=>{function Ot(){if(ut.forEach(function(te){const se=rt.get(te).currentProgram;(se===void 0||se.isReady())&&ut.delete(te)}),ut.size===0){ht(U);return}setTimeout(Ot,10)}ke.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Wi=null;function Hs(U){Wi&&Wi(U)}function Xi(){hi.stop()}function ui(){hi.start()}const hi=new A0;hi.setAnimationLoop(Hs),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(U){Wi=U,re.setAnimationLoop(U),U===null?hi.stop():hi.start()},re.addEventListener("sessionstart",Xi),re.addEventListener("sessionend",ui),this.render=function(U,et){if(et!==void 0&&et.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;H!==null&&H.renderStart(U,et);const mt=re.enabled===!0&&re.isPresenting===!0,ut=P!==null&&(k===null||mt)&&P.begin(F,k);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(et),et=re.getCamera()),U.isScene===!0&&U.onBeforeRender(F,U,et,k),R=It.get(U,S.length),R.init(et),R.state.textureUnits=_t.getTextureUnits(),S.push(R),Ee.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),fe.setFromProjectionMatrix(Ee,ns,et.reversedDepth),Oe=this.localClippingEnabled,Me=ce.init(this.clippingPlanes,Oe),w=Gt.get(U,z.length),w.init(),z.push(w),re.enabled===!0&&re.isPresenting===!0){const te=F.xr.getDepthSensingMesh();te!==null&&fi(te,et,-1/0,F.sortObjects)}fi(U,et,0,F.sortObjects),w.finish(),H!==null&&H.updateLights(R.state.lightsArray),F.sortObjects===!0&&w.sort(Tt,Pt),Ce=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ce&&ge.addToRenderList(w,U),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Me===!0&&ce.beginShadows();const ht=R.state.shadowsArray;if(ue.render(ht,U,et),Me===!0&&ce.endShadows(),(ut&&P.hasRenderPass())===!1){const te=w.opaque,Wt=w.transmissive;if(R.setupLights(),et.isArrayCamera){const se=et.cameras;if(Wt.length>0)for(let le=0,ve=se.length;le<ve;le++){const I=se[le];mi(te,Wt,U,I)}Ce&&ge.render(U);for(let le=0,ve=se.length;le<ve;le++){const I=se[le];pi(w,U,I,I.viewport)}}else Wt.length>0&&mi(te,Wt,U,et),Ce&&ge.render(U),pi(w,U,et)}k!==null&&E===0&&(_t.updateMultisampleRenderTarget(k),_t.updateRenderTargetMipmap(k)),ut&&P.end(F),U.isScene===!0&&U.onAfterRender(F,U,et),$t.resetDefaultState(),x=-1,L=null,S.pop(),S.length>0?(R=S[S.length-1],_t.setTextureUnits(R.state.textureUnits),Me===!0&&ce.setGlobalState(F.clippingPlanes,R.state.camera)):R=null,z.pop(),z.length>0?w=z[z.length-1]:w=null,H!==null&&H.renderEnd()};function fi(U,et,mt,ut){if(U.visible===!1)return;if(U.layers.test(et.layers)){if(U.isGroup)mt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(et);else if(U.isLightProbeGrid)R.pushLightProbeGrid(U);else if(U.isLight)R.pushLight(U),U.castShadow&&R.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||U.intersectsFrustum(fe)){ut&&un.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Ee);const te=bt.update(U),Wt=U.material;Wt.visible&&w.push(U,te,Wt,mt,un.z,null,et)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||U.intersectsFrustum(fe))){const te=bt.update(U),Wt=U.material;if(ut&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),un.copy(U.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),un.copy(te.boundingSphere.center)),un.applyMatrix4(U.matrixWorld).applyMatrix4(Ee)),Array.isArray(Wt)){const se=te.groups;for(let le=0,ve=se.length;le<ve;le++){const I=se[le],q=Wt[I.materialIndex];q&&q.visible&&w.push(U,te,q,mt,un.z,I,et)}}else Wt.visible&&w.push(U,te,Wt,mt,un.z,null,et)}}const Ot=U.children;for(let te=0,Wt=Ot.length;te<Wt;te++)fi(Ot[te],et,mt,ut)}function pi(U,et,mt,ut){const{opaque:ht,transmissive:Ot,transparent:te}=U;R.setupLightsView(mt),Me===!0&&ce.setGlobalState(F.clippingPlanes,mt),ut&&A.viewport(C.copy(ut)),ht.length>0&&Ln(ht,et,mt),Ot.length>0&&Ln(Ot,et,mt),te.length>0&&Ln(te,et,mt),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function mi(U,et,mt,ut){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ut.id]===void 0){const q=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ut.id]=new Hn(1,1,{generateMipmaps:!0,type:q?Kn:wi,minFilter:io,samples:Math.max(4,G.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const Ot=R.state.transmissionRenderTarget[ut.id],te=ut.viewport||C;Ot.setSize(te.z*F.transmissionResolutionScale,te.w*F.transmissionResolutionScale);const Wt=F.getRenderTarget(),se=F.getActiveCubeFace(),le=F.getActiveMipmapLevel();F.setRenderTarget(Ot),F.getClearColor(K),at=F.getClearAlpha(),at<1&&F.setClearColor(16777215,.5),F.clear(),Ce&&ge.render(mt);const ve=F.toneMapping;F.toneMapping=os;const I=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),R.setupLightsView(ut),Me===!0&&ce.setGlobalState(F.clippingPlanes,ut),Ln(U,mt,ut),_t.updateMultisampleRenderTarget(Ot),_t.updateRenderTargetMipmap(Ot),ke.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let dt=0,St=et.length;dt<St;dt++){const lt=et[dt],{object:gt,geometry:Mt,material:ft,group:Rt}=lt;if(ft.side===qn&&gt.layers.test(ut.layers)){const Dt=ft.side;ft.side=ci,ft.needsUpdate=!0,Ei(gt,mt,ut,Mt,ft,Rt),ft.side=Dt,ft.needsUpdate=!0,q=!0}}q===!0&&(_t.updateMultisampleRenderTarget(Ot),_t.updateRenderTargetMipmap(Ot))}F.setRenderTarget(Wt,se,le),F.setClearColor(K,at),I!==void 0&&(ut.viewport=I),F.toneMapping=ve}function Ln(U,et,mt){const ut=et.isScene===!0?et.overrideMaterial:null;for(let ht=0,Ot=U.length;ht<Ot;ht++){const te=U[ht],{object:Wt,geometry:se,group:le}=te;let ve=te.material;ve.allowOverride===!0&&ut!==null&&(ve=ut),Wt.layers.test(mt.layers)&&Ei(Wt,et,mt,se,ve,le)}}function Ei(U,et,mt,ut,ht,Ot){H!==null&&ht.isNodeMaterial&&H.setObject(U,ht),U.onBeforeRender(F,et,mt,ut,ht,Ot),U.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ht.onBeforeRender(F,et,mt,ut,U,Ot),ht.transparent===!0&&ht.side===qn&&ht.forceSinglePass===!1?(ht.side=ci,ht.needsUpdate=!0,F.renderBufferDirect(mt,et,ut,ht,U,Ot),ht.side=ao,ht.needsUpdate=!0,F.renderBufferDirect(mt,et,ut,ht,U,Ot),ht.side=qn):F.renderBufferDirect(mt,et,ut,ht,U,Ot),U.onAfterRender(F,et,mt,ut,ht,Ot)}function gi(U,et,mt){et.isScene!==!0&&(et=fn);const ut=rt.get(U),ht=R.state.lights,Ot=R.state.shadowsArray,te=ht.state.version,Wt=kt.getParameters(U,ht.state,Ot,et,mt,R.state.lightProbeGridArray),se=kt.getProgramCacheKey(Wt);let le=ut.programs;ut.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?et.environment:null,ut.fog=et.fog;const ve=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ut.envMap=Ct.get(U.envMap||ut.environment,ve),ut.envMapRotation=ut.environment!==null&&U.envMap===null?et.environmentRotation:U.envMapRotation,le===void 0&&(U.addEventListener("dispose",Rn),le=new Map,ut.programs=le);let I=le.get(se);if(I!==void 0){if(ut.currentProgram===I&&ut.lightsStateVersion===te)return Gs(U,Wt),I}else Wt.uniforms=kt.getUniforms(U),H!==null&&U.isNodeMaterial&&H.build(U,mt,Wt),U.onBeforeCompile(Wt,F),I=kt.acquireProgram(Wt,se),le.set(se,I),ut.uniforms=Wt.uniforms;const q=ut.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(q.clippingPlanes=ce.uniform),Gs(U,Wt),ut.needsLights=Nn(U),ut.lightsStateVersion=te,ut.needsLights&&(q.ambientLightColor.value=ht.state.ambient,q.lightProbe.value=ht.state.probe,q.sunLights.value=ht.state.sun,q.sunLightShadows.value=ht.state.sunShadow,q.directionalLights.value=ht.state.directional,q.directionalLightShadows.value=ht.state.directionalShadow,q.spotLights.value=ht.state.spot,q.spotLightShadows.value=ht.state.spotShadow,q.rectAreaLights.value=ht.state.rectArea,q.ltc_1.value=ht.state.rectAreaLTC1,q.ltc_2.value=ht.state.rectAreaLTC2,q.pointLights.value=ht.state.point,q.pointLightShadows.value=ht.state.pointShadow,q.hemisphereLights.value=ht.state.hemi,q.sunShadowMatrix.value=ht.state.sunShadowMatrix,q.sunShadowCascade.value=ht.state.sunShadowCascade,q.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,q.spotLightMatrix.value=ht.state.spotLightMatrix,q.spotLightMap.value=ht.state.spotLightMap,q.pointShadowMatrix.value=ht.state.pointShadowMatrix),ut.lightProbeGrid=R.state.lightProbeGridArray.length>0,ut.currentProgram=I,ut.uniformsList=null,I}function As(U){if(U.uniformsList===null){const et=U.currentProgram.getUniforms();U.uniformsList=fl.seqWithValue(et.seq,U.uniforms)}return U.uniformsList}function Gs(U,et){const mt=rt.get(U);mt.outputColorSpace=et.outputColorSpace,mt.batching=et.batching,mt.batchingColor=et.batchingColor,mt.instancing=et.instancing,mt.instancingColor=et.instancingColor,mt.instancingMorph=et.instancingMorph,mt.skinning=et.skinning,mt.morphTargets=et.morphTargets,mt.morphNormals=et.morphNormals,mt.morphColors=et.morphColors,mt.morphTargetsCount=et.morphTargetsCount,mt.numClippingPlanes=et.numClippingPlanes,mt.numIntersection=et.numClipIntersection,mt.vertexAlphas=et.vertexAlphas,mt.vertexTangents=et.vertexTangents,mt.toneMapping=et.toneMapping}function cr(U,et){if(U.length===0)return null;if(U.length===1)return U[0].texture!==null?U[0]:null;y.setFromMatrixPosition(et.matrixWorld);for(let mt=0,ut=U.length;mt<ut;mt++){const ht=U[mt];if(ht.texture!==null&&ht.boundingBox.containsPoint(y))return ht}return null}function vo(U,et,mt,ut,ht){et.isScene!==!0&&(et=fn),_t.resetTextureUnits();const Ot=et.fog,te=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?et.environment:null,Wt=k===null?F.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:He.workingColorSpace,se=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,le=Ct.get(ut.envMap||te,se),ve=ut.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,I=!!mt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),q=!!mt.morphAttributes.position,dt=!!mt.morphAttributes.normal,St=!!mt.morphAttributes.color;let lt=os;ut.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(lt=F.toneMapping);const gt=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Mt=gt!==void 0?gt.length:0,ft=rt.get(ut),Rt=R.state.lights;if(Me===!0&&(Oe===!0||U!==L)){const we=U===L&&ut.id===x;ce.setState(ut,U,we)}let Dt=!1;ut.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Rt.state.version||ft.outputColorSpace!==Wt||ht.isBatchedMesh&&ft.batching===!1||!ht.isBatchedMesh&&ft.batching===!0||ht.isBatchedMesh&&ft.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&ft.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&ft.instancing===!1||!ht.isInstancedMesh&&ft.instancing===!0||ht.isSkinnedMesh&&ft.skinning===!1||!ht.isSkinnedMesh&&ft.skinning===!0||ht.isInstancedMesh&&ft.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&ft.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&ft.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&ft.instancingMorph===!1&&ht.morphTexture!==null||ft.envMap!==le||ut.fog===!0&&ft.fog!==Ot||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==ce.numPlanes||ft.numIntersection!==ce.numIntersection)||ft.vertexAlphas!==ve||ft.vertexTangents!==I||ft.morphTargets!==q||ft.morphNormals!==dt||ft.morphColors!==St||ft.toneMapping!==lt||ft.morphTargetsCount!==Mt||!!ft.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(Dt=!0):(Dt=!0,ft.__version=ut.version);let Jt=ft.currentProgram;Dt===!0&&(Jt=gi(ut,et,ht),H&&ut.isNodeMaterial&&H.onUpdateProgram(ut,Jt,ft));let Vt=!1,ae=!1,De=!1;const me=Jt.getUniforms(),Ae=ft.uniforms;if(A.useProgram(Jt.program)&&(Vt=!0,ae=!0,De=!0),ut.id!==x&&(x=ut.id,ae=!0),ft.needsLights){const we=cr(R.state.lightProbeGridArray,ht);ft.lightProbeGrid!==we&&(ft.lightProbeGrid=we,ae=!0)}if(Vt||L!==U){A.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),me.setValue(it,"projectionMatrix",U.projectionMatrix),me.setValue(it,"viewMatrix",U.matrixWorldInverse);const jt=me.map.cameraPosition;jt!==void 0&&jt.setValue(it,We.setFromMatrixPosition(U.matrixWorld)),G.logarithmicDepthBuffer&&me.setValue(it,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&me.setValue(it,"isOrthographic",U.isOrthographicCamera===!0),L!==U&&(L=U,ae=!0,De=!0)}if(ft.needsLights&&(Rt.state.sunShadowMap.length>0&&me.setValue(it,"sunShadowMap",Rt.state.sunShadowMap,_t),Rt.state.directionalShadowMap.length>0&&me.setValue(it,"directionalShadowMap",Rt.state.directionalShadowMap,_t),Rt.state.spotShadowMap.length>0&&me.setValue(it,"spotShadowMap",Rt.state.spotShadowMap,_t),Rt.state.pointShadowMap.length>0&&me.setValue(it,"pointShadowMap",Rt.state.pointShadowMap,_t)),ht.isSkinnedMesh){me.setOptional(it,ht,"bindMatrix"),me.setOptional(it,ht,"bindMatrixInverse");const we=ht.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),me.setValue(it,"boneTexture",we.boneTexture,_t))}ht.isBatchedMesh&&(me.setOptional(it,ht,"batchingTexture"),me.setValue(it,"batchingTexture",ht._matricesTexture,_t),me.setOptional(it,ht,"batchingIdTexture"),me.setValue(it,"batchingIdTexture",ht._indirectTexture,_t),me.setOptional(it,ht,"batchingColorTexture"),ht._colorsTexture!==null&&me.setValue(it,"batchingColorTexture",ht._colorsTexture,_t));const qe=mt.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&nt.update(ht,mt,Jt),(ae||ft.receiveShadow!==ht.receiveShadow)&&(ft.receiveShadow=ht.receiveShadow,me.setValue(it,"receiveShadow",ht.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&et.environment!==null&&(Ae.envMapIntensity.value=et.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=Jy()),ae){if(me.setValue(it,"toneMappingExposure",F.toneMappingExposure),ft.needsLights&&At(Ae,De),Ot&&ut.fog===!0&&Xt.refreshFogUniforms(Ae,Ot),Xt.refreshMaterialUniforms(Ae,ut,Q,W,R.state.transmissionRenderTarget[U.id]),ft.needsLights&&ft.lightProbeGrid){const we=ft.lightProbeGrid;Ae.probesSH.value=we.texture,Ae.probesMin.value.copy(we.boundingBox.min),Ae.probesMax.value.copy(we.boundingBox.max),Ae.probesResolution.value.copy(we.resolution)}fl.upload(it,As(ft),Ae,_t)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(fl.upload(it,As(ft),Ae,_t),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&me.setValue(it,"center",ht.center),me.setValue(it,"modelViewMatrix",ht.modelViewMatrix),me.setValue(it,"normalMatrix",ht.normalMatrix),me.setValue(it,"modelMatrix",ht.matrixWorld),ut.uniformsGroups!==void 0){const we=ut.uniformsGroups;for(let jt=0,je=we.length;jt<je;jt++){const Fe=we[jt];wt.update(Fe,Jt),wt.bind(Fe,Jt)}}return Jt}function At(U,et){U.ambientLightColor.needsUpdate=et,U.lightProbe.needsUpdate=et,U.sunLights.needsUpdate=et,U.sunLightShadows.needsUpdate=et,U.directionalLights.needsUpdate=et,U.directionalLightShadows.needsUpdate=et,U.pointLights.needsUpdate=et,U.pointLightShadows.needsUpdate=et,U.spotLights.needsUpdate=et,U.spotLightShadows.needsUpdate=et,U.rectAreaLights.needsUpdate=et,U.hemisphereLights.needsUpdate=et}function Nn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(U,et,mt){const ut=rt.get(U);ut.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),rt.get(U.texture).__webglTexture=et,rt.get(U.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:mt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,et){const mt=rt.get(U);mt.__webglFramebuffer=et,mt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(U,et=0,mt=0){k=U,D=et,E=mt;let ut=null,ht=!1,Ot=!1;if(U){const Wt=rt.get(U);if(Wt.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(it.FRAMEBUFFER,Wt.__webglFramebuffer),C.copy(U.viewport),B.copy(U.scissor),Y=U.scissorTest,A.viewport(C),A.scissor(B),A.setScissorTest(Y),x=-1;return}else if(Wt.__webglFramebuffer===void 0)_t.setupRenderTarget(U);else if(Wt.__hasExternalTextures)_t.rebindTextures(U,rt.get(U.texture).__webglTexture,rt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ve=U.depthTexture;if(Wt.__boundDepthTexture!==ve){if(ve!==null&&rt.has(ve)&&(U.width!==ve.image.width||U.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(U)}}const se=U.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ot=!0);const le=rt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(le[et])?ut=le[et][mt]:ut=le[et],ht=!0):U.samples>0&&_t.useMultisampledRTT(U)===!1?ut=rt.get(U).__webglMultisampledFramebuffer:Array.isArray(le)?ut=le[mt]:ut=le,C.copy(U.viewport),B.copy(U.scissor),Y=U.scissorTest}else C.copy(ct).multiplyScalar(Q).floor(),B.copy(zt).multiplyScalar(Q).floor(),Y=ie;if(mt!==0&&(ut=tt),A.bindFramebuffer(it.FRAMEBUFFER,ut)&&A.drawBuffers(U,ut),A.viewport(C),A.scissor(B),A.setScissorTest(Y),ht){const Wt=rt.get(U.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_CUBE_MAP_POSITIVE_X+et,Wt.__webglTexture,mt)}else if(Ot){const Wt=et;for(let se=0;se<U.textures.length;se++){const le=rt.get(U.textures[se]);it.framebufferTextureLayer(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0+se,le.__webglTexture,mt,Wt)}}else if(U!==null&&mt!==0){const Wt=rt.get(U.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Wt.__webglTexture,mt)}x=-1};function Cs(U){const et=rt.get(U);return(et.__readFormat!==U.format||et.__readType!==U.type)&&(et.__readFormat=U.format,et.__readType=U.type,et.__formatReadable=G.textureFormatReadable(U.format),et.__typeReadable=G.textureTypeReadable(U.type)),et}this.readRenderTargetPixels=function(U,et,mt,ut,ht,Ot,te,Wt=0){if(!(U&&U.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&te!==void 0&&(se=se[te]),se){A.bindFramebuffer(it.FRAMEBUFFER,se);try{const le=U.textures[Wt],ve=le.format,I=le.type;U.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Wt);const q=Cs(le);if(q.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(q.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=U.width-ut&&mt>=0&&mt<=U.height-ht&&it.readPixels(et,mt,ut,ht,Nt.convert(ve),Nt.convert(I),Ot)}finally{const le=k!==null?rt.get(k).__webglFramebuffer:null;A.bindFramebuffer(it.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(U,et,mt,ut,ht,Ot,te,Wt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&te!==void 0&&(se=se[te]),se)if(et>=0&&et<=U.width-ut&&mt>=0&&mt<=U.height-ht){A.bindFramebuffer(it.FRAMEBUFFER,se);const le=U.textures[Wt],ve=le.format,I=le.type;U.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Wt);const q=Cs(le);if(q.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(q.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=it.createBuffer();it.bindBuffer(it.PIXEL_PACK_BUFFER,dt),it.bufferData(it.PIXEL_PACK_BUFFER,Ot.byteLength,it.STREAM_READ),it.readPixels(et,mt,ut,ht,Nt.convert(ve),Nt.convert(I),0),it.bindBuffer(it.PIXEL_PACK_BUFFER,null);const St=k!==null?rt.get(k).__webglFramebuffer:null;A.bindFramebuffer(it.FRAMEBUFFER,St);const lt=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);return it.flush(),await Gg(it,lt,4),it.bindBuffer(it.PIXEL_PACK_BUFFER,dt),it.getBufferSubData(it.PIXEL_PACK_BUFFER,0,Ot),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),it.deleteBuffer(dt),it.deleteSync(lt),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,et=null,mt=0){const ut=Math.pow(2,-mt),ht=Math.floor(U.image.width*ut),Ot=Math.floor(U.image.height*ut),te=et!==null?et.x:0,Wt=et!==null?et.y:0;_t.setTexture2D(U,0),it.copyTexSubImage2D(it.TEXTURE_2D,mt,0,0,te,Wt,ht,Ot),A.unbindTexture()},this.copyTextureToTexture=function(U,et,mt=null,ut=null,ht=0,Ot=0){let te,Wt,se,le,ve,I,q,dt,St;const lt=U.isCompressedTexture?U.mipmaps[Ot]:U.image;if(mt!==null)te=mt.max.x-mt.min.x,Wt=mt.max.y-mt.min.y,se=mt.isBox3?mt.max.z-mt.min.z:1,le=mt.min.x,ve=mt.min.y,I=mt.isBox3?mt.min.z:0;else{const Ae=Math.pow(2,-ht);te=Math.floor(lt.width*Ae),Wt=Math.floor(lt.height*Ae),U.isDataArrayTexture?se=lt.depth:U.isData3DTexture?se=Math.floor(lt.depth*Ae):se=1,le=0,ve=0,I=0}ut!==null?(q=ut.x,dt=ut.y,St=ut.z):(q=0,dt=0,St=0);const gt=Nt.convert(et.format),Mt=Nt.convert(et.type);let ft;et.isData3DTexture?(_t.setTexture3D(et,0),ft=it.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(_t.setTexture2DArray(et,0),ft=it.TEXTURE_2D_ARRAY):(_t.setTexture2D(et,0),ft=it.TEXTURE_2D),A.activeTexture(it.TEXTURE0),A.pixelStorei(it.UNPACK_FLIP_Y_WEBGL,et.flipY),A.pixelStorei(it.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),A.pixelStorei(it.UNPACK_ALIGNMENT,et.unpackAlignment);const Rt=A.getParameter(it.UNPACK_ROW_LENGTH),Dt=A.getParameter(it.UNPACK_IMAGE_HEIGHT),Jt=A.getParameter(it.UNPACK_SKIP_PIXELS),Vt=A.getParameter(it.UNPACK_SKIP_ROWS),ae=A.getParameter(it.UNPACK_SKIP_IMAGES);A.pixelStorei(it.UNPACK_ROW_LENGTH,lt.width),A.pixelStorei(it.UNPACK_IMAGE_HEIGHT,lt.height),A.pixelStorei(it.UNPACK_SKIP_PIXELS,le),A.pixelStorei(it.UNPACK_SKIP_ROWS,ve),A.pixelStorei(it.UNPACK_SKIP_IMAGES,I);const De=U.isDataArrayTexture||U.isData3DTexture,me=et.isDataArrayTexture||et.isData3DTexture;if(U.isDepthTexture){const Ae=rt.get(U),qe=rt.get(et),we=rt.get(Ae.__renderTarget),jt=rt.get(qe.__renderTarget);A.bindFramebuffer(it.READ_FRAMEBUFFER,we.__webglFramebuffer),A.bindFramebuffer(it.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let je=0;je<se;je++)De&&(it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,rt.get(U).__webglTexture,ht,I+je),it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,rt.get(et).__webglTexture,Ot,St+je)),it.blitFramebuffer(le,ve,te,Wt,q,dt,te,Wt,it.DEPTH_BUFFER_BIT,it.NEAREST);A.bindFramebuffer(it.READ_FRAMEBUFFER,null),A.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else if(ht!==0||U.isRenderTargetTexture||rt.has(U)){const Ae=rt.get(U),qe=rt.get(et);A.bindFramebuffer(it.READ_FRAMEBUFFER,X),A.bindFramebuffer(it.DRAW_FRAMEBUFFER,M);for(let we=0;we<se;we++)De?it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Ae.__webglTexture,ht,I+we):it.framebufferTexture2D(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Ae.__webglTexture,ht),me?it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,qe.__webglTexture,Ot,St+we):it.framebufferTexture2D(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,qe.__webglTexture,Ot),ht!==0?it.blitFramebuffer(le,ve,te,Wt,q,dt,te,Wt,it.COLOR_BUFFER_BIT,it.NEAREST):me?it.copyTexSubImage3D(ft,Ot,q,dt,St+we,le,ve,te,Wt):it.copyTexSubImage2D(ft,Ot,q,dt,le,ve,te,Wt);A.bindFramebuffer(it.READ_FRAMEBUFFER,null),A.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else me?U.isDataTexture||U.isData3DTexture?it.texSubImage3D(ft,Ot,q,dt,St,te,Wt,se,gt,Mt,lt.data):et.isCompressedArrayTexture?it.compressedTexSubImage3D(ft,Ot,q,dt,St,te,Wt,se,gt,lt.data):it.texSubImage3D(ft,Ot,q,dt,St,te,Wt,se,gt,Mt,lt):U.isDataTexture?it.texSubImage2D(it.TEXTURE_2D,Ot,q,dt,te,Wt,gt,Mt,lt.data):U.isCompressedTexture?it.compressedTexSubImage2D(it.TEXTURE_2D,Ot,q,dt,lt.width,lt.height,gt,lt.data):it.texSubImage2D(it.TEXTURE_2D,Ot,q,dt,te,Wt,gt,Mt,lt);A.pixelStorei(it.UNPACK_ROW_LENGTH,Rt),A.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Dt),A.pixelStorei(it.UNPACK_SKIP_PIXELS,Jt),A.pixelStorei(it.UNPACK_SKIP_ROWS,Vt),A.pixelStorei(it.UNPACK_SKIP_IMAGES,ae),Ot===0&&et.generateMipmaps&&it.generateMipmap(ft),A.unbindTexture()},this.initRenderTarget=function(U){rt.get(U).__webglFramebuffer===void 0&&_t.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?_t.setTextureCube(U,0):U.isData3DTexture?_t.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?_t.setTexture2DArray(U,0):_t.setTexture2D(U,0),A.unbindTexture()},this.resetState=function(){D=0,E=0,k=null,A.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),e.unpackColorSpace=He._getUnpackColorSpace()}}const tM=30,eM={"clear-night":{clouds:0},sunny:{clouds:0},exceptional:{clouds:.5},partlycloudy:{clouds:.45},cloudy:{clouds:1},fog:{clouds:1},windy:{clouds:.6},"windy-variant":{clouds:.8},rainy:{clouds:1,rain:.55},pouring:{clouds:1,rain:1},hail:{clouds:1,rain:.8},lightning:{clouds:1,storm:!0},"lightning-rainy":{clouds:1,rain:.8,storm:!0},snowy:{clouds:1,snow:.7},"snowy-rainy":{clouds:1,rain:.4,snow:.4}};function nM(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=[[70,82,44],[118,64,56],[170,78,46],[205,90,32],[42,96,28],[140,92,44]];for(const[s,o,r]of e){const a=t.createRadialGradient(s,o,r*.15,s,o,r);a.addColorStop(0,"rgba(255,255,255,0.95)"),a.addColorStop(.6,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.fill()}const i=new Pi(n);return i.colorSpace=vn,i}function iM(n,{center:t,span:e,bounds:i,low:s=()=>!1,host:o=null}){const r=new be;r.name="weather",n.add(r);const a=()=>{},l=nM(),c=[],d=7;for(let x=0;x<d;x++){const L=new nr({map:l,transparent:!0,depthWrite:!1,opacity:0,fog:!1}),C=new Qr(L);C.raycast=a,C.renderOrder=2;const B=e*(.26+.14*(x*37%10)/10);C.scale.set(B,B*.5,1),C.userData={a:x/d*Math.PI*2+x%2*.3,r:e*(.62+.12*(x%3)),h:4.6+x%3*.9,rank:x*3%d},C.visible=!1,r.add(C),c.push(C)}const h=900,u=new Float32Array(h*6),f=new Float32Array(h*3);for(let x=0;x<h;x++)f[x*3]=Math.random(),f[x*3+1]=Math.random(),f[x*3+2]=Math.random();const g=new dn;g.setAttribute("position",new Yn(u,3).setUsage(bl));const _=new x0({color:11454719,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}),p=new L1(g,_);p.frustumCulled=!1,p.raycast=a,p.visible=!1,p.renderOrder=3,r.add(p);let m=null;function b(){if(m||!o)return;const x=document.createElement("canvas");x.className="rain-flat",o.insertBefore(x,o.firstChild?.nextSibling||null),m={cvs:x,ctx:x.getContext("2d"),raf:0,last:0,drops:[]};for(let C=0;C<140;C++)m.drops.push({x:Math.random(),y:Math.random(),s:.7+Math.random()*.6});const L=C=>{if(m.raf=requestAnimationFrame(L),C-m.last<1e3/24)return;const B=Math.min(.1,(C-(m.last||C))/1e3);m.last=C;const{cvs:Y,ctx:K}=m,at=Math.min(1.5,window.devicePixelRatio||1),xt=Y.clientWidth,W=Y.clientHeight;(Y.width!==Math.round(xt*at)||Y.height!==Math.round(W*at))&&(Y.width=Math.round(xt*at),Y.height=Math.round(W*at)),K.setTransform(at,0,0,at,0,0),K.clearRect(0,0,xt,W);const Q=(y.snow||0)>(y.rain||0),Tt=Math.min(1,Math.max(y.rain||0,y.snow||0)),Pt=Math.round(m.drops.length*Tt),ct=F*.25;K.strokeStyle=Q?"rgba(255,255,255,0.8)":`rgba(174,200,255,${.22+.18*R})`,K.fillStyle="rgba(255,255,255,0.85)",K.lineWidth=1,K.beginPath();for(let zt=0;zt<Pt;zt++){const ie=m.drops[zt];ie.y+=B*(Q?.08:1.1)*ie.s,ie.x+=B*ct*(Q?.3:1),ie.y>1&&(ie.y-=1,ie.x=Math.random()),ie.x>1?ie.x-=1:ie.x<0&&(ie.x+=1);const fe=ie.x*xt+(Q?Math.sin(C/700+zt)*6:0),Me=ie.y*W;Q?(K.moveTo(fe+1.6,Me),K.arc(fe,Me,1.6*ie.s,0,Math.PI*2)):(K.moveTo(fe,Me),K.lineTo(fe-ct*14,Me-16*ie.s))}Q?K.fill():K.stroke()};m.raf=requestAnimationFrame(L)}function T(){m&&(cancelAnimationFrame(m.raf),m.cvs.remove(),m=null)}let y={clouds:0},w=0,R=1,z=0,S=6,P=3,F=.15,V=0,H=0,tt=0,X=3;const M=e*.62;function D(x){const L=y.rain||0,C=y.snow||0,B=Math.round(h*Math.min(1,Math.max(L,C)));g.setDrawRange(0,B*2);const Y=C>L?1.4:9,K=C>L?.06:.32;for(let at=0;at<B;at++){const xt=at*3,W=t.x-M+f[xt]*M*2,Q=t.z-M+f[xt+2]*M*2,Tt=W>i.minX&&W<i.maxX&&Q>i.minZ&&Q<i.maxZ,Pt=S-(Tt?P:z);f[xt+1]=(f[xt+1]+x*Y/Pt)%1;const ct=f[xt+1],zt=C>L?Math.sin(H*1.3+at)*.12:0,ie=W+F*ct*.6+zt,fe=Q+V*ct*.6,Me=S-ct*Pt,Oe=at*6;u[Oe]=ie,u[Oe+1]=Me,u[Oe+2]=fe,u[Oe+3]=ie-F*K*.6,u[Oe+4]=Me+K,u[Oe+5]=fe-V*K*.6}g.attributes.position.needsUpdate=!0,_.color.set(C>L?16777215:11454719),_.opacity=(C>L?.85:.38)*(.6+.4*R)}function E(){const x=new Zt("#5d6679").lerp(new Zt(y.rain||y.storm?"#c9ced8":"#ffffff"),R);c.forEach(L=>{const C=L.userData.rank<Math.round(w*d)?1:0;L.material.opacity=C*(.42+.3*R)*Math.min(1,w*1.6),L.material.color.copy(x),tt>0&&L.material.color.lerp(new Zt("#ffffff"),tt),L.visible=L.material.opacity>.01})}function k(){for(const x of c){const{a:L,r:C,h:B}=x.userData;x.position.set(t.x+Math.cos(L)*C,z+B,t.z+Math.sin(L)*C)}}return{root:r,set(x){y={clouds:0,...x?eM[x.condition]||{}:{}};const L=Number(x?.windBearing),C=Math.min(1.2,(Number(x?.windSpeed)||10)/30);if(Number.isFinite(L)){const B=(L+180)*Math.PI/180;F=Math.sin(B)*C,V=-Math.cos(B)*C}this.refresh(),k(),E()},refresh(){const x=!!(y.rain||y.snow);p.visible=x&&!s(),p.visible&&D(0),x&&s()?b():T()},place(x,L){z=x.elevation,P=z+(x.wallHeight||3)+.05,S=P+3.5,R=L,k(),E(),p.visible&&D(0)},get overcast(){return y.clouds||0},get flash(){return tt},get animating(){return p.visible||!!y.storm||Math.abs(w-(y.clouds||0))>.01||tt>0},update(x){H+=x;let L=!1;const C=y.clouds||0;if(Math.abs(w-C)>.01?(w+=(C-w)*(1-Math.exp(-x*1.5)),L=!0):w!==C&&(w=C,L=!0),w>0)for(const B of c)B.userData.a+=x*.012;return y.storm&&(X-=x,X<=0&&(tt=1,X=4+Math.random()*8)),tt>0&&(tt=Math.max(0,tt-x*3.2),L=!0),w>0&&(k(),E()),p.visible&&(D(x),L=!0),L},dispose(){T(),l.dispose(),g.dispose(),_.dispose(),c.forEach(x=>x.material.dispose()),r.parent?.remove(r)}}}const sM=new URL("media/acs-tv.jpg",document.baseURI).href;class Xl{constructor(){this.color=new Zt("#3a5a9a"),this.playing=!1,this.pending=!1,this.texture=new G1().load(sM,t=>{try{const e=document.createElement("canvas");e.width=e.height=8;const i=e.getContext("2d");i.drawImage(t.image,0,0,8,8);const s=i.getImageData(0,0,8,8).data;let o=0,r=0,a=0;for(let c=0;c<s.length;c+=4)o+=s[c],r+=s[c+1],a+=s[c+2];const l=s.length/4;this.color.setRGB(o/l/255,r/l/255,a/l/255,vn).multiplyScalar(2.2)}catch{}this.pending=!0,Xl.onReady?.()}),this.texture.colorSpace=vn}play(){}pause(){}tick(){return this.pending?(this.pending=!1,!0):!1}}const pl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const oM=new Vl(-1,1,1,-1,0,1);class rM extends dn{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}}const aM=new rM;class ql{constructor(t){this._mesh=new ne(aM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,oM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class lM extends ar{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=uo.clone(t.uniforms),this.material=new Mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ql(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ff extends ar{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class cM extends ar{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new de);this._width=i.width,this._height=i.height,e=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lM(pl),this.copyPass.material.blending=ss,this.timer=new Z1}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ff!==void 0&&(r instanceof Ff?i=!0:r instanceof cM&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class uM extends ar{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const hM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends ar{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new de(t.x,t.y):new de(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(o,r,{type:Kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new Hn(o,r,{type:Kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Hn(o,r,{type:Kn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}const a=hM;this.highPassUniforms=uo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new de(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=uo.clone(pl.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,premultipliedAlpha:!0,blending:Jo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new di,this._fsQuad=new ql(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new de(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=sr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const s=[],o=[];for(let r=1;r<t;r+=2){const a=e[r],l=r+1<t?e[r+1]:0,c=a+l;s.push((r*a+(r+1)*l)/c),o.push(c)}return new Mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}sr.BlurDirectionX=new de(1,0);sr.BlurDirectionY=new de(0,1);const $a={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fM extends ar{constructor(){super(),this.isOutputPass=!0,this.uniforms=uo.clone($a.uniforms),this.material=new S0({name:$a.name,uniforms:this.uniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader}),this._fsQuad=new ql(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},He.getTransfer(this._outputColorSpace)===Je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Iu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ol?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ou&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const br=new j;function Ri(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;br.copy(t),br[i]=0,br.normalize();const c=.5*r/(r+a),d=1-br.angleTo(n)/l;return Math.sign(br[e])===1?d*c:a/(r+a)+c+c*(1-d)}class ih extends Zn{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new j,c=new j,d=new j(t,e,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new j,p=.5/r;for(let m=0,b=0;m<h.length;m+=3,b+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=d.x*Math.sign(l.x)+c.x*o,h[m+1]=d.y*Math.sign(l.y)+c.y*o,h[m+2]=d.z*Math.sign(l.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[b+0]=Ri(_,c,"z","y",o,i),f[b+1]=1-Ri(_,c,"y","z",o,e);break;case 1:_.set(-1,0,0),f[b+0]=1-Ri(_,c,"z","y",o,i),f[b+1]=1-Ri(_,c,"y","z",o,e);break;case 2:_.set(0,1,0),f[b+0]=1-Ri(_,c,"x","z",o,t),f[b+1]=Ri(_,c,"z","x",o,i);break;case 3:_.set(0,-1,0),f[b+0]=1-Ri(_,c,"x","z",o,t),f[b+1]=1-Ri(_,c,"z","x",o,i);break;case 4:_.set(0,0,1),f[b+0]=1-Ri(_,c,"x","y",o,t),f[b+1]=1-Ri(_,c,"y","x",o,e);break;case 5:_.set(0,0,-1),f[b+0]=Ri(_,c,"x","y",o,t),f[b+1]=1-Ri(_,c,"y","x",o,e);break}}static fromJSON(t){return new ih(t.width,t.height,t.depth,t.segments,t.radius)}}const kf=new Map,sh=new WeakSet,pM=n=>sh.has(n);function Z(n,{rough:t=.85,metal:e=0,emissive:i=null,emissiveIntensity:s=1,opacity:o=1}={}){const r=[n,t,e,i,s,o].join("|");let a=kf.get(r);return a||(a=new ii({color:n,roughness:t,metalness:e}),i&&(a.emissive=new Zt(i),a.emissiveIntensity=s),o<1&&(a.transparent=!0,a.opacity=o),sh.add(a),kf.set(r,a)),a}function $(n,t,e,i,{r:s=.02}={}){const o=Math.max(0,Math.min(s,Math.min(n,t,e)/2-.001)),r=o>.002?new ih(n,t,e,2,o):new Zn(n,t,e);return r.translate(0,t/2,0),new ne(r,i)}function Ft(n,t,e,i,s=28){const o=new En(n,t,e,s);return o.translate(0,e/2,0),new ne(o,i)}function N(n,t=0,e=0,i=0){return n.position.set(t,e,i),n}function Si(n){let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Bf=2.4;function lr(n,t){const e=document.createElement("canvas");e.width=e.height=n,t(e.getContext("2d"),n);const i=new Pi(e);return i.wrapS=i.wrapT=tr,i.colorSpace=vn,i.anisotropy=8,i}function ho(n,t){const e=new Zt(n),i={};return e.getHSL(i),e.setHSL(i.h,i.s,Math.min(1,Math.max(0,i.l+t))),`#${e.getHexString()}`}function zf(n){return lr(1024,(t,e)=>{const i=Si(n.length*97+n.charCodeAt(3)),s=16,o=e/s;for(let r=0;r<s;r++){let a=-i()*e*.5;for(;a<e;){const l=e*(.35+i()*.35);t.fillStyle=ho(n,(i()-.5)*.09),t.fillRect(a,r*o,l,o),t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(a,r*o,1.5,o),t.strokeStyle="rgba(0,0,0,0.05)";for(let c=0;c<3;c++){const d=r*o+i()*o;t.beginPath(),t.moveTo(a,d),t.lineTo(a+l,d+(i()-.5)*3),t.stroke()}a+=l}t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(0,r*o,e,1.5)}})}function Hf(n,t,e){return lr(512,(i,s)=>{const o=Si(t*31+n.charCodeAt(2)),r=s/t;i.fillStyle=e,i.fillRect(0,0,s,s);for(let a=0;a<t;a++)for(let l=0;l<t;l++)i.fillStyle=ho(n,(o()-.5)*.05),i.fillRect(a*r+2,l*r+2,r-4,r-4)})}function mM(){return lr(512,(n,t)=>{const e=Si(4242);n.fillStyle="#6d6a66",n.fillRect(0,0,t,t);const i=12,s=t/6,o=t/i;for(let r=0;r<i;r++){const a=r%2?s/2:0;for(let l=-s;l<t+s;l+=s)n.fillStyle=ho("#9b958c",(e()-.5)*.08),n.fillRect(l+a+1.5,r*o+1.5,s-3,o-3)}})}function gM(){return lr(512,(n,t)=>{const e=Si(777);n.fillStyle="#4f7a3a",n.fillRect(0,0,t,t);for(let i=0;i<9e3;i++)n.fillStyle=ho("#5d8a44",(e()-.5)*.18),n.fillRect(e()*t,e()*t,1.5,3)})}function vM(){return lr(512,(n,t)=>{const e=Si(9091),i=2,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=ho("#ecebe7",(e()-.5)*.04),n.fillRect(o*s,r*s,s,s),n.save(),n.beginPath(),n.rect(o*s,r*s,s,s),n.clip();for(let a=0;a<7;a++){n.strokeStyle=`rgba(120,124,132,${.12+e()*.18})`,n.lineWidth=.6+e()*1.6;let l=o*s+e()*s,c=r*s;for(n.beginPath(),n.moveTo(l,c);c<(r+1)*s;)l+=(e()-.5)*34,c+=10+e()*18,n.lineTo(l,c);n.stroke()}n.restore()}n.fillStyle="rgba(150,150,150,0.55)";for(let o=0;o<=i;o++)n.fillRect(o*s-.75,0,1.5,t),n.fillRect(0,o*s-.75,t,1.5)})}function _M(){return lr(512,(n,t)=>{const e=Si(5150),i=4,s=t/i;for(let o=0;o<i;o++)for(let r=0;r<i;r++){n.fillStyle=ho("#6b7079",(e()-.5)*.06),n.fillRect(o*s,r*s,s,s);for(let a=0;a<900;a++){n.fillStyle=ho("#6b7079",(e()-.5)*.22);const l=(o+r)%2===0;n.fillRect(o*s+e()*s,r*s+e()*s,l?3:1,l?1:3)}}})}const Gf={marble:vM,carpet:_M,paving:mM,grass:gM,oak:()=>zf("#c7a47c"),walnut:()=>zf("#94705a"),tile:()=>Hf("#d5dade",4,"#aab0b8"),stone:()=>Hf("#a2a7ae",3,"#7c828b")},Wa=new Map;function U0(n){const t=Gf[n]?n:"oak";return Wa.has(t)||(Wa.set(t,new ii({map:Gf[t](),roughness:t==="marble"?.28:t==="tile"||t==="stone"?.55:t==="grass"||t==="paving"||t==="carpet"?.95:.75})),sh.add(Wa.get(t))),Wa.get(t)}function xM(n,t){const e=new si(n.w,n.d);e.rotateX(-Math.PI/2),e.translate(n.x+n.w/2,0,n.z+n.d/2);const i=e.attributes.position,s=e.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,i.getX(r)/Bf,i.getZ(r)/Bf);const o=new ne(e,U0(t));return o.receiveShadow=!0,o}const xn=.2,O0=.1,Vf=.14,zo=1e-4,$f=.15,Wf=.05,yM=.28,wr=n=>Math.round(n*1e3);function MM(n){const t=new Map,e=(a,l)=>{const c=`${a}:${wr(l)}`;return t.has(c)||t.set(c,{axis:a,c:l,edges:[],openings:[]}),t.get(c)};for(const a of n.roomParts)e("x",a.z).edges.push({a:a.x,b:a.x+a.w,inside:1,room:a.id}),e("x",a.z+a.d).edges.push({a:a.x,b:a.x+a.w,inside:-1,room:a.id}),e("z",a.x).edges.push({a:a.z,b:a.z+a.d,inside:1,room:a.id}),e("z",a.x+a.w).edges.push({a:a.z,b:a.z+a.d,inside:-1,room:a.id});for(const a of n.openings){const l=a.from[1]===a.to[1],c=l?`x:${wr(a.from[1])}`:`z:${wr(a.from[0])}`,d=t.get(c);if(!d)continue;const h=l?[a.from[0],a.to[0]]:[a.from[1],a.to[1]];d.openings.push({...a,a:Math.min(...h),b:Math.max(...h)})}const i=[];for(const a of t.values()){const l=[...new Set([...a.edges,...a.openings].flatMap(d=>[wr(d.a),wr(d.b)]))].sort((d,h)=>d-h).map(d=>d/1e3),c=[];for(let d=0;d<l.length-1;d++){const h=(l[d]+l[d+1])/2,u=a.edges.filter(_=>_.a<h&&h<_.b);if(!u.length||u.length>1&&u.every(_=>_.room===u[0].room))continue;const f={axis:a.axis,c:a.c,a:l[d],b:l[d+1],kind:u.length>1?"interior":"exterior",inside:u[0].inside,opening:a.openings.find(_=>_.a<h&&h<_.b)||null},g=c[c.length-1];g&&Math.abs(g.b-f.a)<zo&&g.kind===f.kind&&g.inside===f.inside&&g.opening===f.opening?g.b=f.b:c.push(f)}c.forEach((d,h)=>{d.freeA=!(c[h-1]&&Math.abs(c[h-1].b-d.a)<zo),d.freeB=!(c[h+1]&&Math.abs(c[h+1].a-d.b)<zo)}),i.push(...c)}const s=a=>!a.opening||a.opening.type==="window",o=a=>(a.kind==="exterior"?xn:O0)/2,r=(a,l)=>i.filter(c=>c.axis!==a.axis&&s(c)&&Math.abs(c.c-l)<zo&&c.a-zo<=a.c&&a.c<=c.b+zo);for(const a of i)a.extA=a.freeA?Math.max(0,...r(a,a.a).map(o)):0,a.extB=a.freeB?Math.max(0,...r(a,a.b).map(o)):0;return i}function Xf(n){const t=[];for(const{x:i,z:s,w:o,d:r}of n){const a=[[i,s,i+o,s,"h",-1],[i,s+r,i+o,s+r,"h",1],[i,s,i,s+r,"v",-1],[i+o,s,i+o,s+r,"v",1]];for(const[l,c,d,h,u,f]of a){const g=u==="h"?c:l;let _=[[u==="h"?l:c,u==="h"?d:h]];for(const p of n){if(!(u==="h"?f<0?Math.abs(p.z+p.d-g)<1e-6:Math.abs(p.z-g)<1e-6:f<0?Math.abs(p.x+p.w-g)<1e-6:Math.abs(p.x-g)<1e-6))continue;const[b,T]=u==="h"?[p.x,p.x+p.w]:[p.z,p.z+p.d];_=_.flatMap(([y,w])=>[[y,Math.min(w,b)],[Math.max(y,T),w]].filter(([R,z])=>z-R>1e-6))}for(const[p,m]of _)t.push(u==="h"?[p,g,m,g]:[g,p,g,m])}}return t}function bM(n,t){const e=Math.max(n.x,t.x),i=Math.min(n.x+n.w,t.x+t.w),s=Math.max(n.z,t.z),o=Math.min(n.z+n.d,t.z+t.d);if(e>=i-1e-6||s>=o-1e-6)return[n];const r=[];return s>n.z&&r.push({x:n.x,z:n.z,w:n.w,d:s-n.z}),o<n.z+n.d&&r.push({x:n.x,z:o,w:n.w,d:n.z+n.d-o}),e>n.x&&r.push({x:n.x,z:s,w:e-n.x,d:o-s}),i<n.x+n.w&&r.push({x:i,z:s,w:n.x+n.w-i,d:o-s}),r}function wM(n,t=n.levels[0]){const e=new be,i=[],s=t.wallHeight,o=Math.min(n.interiorWallHeight,s),r=n.roomParts.filter(B=>B.level===t.id),a=n.openings.filter(B=>B.level===t.id),{minX:l,minZ:c,maxX:d,maxZ:h}=t.bounds,u=new ii({color:"#1d2232",roughness:.9});if(u.userData.live=!0,t.elevation===0){const B=$(d-l+.7,.3,h-c+.7,Z("#141927",{rough:.9}),{r:.12});N(B,(l+d)/2,-.305,(c+h)/2),B.receiveShadow=!0,e.add(B)}else{const B=u;for(const Y of r){const K=$(Y.w+xn,Fr-.01,Y.d+xn,B,{r:0});N(K,Y.x+Y.w/2,-Fr,Y.z+Y.d/2),K.receiveShadow=!0,e.add(K)}}for(const B of r){const Y=xM(B,B.floor);Y.userData={kind:"room",id:B.id},i.push(Y),e.add(Y)}const f=new di({color:"#03050b",transparent:!0,opacity:.6,depthWrite:!1,side:qn}),g=o+.06;for(const B of new Set(r.filter(Y=>Y.active===!1).map(Y=>Y.id))){const Y=r.filter(K=>K.id===B);for(const K of Y){const at=new ne(new si(K.w,K.d),f);at.rotation.x=-Math.PI/2,at.position.set(K.x+K.w/2,g+.002,K.z+K.d/2),at.renderOrder=5,e.add(at)}for(const[K,at,xt,W]of Xf(Y)){const Q=Math.hypot(xt-K,W-at),Tt=new ne(new si(Q,g),f);Tt.position.set((K+xt)/2,g/2+.002,(at+W)/2),at===W?Tt.rotation.y=0:Tt.rotation.y=Math.PI/2,Tt.renderOrder=5,e.add(Tt)}}const _=Z(t.wallColor||"#e7e3db",{rough:.95}),p=Z("#262b3a",{rough:.8}),m=[_,_,p,_,_,_],b=new di({colorWrite:!1,depthWrite:!1}),T=new ii({color:"#9cc0ff",roughness:.08,transparent:!0,opacity:.22,emissive:"#3d5fae",emissiveIntensity:.5}),y=Z("#2c3142",{rough:.6}),w=(B,Y,K,at,xt,W,Q=m,Tt=e)=>{const Pt=K-Y,ct=B.axis==="x"?new Zn(Pt,xt-at,W):new Zn(W,xt-at,Pt),zt=new ne(ct,Q),ie=(Y+K)/2;return zt.position.set(B.axis==="x"?ie:B.c,(at+xt)/2,B.axis==="x"?B.c:ie),zt.castShadow=zt.receiveShadow=!0,Tt.add(zt),zt},R=new Map,z=(B,Y)=>{const K=`${B},${Y}`;if(!R.has(K)){const at={nx:B,nz:Y,tall:new be,curb:new be,near:null,up:1};e.add(at.tall,at.curb),R.set(K,at)}return R.get(K)},S=r.filter(B=>!B.outdoor);for(const B of MM({roomParts:S,openings:a})){const Y=B.kind==="exterior",K=Y?xn:O0,at=B.a-B.extA,xt=B.b+B.extB,W=B.opening?.type;let Q=e;if(Y&&W!=="open"){const Pt=(ct,zt)=>{const ie=w(B,at,xt,ct,zt,K+.02,b,e);ie.receiveShadow=!1};W==="window"?(Pt(0,B.opening.sill),Pt(Math.min(B.opening.head,s),s+.05)):Pt(0,s+.05)}if(Y){const Pt=z(B.axis==="z"?-B.inside:0,B.axis==="x"?-B.inside:0);W!=="door"&&w(B,at,xt,0,Vf,K,m,Pt.curb),Q=Pt.tall}if(W==="door"||W==="open")continue;const Tt=Y?s:o;if(W==="window"&&Y){const{sill:Pt,head:ct}=B.opening;w(B,at,xt,0,Pt,K,m,Q),w(B,at,xt,Math.min(ct,s),s,K,m,Q);const zt=w(B,at,xt,Pt,ct,.03,T,Q);zt.castShadow=!1;const ie=.05,fe=[[at,at+ie,Pt,ct],[xt-ie,xt,Pt,ct],[at,xt,Pt,Pt+ie],[at,xt,ct-ie,ct]];xt-at>1.2&&fe.push([(at+xt)/2-ie/2,(at+xt)/2+ie/2,Pt,ct]);for(const[Me,Oe,Ee,We]of fe)w(B,Me,Oe,Ee,We,.07,y,Q);continue}W!=="window"&&(w(B,at,xt,0,Tt,K,m,Q),!Y&&o<s&&(w(B,at,xt,o,s,.04,b).receiveShadow=!1))}for(const B of S){const Y=new ne(new Zn(B.w+xn,.06,B.d+xn),b);Y.position.set(B.x+B.w/2,s+.03,B.z+B.d/2),Y.castShadow=!0,e.add(Y)}const P=new be;P.visible=!1,e.add(P);const F=n.levels.filter(B=>!B.landscape&&B.elevation>t.elevation),V=n.roomParts.filter(B=>!B.outdoor&&F.some(Y=>Y.id===B.level)).map(B=>({x:B.x-xn/2,z:B.z-xn/2,w:B.w+xn,d:B.d+xn}));let H=S.map(B=>({x:B.x-xn/2,z:B.z-xn/2,w:B.w+xn,d:B.d+xn}));for(const B of V)H=H.flatMap(Y=>bM(Y,B));const tt=Z("#bdb7ad",{rough:.95}),X=new be,M=new be;X.visible=M.visible=!1,e.add(X,M);const D=S.map(B=>({x:B.x-xn/2,z:B.z-xn/2,w:B.w+xn,d:B.d+xn}));for(const[B,Y]of[[X,H],[M,D]])for(const K of Y){if(K.w<.05||K.d<.05)continue;const at=$(K.w,.14,K.d,tt,{r:0});N(at,K.x+K.w/2,s,K.z+K.d/2),at.receiveShadow=!0,B.add(at)}const E=Z(t.wallColor||"#e7e3db",{rough:.95});for(const[B,Y,K,at]of Xf(S.map(xt=>({x:xt.x,z:xt.z,w:xt.w,d:xt.d})))){const xt=Math.hypot(K-B,at-Y)+xn;for(const W of F.length?[M]:[X,M]){const Q=Y===at?$(xt,.55,xn,E,{r:0}):$(xn,.55,xt,E,{r:0});N(Q,(B+K)/2,s,(Y+at)/2),Q.castShadow=!0,W.add(Q)}}const k=n.raise||0;if(t.elevation===0&&!t.landscape&&k>.01){const B=$(d-l+.7,k-.002,h-c+.7,Z("#cbc3b4",{rough:.9}),{r:.02});N(B,(l+d)/2,-k,(c+h)/2),B.receiveShadow=!0,B.castShadow=!0,P.add(B)}let x=!1;const L=Vf/s,C=B=>{const Y=B.up===0;B.curb.visible=Y,B.tall.visible=!Y,B.tall.scale.y=L+(1-L)*B.up*B.up*(3-2*B.up)};return{group:e,floors:i,glass:T,solid(B,Y=!1){x=B,P.visible=B,u.color.set(B?t.wallColor||"#e7e3db":"#1d2232"),X.visible=B&&!Y,M.visible=B&&Y},view(B,Y){for(const K of R.values()){const at=x?-1:K.nx*B+K.nz*Y;K.near===null?(K.near=at>$f,K.up=K.near?0:1,C(K)):K.near=at>$f+(K.near?-Wf:Wf)}},update(B){let Y=!1,K=!1;for(const at of R.values()){const xt=at.near?0:1;if(at.up===xt)continue;const W=B/yM;at.up=xt>at.up?Math.min(xt,at.up+W):Math.max(xt,at.up-W),C(at),at.up===xt?K=!0:Y=!0}return Y?"moving":K?"stopped":null}}}const Os="#a98459",Ho="#5a4334",ms="#eceae5",Tn="#1b1c21",Go="#9a9fa8",Pe=(...n)=>{const t=new be;return t.add(...n.flat().filter(Boolean)),t};function ml(n,t=.75){return`#${new Zt(n).multiplyScalar(t).getHexString()}`}function ki(n,t,e,i,s=.06,o=.022){const r=[];for(const a of[-1,1])for(const l of[-1,1])r.push(N(Ft(o,o*.8,e,i,10),a*(n/2-s),0,l*(t/2-s)));return r}function qf(n,t,e,i){const s=Z(e,{rough:1}),o=Z(ml(e,.82),{rough:1}),r=.2,a=n-r*2,l=[...ki(n,t,.1,Z(Tn,{rough:.5}),.08),N($(n,.2,t,o,{r:.05}),0,.1,0),N($(a,.52,.24,o,{r:.09}),0,.3,-t/2+.12)];for(const d of[-1,1])l.push(N($(r,.36,t,o,{r:.08}),d*(n/2-r/2),.3,0));const c=a/i;for(let d=0;d<i;d++){const h=-a/2+c*(d+.5);l.push(N($(c-.02,.17,t-.3,s,{r:.06}),h,.3,.1));const u=N($(c-.04,.36,.16,s,{r:.07}),h,.46,-t/2+.3);u.rotation.x=-.14,l.push(u)}return Pe(l)}function Xa(n=Tn){const t=Z(n,{rough:.7}),e=N($(.42,.4,.04,t,{r:.02}),0,.47,-.2);return e.rotation.x=-.1,Pe(...ki(.42,.42,.44,t,.04,.015),N($(.44,.05,.44,t,{r:.02}),0,.42,0),e)}const SM="#e6e0d4",Nr=["#3f7d47","#4b8f50","#356b3e","#5a9a55"];function Nc(n,t,e,i){const s=new Zn(n,e,t);s.translate(0,e/2,0);const o=s.attributes.position,r=s.attributes.uv;for(let a=0;a<o.count;a++)r.setXY(a,o.getX(a)/2.4,o.getZ(a)/2.4);return new ne(s,U0(i))}function Uc(n,t,e,i,s=Nr,o=7){const r=Si(i),a=new be;for(let l=0;l<o;l++){const c=Math.min(n,e)*(.5+r()*.35),d=new ne(new ea(c,1),Z(s[l%s.length],{rough:.95})),h=r()*Math.PI*2;d.position.set(Math.cos(h)*(n-c)*r(),(r()-.5)*t*.8,Math.sin(h)*(e-c)*r()),d.scale.set(1,t/Math.max(n,e)*1.1+.2,1),a.add(d)}return a}let Us=null;function EM(){if(Us)return Us;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#2a9fc4",t.fillRect(0,0,256,256);const e=Si(4242);t.strokeStyle="rgba(190,240,255,0.35)";for(let i=0;i<70;i++){t.lineWidth=.8+e()*1.6;let s=e()*256,o=e()*256;t.beginPath(),t.moveTo(s,o);for(let r=0;r<4;r++)s+=(e()-.5)*50,o+=(e()-.5)*50,t.lineTo(s,o);t.stroke()}return Us=new Pi(n),Us.wrapS=Us.wrapT=tr,Us.colorSpace=vn,Us.userData.shared=!0,Us}const Oc=n=>(n.userData.noShadow=!0,n),Yf=["#f2f4f7","#cfe0f5","#1f3a68","#e9e2d6","#2e3440"],Kf=["#e8c4a4","#c99a76","#a8784f","#f0d2b8"],Zf=["#1d1612","#3a2a1e","#2b2b2b","#5a3d27"];function qa({pose:n="stand",look:t=0,shirt:e,pants:i="#232a3a"}={}){const s=Z(e||Yf[t%Yf.length],{rough:.85}),o=Z(i,{rough:.85}),r=Z(Kf[t%Kf.length],{rough:.7}),a=Z(Zf[t%Zf.length],{rough:.9}),l=Z("#141414",{rough:.6}),c=new ne(new Hi(.105,18,14),r),d=new ne(new Hi(.11,18,10,0,Math.PI*2,0,Math.PI*.55),a),h=new be;return n==="sit"?(h.add(N($(.34,.14,.44,o,{r:.05}),0,.49-.02,.14),N($(.3,.47,.12,o,{r:.04}),0,.02,.36),N($(.3,.05,.22,l,{r:.02}),0,0,.42),N($(.38,.56,.22,s,{r:.07}),0,.49+.08,-.07),N($(.08,.26,.09,s,{r:.035}),-.23,.49+.36,-.04),N($(.08,.26,.09,s,{r:.035}),.23,.49+.36,-.04),N($(.075,.075,.3,r,{r:.03}),-.2,.49+.34,.12),N($(.075,.075,.3,r,{r:.03}),.2,.49+.34,.12),N($(.08,.08,.08,r,{r:.03}),0,.49+.64,-.06)),c.position.set(0,.49+.8,-.05)):(h.add(N($(.13,.82,.15,o,{r:.05}),-.085,.03,0),N($(.13,.82,.15,o,{r:.05}),.085,.03,0),N($(.14,.05,.26,l,{r:.02}),-.085,0,.04),N($(.14,.05,.26,l,{r:.02}),.085,0,.04),N($(.4,.6,.23,s,{r:.08}),0,.82,0),N($(.085,.58,.1,s,{r:.04}),-.245,.84,0),N($(.085,.58,.1,s,{r:.04}),.245,.84,0),N($(.08,.08,.08,r,{r:.03}),0,1.4,0)),c.position.set(0,1.56,0)),d.position.copy(c.position).add(new j(0,.012,-.012)),h.add(c,d),h}function TM(n){return[N($(n,.04,.65,Z(Os,{rough:.55}),{r:.012}),0,.72,0),...ki(n,.65,.72,Z(Tn),.06,.02),N($(.56,.34,.025,Z(Tn,{rough:.3}),{r:.008}),0,.86,-.18),N($(.2,.1,.12,Z(Tn),{r:.008}),0,.76,-.18)]}function Ks(n,t,e,i,s,o){const r=[];for(let a=1;a<s;a++)r.push(N($(.008,t,.006,o,{r:0}),-n/2+n/s*a,e,i));return r}const F0={rug({size:n=[2,1.4],color:t="#3b4a66"}){const e=Pe(N($(n[0],.016,n[1],Z(t,{rough:1}),{r:.006}),0,0,0),N($(n[0]-.24,.018,n[1]-.24,Z(ml(t,1.18),{rough:1}),{r:.006}),0,0,0));return e.userData.flat=!0,e},sofa({width:n=2.2,color:t="#8b93a7"}){const e=qf(n,.95,t,n>2?3:2),i=N($(.36,.36,.12,Z("#d9b98a",{rough:1}),{r:.05}),-n/2+.42,.46,-.1);return i.rotation.set(-.25,.3,.1),e.add(i),e},armchair({color:n="#c28a5a"}){return qf(.92,.88,n,1)},coffeeTable({width:n=1.1}){const t=Z(Os,{rough:.6});return Pe(N($(n,.04,.58,t,{r:.015}),0,.36,0),N($(n-.16,.02,.44,Z(Tn,{rough:.5}),{r:.008}),0,.14,0),...ki(n,.58,.36,Z(Tn,{rough:.5}),.07,.015),N($(.24,.035,.17,Z("#c9553f",{rough:.9}),{r:.006}),.22,.4,.05),N(Ft(.05,.04,.09,Z(ms,{rough:.4})),-.3,.4,-.08))},tv({width:n=1.7}){const t=n*.84,e=t*.5625,i=new ii({color:"#05070c",roughness:.25,emissive:"#27407a",emissiveIntensity:.35});return Pe(N($(n,.36,.4,Z(Ho,{rough:.6}),{r:.015}),0,.1,0),...ki(n,.4,.1,Z(Tn),.08,.015),...Ks(n,.3,.13,.2,3,Z(Tn)),N($(t+.03,e+.03,.035,Z(Tn,{rough:.4}),{r:.008}),0,.72,-.15),N($(t-.02,e-.02,.01,i,{r:0}),0,.745,-.129),N($(.5,.07,.09,Z("#2a2c33",{rough:.7}),{r:.02}),0,.46,.05))},tvStand({width:n=1.5}){return Pe(N($(n,.36,.4,Z(Ho,{rough:.6}),{r:.015}),0,.1,0),...ki(n,.4,.1,Z(Tn),.08,.015),...Ks(n,.3,.13,.2,3,Z(Tn)))},sideboard({width:n=1.6}){return Pe(...ki(n,.42,.16,Z(Tn),.07,.015),N($(n,.6,.42,Z(Os,{rough:.6}),{r:.015}),0,.16,0),...Ks(n,.54,.19,.21,4,Z(Ho)),N(Ft(.07,.05,.26,Z("#3d6b8c",{rough:.35})),-n/2+.3,.76,0),N($(.3,.05,.2,Z("#d8c9a8",{rough:.9}),{r:.006}),n/2-.35,.76,0))},diningSet({width:n=1.8,chairs:t=6}){const i=Z("#b48d63",{rough:.55}),s=Pe(N($(n,.05,.95,i,{r:.02}),0,.71,0),...ki(n,.95,.71,Z(Tn,{rough:.5}),.1,.028),N(Ft(.16,.1,.07,Z(ms,{rough:.4})),0,.76,0)),o=Math.ceil(t/2);for(let r=0;r<t;r++){const a=r<o?1:-1,l=r<o?r:r-o,c=r<o?o:t-o,d=Xa("#2b2e37");d.position.set(-n/2+n/c*(l+.5),0,a*(.95/2+.12)),d.rotation.y=a>0?Math.PI:0,s.add(d)}return s},island({width:n=2,stools:t=3}){const e=Pe(N($(n-.12,.88,.62,Z("#39424f",{rough:.7}),{r:.015}),0,0,-.04),N($(n,.05,.86,Z("#e9e7e2",{rough:.3}),{r:.015}),0,.88,0));for(let i=0;i<t;i++){const s=-n/2+n/t*(i+.5);e.add(Pe(N(Ft(.16,.16,.012,Z(Tn,{rough:.4})),s,0,.62),N(Ft(.015,.015,.64,Z(Go,{rough:.3,metal:.8}),10),s,0,.62),N(Ft(.17,.15,.05,Z("#c28a5a",{rough:.9})),s,.64,.62)))}return e},kitchen({width:n=3,upper:t=!0}){const e=Z("#e4e1da",{rough:.6}),i=Z("#b9b6ae"),s=Math.max(2,Math.round(n/.6)),o=Pe(N($(n,.86,.6,e,{r:.008}),0,0,0),...Ks(n,.78,.06,.3,s,i),N($(n+.02,.04,.63,Z("#33363d",{rough:.35}),{r:.008}),0,.86,.005),N($(.58,.012,.5,Z("#0c0d10",{rough:.15}),{r:0}),-n/4,.9,0),N($(.5,.012,.38,Z(Go,{rough:.3,metal:.9}),{r:0}),n/4,.9,.02),N(Ft(.015,.015,.24,Z(Go,{rough:.25,metal:.9}),10),n/4,.9,-.22));return t&&o.add(N($(n,.72,.35,e,{r:.008}),0,1.48,-.125),...Ks(n,.66,1.51,.05,s,i),N($(.7,.1,.42,Z("#2f3239",{rough:.4,metal:.4}),{r:.008}),-n/4,1.42,-.09)),o},fridge(){const n=Z("#c5c9d0",{rough:.35,metal:.5});return Pe(N($(.7,1.92,.68,n,{r:.025}),0,0,0),N($(.66,.008,.005,Z("#7c8088"),{r:0}),0,1.25,.34),N($(.02,.5,.03,Z("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,1.34,.35),N($(.02,.4,.03,Z("#70747c",{metal:.7,rough:.3}),{r:.008}),-.26,.76,.35))},bed({width:n=1.6,color:t="#7f8fb5"}){const i=Z("#f1efea",{rough:1}),s=Pe(N($(n+.1,.26,2.1+.04,Z(Ho,{rough:.7}),{r:.03}),0,.04,0),N($(n+.16,1.02,.1,Z(ml(t,.6),{rough:1}),{r:.04}),0,0,-2.1/2),N($(n,.2,2.1-.06,i,{r:.07}),0,.28,.02),N($(n+.05,.13,2.1*.63,Z(t,{rough:1}),{r:.06}),0,.4,2.1*.17),N($(n+.06,.05,.3,Z(ml(t,.8),{rough:1}),{r:.02}),0,.5,2.1*.36));for(const o of[-1,1]){const r=N($(n/2-.14,.13,.42,i,{r:.06}),o*n/4,.46,-.6900000000000001);r.rotation.x=-.18,s.add(r)}return s},nightstand(){return Pe(N($(.46,.44,.4,Z(Os,{rough:.6}),{r:.015}),0,.06,0),...ki(.46,.4,.06,Z(Tn),.06,.014),N($(.4,.006,.005,Z(Ho),{r:0}),0,.28,.2))},dresser({width:n=1.3}){const t=Pe(...ki(n,.45,.1,Z(Tn),.06,.015),N($(n,.74,.45,Z(ms,{rough:.6}),{r:.015}),0,.1,0),N(Ft(.09,.07,.18,Z("#c9a15e",{rough:.4})),n/2-.3,.84,0));for(let e=1;e<3;e++)t.add(N($(n-.06,.006,.005,Z("#b9b6ae"),{r:0}),0,.1+.247*e,.226));return t},plant({height:n=1.2}){const t=Si(Math.round(n*1e3)),e=[Z("#3f7d52",{rough:.9}),Z("#4f9462",{rough:.9}),Z("#35694a",{rough:.9})],i=Pe(N(Ft(.17,.12,.3,Z("#d7d0c4",{rough:.8})),0,0,0),N(Ft(.15,.15,.02,Z("#3a2c22",{rough:1})),0,.285,0),N(Ft(.015,.02,n*.55,Z("#6b4a33",{rough:1}),8),0,.3,0)),s=Math.round(6+n*5);for(let o=0;o<s;o++){const r=o/(s-1),a=.5+r*(n-.62),l=.28*Math.sin(Math.PI*(.25+r*.7)),c=t()*Math.PI*2,d=new ne(new ea(.13+t()*.1,1),e[o%3]);d.position.set(Math.cos(c)*l*t(),a,Math.sin(c)*l*t()),d.scale.y=.75+t()*.3,i.add(d)}return i},vanity({width:n=1}){const t=new ii({color:"#b9c7dc",roughness:.12,metalness:.9});return Pe(N($(n,.62,.48,Z(Os,{rough:.6}),{r:.012}),0,.2,0),...Ks(n,.56,.23,.24,2,Z(Ho)),N($(n+.03,.04,.5,Z(ms,{rough:.25}),{r:.012}),0,.82,0),N(Ft(.19,.15,.1,Z(ms,{rough:.2})),0,.86,.02),N(Ft(.012,.012,.2,Z(Go,{rough:.2,metal:.9}),10),0,.86,-.18),N($(n*.82,.8,.025,t,{r:.01}),0,1.08,-.225))},bathtub(){return Pe(N($(1.7,.56,.78,Z(ms,{rough:.25}),{r:.1}),0,0,0),N($(1.5,.02,.58,Z("#9fd3ec",{rough:.1,emissive:"#1d4f6b",emissiveIntensity:.25}),{r:.009}),0,.545,0),N(Ft(.014,.014,.2,Z(Go,{rough:.2,metal:.9}),10),-.74,.56,0))},toilet(){const n=Z(ms,{rough:.25}),t=N(Ft(.19,.13,.4,n),0,0,.1);t.scale.z=1.25;const e=N(Ft(.2,.2,.03,n),0,.4,.1);return e.scale.z=1.25,Pe(N($(.38,.78,.17,n,{r:.03}),0,0,-.24),t,e)},desk({width:n=1.4,staff:t=!1,look:e=0}){const i=Xa("#2b2e37");i.position.z=.5,i.rotation.y=Math.PI;const s=[...TM(n),i];if(t){const o=qa({pose:"sit",look:e});o.position.z=.48,o.rotation.y=Math.PI,s.push(o)}return Pe(...s)},person({pose:n="stand",look:t=0,shirt:e,pants:i}){return n!=="sit"?qa({pose:n,look:t,shirt:e,pants:i}):Pe(Xa("#2b2e37"),qa({pose:n,look:t,shirt:e,pants:i}))},wardrobe({width:n=1.6,height:t=2.1}){return Pe(N($(n,t,.6,Z(ms,{rough:.6}),{r:.015}),0,0,0),...Ks(n,t-.08,.04,.3,Math.max(2,Math.round(n/.55)),Z("#b9b6ae")))},bookshelf({width:n=1,height:t=1.8}){const e=Si(Math.round(n*100+t*7)),i=Z(Os,{rough:.6}),s=Pe(N($(n,t,.04,i,{r:0}),0,0,-.14));for(const a of[-1,1])s.add(N($(.03,t,.32,i,{r:0}),a*(n/2-.015),0,0));const o=Math.round(t/.38),r=["#c9553f","#3d6b8c","#d8c9a8","#4f9462","#8b93a7","#d9b98a"];for(let a=0;a<=o;a++){const l=(t-.03)*(a/o);if(s.add(N($(n,.03,.32,i,{r:0}),0,l,0)),a===o)break;let c=-n/2+.06;for(;c<n/2-.12;){const d=.03+e()*.04,h=.2+e()*.1;s.add(N($(d,h,.2,Z(r[Math.floor(e()*r.length)],{rough:.9}),{r:0}),c+d/2,l+.03,0)),c+=d+.004,e()<.12&&(c+=.12)}}return s},counter({width:n=2.4,depth:t=1.6,staff:e=!1,look:i=1}){const s=Z(ms,{rough:.45}),o=Z(Os,{rough:.5}),r=t/2,a=Xa("#2b2e37");return a.position.z=r-1,Pe(N($(n,1.08,.1,s,{r:.02}),0,0,r-.05),N($(n+.06,.04,.34,o,{r:.012}),0,1.08,r-.12),N($(.1,1.08,t,s,{r:.02}),-n/2+.05,0,0),N($(.1,1.08,t,s,{r:.02}),n/2-.05,0,0),N($(n-.2,.74,.55,s,{r:.01}),0,0,r-.38),N($(n-.2,.03,.6,o,{r:.008}),0,.74,r-.4),N($(.5,.32,.025,Z(Tn,{rough:.3}),{r:.008}),0,.84,r-.55),a,...e?[N(qa({pose:"sit",look:i}),0,0,r-.98)]:[])},atm({width:n=.8,depth:t=.9,height:e=1.78}){const i=t/2,s=Z("#9cc4ff",{rough:.2,emissive:"#5d8fe0",emissiveIntensity:.9});return Pe(N($(n,e-.09,t,Z("#2f3644",{rough:.4,metal:.2}),{r:.03}),0,0,0),N($(n*.62,e*.17,.02,s,{r:.005}),0,e*.58,i+.012),N($(n*.7,.04,.16,Z(Go,{rough:.35,metal:.6}),{r:.01}),0,e*.47,i+.07),N($(n+.016,.09,t+.016,Z("#1f4e9c",{rough:.4}),{r:.02}),0,e-.09,0))},pool({width:n=8,depth:t=4}){const i=Z(SM,{rough:.8}),s=new ii({map:EM(),color:"#ffffff",roughness:.08,metalness:.1,emissive:"#0d5d78",emissiveIntensity:.35,transparent:!0,opacity:.93}),o=new ne(new si(n,t),s);o.rotation.x=-Math.PI/2;const r=o.geometry.attributes.uv;for(let l=0;l<r.count;l++)r.setXY(l,r.getX(l)*n/3,r.getY(l)*t/3);o.position.y=.075;const a=Pe(N($(n+2*.35,.06,t+2*.35,Z("#3f8fa8",{rough:.4}),{r:0}),0,0,0),N($(n+2*.35,.1,.35,i,{r:.02}),0,0,-t/2-.35/2),N($(n+2*.35,.1,.35,i,{r:.02}),0,0,t/2+.35/2),N($(.35,.1,t,i,{r:.02}),-n/2-.35/2,0,0),N($(.35,.1,t,i,{r:.02}),n/2+.35/2,0,0),o);for(let l=0;l<3;l++)a.add(N($(.32,.012,Math.min(1.6,t*.45),Z("#bfe9f3",{rough:.5}),{r:0}),-n/2+.16+l*.32,.06-l*.004,-t/2+Math.min(1.6,t*.45)/2));return a.userData.flat=!0,a},pergola({width:n=4.5,depth:t=3.5,height:e=2.7,walls:i=!0}){const s=Z("#1d2026",{rough:.45,metal:.4}),o=new ii({color:"#cfe8ff",roughness:.05,metalness:.1,transparent:!0,opacity:.18,emissive:"#3b5f8a",emissiveIntensity:.15,depthWrite:!1,side:qn}),r=.1,a=Pe(),l=n>4.2?[-1,0,1]:[-1,1];for(const d of l)for(const h of[-1,1])a.add(N($(r,e,r,s,{r:.01}),d*(n/2-r/2),0,h*(t/2-r/2)));a.add(N($(n,.16,r,s,{r:.01}),0,e-.16,-t/2+r/2)),a.add(N($(n,.16,r,s,{r:.01}),0,e-.16,t/2-r/2));for(const d of[-1,1])a.add(N($(r,.16,t,s,{r:.01}),d*(n/2-r/2),e-.16,0));const c=Math.max(3,Math.round(n/.9));for(let d=1;d<c;d++)a.add(N($(.05,.1,t-.1,s,{r:.008}),-n/2+n*d/c,e-.12,0));if(a.add(Oc(N($(n+.12,.02,t+.12,o,{r:0}),0,e,0))),i){const d=e-.18;a.add(Oc(N($(n-.2,d,.02,o,{r:0}),0,0,-t/2+r/2)));for(const h of[-1,1])a.add(Oc(N($(.02,d,t-.2,o,{r:0}),h*(n/2-r/2),0,0)))}return a.add(N(Nc(n+.2,t+.2,.04,"stone"),0,0,0)),a},lounger({color:n="#eeeae2"}){const t=Z("#2a2d33",{rough:.5,metal:.3}),e=Z(n,{rough:1}),i=N($(.66,.08,.6,e,{r:.03}),0,.3,-.62);return i.rotation.x=.7,Pe(N($(.68,.06,1.9,t,{r:.02}),0,.22,0),...ki(.62,1.8,.22,t,.05,.02),N($(.64,.08,1.3,e,{r:.03}),0,.28,.28),i)},bar({width:n=2.4,stools:t=3}){const e=Z("#6e4c35",{rough:.7}),i=Z("#d9d3c7",{rough:.35}),s=Z("#1d2026",{rough:.5}),o=Pe(N($(n,1.05,.55,e,{r:.02}),0,0,0),N($(n+.12,.05,.72,i,{r:.015}),0,1.05,.06),N($(n,.9,.4,s,{r:.02}),0,0,-1.05),N($(n,.04,.42,i,{r:.01}),0,.9,-1.05),N($(n,.03,.22,e,{r:.006}),0,1.45,-1.16),N($(n,.03,.22,e,{r:.006}),0,1.8,-1.16)),r=Si(Math.round(n*100)),a=["#3d6b3a","#7a2f2a","#c9a25a","#d9e6ea","#2f4b6b"];for(const l of[1.48,1.83])for(let c=-n/2+.12;c<n/2-.1;c+=.11+r()*.06){const d=.18+r()*.1;o.add(N(Ft(.028,.032,d,Z(a[Math.floor(r()*a.length)],{rough:.25}),10),c,l,-1.16))}for(let l=0;l<t;l++){const c=-n/2+n*(l+.5)/t;o.add(N(Ft(.02,.02,.72,s,8),c,0,.62),N(Ft(.18,.16,.06,e,20),c,.72,.62),N(Ft(.16,.2,.02,s,20),c,0,.62))}return o},tree({height:n=4,kind:t="round",seed:e=0}){const i=n*.42,s=t==="olive",o=s?["#7d8f6a","#8fa07a","#6f8360"]:Nr,r=Z(s?"#6d6458":"#5b4331",{rough:1}),a=Uc(n*(s?.32:.3),n*.32,n*(s?.32:.3),31+Math.round(n*10)+e,o,9);return a.position.y=i+n*.28,Pe(N(Ft(.07*(n/4)+.03,.1*(n/4)+.04,i+n*.15,r,10),0,0,0),a)},palm({height:n=5,seed:t=0}){const e=Si(97+Math.round(n*10)+t),i=Z("#8a7354",{rough:1}),s=Z("#4f8a3e",{rough:.9}),o=Pe(),r=8;let a=0;const l=(e()-.5)*.12;for(let h=0;h<r;h++){const u=n/r,f=.14-h*.008;o.add(N(Ft(f*.92,f,u,i,10),a,h*u,0)),a+=l*u}const c=new be;c.position.set(a,n,0);const d=11;for(let h=0;h<d;h++){const u=new be,f=N($(.26,.015,1.7,s,{r:0}),0,0,.85);f.rotation.x=.35+e()*.5,u.add(f),u.rotation.y=h/d*Math.PI*2+e()*.3,c.add(u)}return c.add(N(new ne(new Hi(.16,12,8),Z("#6f5b3e",{rough:1})),0,-.1,0)),o.add(c),o},hedge({width:n=3,height:t=.9,depth:e=.6}){const i=Z("#3c7441",{rough:1}),s=Pe(N($(n,t,e,i,{r:.12}),0,0,0)),o=Si(Math.round(n*31));for(let r=-n/2+.3;r<n/2-.2;r+=.5){const a=new ne(new ea(e*.42,1),Z(Nr[Math.floor(o()*4)],{rough:1}));a.position.set(r+o()*.2,t-e*.18,(o()-.5)*.1),a.scale.y=.55,s.add(a)}return s},planter({width:n=1.4,depth:t=.6,height:e=.5,seed:i=0}){const s=Z("#cfc8bb",{rough:.85}),o=Pe(N($(n,e,t,s,{r:.02}),0,0,0),N($(n-.08,.02,t-.08,Z("#3b2c21",{rough:1}),{r:0}),0,e-.01,0)),r=Math.max(2,Math.round(n/.45));for(let a=0;a<r;a++){const l=Uc(.22,.24,Math.min(.22,t/2-.04),300+a+i,Nr,4);l.position.set(-n/2+n*(a+.5)/r,e+.16,0),o.add(l)}return o},shrub({size:n=.8,seed:t=0}){const e=Uc(n/2,n*.42,n/2,500+Math.round(n*100)+t,Nr,6);return e.position.y=n*.38,Pe(e)},deck({size:n=[4,3]}){const t=Pe(N(Nc(n[0],n[1],.05,"oak"),0,0,0));return t.userData.flat=!0,t},pavers({size:n=[1.2,5]}){const t=Pe(N(Nc(n[0],n[1],.03,"paving"),0,0,0));return t.userData.flat=!0,t},steppingStones({length:n=5,width:t=.6}){const e=Z("#d8d2c6",{rough:.9}),i=Pe(),s=Math.max(2,Math.round(n/.75));for(let o=0;o<s;o++)i.add(N($(t,.03,.45,e,{r:.02}),(o%2-.5)*.08,0,-n/2+n*(o+.5)/s));return i.userData.flat=!0,i},porchSteps({width:n=2.4,steps:t=3,landing:e=1.2}){const o=t*.32+e,r=Z("#e3ddd1",{rough:.75}),a=Pe();for(let l=0;l<t;l++){const c=o/2-l*.32,d=c+o/2;a.add(N($(n,(l+1)*.16,d,r,{r:.012}),0,0,c-d/2))}return a},gardenWall({width:n=10,height:t=1.8}){const e=Z("#e6e1d8",{rough:.95}),i=Z("#b9b2a6",{rough:.8});return Pe(N($(n,t,.22,e,{r:.01}),0,0,0),N($(n+.04,.06,.3,i,{r:.01}),0,t,0))},entryDoor({width:n=1.2,height:t=2.3,raise:e=0}){const i=Z("#23262c",{rough:.5,metal:.4}),s=Z("#6a4a33",{rough:.6}),o=Z("#4d3424",{rough:.7}),r=e,a=Pe(N($(.08,t,.26,i,{r:.01}),-n/2+.04,r,0),N($(.08,t,.26,i,{r:.01}),n/2-.04,r,0),N($(n,.1,.26,i,{r:.01}),0,r+t-.1,0),N($(n-.16,t-.1,.06,s,{r:.01}),0,r,0),N($(.04,.9,.05,Z("#c9b48a",{rough:.3,metal:.8}),{r:.015}),n/2-.22,r+.65,.06),N($(n+1.4,.12,1.3,Z("#e2ddd3",{rough:.9}),{r:.02}),0,r+t+.3,.62));for(let l=-n/2+.25;l<n/2-.2;l+=.18)a.add(N($(.015,t-.4,.07,o,{r:0}),l,r+.2,0));return a},gate({width:n=4,height:t=1.8,kind:e="car"}){const i=Z("#2a2d33",{rough:.5,metal:.4});if(e==="door"){const o=Z("#d9d3c8",{rough:.9}),r=Z("#b9b2a6",{rough:.8});return Pe(N($(.4,t+.25,.4,o,{r:.02}),-n/2-.2,0,0),N($(.4,t+.25,.4,o,{r:.02}),n/2+.2,0,0),N($(.48,.06,.48,r,{r:.01}),-n/2-.2,t+.25,0),N($(.48,.06,.48,r,{r:.01}),n/2+.2,t+.25,0),N($(n,t-.05,.06,i,{r:.01}),0,.05,0),...Array.from({length:Math.max(2,Math.round(n/.22))},(a,l)=>N($(.012,t-.3,.07,Z("#3a3e46",{rough:.5,metal:.4}),{r:0}),-n/2+n*(l+.5)/Math.max(2,Math.round(n/.22)),.18,0)))}const s=Pe(N($(n,.08,.06,i,{r:.01}),0,.05,0),N($(n,.08,.06,i,{r:.01}),0,t-.08,0));for(let o=-n/2+.06;o<=n/2-.05;o+=.14)s.add(N($(.06,t-.1,.04,i,{r:0}),o,.05,0));return s},parasol({size:n=2.6}){const t=Z("#d8d2c6",{rough:.6}),e=Z("#efe9dd",{rough:1}),i=new ne(new Ju(n/2,.45,8,1,!0),e);return i.material.side=qn,Pe(N(Ft(.025,.025,2.3,t,8),0,0,0),N(i,0,2.2,0),N(Ft(.3,.3,.02,t,8),0,0,0))},stairs({width:n=1,depth:t=2.8,height:e=2.9}){const i=Math.max(3,Math.round(e/.18)),s=e/i,o=t/i,r=Z("#d9d4cb",{rough:.9}),a=Z(Os,{rough:.6}),l=new be;for(let f=0;f<i;f++){const g=t/2-o*(f+.5);l.add(N($(n,s*f+s-.03,o,r,{r:0}),0,0,g)),l.add(N($(n+.02,.03,o+.02,a,{r:.008}),0,s*(f+1)-.03,g))}const c=Z(Tn,{rough:.5}),d=Math.atan2(e,t),h=Math.hypot(e,t),u=N($(.04,.04,h,c,{r:.015}),n/2-.03,e/2+.9,0);u.rotation.x=d,l.add(u);for(const f of[.1,.5,.9])l.add(N($(.025,.9,.025,c,{r:0}),n/2-.03,e*f,t/2-t*f));return l}},Al=Object.keys(F0);function AM(n){const t=n.width;switch(n.type){case"rug":return n.size||[2,1.4];case"sofa":return[t||2.2,.95];case"armchair":return[.92,.88];case"coffeeTable":return[t||1.1,.58];case"tv":return[t||1.7,.4];case"tvStand":return[t||1.5,.4];case"sideboard":return[t||1.6,.42];case"diningSet":return[t||1.8,1.9];case"island":return[t||2,1.1];case"kitchen":return[t||3,.62];case"fridge":return[.7,.68];case"bed":return[(t||1.6)+.1,2.14];case"nightstand":return[.46,.4];case"dresser":return[t||1.3,.45];case"plant":return[.45,.45];case"vanity":return[t||1,.5];case"bathtub":return[1.7,.78];case"toilet":return[.4,.66];case"desk":return[t||1.4,.65];case"wardrobe":return[t||1.6,.6];case"bookshelf":return[t||1,.32];case"stairs":return[t||1,n.depth||2.8];case"counter":return[t||2.4,n.depth||1.6];case"atm":return[t||.8,n.depth||.9];case"person":return[.5,.5];case"pool":return[(t||8)+.7,(n.depth||4)+.7];case"pergola":return[t||4.5,n.depth||3.5];case"lounger":return[.68,1.9];case"bar":return[(t||2.4)+.12,1.9];case"tree":return[(n.height||4)*.6,(n.height||4)*.6];case"palm":return[1.2,1.2];case"hedge":return[t||3,n.depth||.6];case"planter":return[t||1.4,n.depth||.6];case"shrub":return[n.size||.8,n.size||.8];case"deck":return n.size||[4,3];case"pavers":return n.size||[1.2,5];case"steppingStones":return[n.width||.6,n.length||5];case"porchSteps":return[t||2.4,(n.steps||3)*.32+(n.landing??1.2)];case"gardenWall":return[t||10,.3];case"gate":return[t||4,.1];case"entryDoor":return[(t||1.2)+1.4,1.3];case"parasol":return[n.size||2.6,n.size||2.6];default:return[.6,.6]}}function CM(n){const t=new be;for(const e of n){const i=F0[e.type];if(!i||!Array.isArray(e.pos)){console.warn(`[plan] skipping furniture of unknown type "${e.type}"`);continue}const s=i(e);s.position.set(e.pos[0],e.y||0,e.pos[1]),s.rotation.y=as.degToRad(e.rot||0);const o=s.userData.flat;s.traverse(r=>{r.isMesh&&(r.castShadow=!o&&!r.userData.noShadow,r.receiveShadow=!r.userData.noShadow)}),t.add(s)}return t}const Fc=n=>n==null?[]:Array.isArray(n)?n:[n],kc=n=>n.split(".")[1]||"",RM=n=>!!n&&!["off","unavailable","unknown","standby"].includes(n.state),LM={s:1,sec:1,min:60,h:3600};function jf(n){if(n==null)return null;if(typeof n=="number")return n;if(typeof n=="string"){if(n.includes("{"))return null;const t=n.split(":").map(Number);return t.some(e=>!Number.isFinite(e))?null:t.length===3?t[0]*3600+t[1]*60+t[2]:t.length===2?t[0]*3600+t[1]*60:t[0]}if(typeof n=="object"){const t=e=>Number(n[e])||0;return t("days")*86400+t("hours")*3600+t("minutes")*60+t("seconds")+t("milliseconds")/1e3}return null}async function PM(n){const t=$e(),e=new Map;if(!t?.states)return e;const i=t.states,s=t.entities||{},o=new Map;for(const[p,m]of Object.entries(s))m?.device_id&&o.set(m.device_id,[...o.get(m.device_id)||[],p]);const r=p=>s[p]?.device_id?o.get(s[p].device_id)||[]:[],a=p=>s[p]?.translation_key,l=new Map,c=Object.keys(i).filter(p=>p.startsWith("automation.")),d=await Promise.all(c.map(p=>t.callWS?.({type:"automation/config",entity_id:p}).then(m=>[p,m?.config],()=>[p,null])));let h=null;if(d.some(([,p])=>p&&JSON.stringify(p).includes('"device_id"')))try{h=new Map((await t.callWS({type:"config/entity_registry/list"})).map(p=>[p.id,p.entity_id]))}catch{h=new Map}const f=p=>typeof p!="string"?null:p.includes(".")?p:h?.get(p)||null,g=p=>Fc(p).map(f).filter(Boolean),_=(p,m)=>{const b=p.action??p.service;return typeof b=="string"&&/\.turn_off$/.test(b)?[...g(p.target?.entity_id),...g(p.entity_id),...g(p.data?.entity_id)].includes(m):p.type==="turn_off"&&f(p.entity_id)===m};for(const[p,m]of d){if(!m)continue;const b=Fc(m.actions??m.action).filter(T=>T&&T.enabled!==!1);for(const T of Fc(m.triggers??m.trigger)){if(!T||T.enabled===!1)continue;const y=T.trigger??T.platform;if(y==="state"&&String(T.to)==="on"||y==="device"&&T.type==="turned_on")for(const R of g(T.entity_id)){const z=b.findIndex(F=>_(F,R));if(z<0)continue;const S=jf(T.for);let P=null;if(S)P={mode:"for",delay:S};else{const F=b.slice(0,z).filter(V=>V.delay!=null).reduce((V,H)=>V+(jf(H.delay)??NaN),0);F>0&&(P={mode:"delay",delay:F})}P&&l.set(R,[...l.get(R)||[],{...P,automation:p,name:i[p]?.attributes?.friendly_name||m.alias||p}])}}}for(const p of n.lights){const m=p.link?.service==="homeassistant"?p.link.id:null;if(!m)continue;const b=r(m),T=kc(m),y=(F,V)=>b.find(H=>a(H)===F)||(i[V]?V:null),w={entity:m,autos:l.get(m)||[]},R=y("auto_off_at",`sensor.${T}_auto_off_at`);R&&(w.tplink={at:R,enabled:y("auto_off_enabled",`switch.${T}_auto_off_enabled`),minutes:y("auto_off_minutes",`number.${T}_turn_off_in`)});const z=b.filter(F=>F.startsWith("number.")&&/timer|countdown/i.test(`${F} ${s[F]?.name||""}`)),S=(F,V)=>{let H=0;for(;H<F.length&&F[H]===V[H];)H++;return H},P=z.sort((F,V)=>S(kc(V),T)-S(kc(F),T))[0];P&&(w.countdown=P),(w.tplink||w.countdown||w.autos.length)&&e.set(p.id,w)}return e}function DM(n,t,e=Date.now(),i=new Map){const s=t[n.entity];if(!RM(s))return null;const o=[];if(n.tplink&&(!n.tplink.enabled||t[n.tplink.enabled]?.state==="on")){const l=Date.parse(t[n.tplink.at]?.state),c=Number(t[n.tplink.minutes]?.state);l>e&&o.push({ends:l,total:Number.isFinite(c)&&c>0?c*60:0,how:"Auto-off"})}if(n.countdown){const l=t[n.countdown],c=Number(l?.state)*(LM[l?.attributes?.unit_of_measurement]||1);if(c>0){const d=Date.parse(l.last_updated)+c*1e3,h=i.get(n.countdown),u=h&&h.since===s.last_changed?Math.max(h.total,c):c;i.set(n.countdown,{since:s.last_changed,total:u}),d>e&&o.push({ends:d,total:u,how:"Timer"})}}for(const l of n.autos){const c=t[l.automation];if(!c||c.state!=="on")continue;let d=null;if(l.mode==="for")d=Date.parse(s.last_changed)+l.delay*1e3;else if(c.attributes?.current>0){const h=Date.parse(c.attributes.last_triggered);h>=Date.parse(s.last_changed)-1e4&&(d=h+l.delay*1e3)}d>e&&o.push({ends:d,total:l.delay,how:l.name})}if(!o.length)return null;const r=o.sort((l,c)=>l.ends-c.ends)[0],a=(r.ends-e)/1e3;return{left:a,total:Math.max(r.total,a),how:r.how}}function k0(n){return n=Math.max(0,Math.ceil(n)),n>=3600?`${Math.floor(n/3600)}h${String(Math.floor(n%3600/60)).padStart(2,"0")}`:n>=60?`${Math.ceil(n/60)}m`:`${n}s`}function IM(n){n=Math.max(0,Math.ceil(n));const t=Math.floor(n/3600),e=Math.floor(n%3600/60),i=n%60,s=o=>String(o).padStart(2,"0");return t?`${t}:${s(e)}:${s(i)}`:`${e}:${s(i)}`}function Bc(n){const t=Math.floor(n/3600),e=Math.round(n%3600/60);return[t?`${t} h`:"",e?`${e} min`:""].filter(Boolean).join(" ")||"0 min"}function NM(n,{sources:t,tick:e},{interval:i=1e3}={}){let s=new Map;const o=new Map;let r=!1;const a=async()=>{try{s=await PM(n)}catch{s=new Map}r||t?.(s)};a();const l=setInterval(a,600*1e3),c=setInterval(()=>{const d=$e()?.states;if(!d||!s.size)return;const h=new Map;for(const[u,f]of s){const g=DM(f,d,Date.now(),o);g&&h.set(u,g)}e?.(h)},i);return()=>{r=!0,clearInterval(c),clearInterval(l)}}const Ya=128,UM=.024;function OM(){const n=document.createElement("canvas");n.width=n.height=Ya;const t=n.getContext("2d"),e=new Pi(n);e.colorSpace=vn;const i=new Qr(new nr({map:e,transparent:!0,depthTest:!1,depthWrite:!1,sizeAttenuation:!1}));i.scale.setScalar(UM),i.renderOrder=11,i.visible=!1;let s="";function o(r){const a=Math.max(0,Math.min(1,r.left/(r.total||r.left||1))),l=k0(r.left),c=r.left<60,d=`${l}|${Math.round(a*240)}|${c}`;if(d===s)return!1;s=d;const h=Ya/2;return t.clearRect(0,0,Ya,Ya),t.beginPath(),t.arc(h,h,60,0,Math.PI*2),t.fillStyle="rgba(12, 16, 24, 0.82)",t.fill(),t.lineWidth=9,t.lineCap="round",t.beginPath(),t.arc(h,h,50,0,Math.PI*2),t.strokeStyle="rgba(255, 255, 255, 0.16)",t.stroke(),t.beginPath(),t.arc(h,h,50,-Math.PI/2,-Math.PI/2+Math.PI*2*a),t.strokeStyle=c?"#ff8a5c":"#ffc24d",t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`700 ${l.length>3?30:36}px system-ui, sans-serif`,t.fillText(l,h,h-6),t.font="600 17px system-ui, sans-serif",t.globalAlpha=.7,t.fillText("off in",h,h+24),t.globalAlpha=1,e.needsUpdate=!0,!0}return{sprite:i,set:o}}const B0=1200,na=n=>n==null?"none":n<800?"good":n<1200?"fair":n<2e3?"poor":"bad",Jf={none:"#8d96a8",good:"#3ccf7a",fair:"#f3c13a",poor:"#ff8a2a",bad:"#ff3b3b"},Sr=[[2200,new Zt("#ff9438")],[3e3,new Zt("#ffbd7a")],[4200,new Zt("#ffe2c2")],[6500,new Zt("#dfe9ff")]];function FM(n,t=new Zt){const e=Math.min(6500,Math.max(2200,n));for(let i=0;i<Sr.length-1;i++){const[s,o]=Sr[i],[r,a]=Sr[i+1];if(e<=r)return t.copy(o).lerp(a,(e-s)/(r-s))}return t.copy(Sr[Sr.length-1][1])}function gl(n,t=new Zt){return n.color?t.set(n.color):FM(n.temp,t)}const gs="#23262e";function _e(){return new ii({color:"#8d8f96",roughness:.6,emissive:"#000000",emissiveIntensity:1})}function Vo(n,t){const e=new Tl(16777215,0,0,1.2,.75,2);return e.position.set(0,t,0),e.target.position.set(0,t-1,0),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=9,e.shadow.bias=-6e-4,e.shadow.normalBias=.03,e.shadow.radius=5,e.userData.max=n,e.userData.canShadow=!0,e}function ln(n,t,{shadow:e=!0,distance:i=0,x:s=0,z:o=0}={}){const r=new Gl(16777215,0,i,2);return r.position.set(s,t,o),e&&(r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.camera.near=.08,r.shadow.camera.far=9,r.shadow.bias=-.003,r.shadow.normalBias=.03,r.shadow.radius=4),r.userData.max=n,r.userData.canShadow=r.castShadow,r}const zc={};function kM(n){if(zc[n])return zc[n];const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");if(n==="radial"){const s=e.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.35,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=s,e.fillRect(0,0,128,128)}else{const s=e.createImageData(128,128);for(let o=0;o<128;o++)for(let r=0;r<128;r++){const a=1-o/127,l=r/127,c=n==="beam"?1:Math.sin(Math.PI*l)**1.4,d=Math.pow(1-a,1.6)*c,h=(o*128+r)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255,s.data[h+3]=Math.round(255*d)}e.putImageData(s,0,0)}const i=new Pi(t);return i.userData.shared=!0,zc[n]=i,i}function au(n,t){const e=new di({map:kM(n),transparent:!0,opacity:0,depthWrite:!1,blending:Jo,side:qn,toneMapped:!1});return e.userData.live=!0,e.userData.strength=t,e}function Hc(n,t,e,i,s=.5,o=!1){const r=new si(n,t);r.translate(0,t/2,0),o&&r.rotateZ(Math.PI);const a=new ne(r,au("up",s));return a.position.set(0,e,i),a.renderOrder=6,a}function BM(n){const t=new Mn({uniforms:{uColor:{value:new Zt("#ffffff")},uOpacity:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal); vUv = uv;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity;
      varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main() {
        float face = pow(abs(dot(normalize(vN), normalize(vV))), 2.2);
        float along = pow(1.0 - vUv.y, 1.7) * smoothstep(0.0, 0.12, vUv.y + 0.02);
        float a = face * along * uOpacity;
        gl_FragColor = vec4(uColor * a, a);
      }`,transparent:!0,depthWrite:!1,blending:Jo,side:qn,toneMapped:!1});return t.userData.live=!0,t.userData.needUv=!0,t.userData.strength=n,t}function Qf(n,t,e,i=.35){const s=new En(t,n,e,32,1,!0);s.translate(0,e/2,0);const o=new ne(s,BM(i*1.6));return o.renderOrder=6,o}function $o(n){const t=n.map(e=>e.material);return(e,i)=>{const s=Math.pow(e,1.2);for(const o of t)o.uniforms?(o.uniforms.uOpacity.value=s*o.userData.strength,i&&o.uniforms.uColor.value.copy(i)):(o.opacity=s*o.userData.strength,i&&o.color.copy(i)),o.visible=s>.002}}const zM={ceiling(n,t){const e=n.y??t-.14;return{parts:[N(Ft(.012,.012,t-e-.05,Z(gs),8),0,e+.05,0)],glow:[N(Ft(.27,.27,.055,_e(),40),0,e,0)],lights:[Vo(n.intensity??20,e-.02)],hit:[.75,.5,.75,e]}},pendant(n,t){const e=n.y??1.8,i=new ne(new Hi(.17,32,20),_e());return i.position.set(0,e,0),{parts:[N(Ft(.006,.006,t-e-.15,Z(gs),6),0,e+.15,0),N(Ft(.04,.05,.05,Z(gs,{rough:.4,metal:.6}),16),0,e+.14,0)],glow:[i],lights:[Vo(n.intensity??9,e-.05)],hit:[.6,.7,.6,e]}},spots(n,t){const e=n.y??t-.16,i=[-.32,0,.32].map(s=>N(Ft(.055,.045,.1,_e(),20),s,e-.05,0));return{parts:[N($(.95,.03,.05,Z(gs,{rough:.5}),{r:.01}),0,e+.05,0)],glow:i,lights:[Vo(n.intensity??20,e-.08)],hit:[1.1,.45,.5,e]}},floor(n){const t=Ft(.14,.19,.3,_e(),32);return{parts:[N(Ft(.15,.16,.025,Z(gs,{rough:.4,metal:.5})),0,0,0),N(Ft(.011,.011,1.3,Z(gs,{rough:.4,metal:.5}),8),0,.02,0)],glow:[N(t,0,1.28,0)],lights:[ln(n.intensity??3.4,1.46)],hit:[.6,1.7,.6,.85]}},table(n){const t=n.y??.5;return{parts:[N(Ft(.065,.075,.02,Z(gs,{rough:.4,metal:.5})),0,t,0),N(Ft(.01,.01,.18,Z(gs,{rough:.4,metal:.5}),8),0,t+.02,0)],glow:[N(Ft(.085,.125,.17,_e(),28),0,t+.18,0)],lights:[ln(n.intensity??1.5,t+.3)],hit:[.5,.6,.5,t+.2]}},strip(n){const t=n.y??1,e=n.length??1,i=Math.max(1,Math.round(e/1)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??1.6)/i,t,{shadow:!1,distance:3.2,x:r,z:.05}))}return{parts:[],glow:[N($(e,.022,.022,_e(),{r:.008}),0,t-.011,0)],lights:s,hit:[e+.2,.4,.4,t]}},chandelier(n,t){const e=n.y??t-.75,i=Z("#c9a25a",{rough:.28,metal:.85}),s=_e(),o=[N(Ft(.008,.008,t-e-.12,i,8),0,e+.12,0),N(Ft(.07,.03,.06,i,20),0,t-.06,0),N(new ne(new Hi(.075,24,16),i),0,e+.05,0),N(Ft(.02,.05,.12,i,16),0,e-.1,0)],r=new ne(new Fi(.4,.008,8,64),i);r.rotation.x=Math.PI/2,o.push(N(r,0,e-.02,0));const a=[],l=6;for(let c=0;c<l;c++){const d=c/l*Math.PI*2,h=Math.cos(d)*.4,u=Math.sin(d)*.4,f=$(.4,.012,.012,i,{r:.004});f.geometry.translate(.2,0,0),f.rotation.y=-d,o.push(N(f,0,e+.03,0)),o.push(N(Ft(.028,.02,.05,i,14),h,e+.03,u));const g=new ne(new Hi(.038,16,12),s);g.scale.y=1.35,a.push(N(g,h,e+.12,u))}for(let c=0;c<12;c++){const d=(c+.5)/12*Math.PI*2,h=new ne(new Qu(.022),s);h.scale.y=1.8,a.push(N(h,Math.cos(d)*.4,e-.09,Math.sin(d)*.4))}return{parts:o,glow:a,lights:[ln(n.intensity??9,e+.05)],hit:[1,.9,1,e]}},sconce(n){const t=n.y??1.8,e=Z("#b8925a",{rough:.35,metal:.75});return{parts:[N($(.07,.16,.02,e,{r:.006}),0,t-.08,.11),N($(.03,.025,.07,e,{r:.004}),0,t-.012,.14)],glow:[N(Ft(.05,.05,.2,_e(),24),0,t-.1,.2)],lights:[ln(n.intensity??1.6,t+.14,{shadow:!1,distance:2.6,z:.2}),ln(n.intensity??1.6,t-.14,{shadow:!1,distance:2.6,z:.2})],hit:[.35,.45,.4,t]}},mirror(n){const t=n.y??1.95,e=n.length??.8,i=Math.max(1,Math.round(e/.8)),s=[];for(let o=0;o<i;o++){const r=-e/2+e/i*(o+.5);s.push(ln((n.intensity??2.2)/i,t-.05,{shadow:!1,distance:2.8,x:r,z:.35}))}return{parts:[N($(e,.045,.04,Z("#cfd2d6",{rough:.3,metal:.7}),{r:.01}),0,t-.0225,.12)],glow:[N($(e-.02,.014,.012,_e(),{r:.004}),0,t-.04,.142)],lights:s,hit:[e+.2,.3,.4,t]}},track(n,t){const e=n.y??t-.03,i=n.length??2,s=Z("#1d1f24",{rough:.45,metal:.4}),o=Math.max(2,Math.round(i/.55)),r=[N($(i,.035,.045,s,{r:.006}),0,e-.035,0)],a=[];for(let d=0;d<o;d++){const h=-i/2+i/o*(d+.5);r.push(N(Ft(.008,.008,.05,s,8),h,e-.085,0)),r.push(N(Ft(.035,.04,.12,s,18),h,e-.2,0)),a.push(N(Ft(.03,.03,.006,_e(),18),h,e-.206,0))}const l=Math.max(1,Math.min(3,Math.round(i/1.2))),c=[];for(let d=0;d<l;d++){const h=-i/2+i/l*(d+.5),u=Vo((n.intensity??18)/l,e-.22);u.position.x=h,u.target.position.x=h,d>0&&(u.castShadow=!1,u.userData.canShadow=!1),c.push(u)}return{parts:r,glow:a,lights:c,hit:[i+.2,.4,.4,e-.15]}},linear(n,t){const e=n.y??t-.02,i=n.length??1.2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??4)/s,e-.18,{shadow:!1,distance:4,x:a}))}return{parts:[N($(i,.02,.07,Z("#2a2d33",{rough:.5,metal:.4}),{r:.004}),0,e-.02,0)],glow:[N($(i-.02,.008,.05,_e(),{r:.002}),0,e-.026,0)],lights:o,hit:[i+.2,.35,.4,e-.1]}},cove(n,t){const e=n.y??t-.25,i=n.length??2,s=Math.max(1,Math.round(i/1)),o=[];for(let r=0;r<s;r++){const a=-i/2+i/s*(r+.5);o.push(ln((n.intensity??2)/s,e+.16,{shadow:!1,distance:2.6,x:a,z:-.02}))}return{parts:[N($(i,.1,.035,Z("#ece9e2",{rough:.9}),{r:.004}),0,e,.05),N($(i,.02,.16,Z("#ece9e2",{rough:.9}),{r:.004}),0,e,-.03)],glow:[N($(i-.04,.012,.012,_e(),{r:.003}),0,e+.03,-.02)],lights:o,glowScale:.45,hit:[i+.2,.35,.4,e]}},garden(n){const t=n.y??0,e=Z("#2b2e33",{rough:.55,metal:.35});return{parts:[N(Ft(.05,.06,.5,e,20),0,t,0),N(Ft(.075,.075,.025,e,24),0,t+.58,0)],glow:[N(Ft(.052,.052,.08,_e(),20),0,t+.5,0)],lights:[ln(n.intensity??1.4,t+.54,{shadow:!1,distance:3.5})],hit:[.3,.7,.3,t+.3]}},downlight(n,t){const e=n.y??t-.01;return{parts:[N(Ft(.065,.065,.012,Z("#e9e9ea",{rough:.4}),28),0,e-.012,0)],glow:[N(Ft(.047,.047,.006,_e(),24),0,e-.017,0)],lights:[Vo(n.intensity??8,e-.03)],hit:[.35,.3,.35,e-.08]}},pictureLight(n){const t=n.y??2,e=n.length??.6,i=Z("#b8925a",{rough:.3,metal:.8}),s=$(.02,.02,.14,i,{r:.006});return{parts:[N($(.06,.08,.015,i,{r:.006}),0,t-.04,.11),N(s,0,t-.01,.18),N($(e,.03,.06,i,{r:.012}),0,t-.015,.26)],glow:[N($(e-.04,.006,.03,_e(),{r:.002}),0,t-.021,.255)],lights:[ln(n.intensity??1.1,t-.15,{shadow:!1,distance:1.8,z:.2})],hit:[e+.2,.3,.4,t]}},stepLight(n){const t=n.y??.3;return{parts:[N($(.12,.07,.015,Z("#2a2d33",{rough:.5,metal:.3}),{r:.006}),0,t-.035,.11)],glow:[N($(.09,.012,.01,_e(),{r:.003}),0,t-.026,.118)],lights:[ln(n.intensity??.6,t-.05,{shadow:!1,distance:1.6,z:.25})],hit:[.3,.25,.3,t]}},uplight(n){const t=n.y??0;if(n.beam){const e=n.reach??4,i=Qf(.06,Math.tan(.26)*e+.06,e,n.beamStrength??.15);i.position.y=t+.012;const s=new Tl(16777215,0,e*1.6,.5,.6,1.6);return s.userData.max=n.intensity??8,s.position.set(0,t+.1,0),s.target.position.set(0,t+e,0),{parts:[N(Ft(.075,.075,.012,Z("#8d9299",{rough:.35,metal:.8}),28),0,t,0),i],glow:[N(Ft(.055,.055,.014,_e(),24),0,t+.001,0)],lights:[s],wash:$o([i]),hit:[.3,.3,.3,t+.1]}}return{parts:[N(Ft(.075,.075,.012,Z("#8d9299",{rough:.35,metal:.8}),28),0,t,0)],glow:[N(Ft(.055,.055,.014,_e(),24),0,t+.001,0)],lights:[ln(n.intensity??1.4,t+.35,{shadow:!1,distance:3.2})],hit:[.3,.3,.3,t+.1]}},lantern(n){const t=n.y??2.1,e=Z("#1f2125",{rough:.5,metal:.4}),i=Ft(.01,.13,.08,e,4);return i.rotation.y=Math.PI/4,{parts:[N($(.06,.16,.02,e,{r:.006}),0,t-.08,.11),N($(.03,.03,.1,e,{r:.006}),0,t+.02,.16),N($(.17,.02,.17,e,{r:.004}),0,t-.3,.27),N(i,0,t-.02,.27),...[[-1,-1],[-1,1],[1,-1],[1,1]].map(([s,o])=>N($(.015,.26,.015,e,{r:0}),s*.078,t-.28,.27+o*.078))],glow:[N($(.13,.22,.13,_e(),{r:.01}),0,t-.27,.27)],lights:[ln(n.intensity??1.8,t-.16,{shadow:!1,distance:4,z:.3})],hit:[.4,.5,.45,t-.15]}},cluster(n,t){const e=n.y??t-.9,i=Z("#1d1f24",{rough:.5}),s=[N(Ft(.12,.12,.025,i,28),0,t-.025,0)],o=[],r=_e(),a=[0,.18,.08,.26,.12];return a.forEach((l,c)=>{const d=c/a.length*Math.PI*2,h=c===0?0:.17,u=Math.cos(d)*h,f=Math.sin(d)*h,g=e+.15-l;s.push(N(Ft(.004,.004,t-g-.07,i,6),u,g+.07,f)),o.push(N(new ne(new Hi(.075,24,16),r),u,g,f))}),{parts:s,glow:o,lights:[ln(n.intensity??7,e)],hit:[.7,.8,.7,e]}},ring(n,t){const e=n.y??t-.8,i=(n.length??.8)/2,s=new ne(new Fi(i,.022,12,96),_e());s.rotation.x=Math.PI/2;const o=[];for(let r=0;r<3;r++){const a=r/3*Math.PI*2;o.push(N(Ft(.003,.003,t-e,Z("#1d1f24"),6),Math.cos(a)*i,e,Math.sin(a)*i))}return{parts:o,glow:[N(s,0,e,0)],lights:[ln(n.intensity??7,e-.05)],hit:[i*2+.2,.4,i*2+.2,e]}},flood(n){const t=n.y??2.6,e=Z("#2a2c30",{rough:.45,metal:.5}),i=new be;i.add(N($(.24,.17,.07,e,{r:.012}),0,-.085,0)),i.add(N($(.2,.13,.01,_e(),{r:.006}),0,-.065,.036)),i.rotation.x=.6,i.position.set(0,t-.05,.24);const s=i.children[1],o=Vo(n.intensity??14,t-.1);return o.position.z=.3,o.target.position.set(0,0,3.2),{parts:[N($(.05,.05,.14,e,{r:.008}),0,t-.05,.17),i],glow:[s],lights:[o],hit:[.4,.4,.5,t-.1]}},spike(n){const t=n.y??0,e=as.degToRad(n.tilt??20),i=n.reach??4,s=Z("#26292e",{rough:.5,metal:.4}),o=new be;o.add(N(Ft(.045,.04,.14,s,16),0,0,0));const r=N(Ft(.036,.036,.01,_e(),16),0,.137,0);o.add(r);const a=Qf(.04,Math.tan(.26)*i+.05,i,n.beamStrength??.12);a.position.y=.14,o.add(a),o.rotation.x=e,o.position.set(0,t+.2,0);const l=new Tl(16777215,0,i*1.6,.42,.6,1.6);return l.userData.max=n.intensity??9,l.position.set(0,t+.35,Math.sin(e)*.15),l.target.position.set(0,t+.2+Math.cos(e)*i,Math.sin(e)*i),{parts:[N(Ft(.008,.008,.22,s,6),0,t,0),o],glow:[r],lights:[l],wash:$o([a]),hit:[.3,.45,.3,t+.2]}},stepLed(n){const t=n.length??2.4,e=n.steps??3,i=n.landing??1.2,s=.16,o=.32,r=e*o+i,a=[],l=[],c=_e();for(let d=0;d<e;d++){const h=r/2-d*o+.004,u=(d+1)*s-.035;a.push(N($(t-.06,.012,.012,c,{r:0}),0,u,h));const f=new ne(new si(t,o*.9),au("radial",.55));f.rotation.x=-Math.PI/2,f.scale.set(1,1,1),f.position.set(0,d*s+.003,h+o*.42),f.renderOrder=6,l.push(f)}return{parts:l,glow:a,lights:[ln(n.intensity??1.2,s*e*.6,{shadow:!1,distance:2.6,z:r/2+.4})],wash:$o(l),hit:[t,s*e+.1,r,s*e/2]}},facadeLed(n){const t=n.y??3,e=n.length??3,i=n.down===!0,s=Z("#2a2c31",{rough:.5,metal:.4}),o=N($(e-.04,.012,.02,_e(),{r:0}),0,t+(i?-.02:.02),.13),r=Hc(e+.3,n.wash??1.6,t,.105,.45,i),a=Math.max(1,Math.round(e/2.5)),l=[];for(let c=0;c<a;c++)l.push(ln((n.intensity??3)/a,t+(i?-.6:.6),{shadow:!1,distance:2.8,x:-e/2+e*(c+.5)/a,z:.4}));return{parts:[N($(e,.04,.05,s,{r:.008}),0,t-.02,.12),r],glow:[o],lights:l,wash:$o([r]),hit:[e+.2,.3,.3,t]}},updown(n){const t=n.y??2.2,e=Z("#26292e",{rough:.45,metal:.5}),i=Hc(.45,n.wash??1.4,t+.14,.105,.55),s=Hc(.45,n.wash??1.4,t-.14,.105,.55,!0),o=N(Ft(.035,.035,.008,_e(),16),0,t+.13,.2),r=N(Ft(.035,.035,.008,_e(),16),0,t-.138,.2);return{parts:[N($(.08,.08,.1,e,{r:.01}),0,t-.04,.15),N(Ft(.045,.045,.28,e,20),0,t-.14,.2),i,s],glow:[o,r],lights:[ln(n.intensity??1.2,t+.5,{shadow:!1,distance:2.2,z:.3}),ln(n.intensity??1.2,t-.5,{shadow:!1,distance:2.2,z:.3})],wash:$o([i,s]),hit:[.35,.6,.4,t]}},poolLight(n){const t=n.y??.06,e=N(Ft(.12,.12,.01,_e(),24),0,t,0),i=new ne(new si(n.spread??2.6,n.spread??2.6),au("radial",.8));return i.rotation.x=-Math.PI/2,i.position.y=t+.03,i.renderOrder=6,{parts:[i],glow:[e],lights:[ln(n.intensity??2.2,t+.45,{shadow:!1,distance:3.6})],wash:$o([i]),hit:[.5,.25,.5,t+.08]}},slidingGate(n){const t=n.length??4,e=n.height??1.8,i=n.slide===-1?-1:1,s=Z("#2a2d33",{rough:.5,metal:.4}),o=Z("#3a3e46",{rough:.45,metal:.5}),r=new be;r.add(N($(t,.08,.06,s,{r:.01}),0,.06,0)),r.add(N($(t,.08,.06,s,{r:.01}),0,e-.08,0)),r.add(N($(.08,e-.02,.06,s,{r:.01}),-t/2+.04,.04,0)),r.add(N($(.08,e-.02,.06,s,{r:.01}),t/2-.04,.04,0));for(let l=-t/2+.16;l<=t/2-.12;l+=.14)r.add(N($(.07,e-.18,.035,o,{r:0}),l,.1,0));r.position.set(0,0,-.2),r.userData.anim=!0;const a=N(Ft(.05,.05,.08,_e(),12),-i*(t/2+.15),e+.1,-.05);return{parts:[N($(t*2+.2,.03,.08,Z("#7d828c",{rough:.4,metal:.7}),{r:0}),i*t/2,0,-.2),N($(.18,e+.1,.18,s,{r:.01}),-i*(t/2+.09),0,-.05),r],glow:[a],lights:[],cover:l=>{r.position.x=i*l*(t-.1)},hit:[t+.3,e+.2,.6,e/2]}},evCharger(n){const t=n.y??1.2,e=Z("#eceef0",{rough:.35}),i=Z("#18191d",{rough:.6}),s=new ne(new Fi(.08,.012,8,32),i);s.rotation.y=Math.PI/2;const o=new ne(new Fi(.045,.008,8,40),_e());return{parts:[N($(.24,.36,.1,e,{r:.03}),0,t-.18,.16),N($(.19,.3,.004,i,{r:.02}),0,t-.15,.211),N(s,.17,t-.06,.16),N($(.05,.09,.05,i,{r:.012}),.17,t-.24,.17)],glow:[N(o,0,t+.02,.215)],lights:[ln(.25,t,{shadow:!1,distance:1.2,z:.35})],hit:[.5,.5,.4,t-.05]}},car(n){if(n.body==="suv")return VM(n);const t=Z(n.paint||"#d6d9dc",{rough:.25,metal:.55}),e=Z("#1b2633",{rough:.08,metal:.4}),i=Z("#141518",{rough:.8}),s=Z("#b9bdc3",{rough:.3,metal:.85}),o=[N($(1.86,.5,4.6,t,{r:.16}),0,.2,0),N($(1.62,.5,2.5,e,{r:.22}),0,.64,-.25),N($(1.5,.06,2,t,{r:.03}),0,1.11,-.3),N($(1.7,.05,1.2,t,{r:.03}),0,.68,1.55),N($(1.66,.12,.04,Z("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.6}),{r:.02}),0,.55,2.29),N($(1.66,.06,.04,Z("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.62,-2.3)];for(const l of[-1,1]){for(const c of[-1,1]){const d=Ft(.34,.34,.24,i,28);d.geometry.translate(0,-.12,0),d.rotation.z=Math.PI/2,o.push(N(d,l*.82,.34,c*1.45));const h=Ft(.22,.22,.02,s,20);h.geometry.translate(0,-.01,0),h.rotation.z=Math.PI/2,o.push(N(h,l*.95,.34,c*1.45))}o.push(N($(.08,.06,.2,t,{r:.02}),l*.95,.78,.55))}const r=$(.02,.09,.14,_e(),{r:.01}),a=$(1.2,.015,.02,_e(),{r:.006});return{parts:o,glow:[N(r,-.935,.66,-1.5),N(a,0,.74,.7)],lights:[ln(.5,.7,{shadow:!1,distance:1.6,x:-1.1,z:-1.5})],hit:[2,1.4,4.7,.65]}},curtain(n,t){const e=n.length??2.4,i=n.y??t-.08,s=Z(n.color||"#d8cbb8",{rough:.95}),o=Ft(.014,.014,e+.2,Z("#2a2b2f",{rough:.4,metal:.6}),10);o.geometry.translate(0,-(e+.2)/2,0),o.rotation.z=Math.PI/2;const r=c=>{const d=new be,h=8,u=e/2/h;for(let f=0;f<h;f++){const g=(f+.5)*u*-c;d.add(N($(u*1.08,i-.04,.025,s,{r:.008}),g,.02,.2+(f%2?.025:-.005)))}return d.position.x=c*e/2,d.userData.anim=!0,d},a=r(-1),l=r(1);return{parts:[N(o,0,i+.02,.2),a,l],glow:[],lights:[],cover:c=>{const d=1-.82*c;a.scale.x=d,l.scale.x=d},hit:[e,i,.5,i/2]}},shutter(n){const t=n.length??1.4,e=n.y??2.25,i=n.drop??1.4,s=Z("#e6e4df",{rough:.5}),o=Z("#d9d7d1",{rough:.55}),r=.06,a=n.outside===!1?.2:-.2,l=n.outside===!1?.21:-.21,c=Math.max(1,Math.round(i/r)),d=new be;d.position.set(0,e-.18,a),d.userData.anim=!0;for(let f=0;f<c;f++)d.add(N($(t,r-.008,.02,o,{r:.006}),0,-(f+1)*r,0));const h=new be;h.add(N($(t,.035,.03,s,{r:.008}),0,0,0)),h.position.set(0,e-.18-i-.035,a),h.userData.anim=!0;const u=new be;return u.add(d,h),{parts:[N($(t+.08,.18,.22,s,{r:.02}),0,e-.18,l),N($(.03,i,.04,s,{r:.006}),-t/2-.015,e-.18-i,a),N($(.03,i,.04,s,{r:.006}),t/2+.015,e-.18-i,a),u],glow:[],lights:[],cover:f=>{const g=Math.max(1e-4,1-f);d.scale.y=g,h.position.y=e-.18-c*r*g-.035},hit:[t+.2,i+.2,.9,e-i/2]}},switch(n){const t=n.y??1.2;return{parts:[N($(.085,.125,.012,Z("#ecebe6",{rough:.5}),{r:.006}),0,t-.0625,.11)],glow:[N($(.032,.062,.014,_e(),{r:.004}),0,t-.031,.12)],lights:[],hit:[.32,.34,.32,t]}},outlet(n){const t=n.y??.3,e=Z("#3a3d44",{rough:.6});return{parts:[N($(.075,.12,.012,Z("#ecebe6",{rough:.5}),{r:.006}),0,t-.06,.11),N($(.03,.028,.004,e,{r:.003}),0,t+.014,.118),N($(.03,.028,.004,e,{r:.003}),0,t-.042,.118)],glow:[N($(.012,.012,.006,_e(),{r:.002}),.026,t+.042,.12)],lights:[],hit:[.3,.32,.3,t]}},ceilingFan(n,t){const e=n.y??t-.42,i=Z("#9aa0a8",{rough:.35,metal:.7}),s=new be;for(let o=0;o<4;o++){const r=N($(.62,.012,.13,Z("#d8d4cc",{rough:.7}),{r:.01}),.42,0,0),a=new be;a.add(r),a.rotation.y=o*Math.PI/2,s.add(a)}return s.position.y=e+.08,{parts:[N(Ft(.012,.012,t-e-.12,i,8),0,e+.12,0),N(Ft(.11,.13,.1,i,24),0,e+.04,0),s],glow:n.hasLight===!1?[]:[N(new ne(new Hi(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),_e()),0,e+.04,0)],lights:n.hasLight===!1?[]:[ln(n.intensity??6,e-.1)],spin:s,hit:[1.2,.5,1.2,e+.05]}},floorFan(n){const t=n.y??0,e=t+.2,i=.16,s=Z("#1c1e22",{rough:.55}),o=Z("#2c3036",{rough:.45,metal:.3}),r=(_,p,m,b,T)=>{const y=new ne(_,p);return y.position.set(m,b,T),y},a=(_,p,m,b=o)=>r(new Fi(_,p,6,48),b,0,e,m),l=r(new En(i,i,.11,48,1,!0),s,0,e,0);l.rotation.x=Math.PI/2,l.material=s.clone(),l.material.side=qn;const c=_=>Array.from({length:8},(p,m)=>{const b=r(new En(.0025,.0025,i*2-.01,4),o,0,e,_);return b.rotation.z=m*Math.PI/8,b}),d=r(new En(.065,.075,.07,28),s,0,e,-.085);d.rotation.x=Math.PI/2;const h=r(new En(.035,.035,.008,24),Z("#3a3e46",{rough:.4,metal:.4}),0,e,.06);h.rotation.x=Math.PI/2;const u=new be;for(let _=0;_<3;_++){const p=new be;p.add(N($(.12,.075,.006,Z("#2a2d33",{rough:.5}),{r:.003}),.075,-.0375,0)),p.rotation.z=_*Math.PI*2/3,u.add(p)}u.position.set(0,e,.012);const f=_=>N($(.022,e-t+.01,.035,s,{r:.008}),_,t+.02,0),g=_=>{const p=r(new En(.026,.026,.02,20),o,_,e,0);return p.rotation.z=Math.PI/2,p};return{parts:[N($(.38,.035,.2,s,{r:.016}),0,t,-.01),N(Ft(.022,.022,.014,o,20),.12,t+.035,.05),f(-i-.014),f(i+.014),g(-i-.03),g(i+.03),l,d,h,u,a(i,.008,.055),a(.12,.003,.055),a(.085,.003,.055),a(.05,.003,.055),...c(.055),a(i,.008,-.055),a(.11,.003,-.055),...c(-.055)],glow:[],lights:[],spin:u,spinAxis:"z",hit:[.45,.45,.35,e]}},fan(n){const t=Z(gs,{rough:.5,metal:.3}),e=new be;for(let i=0;i<3;i++){const s=new be;s.add(N($(.16,.06,.01,Z("#cfd4da",{rough:.5})),.09,-.03,0)),s.rotation.z=i*Math.PI*2/3,e.add(s)}return e.position.set(0,1.05,.08),{parts:[N(Ft(.16,.18,.03,t,24),0,0,0),N(Ft(.015,.015,.97,t,8),0,.03,0),N(Ft(.07,.07,.12,t,20),0,1,0),N(new ne(new Fi(.2,.008,6,40),t),0,1.05,.09),e],glow:[N($(.02,.02,.01,_e()),0,.98,.07)],lights:[],spin:e,spinAxis:"z",hit:[.6,1.3,.6,.65]}},tv(n){const t=n.y??.95,e=n.length??1.25,i=new ii({color:"#0b0d12",roughness:.3,emissive:"#000000",emissiveIntensity:1}),s=n.movie===!1?null:new Xl;return s&&(i.emissiveMap=s.texture,i.userData.movie=!0),{movie:s,parts:[N($(e+.03,e*.58,.04,Z("#15171c",{rough:.4}),{r:.01}),0,t-e*.29,0),...n.surface?[N($(.3,.02,.18,Z("#15171c",{rough:.4}),{r:.006}),0,t-e*.29-.03,.02),N($(.06,.03,.03,Z("#15171c",{rough:.4})),0,t-e*.29-.03,0)]:[]],glow:[N($(e,e*.55,.01,i,{r:.004}),0,t-e*.275,.022)],glowScale:s?.42:.3,lights:[ln(n.intensity??1.2,t,{shadow:!1,distance:3,z:.4})],hit:[e+.2,e*.65,.4,t]}},soundbar(n){const t=n.y??.55,e=n.length??1.2;return{parts:[N($(e,.065,.12,Z("#16181d",{rough:.55}),{r:.025}),0,t-.0325,0),N($(e-.04,.045,.004,Z("#23262d",{rough:.9}),{r:.01}),0,t-.022,.061)],glow:[N($(.05,.008,.004,_e(),{r:.002}),e*.3,t-.014,.064)],lights:[],hit:[e+.2,.35,.4,t+.03]}},speaker(n){if(n.style==="garden"){const s=Z("#3a3d42",{rough:.7,metal:.2}),o=Z("#24272c",{rough:.9});return{parts:[N(Ft(.11,.12,.5,s,24),0,0,0),N(Ft(.113,.113,.16,o,24),0,.3,0),N(Ft(.13,.11,.05,s,24),0,.5,0)],glow:[N($(.02,.02,.006,_e()),0,.2,.118)],lights:[],hit:[.4,.7,.4,.3]}}const t=n.y??.9,e=Z("#1a1c21",{rough:.6});return{parts:[...n.surface?[]:[N(Ft(.11,.12,.02,e,20),0,0,0),N(Ft(.012,.012,t-.1,e,8),0,.02,0)],N($(.14,.2,.13,e,{r:.015}),0,t-.1,0),N(Ft(.045,.045,.006,Z("#4a4f5a",{rough:.8}),24).rotateX(Math.PI/2),0,t-.03,.066),N(Ft(.018,.018,.006,Z("#5a606c",{rough:.5}),16).rotateX(Math.PI/2),0,t+.045,.066)],glow:[N($(.012,.012,.004,_e()),.045,t+.08,.066)],lights:[],hit:[.4,t+.3,.4,(t+.3)/2]}},washer(n){return tp(n,"#9cc8ff")},fridge(){const n=Z("#c5c9d0",{rough:.35,metal:.5}),t=Z("#70747c",{metal:.7,rough:.3});return{parts:[N($(.7,1.92,.68,n,{r:.025}),0,0,0),N($(.66,.008,.005,Z("#7c8088"),{r:0}),0,1.25,.34),N($(.02,.5,.03,t,{r:.008}),-.26,1.34,.35),N($(.02,.4,.03,t,{r:.008}),-.26,.76,.35)],glow:[N($(.06,.02,.006,_e(),{r:.003}),.2,1.55,.343)],lights:[],hit:[.85,2,.85,.96]}},dryer(n){return tp(n,"#ffc48a")},presence(n){const t=n.y??1;return{parts:[N($(.07,.05,.025,Z("#e9ebee",{rough:.5}),{r:.008}),0,t-.025,0)],glow:[N($(.012,.012,.004,_e(),{r:.002}),.02,t+.008,.014)],lights:[],hit:[.35,.35,.35,t]}},leak(){const n=Z("#eef0f2",{rough:.45}),t=new ne(new Bl(.5,40),new ii({color:"#2f8fff",emissive:"#0a3a8a",roughness:.05,metalness:.2,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t.visible=!1,t.userData.anim=!0,t.material.userData.live=!0,{parts:[N(Ft(.045,.05,.024,n),0,0,0),t],glow:[N(Ft(.012,.012,.004,_e(),16),0,.024,0)],lights:[],hit:[.35,.25,.35,.05],fx:e=>{t.visible=e>.01,t.material.opacity=.55*Math.min(1,e*1.5),t.scale.setScalar(.25+.75*e)}}},gas(n){const t=n.y??2.1,e=Z("#eceef0",{rough:.4}),i=Z("#b9bec6",{rough:.6});return{parts:[N($(.1,.13,.045,e,{r:.012}),0,t-.065,.13),N($(.06,.05,.004,i,{r:.004}),0,t-.045,.153)],glow:[N($(.016,.016,.006,_e(),{r:.003}),0,t+.03,.153)],lights:[],hit:[.35,.38,.35,t]}},co2(n){const t=n.y??1.5;return{parts:[N($(.11,.11,.03,Z("#f1f2f4",{rough:.4}),{r:.014}),0,t-.055,.12),N($(.075,.045,.003,Z("#1b1e24",{rough:.3}),{r:.004}),0,t-.005,.136)],glow:[N($(.06,.012,.004,_e(),{r:.002}),0,t-.04,.136)],lights:[],hit:[.35,.35,.35,t],readout:!0}},valve(n){const t=n.y??.5,e=n.medium==="gas",i=.18,s=Z(e?"#c9a227":"#a7b0ba",{rough:.3,metal:.85}),o=Z("#c8a050",{rough:.28,metal:.9}),r=Z(e?"#f2c230":"#2f7fd8",{rough:.4}),a=(m,b,T,y=20)=>{const w=new ne(new En(m,m,b,y),T);return w.rotation.z=Math.PI/2,w},l=a(.03,.9,s);l.position.set(0,t,i);const c=a(.07,.16,o,24);c.position.set(0,t,i);const d=a(.05,.04,o,6);d.position.set(-.1,t,i);const h=a(.05,.04,o,6);h.position.set(.1,t,i);const u=new ne(new En(.018,.018,.07,12),o);u.position.set(0,t+.1,i);const f=new be;f.position.set(0,t+.14,i);const g=new ne(new En(.036,.036,.035,20),r),_=$(.34,.03,.06,r,{r:.012});_.position.set(.15,-.015,0);const p=$(.12,.045,.075,Z("#1d2026",{rough:.8}),{r:.018});return p.position.set(.27,-.022,0),f.add(g,_,p),f.userData.anim=!0,{parts:[l,d,h,c,u,f],glow:[N(Ft(.014,.014,.006,_e(),16),0,t+.158,i)],lights:[],hit:[.6,.45,.5,t+.05],fx:m=>{f.rotation.y=-(1-m)*Math.PI/2},slow:!0}},siren(n){const t=n.y??2.5,e=n.outside?-1:1,i=Z("#e9ebee",{rough:.45}),s=Z("#2b2e35",{rough:.7}),o=_e();return{parts:[N($(.34,.38,.12,i,{r:.04}),0,t-.19,e*.17),N($(.24,.15,.012,s,{r:.012}),0,t-.15,e*.232)],glow:[N($(.28,.09,.08,o,{r:.03}),0,t+.09,e*.18)],lights:[],hit:[.7,.7,.8,t],strobe:!0}},bike(){const n=Z("#2b3038",{rough:.35,metal:.6}),t=Z("#15171b",{rough:.8}),e=Z("#aeb3bb",{rough:.3,metal:.8}),i=.33,s=.36,o=.57,r=(R,z,S=.022,P=n)=>{const F=new j(0,R[0],R[1]),V=new j(0,z[0],z[1]),H=new ne(new En(S,S,F.distanceTo(V),12),P);return H.position.copy(F).add(V).multiplyScalar(.5),H.quaternion.setFromUnitVectors(new j(0,1,0),V.clone().sub(F).normalize()),H},a=R=>{const z=[],S=new ne(new Fi(i,.03,10,48),t),P=new ne(new Fi(i-.035,.011,8,48),e);for(const V of[S,P])V.rotation.y=Math.PI/2,V.position.set(0,s,R),z.push(V);for(let V=0;V<8;V++){const H=new ne(new En(.003,.003,(i-.04)*2,4),e);H.rotation.x=V*Math.PI/8,H.position.set(0,s,R),z.push(H)}const F=new ne(new En(.03,.03,.1,16),e);return F.rotation.z=Math.PI/2,F.position.set(0,s,R),z.push(F),z},l=[.3,-.05],c=[.8,-.2],d=[.9,.4],h=[.7,.46],u=new ne(new En(.075,.075,.07,24),Z("#3a3f48",{rough:.5,metal:.4}));u.rotation.z=Math.PI/2,u.position.set(0,s,-o);const f=new ne(new En(.09,.09,.008,28),e);f.rotation.z=Math.PI/2,f.position.set(.05,l[0],l[1]);const g=r([l[0]+.16,l[1]+.03],[l[0]-.16,l[1]-.03],.012,e);g.position.x=.07;const _=Math.atan2(h[1]-l[1],h[0]-l[0]),p=[(l[0]+h[0])/2,(l[1]+h[1])/2],m=[Math.sin(_)*.06,-Math.cos(_)*.06],b=new ne(new Zn(.09,.4,.085),Z("#1d2026",{rough:.45}));b.rotation.x=_,b.position.set(0,p[0]+m[0]*.9,p[1]+m[1]*.9);const T=new ne(new Zn(.094,.16,.012),_e());T.rotation.x=_,T.position.set(0,p[0]+m[0]*1.55,p[1]+m[1]*1.55);const y=N($(.15,.05,.26,t,{r:.02}),0,.93,-.28),w=new ne(new En(.014,.014,.62,12),t);return w.rotation.z=Math.PI/2,w.position.set(0,1.02,.34),{parts:[...a(-o),...a(o),u,f,g,b,y,w,r(l,h,.03),r(l,c,.024),r(c,d,.022),r(h,d,.03),r(l,[s,-o],.015),r([c[0]-.03,c[1]-.01],[s,-o],.014),r(h,[s,o],.018),r(c,[.93,-.25],.014,e),r(d,[1.02,.34],.016)],glow:[T],lights:[],hit:[.7,1.1,1.85,.55]}},appliance(n){const t=n.length??.4,e=n.y??0;return{parts:[N($(t,t,t,Z("#c9ccd2",{rough:.6}),{r:.03}),0,e,0)],glow:[N($(.03,.03,.006,_e()),t*.3,e+t*.8,t/2+.003)],lights:[],hit:[t+.2,t+.2,t+.2,e+t/2]}}};function tp(n,t){const o=Z("#eef0f2",{rough:.45}),r=Z("#b9bec7",{rough:.25,metal:.8}),a=Z("#2a2e36",{rough:.5}),l=new be,c=new ii({color:"#1b2230",roughness:.15,emissive:t,emissiveIntensity:0}),d=N(new ne(new Bl(.14,32),c),0,.4,.6/2+.01);for(let u=0;u<3;u++){const f=N($(.025,.1,.01,Z("#c9ced6",{rough:.4}),{r:.004}),0,.03,.006),g=new be;g.add(f),g.rotation.z=u*Math.PI*2/3,l.add(g)}l.position.set(0,.4,.6/2+.012);const h=new ne(new Fi(.17,.022,10,40),r);return h.position.set(0,.4,.6/2+.012),{parts:[N($(.6,.85,.6,o,{r:.03}),0,0,0),N($(.6-.04,.1,.01,a,{r:.006}),0,.85-.13,.6/2+.002),N(Ft(.03,.03,.02,r,20).rotateX(Math.PI/2),.6*.3,.85-.08,.6/2+.012),h,l],glow:[d,N($(.03,.012,.006,_e(),{r:.002}),-.6*.32,.85-.086,.6/2+.01)],lights:[],spin:l,spinAxis:"z",hit:[.6+.15,.85+.1,.6+.15,.85/2]}}let Er=null;function HM(){if(Er)return Er;const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");return t.strokeStyle="#ffffff",t.lineWidth=10,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),t.globalAlpha=.35,t.lineWidth=22,t.beginPath(),t.arc(64,64,50,0,Math.PI*2),t.stroke(),Er=new Pi(n),Er.userData.shared=!0,Er}const ep=new Zt,Ka={facadeLed:.15,updown:.2,switch:.14,outlet:.14,sconce:.2,mirror:.15,pictureLight:.26,stepLight:.14,lantern:.27,flood:.25,evCharger:.22,curtain:.2,shutter:.2};class GM{constructor(t,e){this.cfg=t,this.id=t.id;const i=zM[t.type](t,e);this.group=new be,this.group.position.set(t.pos[0],0,t.pos[1]),this.group.rotation.y=as.degToRad(t.rot||0),this.model=new be,this.pivotY=i.hit[3],this.model.position.y=this.pivotY;for(const l of[...i.parts,...i.glow])l.parent||(l.position.y-=this.pivotY,l.castShadow=!1,l.receiveShadow=!1,this.model.add(l));this.group.add(this.model),this.glow=i.glow.map(l=>l.material),this.model.userData.anim=!0,i.spin&&(i.spin.userData.anim=!0);for(const l of this.glow)l.userData.live=!0;this.lights=i.lights,this.spin=i.spin||null,this.movie=i.movie||null,this.coverFx=i.cover||null,this.fx=i.fx||null,this.wash=i.wash||null,this.slow=!!i.slow,this.strobe=!!i.strobe,this.alarm=["leak","gas","co2","siren"].includes(t.type),this.alarmClock=0,this.spinOn=t.fanString!=="off",this.lightOn=!(t.type==="ceilingFan"&&t.lightString==="off"),this.glowScale=i.glowScale??1,this.spinAxis=i.spinAxis||"y",this.flash=0,this.ring=new Qr(new nr({map:HM(),color:"#59a8ff",transparent:!0,opacity:0,depthTest:!1})),this.ring.renderOrder=10,this.ring.visible=!1,this.ring.position.set(0,i.hit[3],Ka[t.type]??0),this.badgeAt=[i.hit[3]+i.hit[1]/2+.12,Ka[t.type]??0],this.badge=null,this.timerLeft=0,this.group.add(this.ring),this.readout=null,this.isCo2=!!i.readout,this.co2Value=null,this.readout&&(this.readout.sprite.position.set(0,i.hit[3]+.5,Ka[t.type]??.12),this.group.add(this.readout.sprite)),this.tag=null,this.tag&&(this.tag.sprite.position.set(0,i.hit[3]+.3,Ka[t.type]??.12),this.group.add(this.tag.sprite));for(const l of this.lights)this.group.add(l),l.target&&this.group.add(l.target);const[s,o,r,a]=i.hit;this.hit=new ne(new Zn(s,o,r),new di),this.hit.position.y=a,this.hit.visible=!1,this.hit.userData={kind:"light",id:t.id},this.group.add(this.hit),this.level=0,this.goal=0,this.color=new Zt("#ffbd7a"),this.goalColor=this.color.clone(),this.hover=0,this.hoverGoal=0,this.pulse=0,this.delay=0,this.write()}anchor(t){return t.set(0,this.pivotY+.25,0).applyMatrix4(this.group.matrixWorld)}apply(t,{instant:e=!1,delay:i=0}={}){if(this.isCo2){const o=Number.isFinite(t.value)?t.value:this.cfg.link?.id?null:t.on?1480:620;this.co2Value=o,this.readout?.set(o),this.co2Alarm=(o??0)>=B0,t={...t,value:o,on:o!=null,color:Jf[na(o)]}}this.tag&&this.paintTag(t);const s=this.cfg.capabilities.includes("brightness");this.goal=t.on?s?t.brightness:1:0,gl(t,this.goalColor),this.delay=i,e?(this.level=this.goal,this.color.copy(this.goalColor),this.write()):this.level<.01&&this.color.copy(this.goalColor)}paintTag(t){const e=this.cfg.type,i={leak:"#1f6fd1",gas:"#d9480f",co2:"#2b2f38",valve:this.cfg.medium==="gas"?"#c79a00":"#1f7fd1",siren:"#b3261e"}[e];let s;e==="valve"?s=t.on?"#3ccf7a":"#ff3b3b":e==="siren"?s=t.on?"#ff3b3b":"rgba(255,255,255,0.55)":e==="co2"?s=Jf[na(Number.isFinite(t.value)?t.value:t.on?1500:null)]:s=t.on?"#ff3b3b":"#3ccf7a",this.tag.set(s,e==="valve"&&!t.on?"#4a4f58":i),this.readout&&Number.isFinite(t.value)?this.tag.sprite.visible=!1:this.tag.sprite.visible=!0}bump(){this.pulse=1}setTimer(t){if(!t)return this.badge?.sprite.visible?(this.badge.sprite.visible=!1,!0):!1;this.badge||(this.badge=OM(),this.badge.sprite.position.set(0,this.badgeAt[0],this.badgeAt[1]),this.group.add(this.badge.sprite)),this.timerLeft=t.left;const e=!this.badge.sprite.visible;return this.badge.sprite.visible=!0,this.badge.set(t)||e}highlight(t=4){this.flash=t,this.ring.visible=!0}update(t){let e=!1;if(this.flash>0){this.flash=Math.max(0,this.flash-t);const s=this.flash,o=Math.min(1,s/.4);this.ring.material.opacity=o*(.55+.45*Math.sin(s*9)),this.ring.scale.setScalar(.55+.12*Math.sin(s*9)),s===0&&(this.ring.visible=!1),e=!0}if(this.badge?.sprite.visible&&this.timerLeft<60?(this.timerClock=(this.timerClock||0)+t,this.badge.sprite.scale.setScalar(.024*(1+.08*Math.sin(this.timerClock*6))),e=!0):this.badge&&this.badge.sprite.scale.setScalar(.024),this.alarm&&this.goal>.5&&(this.cfg.type!=="co2"||this.co2Alarm)){this.alarmClock+=t;const s=this.alarmClock;if(this.flash||(this.ring.visible=!0,this.ring.material.color.set("#ff3030"),this.ring.material.opacity=.45+.45*Math.abs(Math.sin(s*4)),this.ring.scale.setScalar(.7+.35*(s*1.3%1))),this.strobe){const o=s*2.5%1<.35;for(const r of this.glow)r.emissive.set(o?"#ff1a1a":"#330000"),r.emissiveIntensity=o?4:.3}e=!0}else this.alarmClock&&(this.alarmClock=0,this.flash||(this.ring.visible=!1,this.ring.material.color.set("#59a8ff")),this.write(),e=!0);if(this.spin&&this.spinOn&&this.level>.02&&(this.spin.rotation[this.spinAxis]+=t*9*this.level,e=!0),this.movie&&(this.movie.tick()||this.level>.02&&!this.movieTinted)){this.movieTinted=!0;for(const s of this.lights)s.color.copy(this.movie.color);e=!0}return this.step(t)||e}step(t){if(this.delay>0)return this.delay-=t,!0;const e=1-Math.exp(-t*(this.coverFx||this.slow?1.4:this.fx?2:this.goal>this.level?7:5)),i=this.goal-this.level,s=this.hoverGoal-this.hover,o=Math.abs(this.color.r-this.goalColor.r)+Math.abs(this.color.g-this.goalColor.g)+Math.abs(this.color.b-this.goalColor.b);return Math.abs(i)>.002||Math.abs(s)>.004||o>.004||this.pulse>.004?(this.level+=i*e,this.hover+=s*(1-Math.exp(-t*14)),this.pulse*=Math.exp(-t*7),this.color.lerp(this.goalColor,1-Math.exp(-t*6)),this.write(),!0):this.level!==this.goal||this.hover!==this.hoverGoal||this.pulse!==0?(this.level=this.goal,this.hover=this.hoverGoal,this.pulse=0,this.color.copy(this.goalColor),this.write(),!0):!1}write(){const t=this.lightOn?Math.pow(this.level,1.5):0;for(const s of this.lights)s.intensity=s.userData.max*t,s.color.copy(this.color);const e=this.level>.001&&this.lightOn?(.8+1.7*Math.pow(this.level,.7))*this.glowScale:0;for(const s of this.glow){if(s.userData.movie){s.emissive.set(this.level>.001&&this.lightOn?"#ffffff":"#000000"),s.emissiveIntensity=e+this.hover*.2,s.color.set("#0b0d12");continue}s.emissive.copy(this.color),s.emissiveIntensity=e+this.hover*.5,this.level<.001&&s.emissive.copy(ep.set("#5b6b93")),s.color.copy(ep.set("#8d8f96")).lerp(this.color,this.lightOn?Math.min(1,this.level*2):0)}this.coverFx&&this.coverFx(this.level),this.fx&&this.fx(this.level),this.wash&&this.wash(this.lightOn?this.level:0,this.color);const i=1+this.hover*.14+Math.sin(this.pulse*Math.PI)*.22;this.model.scale.setScalar(i)}}function VM(n){const t=Z(n.paint||"#4a4f57",{rough:.22,metal:.6}),e=Z("#141c26",{rough:.06,metal:.45}),i=Z("#121316",{rough:.85}),s=Z("#2a2c31",{rough:.6}),o=Z("#c3c7cd",{rough:.28,metal:.85}),r=[N($(1.96,.2,4.7,s,{r:.06}),0,.26,0),N($(1.94,.62,4.74,t,{r:.12}),0,.42,0),N($(1.8,.6,2.9,e,{r:.08}),0,1.02,-.32),N($(1.84,.08,2.95,t,{r:.04}),0,1.6,-.32),N($(1.86,.05,1.55,t,{r:.03}),0,1,1.55),N($(1.86,.08,.05,Z("#e9f2ff",{rough:.2,emissive:"#c8dcff",emissiveIntensity:.7}),{r:.02}),0,.88,2.37),N($(1.3,.22,.04,i,{r:.03}),0,.6,2.37),N($(1.8,.07,.04,Z("#5a0b10",{rough:.3,emissive:"#ff2030",emissiveIntensity:.5}),{r:.02}),0,.92,-2.37)];for(const c of[-1,1]){r.push(N($(.04,.04,2.4,o,{r:.015}),c*.78,1.66,-.32)),r.push(N($(.1,.08,.22,t,{r:.02}),c*1.02,1.08,.95));for(const d of[-1,1]){const h=Ft(.4,.4,.28,i,30);h.geometry.translate(0,-.14,0),h.rotation.z=Math.PI/2,r.push(N(h,c*.86,.4,d*1.5));const u=Ft(.27,.27,.02,o,22);u.geometry.translate(0,-.01,0),u.rotation.z=Math.PI/2,r.push(N(u,c*1.01,.4,d*1.5)),r.push(N($(.06,.12,1.02,s,{r:.03}),c*.99,.78,d*1.5))}}const a=$(.02,.09,.14,_e(),{r:.01}),l=$(1.4,.015,.02,_e(),{r:.006});return{parts:r,glow:[N(a,-.985,.9,-1.6),N(l,0,1.04,.85)],lights:[ln(.5,.9,{shadow:!1,distance:1.6,x:-1.15,z:-1.6})],hit:[2.1,1.75,4.9,.85]}}const np=new $i,Za=new j;class z0 extends q1{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ze(t,3)),this.setAttribute("uv",new ze(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new iu(e,6,1);return this.setAttribute("instanceStart",new is(i,3,0)),this.setAttribute("instanceEnd",new is(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=new iu(e,6,1);return this.setAttribute("instanceColorStart",new is(i,3,0)),this.setAttribute("instanceColorEnd",new is(i,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new I1(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),np.setFromBufferAttribute(e),this.boundingBox.union(np))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Za.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Za)),Za.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Za));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Kt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new de},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};li.line={uniforms:uo.merge([Kt.common,Kt.fog,Kt.line]),vertexShader:`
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
		`};class H0 extends Mn{constructor(t){super({type:"LineMaterial",uniforms:uo.clone(li.line.uniforms),vertexShader:li.line.vertexShader,fragmentShader:li.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Gc=new on,ip=new j,sp=new j,Un=new on,On=new on,ji=new on,Vc=new j,$c=new nn,Fn=new ev,op=new j,ja=new $i,Ja=new mo,Ji=new on;let ts,oo;function rp(n,t,e){return Ji.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Ji.multiplyScalar(1/Ji.w),Ji.x=oo/e.width,Ji.y=oo/e.height,Ji.applyMatrix4(n.projectionMatrixInverse),Ji.multiplyScalar(1/Ji.w),Math.abs(Math.max(Ji.x,Ji.y))}function $M(n,t){const e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,o=i.attributes.instanceEnd,r=Math.min(i.instanceCount,s.count);for(let a=0,l=r;a<l;a++){Fn.start.fromBufferAttribute(s,a),Fn.end.fromBufferAttribute(o,a),Fn.applyMatrix4(e);const c=new j,d=new j;ts.distanceSqToSegment(Fn.start,Fn.end,d,c),d.distanceTo(c)<oo*.5&&t.push({point:d,pointOnLine:c,distance:ts.origin.distanceTo(d),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function WM(n,t,e){const i=t.projectionMatrix,o=n.material.resolution,r=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=Math.min(a.instanceCount,l.count),h=-t.near;ts.at(1,ji),ji.w=1,ji.applyMatrix4(t.matrixWorldInverse),ji.applyMatrix4(i),ji.multiplyScalar(1/ji.w),ji.x*=o.x/2,ji.y*=o.y/2,ji.z=0,Vc.copy(ji),$c.multiplyMatrices(t.matrixWorldInverse,r);for(let u=0,f=d;u<f;u++){if(Un.fromBufferAttribute(l,u),On.fromBufferAttribute(c,u),Un.w=1,On.w=1,Un.applyMatrix4($c),On.applyMatrix4($c),Un.z>h&&On.z>h)continue;if(Un.z>h){const T=Un.z-On.z,y=(Un.z-h)/T;Un.lerp(On,y)}else if(On.z>h){const T=On.z-Un.z,y=(On.z-h)/T;On.lerp(Un,y)}Un.applyMatrix4(i),On.applyMatrix4(i),Un.multiplyScalar(1/Un.w),On.multiplyScalar(1/On.w),Un.x*=o.x/2,Un.y*=o.y/2,On.x*=o.x/2,On.y*=o.y/2,Fn.start.copy(Un),Fn.start.z=0,Fn.end.copy(On),Fn.end.z=0;const _=Fn.closestPointToPointParameter(Vc,!0);Fn.at(_,op);const p=as.lerp(Un.z,On.z,_),m=p>=-1&&p<=1,b=Vc.distanceTo(op)<oo*.5;if(m&&b){Fn.start.fromBufferAttribute(l,u),Fn.end.fromBufferAttribute(c,u),Fn.start.applyMatrix4(r),Fn.end.applyMatrix4(r);const T=new j,y=new j;ts.distanceSqToSegment(Fn.start,Fn.end,y,T),e.push({point:y,pointOnLine:T,distance:ts.origin.distanceTo(y),object:n,face:null,faceIndex:u,uv:null,uv1:null})}}}class ap extends ne{constructor(t=new z0,e=new H0({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let r=0,a=0,l=e.count;r<l;r++,a+=2)ip.fromBufferAttribute(e,r),sp.fromBufferAttribute(i,r),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+ip.distanceTo(sp);const o=new iu(s,2,1);return t.setAttribute("instanceDistanceStart",new is(o,1,0)),t.setAttribute("instanceDistanceEnd",new is(o,1,1)),this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const o=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ts=t.ray;const r=this.matrixWorld,a=this.geometry,l=this.material;oo=l.linewidth+o,a.boundingSphere===null&&a.computeBoundingSphere(),Ja.copy(a.boundingSphere).applyMatrix4(r);let c;if(i)c=oo*.5;else{const h=Math.max(s.near,Ja.distanceToPoint(ts.origin));c=rp(s,h,l.resolution)}if(Ja.radius+=c,ts.intersectsSphere(Ja)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ja.copy(a.boundingBox).applyMatrix4(r);let d;if(i)d=oo*.5;else{const h=Math.max(s.near,ja.distanceToPoint(ts.origin));d=rp(s,h,l.resolution)}ja.expandByScalar(d),ts.intersectsBox(ja)!==!1&&(i?$M(this,e):WM(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Gc),this.material.uniforms.resolution.value.set(Gc.z,Gc.w))}}const ei={cool:"#5db2ff",heat:"#ff8c3a",dry:"#62e0cf",fan:"#cfdcff",auto:"#9bd28a"},Wc={auto:.42,low:.26,medium:.42,high:.62,turbo:.9},XM={l1:12,l2:24,l3:38,l4:52,l5:66,off:38},G0={north:0,south:Math.PI,west:Math.PI/2,east:-Math.PI/2},Qa=72,qM=2.5,lp=.02;class YM{constructor(t){this.cfg=t,this.id=t.id,this.group=new be,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=G0[t.wall];const e=new be;e.position.z=.1+.105;const i=Z("#f3f4f6",{rough:.35});this.led=new ii({color:"#30343c",emissive:"#000000",roughness:.4}),this.flap=$(.8,.012,.075,Z("#e3e5e9",{rough:.35}),{r:.004}),this.flapPivot=new be,this.flapPivot.position.set(0,-.145,.03),this.flap.position.set(0,-.006,.0375),this.flapPivot.add(this.flap),this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=48,this.tex=new Pi(this.canvas),this.tex.colorSpace=vn;const s=Z("#fbfbfc",{rough:.18}),o=Z("#d9dce1",{rough:.5}),r=[];for(let c=0;c<7;c++)r.push(N($(.84,.004,.008,o,{r:0}),0,.145,-.075+c*.022));this.screen=new ne(new si(.1,.0375),new di({map:this.tex,toneMapped:!1}));const a=t.type||"ac";a==="ac"?e.add(N($(.94,.29,.21,i,{r:.05}),0,-.145,0),N($(.9,.2,.012,s,{r:.006}),0,-.075,.104),N($(.82,.03,.09,Z("#17191d",{rough:.6}),{r:.006}),0,-.16,.055),N($(.94,.006,.012,Z("#c9ccd2",{rough:.4}),{r:0}),0,-.078,.106),...r,N($(.115,.05,.004,Z("#14171c",{rough:.2}),{r:.006}),.3,-.02,.111),N(this.screen,.3,.005,.1135),N($(.06,.004,.004,this.led,{r:.001}),.3,-.032,.112),this.flapPivot):this.buildVariant(a,e,{shell:i,fascia:s,grille:o}),this.shown=null,this.drawScreen({on:!1}),e.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.group.add(e),this.body=e,e.userData.anim=!0,this.flapPivot.userData.anim=!0,this.led.userData.live=!0,this.screen.material.userData.live=!0,this.screen.castShadow=!1,this.wash=new Gl(16777215,0,3.4,2),this.wash.position.set(0,-.5,.75),this.group.add(this.wash);const l=new z0;if(l.setPositions(new Float32Array(Qa*6)),l.setColors(new Float32Array(Qa*6)),this.flowPos=l.attributes.instanceStart.data,this.flowCol=l.attributes.instanceColorStart.data,this.flowPos.setUsage(bl),this.flowCol.setUsage(bl),this.flow=new ap(l,new H0({linewidth:2.4,vertexColors:!0,blending:Jo,depthWrite:!1,transparent:!0,toneMapped:!1})),this.flow.frustumCulled=!1,this.flow.position.z=.1+.15,this.flow.position.y=-.17,this.floorY=lp-(t.y+this.flow.position.y),this.flow.visible=!1,this.flow.userData.anim=!0,this.group.add(this.flow),this.flows=[this.flow],a==="cassette"){this.flow.position.set(0,-.06,.34);for(let c=1;c<4;c++){const d=new be;d.rotation.y=c*Math.PI/2;const h=new ap(l,this.flow.material);h.frustumCulled=!1,h.position.copy(this.flow.position),h.visible=!1,h.userData.anim=!0,d.add(h),this.group.add(d),this.flows.push(h)}}else a==="ducted"?this.flow.position.set(0,-.05,.55):a==="floor"&&this.flow.position.set(0,1.42,.38);this.floorY=lp-(t.y+this.flow.position.y),this.seeds=Array.from({length:Qa},(c,d)=>({phase:d*.618034%1,u:d*.381966%1*2-1,speed:.8+d*.7548%1*.5,wobble:d*2.399%(Math.PI*2)})),this.hit=new ne(new Zn(1.2,.6,.6),new di),this.hit.position.set(0,-.15,.25),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),a==="cassette"?(this.hit.scale.set(.75,.5,1.4),this.hit.position.set(0,-.1,0),this.wash.position.set(0,-.6,0)):a==="ducted"?(this.hit.position.set(0,-.1,.5),this.wash.position.set(0,-.6,1)):a==="floor"&&(this.hit.scale.set(.6,3.2,1),this.hit.position.set(0,.9,.25),this.wash.position.set(0,1.2,.9)),this.power=0,this.goal=0,this.color=new Zt(ei.cool),this.goalColor=this.color.clone(),this.speed=Wc.auto,this.swing="swing",this.angle=38,this.clock=0,this.hover=0,this.hoverGoal=0}buildVariant(t,e,{shell:i,fascia:s,grille:o}){const r=Z("#2b2e34",{rough:.6});if(t==="cassette"){e.position.z=0,e.add(N($(.64,.035,.64,s,{r:.012}),0,-.035,0),N($(.38,.004,.38,o,{r:.004}),0,-.038,0),N(this.screen,.2,-.039,.2),N($(.06,.004,.004,this.led,{r:.001}),.2,-.039,.17)),this.screen.rotation.x=-Math.PI/2;for(let a=0;a<4;a++){const l=$(.46,.006,.05,r,{r:.004}),c=new be;c.rotation.y=a*Math.PI/2,c.add(N(l,0,-.04,.25)),e.add(c)}this.flapPivot.visible=!1}else if(t==="ducted"){e.position.z=.5,e.add(N($(1.2,.02,.16,s,{r:.006}),0,-.02,0),N($(1.12,.004,.1,r,{r:.002}),0,-.022,0),N(this.screen,.62,-.5,-.38));for(let a=0;a<6;a++)e.add(N($(1.1,.006,.006,o,{r:0}),0,-.024,-.04+a*.016));this.screen.visible=!1,this.flapPivot.visible=!1}else t==="floor"&&(e.position.z=.1+.16,e.add(N($(.52,1.76,.3,i,{r:.05}),0,0,0),N($(.48,1.3,.012,s,{r:.01}),0,.08,.15),N($(.42,.2,.012,r,{r:.01}),0,1.42,.152),N(this.screen,0,1.2,.158),N($(.06,.004,.004,this.led,{r:.001}),0,1.17,.158)),this.flapPivot.position.set(0,1.52,.16),e.add(this.flapPivot))}anchor(t){return t.set(0,.12,.2).applyMatrix4(this.group.matrixWorld)}drawScreen(t){const e=`${t.on}|${t.mode}|${Math.round(t.target??0)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d");i.fillStyle="#0b0d11",i.fillRect(0,0,128,48),t.on&&Number.isFinite(t.target)&&(i.fillStyle=`#${new Zt(ei[t.mode]||ei.cool).getHexString()}`,i.textAlign="center",i.font="bold 38px system-ui, sans-serif",i.fillText(`${Math.round(t.target)}°`,64,39)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.drawScreen(t),this.goal=t.on&&!t.idle?1:0,this.goalColor.set(ei[t.mode]||ei.cool),this.speed=Wc[t.fan]??Wc.auto,t.sleep&&(this.speed*=.6),this.swing=t.swing,e&&(this.power=this.goal,this.color.copy(this.goalColor))}update(t){this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.color.lerp(this.goalColor,1-Math.exp(-t*5)),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.clock+=t;const e=this.swing==="swing"?38+Math.sin(this.clock*.9)*26:XM[this.swing]??38;this.angle+=(e-this.angle)*(1-Math.exp(-t*4)),this.flapPivot.rotation.x=as.degToRad(this.angle*.9+10)*this.power,this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*1.4,this.body.scale.setScalar(1+this.hover*.06);const i=this.power>.004;for(const s of this.flows)s.visible=i;return i&&this.writeFlow(),i||Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}writeFlow(){const t=this.flowPos,e=this.flowCol,i=as.degToRad(this.angle),s=Math.sin(i),o=Math.cos(i),{r,g:a,b:l}=this.color,c=(d,h,u,f)=>{const g=qM*h,_=.36+.5*h,p=Math.sin(this.clock*1.6+d.wobble+h*5)*.035*h,m=-s*g-.35*h*h,b=Math.max(0,this.floorY-m);u[f]=d.u*(_+b*.5)+p,u[f+1]=m+b,u[f+2]=o*g+b*.6};for(let d=0;d<Qa;d++){const h=this.seeds[d],u=(h.phase+this.clock*this.speed*h.speed)%1,f=Math.max(0,u-.085);c(h,u,t.array,d*6),c(h,f,t.array,d*6+3);const g=Math.pow(Math.sin(Math.PI*u),.7)*this.power*1.25;e.array[d*6]=r*g,e.array[d*6+1]=a*g,e.array[d*6+2]=l*g,e.array[d*6+3]=r*g*.1,e.array[d*6+4]=a*g*.1,e.array[d*6+5]=l*g*.1}t.needsUpdate=!0,e.needsUpdate=!0}}class KM{constructor(t){this.cfg=t,this.id=t.id,this.group=new be,this.group.position.set(t.pos[0],t.y,t.pos[1]),this.group.rotation.y=G0[t.wall],this.canvas=document.createElement("canvas"),this.canvas.width=128,this.canvas.height=160,this.tex=new Pi(this.canvas),this.tex.colorSpace=vn;const e=new be;e.position.z=.11,this.led=new ii({color:"#30343c",emissive:"#000000",roughness:.4}),e.add(N($(.11,.14,.022,Z("#f1f2f4",{rough:.4}),{r:.012}),0,-.07,0),N(new ne(new si(.084,.105),new di({map:this.tex,toneMapped:!1})),0,.008,.0125),N($(.06,.004,.004,this.led,{r:.001}),0,-.06,.012)),this.group.add(e),this.body=e,e.userData.anim=!0,this.led.userData.live=!0,e.traverse(i=>{i.material?.map===this.tex&&(i.material.userData.live=!0)}),this.wash=new Gl(16777215,0,1.2,2),this.wash.position.set(0,0,.3),this.group.add(this.wash),this.hit=new ne(new Zn(.45,.45,.4),new di),this.hit.position.set(0,0,.2),this.hit.visible=!1,this.hit.userData={kind:"ac",id:t.id},this.group.add(this.hit),this.power=0,this.goal=0,this.color=new Zt(ei.heat),this.hover=0,this.hoverGoal=0,this.shown=null,this.draw({on:!1,target:22,mode:"heat"})}anchor(t){return t.set(0,.1,.15).applyMatrix4(this.group.matrixWorld)}draw(t){const e=`${t.on}|${t.idle}|${t.mode}|${Math.round(t.target??0)}|${t.roomTemp==null?"":Math.round(t.roomTemp)}`;if(e===this.shown)return;this.shown=e;const i=this.canvas.getContext("2d"),s=`#${new Zt(ei[t.mode]||ei.heat).getHexString()}`;i.fillStyle="#0d1016",i.fillRect(0,0,128,160),i.textAlign="center",i.fillStyle=t.on?"#ffffff":"#8c93a1",i.font="bold 64px system-ui, sans-serif",i.fillText(t.on?`${Math.round(t.target)}°`:"OFF",64,86),i.font="22px system-ui, sans-serif",i.fillStyle=t.on?s:"#5d6472",i.fillText(t.on?t.idle?`${t.mode} · idle`:t.mode:"",64,118),t.roomTemp!=null&&(i.fillStyle="#8c93a1",i.fillText(`room ${Math.round(t.roomTemp)}°`,64,146)),this.tex.needsUpdate=!0}apply(t,{instant:e=!1}={}){this.goal=t.on&&!t.idle?1:0,this.color.set(ei[t.mode]||ei.heat),this.draw(t),e&&(this.power=this.goal)}update(t){return this.power+=(this.goal-this.power)*(1-Math.exp(-t*3.5)),Math.abs(this.goal-this.power)<.002&&(this.power=this.goal),this.hover+=(this.hoverGoal-this.hover)*(1-Math.exp(-t*14)),this.led.emissive.copy(this.color),this.led.emissiveIntensity=this.power*3,this.wash.color.copy(this.color),this.wash.intensity=this.power*.25,this.body.scale.setScalar(1.6*(1+this.hover*.25)),Math.abs(this.hoverGoal-this.hover)>.004||this.goal!==this.power}}const ZM=n=>n.type==="thermostat"?new KM(n):new YM(n),Cl=["#3dd6c6","#a78bfa","#f472b6","#60a5fa","#a3e635","#fbbf24"],$n=.04,jM=1/0,JM=.45,cp=.6;function dp(n,t,e,i){const s=2*i+1;let o=Float32Array.from(n);const r=new Float32Array(t*e);for(let a=0;a<3;a++){for(let l=0;l<e;l++){const c=l*t;let d=0;for(let h=0;h<=i&&h<t;h++)d+=o[c+h];for(let h=0;h<t;h++)r[c+h]=d/s,h+i+1<t&&(d+=o[c+h+i+1]),h-i>=0&&(d-=o[c+h-i])}for(let l=0;l<t;l++){let c=0;for(let d=0;d<=i&&d<e;d++)c+=r[d*t+l];for(let d=0;d<e;d++)o[d*t+l]=c/s,d+i+1<e&&(c+=r[(d+i+1)*t+l]),d-i>=0&&(c-=r[(d-i)*t+l])}}return o}const up=(n,t,e)=>{const i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function QM(n,t,e){const i=new be,s=new Map,{minX:o,minZ:r,maxX:a,maxZ:l}=e.bounds,c=Math.max(1,Math.ceil((a-o)/$n)),d=Math.max(1,Math.ceil((l-r)/$n)),h=n.roomParts.filter(w=>w.level===e.id),u=[...new Set(h.map(w=>w.id))],f=new Int16Array(c*d).fill(-1);for(const w of h){const R=u.indexOf(w.id),z=Math.max(0,Math.floor((w.x-o)/$n)),S=Math.min(c,Math.ceil((w.x+w.w-o)/$n)),P=Math.max(0,Math.floor((w.z-r)/$n)),F=Math.min(d,Math.ceil((w.z+w.d-r)/$n));for(let V=P;V<F;V++)f.fill(R,V*c+z,V*c+S)}const g=new Set(t.flatMap(w=>w.members)),_=n.lights.filter(w=>w.level===e.id&&!w.plate&&(g.has(w.id)||!w.dumb&&!w.device));if(!_.length)return{group:i,meshes:s};const p=_.map(w=>u.indexOf(w.room)),m=u.map((w,R)=>_.map((z,S)=>S).filter(z=>p[z]===R)),b=new Int16Array(c*d).fill(-1),T=new Float32Array(c*d).fill(1/0);for(let w=0;w<d;w++){const R=r+(w+.5)*$n;for(let z=0;z<c;z++){const S=f[w*c+z];if(S<0)continue;const P=o+(z+.5)*$n;let F=1/0,V=-1;for(const H of m[S]){const tt=P-_[H].pos[0],X=R-_[H].pos[1],M=tt*tt+X*X;M<F&&(F=M,V=H)}b[w*c+z]=V,T[w*c+z]=Math.sqrt(F)}}const y=Math.max(1,Math.round(JM/$n));return t.forEach((w,R)=>{const z=new Set(_.map((W,Q)=>w.members.includes(W.id)?Q:-1).filter(W=>W>=0));if(!z.size)return;const S=new Set([...z].map(W=>u.indexOf(_[W].room)));let P=0;const F=[...z];for(let W=0;W<F.length;W++)for(let Q=W+1;Q<F.length;Q++)P=Math.max(P,Math.hypot(_[F[W]].pos[0]-_[F[Q]].pos[0],_[F[W]].pos[1]-_[F[Q]].pos[1]));const V=Math.max(cp+.3,Math.min(jM,1.05*P/2)),H=new Float32Array(c*d);for(let W=0;W<c*d;W++)z.has(b[W])&&T[W]<V&&S.has(f[W])&&(H[W]=1);for(const W of z){const[Q,Tt]=_[W].pos,Pt=Math.ceil(cp/$n),ct=Math.round((Q-o)/$n),zt=Math.round((Tt-r)/$n);for(let ie=Math.max(0,zt-Pt);ie<Math.min(d,zt+Pt+1);ie++)for(let fe=Math.max(0,ct-Pt);fe<Math.min(c,ct+Pt+1);fe++)(fe-ct)**2+(ie-zt)**2<=Pt*Pt&&S.has(f[ie*c+fe])&&(H[ie*c+fe]=1)}const tt=new Float32Array(c*d);for(let W=0;W<c*d;W++)S.has(f[W])&&(tt[W]=1);const X=dp(H,c,d,y),M=dp(tt,c,d,y),D=new Float32Array(c*d);for(let W=0;W<c*d;W++)D[W]=tt[W]&&M[W]>.001?X[W]/M[W]:0;const E=document.createElement("canvas");E.width=c,E.height=d;const k=E.getContext("2d"),x=k.createImageData(c,d),L=new Zt(w.color||Cl[R%Cl.length]),[C,B,Y]=[L.r*255,L.g*255,L.b*255];for(let W=0;W<c*d;W++){const Q=D[W],Tt=up(.4,.5,Q),Pt=Tt*(1-up(.5,.62,Q)),ct=Tt*.32+Pt*.68;x.data[W*4]=C,x.data[W*4+1]=B,x.data[W*4+2]=Y,x.data[W*4+3]=Math.round(ct*255)}k.putImageData(x,0,0);const K=new Pi(E);K.colorSpace=vn;const at=new ne(new si(c*$n,d*$n),new di({map:K,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));at.rotation.x=-Math.PI/2,at.position.set(o+c*$n/2,.008+(t.length-R)*.002,r+d*$n/2),at.renderOrder=2+t.length-R;const xt=new Uint8Array(c*d);for(let W=0;W<c*d;W++)xt[W]=D[W]>.45?1:0;at.userData={kind:"zone",id:w.id,level:0,goal:0,mask:xt,W:c,H:d},i.add(at),s.set(w.id,at)}),{group:i,meshes:s}}const tb=4;function eb(){const n=new ii({color:"#7fd4ff",emissive:"#3aa8e0",emissiveIntensity:.55,roughness:.5,transparent:!0,opacity:0,depthWrite:!1}),t=new ne(new ju(.16,.78,6,16),n);t.position.y=.16+.39+.04;const e=new ne(new Hi(.12,20,14),n);e.position.y=1.08+.12;const i=new be;i.add(t,e);const s=new ne(new th(.22,.3,40),new di({color:"#7fd4ff",transparent:!0,opacity:0,depthWrite:!1,side:qn}));s.rotation.x=-Math.PI/2,s.position.y=.01;const o=new be;return o.add(i,s),o.visible=!1,{g:o,person:i,mat:n,ring:s}}function nb(n,t){const e=new Map,i=n.furniture.filter(l=>l.type==="bed"&&Array.isArray(l.pos)),s=l=>n.roomParts.filter(c=>c.id===l),o=new Set(n.rooms.filter(l=>l.showHuman===!1).map(l=>l.id)),r=(l,c,d)=>l.find(h=>c>=h.x&&c<=h.x+h.w&&d>=h.z&&d<=h.z+h.d);for(const l of n.lights.filter(c=>c.type==="presence")){const c=eb();t(l.level)?.add(c.g),e.set(l.id,{cfg:l,...c,state:null,level:0,goal:0,clock:0,target:new j,lying:!1})}function a(l,c){const{cfg:d}=l,h=s(d.room);if(c.inBed){const p=i.filter(m=>r(h,m.pos[0],m.pos[1])).sort((m,b)=>Math.hypot(m.pos[0]-d.pos[0],m.pos[1]-d.pos[1])-Math.hypot(b.pos[0]-d.pos[0],b.pos[1]-d.pos[1]))[0];if(p)return l.lying=!0,l.target.set(p.pos[0],.5,p.pos[1]),l.yaw=as.degToRad(p.rot||0),!0}l.lying=!1;const u=as.degToRad(d.rot||0);let f,g;if(Number.isFinite(c.distance)&&c.distance>0)f=d.pos[0]+Math.sin(u)*c.distance,g=d.pos[1]+Math.cos(u)*c.distance;else{const p=h[0];f=p?p.x+p.w/2:d.pos[0],g=p?p.z+p.d/2:d.pos[1]}let _=null;for(const p of h){const m=Math.min(Math.max(f,p.x+.3),p.x+p.w-.3),b=Math.min(Math.max(g,p.z+.3),p.z+p.d-.3),T=Math.hypot(m-f,b-g);(!_||T<_.d)&&(_={d:T,cx:m,cz:b})}return _&&(f=_.cx,g=_.cz),l.target.set(f,0,g),l.yaw=Math.atan2(d.pos[0]-f,d.pos[1]-g),!0}return{figures:e,set(l,c){const d=e.get(l);if(!d)return;d.state=c;const h=!o.has(d.cfg.room)&&!!(c&&(c.present||c.inBed))&&a(d,c);d.goal=h?1:0,h&&d.level<.01&&d.g.position.copy(d.target)},update(l){let c=!1;for(const d of e.values()){const h=1-Math.exp(-l*tb);if(Math.abs(d.goal-d.level)>.003?(d.level+=(d.goal-d.level)*h,c=!0):d.level=d.goal,d.g.visible=d.level>.01,!d.g.visible)continue;d.mat.opacity=.85*d.level,d.ring.material.opacity=(d.lying?0:.55)*d.level;const u=d.target.clone().sub(d.g.position);u.length()>.005&&(d.g.position.addScaledVector(u,1-Math.exp(-l*3)),c=!0),d.g.rotation.y=d.yaw||0,d.person.rotation.x=d.lying?-Math.PI/2:0,d.person.position.set(0,d.lying?.18:0,d.lying?.66:0),d.state?.moving&&!d.lying?(d.clock+=l,d.person.rotation.z=Math.sin(d.clock*3.2)*.06,d.person.position.y=Math.abs(Math.sin(d.clock*3.2))*.03,c=!0):d.person.rotation.z=0}return c}}}const ib=24,sb=n=>Number.isFinite(n)?Math.min(1,Math.max(0,(n-650)/1350)):0,vs=[[0,"#d7e7a0"],[.3,"#f0d070"],[.6,"#ff9a48"],[1,"#d9553a"]].map(([n,t])=>[n,new Zt(t)]);function ob(n,t){for(let e=1;e<vs.length;e++)if(n<=vs[e][0])return t.copy(vs[e-1][1]).lerp(vs[e][1],(n-vs[e-1][0])/(vs[e][0]-vs[e-1][0]));return t.copy(vs[vs.length-1][1])}let Zs=null;function rb(){if(Zs)return Zs;const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d"),e=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();for(let i=0;i<70;i++){const s=e()*256,o=e()*256,r=18+e()*46,a=.05+e()*.12;for(const l of[-256,0,256])for(const c of[-256,0,256]){const d=t.createRadialGradient(s+l,o+c,0,s+l,o+c,r);d.addColorStop(0,`rgba(255,255,255,${a})`),d.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=d,t.fillRect(s+l-r,o+c-r,r*2,r*2)}}return Zs=new Pi(n),Zs.wrapS=Zs.wrapT=tr,Zs.userData.shared=!0,Zs}let Tr=null;function ab(){if(Tr)return Tr;const n=document.createElement("canvas");n.width=n.height=32;const t=n.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),Tr=new Pi(n),Tr.userData.shared=!0,Tr}const lb=[.55,1.2,1.85],hp=()=>{};function cb(n,t,{low:e=()=>!1}={}){const i=new Map,s=new Zt;for(const r of n.lights.filter(a=>a.type==="co2")){const a=n.roomParts.filter(b=>b.id===r.room);if(!a.length)continue;const l=n.levels.find(b=>b.id===r.level)?.wallHeight??2.6,c=new be;c.name=`air:${r.id}`,c.visible=!1;const d=[];for(const b of a)lb.forEach((T,y)=>{const w=rb().clone();w.repeat.set(b.w/2.2,b.d/2.2),w.userData.shared=!1;const R=new ne(new si(b.w-.1,b.d-.1),new di({map:w,color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,fog:!1}));R.rotation.x=-Math.PI/2,R.position.set(b.x+b.w/2,T*(l/2.6),b.z+b.d/2),R.raycast=hp,R.renderOrder=4,c.add(R),d.push({m:R,tex:w,vx:(y%2?-1:1)*(.012+.006*y),vz:y%2?.008:-.01})});const h=a.reduce((b,T)=>b+T.w*T.d,0),u=Math.min(260,Math.round(h*10)),f=new Float32Array(u*3),g=[];for(let b=0;b<u;b++){const T=a[Math.floor(Math.random()*a.length)],y={x:T.x+.1+Math.random()*(T.w-.2),z:T.z+.1+Math.random()*(T.d-.2),y:Math.random()*l*.9,ph:Math.random()*6.28,sp:.05+Math.random()*.08};g.push(y),f.set([y.x,y.y,y.z],b*3)}const _=new dn;_.setAttribute("position",new Yn(f,3).setUsage(bl));const p=new y0({map:ab(),color:"#ffffff",size:.07,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),m=new P1(_,p);m.raycast=hp,m.frustumCulled=!1,m.renderOrder=4,c.add(m),t(r.level)?.add(c),i.set(r.id,{g:c,layers:d,motes:m,geo:_,pos:f,seeds:g,N:u,H:l,shown:0,goal:0,t:0})}function o(r){const a=r.shown;ob(a,s);for(const{m:l}of r.layers)l.material.color.copy(s),l.material.opacity=.55*a;r.motes.material.color.copy(s),r.motes.material.opacity=.25+.6*a,r.geo.setDrawRange(0,Math.round(r.N*a)),r.g.visible=a>.01}return{set(r,a){const l=i.get(r);l&&(l.goal=sb(a))},get animating(){for(const r of i.values())if(Math.abs(r.shown-r.goal)>.005||r.shown>.01&&!e())return!0;return!1},update(r){let a=!1;for(const l of i.values()){const c=Math.abs(l.shown-l.goal)>.005;if(c&&(l.shown+=(l.goal-l.shown)*(1-Math.exp(-r*1.2)),Math.abs(l.shown-l.goal)<=.005&&(l.shown=l.goal)),c&&(o(l),a=!0),!(l.shown<=.01||e())){l.t+=r;for(const d of l.layers)d.tex.offset.x+=d.vx*r,d.tex.offset.y+=d.vz*r;for(let d=0;d<l.N;d++){const h=l.seeds[d];h.y+=h.sp*r,h.y>l.H*.92&&(h.y=.05),l.pos[d*3]=h.x+Math.sin(l.t*.6+h.ph)*.12,l.pos[d*3+1]=h.y,l.pos[d*3+2]=h.z+Math.cos(l.t*.5+h.ph)*.12}l.geo.attributes.position.needsUpdate=!0,a=!0}}return a}}}const V0=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap"],db=n=>V0.some(t=>n[t])||n.userData?.needUv===!0,ub=n=>n.userData?.live===!0;function $0(n){return!ub(n)&&!n.transparent&&n.colorWrite!==!1&&!!n.color&&(n.isMeshStandardMaterial||n.isMeshBasicMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)}function hb(n){return $0(n)?["bake",n.type,...V0.map(t=>n[t]?.uuid||""),n.roughness,n.metalness,n.emissive?.getHexString(),n.emissiveIntensity,n.side,n.flatShading,n.alphaTest,n.depthWrite,n.depthTest,n.toneMapped,n.fog,n.wireframe,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.vertexColors].join("|"):`id|${n.uuid}`}function Xc(n,{isScope:t=()=>!1,skip:e=()=>!1}={}){n.updateWorldMatrix(!0,!0);const i=u=>{for(let f=u.parent;f;f=f.parent)if(f===n||t(f))return f;return n},s=(u,f)=>{for(let g=u;g&&g!==f;g=g.parent)if(!g.visible)return!1;return!0},o=[];n.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.isSkinnedMesh&&!u.isBatchedMesh&&!u.morphTargetInfluences&&o.push(u)});const r=new Map,a=[],l=[],c=new nn;for(const u of o){if(t(u)||e(u)||u.userData.batched)continue;const f=i(u);if(!s(u,f))continue;const g=u.geometry;if(!g?.attributes?.position||g.attributes.position.itemSize!==3||g.isInstancedBufferGeometry)continue;const _=g.index?g.toNonIndexed():g.clone();l.push(_),_.attributes.normal||_.computeVertexNormals(),c.copy(f.matrixWorld).invert().multiply(u.matrixWorld),_.applyMatrix4(c);const p=c.determinant()<0,m=_.attributes.position.count,b=[].concat(u.material),T=Array.isArray(u.material)&&_.groups.length?_.groups:[{start:0,count:m,materialIndex:0}];let y=!1;for(const w of T){const R=b[w.materialIndex];if(!R)continue;const z=Math.min(w.count,m-w.start);if(z<=0)continue;const S=`${hb(R)}|${u.castShadow}|${u.receiveShadow}|${u.renderOrder}|${u.layers.mask}`;r.has(f)||r.set(f,new Map);const P=r.get(f);P.has(S)||P.set(S,{mat:R,bake:$0(R),cast:u.castShadow,recv:u.receiveShadow,order:u.renderOrder,layers:u.layers.mask,parts:[]}),P.get(S).parts.push({g:_,start:w.start,count:z,color:R.color,vc:R.vertexColors,flip:p}),y=!0}y&&a.push(u)}const d=[],h=[];for(const[u,f]of r)for(const g of f.values()){const _=g.parts.reduce((P,F)=>P+F.count,0),p=db(g.mat),m=new Float32Array(_*3),b=new Float32Array(_*3),T=p?new Float32Array(_*2):null,y=g.bake?new Float32Array(_*3):null;let w=0;for(const P of g.parts){const F=P.g.attributes.position,V=P.g.attributes.normal,H=P.g.attributes.uv,tt=P.g.attributes.color;for(let X=0;X<P.count;X++){let M=P.start+X;if(P.flip){const E=X%3;E&&(M+=E===1?1:-1)}const D=w+X;if(m[D*3]=F.getX(M),m[D*3+1]=F.getY(M),m[D*3+2]=F.getZ(M),b[D*3]=V.getX(M),b[D*3+1]=V.getY(M),b[D*3+2]=V.getZ(M),T&&(T[D*2]=H?H.getX(M):0,T[D*2+1]=H?H.getY(M):0),y){let E=P.color.r,k=P.color.g,x=P.color.b;P.vc&&tt&&(E*=tt.getX(M),k*=tt.getY(M),x*=tt.getZ(M)),y[D*3]=E,y[D*3+1]=k,y[D*3+2]=x}}w+=P.count}const R=new dn;R.setAttribute("position",new Yn(m,3)),R.setAttribute("normal",new Yn(b,3)),T&&R.setAttribute("uv",new Yn(T,2)),y&&R.setAttribute("color",new Yn(y,3)),R.computeBoundingSphere(),R.computeBoundingBox(),h.push(R);let z=g.mat;g.bake&&(z=g.mat.clone(),z.vertexColors=!0,z.color.setRGB(1,1,1),h.push(z));const S=new ne(R,z);S.castShadow=g.cast,S.receiveShadow=g.recv,S.renderOrder=g.order,S.layers.mask=g.layers,S.userData.batched=!0,g.mat.colorWrite===!1&&(S.userData.blocker=!0),S.matrixAutoUpdate=!1,u.add(S),d.push(S)}for(const u of l)u.dispose();for(const u of a)u.visible=!1,u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1;return{made:d,originals:a,dispose(){for(const u of d)u.removeFromParent();for(const u of a)u.visible=!0,u.matrixAutoUpdate=!0,u.matrixWorldAutoUpdate=!0;for(const u of h)u.dispose();d.length=0}}}const qc=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fb=`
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
}`,pb=`
uniform sampler2D tex;
uniform vec2 dir;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tex, vUv).rgb * 0.2270270270;
  c += (texture2D(tex, vUv + dir * 1.3846153846).rgb + texture2D(tex, vUv - dir * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(tex, vUv + dir * 3.2307692308).rgb + texture2D(tex, vUv - dir * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
}`,mb=`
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
}`,tl=(n,t,e={})=>new Hn(Math.max(1,n),Math.max(1,t),{type:Kn,minFilter:In,magFilter:In,depthBuffer:!1,...e});class gb{constructor(t,{strength:e=.34*.6*1.6,threshold:i=1,knee:s=.5,samples:o=0}={}){this.renderer=t,this.samples=o,this.sceneA=tl(4,4,{depthBuffer:!0,samples:o}),this.sceneB=tl(4,4,{depthBuffer:!0,samples:o}),this.scene=this.sceneA,this.prev=null,this.fadeStart=0,this.fadeMs=0,this.levels=[0,1,2].map(()=>({a:tl(4,4),b:tl(4,4)})),this.down=new Mn({uniforms:{tex:{value:null},texel:{value:new de},threshold:{value:i},knee:{value:s}},vertexShader:qc,fragmentShader:fb,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blur=new Mn({uniforms:{tex:{value:null},dir:{value:new de}},vertexShader:qc,fragmentShader:pb,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.comp=new Mn({uniforms:{tScene:{value:this.scene.texture},tPrev:{value:this.scene.texture},mixAmt:{value:1},strength:{value:e},tGlow0:{value:this.levels[0].a.texture},tGlow1:{value:this.levels[1].a.texture},tGlow2:{value:this.levels[2].a.texture}},vertexShader:qc,fragmentShader:mb,depthTest:!1,depthWrite:!1}),this.threshold=i,this.quad=new ql(null)}setSize(t,e,i=!1){t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),i?(this.prev=this.scene,this.scene=this.scene===this.sceneA?this.sceneB:this.sceneA):this.prev=null,this.scene.setSize(t,e),this.comp.uniforms.tScene.value=this.scene.texture;let s=Math.ceil(t/4),o=Math.ceil(e/4);for(const r of this.levels)r.a.setSize(s,o),r.b.setSize(s,o),s=Math.max(1,Math.ceil(s/2)),o=Math.max(1,Math.ceil(o/2))}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.quad.render(this.renderer)}startFade(t){if(!this.prev||!(t>0)){this.prev=null;return}this.fadeStart=performance.now(),this.fadeMs=t}get fading(){return!!this.prev&&performance.now()-this.fadeStart<this.fadeMs}render(t,e){const i=this.renderer,s=i.getRenderTarget();i.setRenderTarget(this.scene),i.render(t,e);const o=this.down.uniforms,r=this.blur.uniforms;for(let c=0;c<this.levels.length;c++){const d=this.levels[c],h=c===0?this.scene:this.levels[c-1].a;o.tex.value=h.texture,o.texel.value.set(1/h.width,1/h.height),o.threshold.value=c===0?this.threshold:0,this.pass(this.down,d.a),r.tex.value=d.a.texture,r.dir.value.set(1/d.a.width,0),this.pass(this.blur,d.b),r.tex.value=d.b.texture,r.dir.value.set(0,1/d.b.height),this.pass(this.blur,d.a)}const a=this.comp.uniforms;let l=1;if(this.prev){const c=(performance.now()-this.fadeStart)/Math.max(1,this.fadeMs);c>=1?this.prev=null:l=c*c*(3-2*c)}a.tPrev.value=(this.prev||this.scene).texture,a.mixAmt.value=l,this.pass(this.comp,s)}dispose(){this.sceneA.dispose(),this.sceneB.dispose();for(const t of this.levels)t.a.dispose(),t.b.dispose();this.down.dispose(),this.blur.dispose(),this.comp.dispose(),this.quad.dispose()}}let lu=null;const cu={pointLoop:!1,spotLoop:!1,sunLoop:!1,pointShadowOneTap:!1},fp="RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";function vb(n,t,e,i){const s=n.indexOf(t);if(s<0)return null;const o=n.indexOf("#pragma unroll_loop_end",s),r=n.indexOf(e,s),a=n.indexOf(fp,r);if(o<0||r<0||r>o||a<0||a>o)return null;const l=r+e.length,c=a+fp.length;return`${n.slice(0,l)}
		if ( ${i} ) { /* house3d: skip lights that do not reach this pixel */${n.slice(l,c)}
		} /* house3d */${n.slice(c)}`}function _b({lightCull:n=!1,oneTapLampShadows:t=!1}={}){if(lu)return;lu={lightCull:n,oneTapLampShadows:t};const e=Ue;if(n){let i=e.lights_fragment_begin;const s=[["pointLoop","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","getPointLightInfo( pointLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["spotLoop","#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )","getSpotLightInfo( spotLight, geometryPosition, directLight );","directLight.visible && ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 )"],["sunLoop","#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )","getSunLightInfo( sunLight, directLight );","any( greaterThan( directLight.color, vec3( 0.0 ) ) )"]];for(const[o,r,a,l]of s){const c=vb(i,r,a,l);c?(i=c,cu[o]=!0):console.warn(`[house3d] lightCull: ${o} not found, left as is`)}e.lights_fragment_begin=i}if(t){const i=e.shadowmap_pars_fragment,s=i.indexOf("float getPointShadow( samplerCubeShadow shadowMap"),o=s<0?-1:i.indexOf("float getPointShadow(",s+10),r=s<0?-1:i.indexOf("float texelSize = shadowRadius / shadowMapSize.x;",s),a=r<0?-1:i.indexOf(") * 0.2;",r);r>0&&a>r&&(o<0||a<o)?(e.shadowmap_pars_fragment=`${i.slice(0,r)}/* house3d: one hardware-PCF tap (bilinear 4-texel compare) instead of five */
			shadow = texture( shadowMap, vec4( bd3D, dp ) );${i.slice(a+8)}`,cu.pointShadowOneTap=!0):console.warn("[house3d] oneTapLampShadows: point-shadow PCF not found, left as is")}}const xb=()=>lu,du="house3d.quality",yb=/Adreno \(TM\) [2-5]\d\d\b|Mali-(T|G5[12]\b|G7[12]\b)|PowerVR|Intel\(R\) (U?HD|Iris\(R\)( Pro)?) Graphics( P?\d{3,4})?\b(?! Xe)|Quadro K\d{3,4}M|GeForce (GT|GTX) [6-8]\d\dM/i;function Mb(){try{const n=document.createElement("canvas").getContext("webgl");if(!n)return"";const t=n.getExtension("WEBGL_debug_renderer_info"),e=String(t?n.getParameter(t.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),e}catch{return""}}function bb(){try{const n=localStorage.getItem(du);return n==="low"||n==="high"?n:null}catch{return null}}function wb(n){try{n==="low"||n==="high"?localStorage.setItem(du,n):localStorage.removeItem(du)}catch{}}function Sb(){const n=new URLSearchParams(location.search).get("quality");(n==="low"||n==="high"||n==="auto")&&wb(n==="auto"?null:n);const t=Mb(),e=bb();if(e)return{low:e==="low",source:"pinned",gpu:t};const i=Number.isFinite(navigator.deviceMemory)&&navigator.deviceMemory<=2;return{low:yb.test(t)||i,source:"auto",gpu:t}}const ws=Sb();console.info(`[house3d] quality: ${ws.low?"low":"high"} (${ws.source}; GPU: ${ws.gpu||"unknown"})`);const W0="house3d:layout",oh="house3d.gfx",X0=n=>{try{return localStorage.getItem(n)}catch{return null}},rh=(n,t)=>{try{t==null?localStorage.removeItem(n):localStorage.setItem(n,t)}catch{}};function q0(){const n=new URLSearchParams(location.search).get("layout");if(n==="split"||n==="stack")return n;const t=X0(W0);return t==="split"||t==="stack"?t:null}function Eb(n){rh(W0,n==="split"||n==="stack"?n:null),window.dispatchEvent(new Event("house3d:layout"))}const Y0={pixelRatio:2,motionPixelRatio:1,glow:!0,glowLite:!0,glowSamples:0,lampShadows:!0,lampShadowCap:2,sunShadows:!0,sunDetail:1024,windowLight:!1,antialias:!1,flatUI:!0,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!0,maxFps:0,sharpFade:150,shadowMix:!1},K0={pixelRatio:2,motionPixelRatio:null,glow:!0,glowLite:!1,glowSamples:0,lampShadows:!0,lampShadowCap:8,sunShadows:!0,sunDetail:2048,windowLight:!0,antialias:!1,flatUI:!1,batch:!0,lightBudget:!0,lightCull:!0,fastShaders:!1,maxFps:0,sharpFade:0,shadowMix:!0},Tb=ws.low?{...Y0}:{...K0},uu={low:{...Y0},full:{...K0}};function ah(){try{return JSON.parse(X0(oh)||"{}")||{}}catch{return{}}}const Mi=()=>({...Tb,...ah()});function hu(n){return rh(oh,JSON.stringify({...ah(),...n})),Mi()}function Ab(){return rh(oh,null),Mi()}const Z0=()=>Object.keys(ah()).length>0;function Rl(){document.documentElement.classList.toggle("lowpower",!!Mi().flatUI)}const Cb="#0a0e1a",Qn=as.degToRad,el=as.clamp,Rb=6,Lb=89,Pb=.3,Db=1.2,nl=1,Ib=.35;function j0(n,t,e,{onHover:i,onPick:s,onHold:o=null,onAmbiguous:r=null,onLevel:a=()=>{},onView:l=()=>{},onSlow:c=null,level:d,background:h=Cb,renderer:u=null,graphics:f=null}){const g={...Mi(),...f};_b({lightCull:!!g.lightCull,oneTapLampShadows:!!g.fastShaders});const _=xb(),p=u||new Qy({canvas:n,antialias:g.antialias,alpha:!1,powerPreference:"high-performance"}),m=new AbortController,b=(O,J,st={})=>n.addEventListener(O,J,{...st,signal:m.signal});p.setPixelRatio(Math.min(window.devicePixelRatio||1,g.pixelRatio)),p.toneMapping=Ol,p.toneMappingExposure=1.05,p.shadowMap.enabled=!0,p.shadowMap.type=kr,p.shadowMap.autoUpdate=!1;const T=new x1;T.background=new Zt(h);const y=new ai(24,1,.5,120),{minX:w,minZ:R,maxX:z,maxZ:S}=t.bounds,P=new j((w+z)/2,0,(R+S)/2),F=Math.max(z-w,S-R),V=new Map(t.levels.map(O=>[O.id,O]));let H=V.get(d)||t.levels[0];const tt=t.camera.azimuth,X=t.camera.elevation,M=[];let D=null,E=3,k=!1;const x=new Map,L=new Map;let C=null;const B=.15;for(const O of t.levels){const J=new be;J.position.y=O.elevation;const st=wM(t,O),pt=CM(t.furniture.filter(Lt=>Lt.level===O.id));J.add(st.group,pt),T.add(J),x.set(O.id,{group:J,house:st}),g.batch&&(M.push(Xc(st.group,{isScope:Lt=>Lt.parent===st.group&&Lt.isGroup})),M.push(Xc(pt)))}const Y=M.flatMap(O=>O.made.filter(J=>J.userData.blocker));for(const O of Y)O.visible=!1;const K=new Map,at=nb(t,O=>x.get(O)?.group),xt=cb(t,O=>x.get(O)?.group,{low:()=>!!g.batch});let W=0;const Q=O=>{O?.isCo2&&xt.set(O.id,O.co2Value)},Tt=[],Pt=[];for(const O of t.lights){const J=new GM(O,V.get(O.level).wallHeight);K.set(O.id,J),x.get(O.level).group.add(J.group);for(const st of J.lights)st.userData.canShadow&&(st.shadow.autoUpdate=!1,Tt.push(st.shadow),Pt.push(st))}const ct=[...K.values()].filter(O=>O.movie);Xl.onReady=()=>he(2);const zt={ceiling:0,chandelier:0,pendant:1,floor:2,spots:3,track:3,table:4,strip:9},ie=Math.max(1,Math.min(8,p.capabilities.maxTextures-7)),fe=()=>g.lampShadows?Math.max(0,Math.min(ie,g.lampShadowCap??ie)):0,Me=O=>O.lights.some(J=>J.intensity>0);function Oe(O){if(g.shadowMix!==!1)return null;if(D?.castShadow)return"SpotLight";for(const J of O){const st=J.lights.find(pt=>pt.userData.canShadow);if(st)return st.type}return null}const Ee=(O,J)=>O.lights.some(st=>st.userData.canShadow&&(!J||st.type===J));let We=null;const un=(O,J)=>O.lights.find(st=>st.userData.canShadow&&(!J||st.type===J))?.type;function fn(O=!1){const J=[...K.values()].filter(qt=>qt.cfg.level===H.id).sort((qt,Ht)=>(g.lightBudget?Me(Ht)-Me(qt):0)||(zt[qt.cfg.type]??9)-(zt[Ht.cfg.type]??9)),st=Oe(J);if(O&&We&&We.level===H.id&&We.only===st){const qt={...We.counts},Ht=new Set,Qt=new Set,Te=Ie=>{const _i=un(Ie,st);_i&&qt[_i]>0&&!Ht.has(Ie)&&(Ht.add(Ie),qt[_i]--,Qt.add(Ie.cfg.room))};for(const Ie of J)Qt.has(Ie.cfg.room)||Te(Ie);for(const Ie of J)Te(Ie);for(const Ie of K.values()){const _i=Ht.has(Ie);for(const ur of Ie.lights)ur.userData.canShadow&&(ur.castShadow=_i&&(!st||ur.type===st))}return}const pt=[],Lt=new Set;for(const qt of J){if(pt.length>=fe())break;Ee(qt,st)&&!Lt.has(qt.cfg.room)&&(pt.push(qt),Lt.add(qt.cfg.room))}for(const qt of J){if(pt.length>=fe())break;Ee(qt,st)&&!pt.includes(qt)&&pt.push(qt)}for(const qt of K.values()){const Ht=pt.includes(qt);for(const Qt of qt.lights)Qt.userData.canShadow&&(Qt.castShadow=Ht&&(!st||Qt.type===st))}const ee={PointLight:0,SpotLight:0};for(const qt of pt){const Ht=un(qt,st);Ht in ee&&ee[Ht]++}We={level:H.id,only:st,counts:ee}}const Ce=new Map;for(const O of t.acs){const J=ZM(O);Ce.set(O.id,J),x.get(O.level).group.add(J.group)}if(g.batch){const O=J=>J.userData?.anim===!0;for(const J of[...K.values(),...Ce.values()])M.push(Xc(J.group,{isScope:O}))}let Qe=[];function it(){for(const[O,{group:J,house:st}]of x){const pt=V.get(O),Lt=pt.elevation===0;J.visible=H.landscape?pt.landscape||!H.groundOnly||Lt:!pt.landscape&&pt.elevation<=H.elevation,J.position.y=pt.elevation+(H.landscape&&!pt.landscape&&t.raise||0),st.solid?.(!!H.landscape,!!(H.landscape&&H.groundOnly))}k=!0;for(const O of[...K.values(),...Ce.values()])O.group.visible=O.cfg.level===H.id;Qe=[...[...K.values()].filter(O=>O.group.visible).map(O=>O.hit),...[...Ce.values()].filter(O=>O.group.visible).map(O=>O.hit),...x.get(H.id).house.floors],fn(),G.target.position.set(P.x,H.elevation,P.z),C?.(),E=3}function pn(O){const J=Qn(tt),st=Math.sin(J)*3.2+1.5,pt=Math.cos(J)*3.2-1.5,Lt=Qn(O-tt),ee=Math.cos(Lt),qt=Math.sin(Lt);G.position.set(P.x+st*ee+pt*qt,H.elevation+10,P.z+pt*ee-st*qt)}const ke=new V1(9348863,724503,.42);T.add(ke);const G=new df(11124991,.6);G.castShadow=!1,G.shadow.mapSize.set(2048,2048);const A=G.shadow.camera;A.left=A.bottom=-F*.85,A.right=A.top=F*.85,A.near=1,A.far=30,it(),G.shadow.bias=-8e-4,G.shadow.normalBias=.04,G.shadow.radius=4,T.add(G,G.target);const ot=Qn(t.north||0),rt=new j(Math.sin(ot),0,-Math.cos(ot)),_t=new j(Math.cos(ot),0,Math.sin(ot)),Ct=new df(16771010,0);Ct.castShadow=!0,D=Ct,Ct.shadow.mapSize.setScalar(g.sunDetail),Object.assign(Ct.shadow.camera,{left:-F*.85,bottom:-F*.85,right:F*.85,top:F*.85,near:1,far:Math.max(40,F*2.6)}),Ct.shadow.bias=-8e-4,Ct.shadow.normalBias=.04,Ct.shadow.radius=3,T.add(Ct,Ct.target);const Ut=new Map;for(const O of t.openings){if(O.type!=="window")continue;const J=O.from[1]===O.to[1],st=Math.abs(J?O.to[0]-O.from[0]:O.to[1]-O.from[1]),pt=[(O.from[0]+O.to[0])/2,(O.from[1]+O.to[1])/2],Lt=(ee,qt)=>t.roomParts.find(Ht=>Ht.level===O.level&&ee>Ht.x&&ee<Ht.x+Ht.w&&qt>Ht.z&&qt<Ht.z+Ht.d);for(const ee of[1,-1]){const qt=J?0:ee,Ht=J?ee:0,Qt=Lt(pt[0]-qt*.15,pt[1]-Ht*.15);!Qt||Lt(pt[0]+qt*.15,pt[1]+Ht*.15)||(Ut.has(Qt.id)||Ut.set(Qt.id,[]),Ut.get(Qt.id).push({nx:qt,nz:Ht,area:st*Math.max(.3,(O.head??2.1)-(O.sill??.85)),level:O.level,mid:pt,len:st,sill:O.sill??.85,head:O.head??2.1}))}}const yt=[];for(const[O,J]of Ut){const st=t.roomParts.filter(Te=>Te.id===O),pt=Math.min(...st.map(Te=>Te.x)),Lt=Math.max(...st.map(Te=>Te.x+Te.w)),ee=Math.min(...st.map(Te=>Te.z)),qt=Math.max(...st.map(Te=>Te.z+Te.d)),Ht=V.get(st[0].level),Qt=new Gl(16773596,0,Math.max(Lt-pt,qt-ee)*1.3,1.4);Qt.position.set((pt+Lt)/2,Ht.elevation+Ht.wallHeight*.75,(ee+qt)/2),T.add(Qt),yt.push({light:Qt,wins:J,level:Ht.id})}const bt=[];for(const O of Ut.values())for(const J of O){const st=V.get(J.level),pt=st.elevation+(J.sill+J.head)/2,Lt=new Tl(14674687,0,7,1.05,1,1.6);Lt.position.set(J.mid[0]+J.nx*.25,pt,J.mid[1]+J.nz*.25),Lt.target.position.set(J.mid[0]-J.nx*2.4,st.elevation,J.mid[1]-J.nz*2.4),Lt.castShadow=!1,Lt.visible=g.windowLight,T.add(Lt,Lt.target),bt.push({beam:Lt,w:J,level:st.id})}const kt=(O,J=null)=>{const st=document.createElement("canvas");st.width=st.height=128;const pt=st.getContext("2d");if(J)pt.fillStyle="rgba(10,14,24,.75)",pt.beginPath(),pt.arc(64,64,46,0,Math.PI*2),pt.fill(),pt.fillStyle=O,pt.font="bold 64px system-ui, sans-serif",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(J,64,68);else{const ee=pt.createRadialGradient(64,64,0,64,64,64);ee.addColorStop(0,O),ee.addColorStop(.25,O),ee.addColorStop(1,"rgba(255,200,120,0)"),pt.fillStyle=ee,pt.fillRect(0,0,128,128)}const Lt=new Pi(st);return Lt.colorSpace=vn,Lt},Xt=new Qr(new nr({map:kt("#fff1c9"),transparent:!0,depthWrite:!1,toneMapped:!1}));Xt.scale.setScalar(F*.16),Xt.visible=!1,T.add(Xt);const Gt=new Qr(new nr({map:kt("#ff6b5a","N"),transparent:!0,depthWrite:!1}));Gt.scale.setScalar(.9),T.add(Gt);const It=iM(T,{center:P,span:F,bounds:t.bounds,low:()=>!!g.batch,host:n.parentElement});let ce=.42,ue=0,ge=null;function nt(){const O=new j(P.x,H.elevation,P.z);Gt.position.copy(O).addScaledVector(rt,F*.5+.45).setY(H.elevation+.35);const J=ge?Qn(ge.elevation):-1,st=Math.max(0,Math.sin(J)),pt=Math.min(1,Math.max(0,ge?ge.elevation/25:0)),Lt=ge?Qn(ge.azimuth):0,ee=rt.clone().multiplyScalar(Math.cos(Lt)).addScaledVector(_t,Math.sin(Lt)).multiplyScalar(Math.cos(J)).setY(Math.sin(J)).normalize();Ct.position.copy(O).addScaledVector(ee,18),Ct.target.position.copy(O);const qt=It.overcast;Ct.intensity=(st>0?.6+2.6*pt:0)*(1-.7*qt);for(const Ht of yt){let Qt=0,Te=0;for(const Ie of Ht.wins)Qt+=Ie.area,Te+=Ie.area*Math.max(0,Ie.nx*ee.x+Ie.nz*ee.z);Ht.light.intensity=st>0&&Ht.level===H.id?pt*(.2*Qt+.8*Te*(1-.8*qt)):0,Ht.light.color.set("#dfe9ff").lerp(new Zt("#ffe2b8"),Math.min(1,Te/Math.max(Qt,.01)))}Ct.color.set("#ff9a52").lerp(new Zt("#fff3dc"),pt),G.intensity=.6*(1-pt),ce=.42+.3*pt-.08*qt*pt,ke.intensity=ce;for(const{beam:Ht,w:Qt,level:Te}of bt){const Ie=Math.max(0,Qt.nx*ee.x+Qt.nz*ee.z)*Math.cos(J);Ht.intensity=st>0&&Te===H.id?pt*Qt.area*(2.2+9*Ie*(1-.85*qt)):0,Ht.color.set("#dfeaff").lerp(new Zt("#ffd7a0"),Math.min(1,Ie*1.5))}for(const Ht of x.values()){const Qt=Ht.house.glass;Qt&&(Qt.emissive.set("#3d5fae").lerp(new Zt("#e6f0ff"),pt),Qt.emissiveIntensity=.5+1.1*pt,Qt.opacity=.22+.25*pt)}ke.color.set("#8ea6ff").lerp(new Zt("#bcd4ff"),pt).lerp(new Zt("#b9bfca"),.6*qt*pt),Xt.visible=st>0&&qt<.7,It.place(H,pt),Xt.position.copy(O).addScaledVector(ee,F*1.15),Xt.material.color.set("#ffb36b").lerp(new Zt("#ffffff"),pt)}nt(),C=nt;let Bt=null,vt=null;function Nt(){if(vt){for(const O of vt.passes)O.dispose?.();vt.dispose(),Bt?.dispose(),vt=null,Bt=null}}function $t(){vt||(Bt=new Hn(4,4,{type:Kn,samples:4}),vt=new dM(p,Bt),vt.addPass(new uM(T,y)),vt.addPass(new sr(new de(4,4),.34,.5,1)),vt.addPass(new fM),vt.setPixelRatio(p.getPixelRatio()),U&&et&&vt.setSize(U,et))}let wt=null;const oe=new de;function re(){wt||(wt=new gb(p,{samples:g.glowSamples??0}),p.getDrawingBufferSize(oe),wt.setSize(oe.x,oe.y))}const Ye={PointLight:3,SpotLight:2},Ge=4,bn=8,Rn={PointLight:0,SpotLight:0},go=new Set(bt.map(O=>O.beam));let Di=null,Ts=!1,Wi="";const Hs=O=>{for(let J=O.parent;J;J=J.parent)if(!J.visible)return!1;return!0};function Xi(){if(Di||(Di=[],T.traverse(O=>{(O.isPointLight||O.isSpotLight)&&Di.push(O)})),!g.lightBudget){if(Ts){for(const O of Di)O.visible=go.has(O)?g.windowLight:!0;Ts=!1}return}if(Ts=!0,g.shadowMix===!1&&D){const O=!!g.sunShadows&&D.intensity>0;D.castShadow!==O&&(D.castShadow=O,p.shadowMap.needsUpdate=!0)}if(g.lampShadows){const O=[...K.values()].filter(J=>J.cfg.level===H.id&&Me(J)).map(J=>J.cfg.id).join(",")+`|sun:${!!D?.castShadow}`;if(O!==Wi){Wi=O;const J=new Map(Pt.map(pt=>[pt,pt.castShadow]));fn(!0);let st=!1;for(const[pt,Lt]of J)pt.castShadow!==Lt&&(pt.shadow.needsUpdate=!0,st=!0);st&&(p.shadowMap.needsUpdate=!0)}}for(const O of["PointLight","SpotLight"]){const J=[],st=[];for(const Lt of Di)if(Lt.type===O){if(go.has(Lt)&&!g.windowLight){Lt.visible=!1;continue}Hs(Lt)&&(Lt.intensity>0||Lt.castShadow?J:st).push(Lt)}J.length>Rn[O]&&(Rn[O]=Math.min(bn,Math.max(Ye[O],Math.ceil(J.length/Ge)*Ge))),Rn[O]=Math.max(Rn[O],Ye[O]),J.sort((Lt,ee)=>ee.castShadow-Lt.castShadow||ee.intensity-Lt.intensity);let pt=Rn[O];for(const Lt of J)Lt.visible=pt>0,pt--;for(const Lt of st)Lt.visible=pt>0,pt--}}let ui=null,hi=[];const fi={calls:0,tris:0},pi=p.getContext();let mi=0,Ln=0,Ei=null;function gi(){T.traverse(O=>{O.isLight&&O.shadow?.map&&(O.shadow.map.dispose(),O.shadow.map=null,O.shadow.needsUpdate=!0)}),p.shadowMap.needsUpdate=!0,E=3}function As(O){if(O<mi)return;mi=O+2e3;const J=pi.getError();for(let st=0;st<8&&pi.getError()!==pi.NO_ERROR;st++);if(J!==pi.INVALID_OPERATION&&J!==pi.OUT_OF_MEMORY){Ln=0;return}Ln++,Ln===2?(console.warn(`[house3d] GL error ${J} on every frame: freeing and rebuilding the shadow maps`),g.glowLite&&vt&&Nt(),gi()):Ln===4&&g.lampShadows&&(Ei=`lamp shadows off for this session (GL error ${J})`,console.warn(`[house3d] ${Ei}`),g.lampShadows=!1,Wi="",fn(),gi())}const Gs=O=>{const J=ui?performance.now():0;ui&&hi.push(J),ui&&p.info.reset(),cr(O),As(performance.now()),ui&&(ui.push(performance.now()-J),fi.calls=p.info.render.calls,fi.tris=p.info.render.triangles)},cr=O=>{Xi();const J=Y.length>0&&p.shadowMap.needsUpdate;if(J)for(const st of Y)st.visible=!0;if(g.glow?g.glowLite?(re(),wt.render(T,y)):($t(),vt.render(O)):p.render(T,y),J)for(const st of Y)st.visible=!1};let vo=0;const At={az:tt,el:X,dist:30,target:P.clone(),goal:{az:tt,el:X,dist:30,target:P.clone()},zoom:1,focus:null,pan:new j,framed:P.clone()},Nn={az:tt,el:X,zoom:1,pan:new j},Cs=(O,J)=>J+((O-J)%360+540)%360-180;let U=1,et=1,mt=0,ut=0,ht=0;const Ot=new j,te=new j,Wt=new j,se=new j;function le(O,J){const st=Qn(O),pt=Qn(J);se.set(-Math.sin(st)*Math.cos(pt),-Math.sin(pt),-Math.cos(st)*Math.cos(pt)),te.set(Math.cos(st),0,-Math.sin(st)),Wt.crossVectors(te,se)}function ve(O,J,st,pt){le(J,st);const Lt=O.getCenter(new j),ee=Math.max(.3,(et-mt-ut)/et),qt=Math.tan(Qn(y.fov/2))*pt*ee,Ht=Math.max(.4,(U-ht)/U),Qt=Math.tan(Qn(y.fov/2))*y.aspect*pt*Ht;let Te=0;for(let Ie=0;Ie<8;Ie++){Ot.set(Ie&1?O.max.x:O.min.x,Ie&2?O.max.y:O.min.y,Ie&4?O.max.z:O.min.z).sub(Lt);const _i=Ot.dot(se);Te=Math.max(Te,Math.abs(Ot.dot(te))/Qt-_i,Math.abs(Ot.dot(Wt))/qt-_i)}return{dist:Te,center:Lt}}function I(){const O=At.focus;let J,st=.96;const pt=H.elevation,Lt=H.wallHeight;if(O?.kind==="room"){const Qt=t.rooms.find(Te=>Te.id===O.id);J=new $i(new j(Qt.x,pt,Qt.z),new j(Qt.x+Qt.w,pt+Lt*.75,Qt.z+Qt.d)),st=.84}else if(O?.kind==="ac"){const Qt=Ce.get(O.id),Te=Qt.group.getWorldPosition(new j),Ie=new j(0,0,1).applyQuaternion(Qt.group.quaternion);J=new $i().setFromCenterAndSize(new j(Te.x+Ie.x*1.3,pt+1.25,Te.z+Ie.z*1.3),new j(3.6,2.6,3.6)),st=.92}else{const Qt=H.bounds;J=new $i(new j(Qt.minX,pt,Qt.minZ),new j(Qt.maxX,pt+Lt*.8,Qt.maxZ))}const{dist:ee,center:qt}=ve(J,At.goal.az,At.goal.el,st);At.goal.dist=ee*At.zoom,At.framed.copy(qt);const Ht=H.bounds;At.goal.target.copy(qt).add(At.pan),At.goal.target.x=el(At.goal.target.x,Ht.minX-nl,Ht.maxX+nl),At.goal.target.z=el(At.goal.target.z,Ht.minZ-nl,Ht.maxZ+nl),At.pan.subVectors(At.goal.target,qt)}function q(O,J,st){const pt=Qn(At.goal.az),Lt=2*st*Math.tan(Qn(y.fov/2))/et,ee=-J*Lt/Math.max(Ib,Math.sin(Qn(At.goal.el)));return{x:Math.cos(pt)*O*Lt-Math.sin(pt)*ee,z:-Math.sin(pt)*O*Lt-Math.cos(pt)*ee}}let dt=!1;function St(){const O=Math.abs(Cs(At.goal.az,tt)-tt)>1||Math.abs(At.goal.el-X)>1||Math.abs(At.zoom-1)>.01||At.pan.lengthSq()>.01;O!==dt&&(dt=O,l(O))}function lt(){At.focus?.kind!=="ac"&&(Nn.az=At.goal.az,Nn.el=At.goal.el),At.focus||(Nn.zoom=At.zoom,Nn.pan.copy(At.pan)),St()}function gt(O,J=!1){const st=rn||pe||performance.now()<Yt,pt=J?1:1-Math.exp(-O*(st?28:5.5)),Lt=At.goal,ee=Math.abs(Lt.az-At.az)+Math.abs(Lt.el-At.el)+Math.abs(Lt.dist-At.dist)*2+At.target.distanceTo(Lt.target)*4,qt=et/(2*Math.tan(Qn(y.fov)/2)),Ht=F*.5;vo=(Qn(Math.abs(Lt.az-At.az)+Math.abs(Lt.el-At.el))*pt*Ht/At.dist+Math.abs(Lt.dist-At.dist)*pt/At.dist*(Ht/At.dist)+At.target.distanceTo(Lt.target)*pt/At.dist)*qt,At.az+=(Lt.az-At.az)*pt,At.el+=(Lt.el-At.el)*pt,At.dist+=(Lt.dist-At.dist)*pt,At.target.lerp(Lt.target,pt),le(At.az,At.el),y.position.copy(At.target).addScaledVector(se,-At.dist),y.up.set(0,1,0),y.lookAt(At.target);const Qt=F*1.2+8,Te=At.dist+Qt,Ie=Math.max(.3,Math.min(At.dist-Qt,At.dist*.5));(Math.abs(y.far-Te)>Te*.02||Math.abs(y.near-Ie)>Ie*.1)&&(y.far=Te,y.near=Ie,y.updateProjectionMatrix());const _i=Qn(At.az);for(const{house:ur}of x.values())ur.view(Math.sin(_i),Math.cos(_i));return pn(At.az),ee>.002}function Mt(O){let J=!1;for(const{house:st}of x.values()){const pt=st.update(O);pt&&(J=!0),pt==="stopped"&&(k=!0)}return J}function ft(O={}){let J=0;for(const[st,pt]of K)pt.apply(e.state.lights[st],{...O,delay:O.stagger?.25+J++*.06:0}),Q(pt);for(const[st,pt]of Ce)pt.apply(e.state.acs[st],O);he()}const Rt=e.on(O=>{O.type!=="tick"&&(O.type==="light"?(K.get(O.id).apply(e.state.lights[O.id]),Q(K.get(O.id))):O.type==="ac"?Ce.get(O.id).apply(e.state.acs[O.id]):ft(),he())}),Dt=new J1,Jt=new de;let Vt=null,ae=null;function De(O,{zones:J=!1}={}){const st=n.getBoundingClientRect();Jt.set((O.clientX-st.left)/st.width*2-1,-((O.clientY-st.top)/st.height)*2+1),Dt.setFromCamera(Jt,y);const pt=Dt.intersectObjects(Qe,!1),Lt=pt.find(ee=>ee.object.userData.kind!=="room");if(Lt)return Lt.object.userData;if(J){const ee=[...L].filter(([Ht])=>Ht.startsWith(`${H.id}|`)).map(([,Ht])=>Ht);let qt=null;for(const Ht of Dt.intersectObjects(ee,!1)){const Qt=Ht.object.userData;if(!Qt.mask||!Ht.uv)continue;const Te=Math.min(Qt.W-1,Math.floor(Ht.uv.x*Qt.W)),Ie=Math.min(Qt.H-1,Math.floor((1-Ht.uv.y)*Qt.H));Qt.mask[Te+Ie*Qt.W]&&(!qt||Ht.object.renderOrder>qt.renderOrder)&&(qt=Ht.object)}if(qt)return{kind:"group",id:qt.userData.id,x:O.clientX-st.left,y:O.clientY-st.top}}return pt.length?pt[0].object.userData:null}const me=36;function Ae(O){const J=n.getBoundingClientRect(),st=O.clientX-J.left,pt=O.clientY-J.top;Jt.set(st/J.width*2-1,-(pt/J.height)*2+1),Dt.setFromCamera(Jt,y);const Lt=new Map;for(const ee of Dt.intersectObjects(Qe,!1)){const qt=ee.object.userData;qt.kind!=="room"&&Lt.set(`${qt.kind}|${qt.id}`,{kind:qt.kind,id:qt.id,d:0})}for(const ee of[...K.values(),...Ce.values()]){if(!ee.group.visible||(ee.anchor(Ot).project(y),Ot.z>1))continue;const qt=Math.hypot((Ot.x*.5+.5)*U-st,(-Ot.y*.5+.5)*et-pt),Ht=ee.hit.userData,Qt=`${Ht.kind}|${Ht.id}`;qt<me&&(!Lt.has(Qt)||Lt.get(Qt).d>qt)&&Lt.set(Qt,{kind:Ht.kind,id:Ht.id,d:qt})}return[...Lt.values()].sort((ee,qt)=>ee.d-qt.d)}function qe(O){return O?.kind==="light"?K.get(O.id):O?.kind==="ac"?Ce.get(O.id):null}function we(O){const J=qe(O);return J?(J.anchor(Ot).project(y),{x:(Ot.x*.5+.5)*U,y:(-Ot.y*.5+.5)*et}):null}function jt(O,J){for(const[st,pt]of L)st.endsWith(`|${O}`)&&(pt.userData.goal=J?1:B)}function je(O){if(Vt?.kind===O?.kind&&Vt?.id===O?.id)return;const st=qe(Vt);st&&(st.hoverGoal=0),Vt?.kind==="group"&&jt(Vt.id,!1),Vt=O&&O.kind!=="room"?O:null;const pt=qe(Vt);pt&&(pt.hoverGoal=1),Vt?.kind==="group"&&jt(Vt.id,!0),n.style.cursor=Vt?"pointer":ae?.moved?"grabbing":"grab",i(Vt?{...Vt,...we(Vt)}:null),he()}const Fe=new Map;let rn=null,pe=null,Ke=null,Be=0,Yt=0;const Le=()=>{const[O,J=O]=Fe.values();return[O,J]},xe=()=>{const[O,J]=Le();return Math.max(1,Math.hypot(O.x-J.x,O.y-J.y))},an=(O,J)=>{const st=n.getBoundingClientRect();return{x:O-st.left-U/2+ht/2,y:J-st.top-et/2-(mt-ut)/2}},qi=()=>{const[O,J]=Le();return an((O.x+J.x)/2,(O.y+J.y)/2)},Ve=O=>{const J=q(O.x,O.y,At.goal.dist);return{x:At.goal.target.x+J.x,z:At.goal.target.z+J.z}};function Ze(O,J){const st=q(J.x,J.y,At.goal.dist);At.pan.set(O.x-st.x-At.framed.x,0,O.z-st.z-At.framed.z),I(),lt(),he()}function mn(O,J,st){At.zoom=el(O,Pb,Db),I(),Ze(J,st)}function oi(){rn={fingers:Math.min(2,Fe.size),spread:xe(),zoom:At.zoom,spot:Ve(qi())}}const Ti=()=>mn(rn.zoom*rn.spread/xe(),rn.spot,qi());b("pointerdown",O=>{n.setPointerCapture(O.pointerId),Fe.set(O.pointerId,{x:O.clientX,y:O.clientY});const J=O.pointerType==="mouse"&&(O.button===1||O.button===2||O.shiftKey);if(Fe.size===2||J){oi(),ae=null,je(null),J&&(n.style.cursor="grabbing");return}if(Fe.size>2)return;ae={x:O.clientX,y:O.clientY,az:At.goal.az,el:At.goal.el,moved:!1};const st=o?De(O,{zones:!0}):null,pt=r?Ae(O):[];if(st&&st.kind!=="room"||pt.length>1){const Lt=ae,ee={x:O.clientX,y:O.clientY};Lt.hold=setTimeout(()=>{ae!==Lt||Lt.moved||(Lt.held=!0,pt.length>1?r(pt,ee,"hold"):(qe(st)?.bump?.(),o(st)),he())},450)}}),b("pointermove",O=>{if(Fe.has(O.pointerId)&&Fe.set(O.pointerId,{x:O.clientX,y:O.clientY}),rn){Fe.size>=rn.fingers&&Ti();return}if(ae){const J=O.clientX-ae.x,st=O.clientY-ae.y;!ae.moved&&Math.hypot(J,st)>5&&(ae.moved=!0,clearTimeout(ae.hold),je(null),n.style.cursor="grabbing"),ae.moved&&(At.goal.az=ae.az-J*.35,At.goal.el=el(ae.el+st*.3,Rb,Lb),I(),lt(),he());return}je(De(O,{zones:!0}))}),b("pointerup",O=>{if(Fe.delete(O.pointerId),rn){Fe.size?Fe.size>=2&&oi():(rn=null,n.style.cursor="grab");return}if(!ae)return;const J=ae.moved||ae.held;if(clearTimeout(ae.hold),ae=null,n.style.cursor="grab",J)return;if(r){const pt=Ae(O);if(pt.length>1){r(pt,{x:O.clientX,y:O.clientY},"tap"),he();return}}const st=De(O);if(!st){s(null);return}st.kind==="light"&&K.get(st.id).bump(),s(st),he()}),b("pointercancel",O=>{Fe.delete(O.pointerId),Fe.size?rn&&Fe.size>=2&&oi():(rn=null,n.style.cursor="grab"),ae&&clearTimeout(ae.hold),ae=null}),b("contextmenu",O=>O.preventDefault()),b("pointerleave",()=>{ae||je(null)}),b("wheel",O=>{O.preventDefault();const J=O.ctrlKey||O.metaKey,st=O.deltaMode===1||O.deltaX===0&&O.wheelDeltaY!==0&&O.wheelDeltaY%120===0;O.timeStamp-Be>160&&(Ke=st?"zoom":"pan"),Be=O.timeStamp,Yt=performance.now()+200;const pt=O.deltaMode===1?16:1;if(J||Ke==="zoom"){const ee=an(O.clientX,O.clientY);mn(At.zoom*Math.exp(O.deltaY*pt*(J?.0075:.0015)),Ve(ee),ee);return}const Lt=q(O.deltaX*pt,O.deltaY*pt,At.goal.dist);At.pan.x+=Lt.x,At.pan.z+=Lt.z,I(),lt(),he()},{passive:!1}),b("gesturestart",O=>{if(Fe.size)return;O.preventDefault();const J=an(O.clientX,O.clientY);pe={zoom:At.zoom,spot:Ve(J),m:J}}),b("gesturechange",O=>{pe&&(O.preventDefault(),mn(pe.zoom/O.scale,pe.spot,pe.m))}),b("gestureend",()=>{pe=null}),n.style.cursor="grab";let Pn=0,ls=0,jn=0,Ii=!1,ra=tt;function he(O=2){jn=Math.max(jn,O),Ii&&!Pn&&(ls=performance.now(),vi=0,Pn=requestAnimationFrame(Yl))}let gn=0,vi=0;function dr(O){if(!(g.maxFps>0))return!1;const J=1e3/g.maxFps;return gn+=vi?O-vi:J,vi=O,gn<J-1.5?!0:(gn=Math.min(gn-J,J),!1)}const Vs=.08,_o=.5,cs=()=>Math.min(window.devicePixelRatio||1,g.pixelRatio),hh=()=>g.motionPixelRatio>0?Math.min(cs(),g.motionPixelRatio):cs();let aa=Vs,xo=0;function fh(O,J=!1,st=!1){return!J&&O===xo?!1:(xo=O,p.setPixelRatio(O),p.setSize(U,et,!1),vt?.setPixelRatio(O),vt?.setSize(U,et),wt&&(p.getDrawingBufferSize(oe),wt.setSize(oe.x,oe.y,st)),!0)}function Yl(O){if(Pn=0,dr(O)){Ii&&(Pn=requestAnimationFrame(Yl));return}const J=Math.min(.05,(O-ls)/1e3);ls=O;let st=gt(J);aa=st&&vo>=_o||ae?0:aa+J;const pt=ct.some(Ht=>Ht.movie.playing),Lt=It.animating;Lt&&(ue+=J,ue>=1/tM-.004&&(It.update(ue)&&(st=!0),ke.intensity=ce+It.flash*1.8,ue=0)),xt.animating&&(W+=J,W>=1/ib-.004&&(xt.update(W)&&(st=!0),W=0));const ee=aa<Vs||pt||Lt&&g.batch?hh():cs(),qt=ee>xo&&xo>0&&g.sharpFade>0&&!!wt&&g.glow&&g.glowLite;fh(ee,!1,qt)&&(st=!0,qt&&wt.startFade(g.sharpFade)),wt?.fading&&(st=!0),st=Mt(J)||st;for(const Ht of K.values())st=Ht.update(J)||st;for(const Ht of Ce.values())st=Ht.update(J)||st;st=at.update(J)||st;for(const Ht of L.values()){const Qt=Ht.material.opacity,Te=Ht.userData.goal;Math.abs(Qt-Te)>.005?(Ht.material.opacity=Qt+(Te-Qt)*(1-Math.exp(-J*8)),st=!0):Qt!==Te&&(Ht.material.opacity=Te,st=!0)}if(E>0||!st&&(k||Math.abs(At.az-ra)>1)){if(E>0||k)for(const Ht of Tt)Ht.needsUpdate=!0;p.shadowMap.needsUpdate=!0,E=Math.max(0,E-1),k=!1,ra=At.az,st=!0}(st||jn>0)&&(Gs(J),_m(O),jn=Math.max(0,jn-1),Vt&&st&&i({...Vt,...we(Vt)})),Ii&&(st||jn>0||It.animating||xt.animating||xo!==cs()&&!ct.some(Ht=>Ht.movie.playing))&&(Pn=requestAnimationFrame(Yl))}let ph=0,mh=!c;const Kl=[];function _m(O){if(mh)return;const J=O-ph;if(ph=O,J>0&&J<1e3&&Kl.push(J),Kl.length<60)return;mh=!0;const st=[...Kl].sort((pt,Lt)=>pt-Lt)[30];st>50&&c(Math.round(1e3/st))}function la(){const O=n.getBoundingClientRect();!O.width||!O.height||(U=O.width,et=O.height,fh(aa<Vs?hh():cs(),!0),y.aspect=U/et,y.setViewOffset(U,et,ht/2,-(mt-ut)/2,U,et),y.updateProjectionMatrix(),I(),he(3))}const ca={lights:K,acs:Ce,zoneMeshes:L,get camera(){return y},get scene(){return T},setInsets(O,J,st=0){mt=O,ut=J,ht=st,la()},resize:la,get level(){return H.id},setLevel(O){const J=V.get(O);!J||J===H||(H=J,it(),At.focus&&vh(At.focus)!==H.id&&(At.focus=null),pn(At.az),I(),lt(),he(4),a(H.id))},focus(O){const J=O&&vh(O);J&&J!==H.id&&ca.setLevel(J),At.focus=O,At.zoom=O?1:Nn.zoom,O?At.pan.set(0,0,0):At.pan.copy(Nn.pan),At.goal.az=Cs(O?.kind==="ac"?gh(Ce.get(O.id).cfg):Nn.az,At.goal.az),At.goal.el=O?.kind==="ac"?30:Nn.el,I(),St(),he()},setTimers(O){let J=!1;for(const[st,pt]of K)J=pt.setTimer(O.get(st)||null)||J;J&&he(2)},setPresence(O,J){at.set(O,J),K.get(O)?.apply({on:!!(J?.present||J?.inBed),brightness:1,temp:6500,color:"#7fd4ff"}),he(3)},setGraphics(O){const J=g.batch;if(Object.assign(g,O),g.batch!==J&&It.refresh(),("pixelRatio"in O||"motionPixelRatio"in O)&&la(),("glow"in O||"glowLite"in O)&&g.glow&&(g.glowLite?re():$t()),"glowSamples"in O&&wt&&(wt.dispose(),wt=null),g.glowLite&&vt&&Nt(),"shadowMix"in O&&g.shadowMix!==!1&&(Ct.castShadow=g.sunShadows),"lampShadows"in O||"lampShadowCap"in O||"lightBudget"in O||"shadowMix"in O){Wi="",fn();for(const st of Tt)st.needsUpdate=!0}if("sunShadows"in O&&(Ct.castShadow=g.sunShadows),"sunDetail"in O&&(Ct.shadow.mapSize.setScalar(g.sunDetail),Ct.shadow.map?.dispose(),Ct.shadow.map=null),"windowLight"in O)for(const{beam:st}of bt)st.visible=g.windowLight;return E=3,p.shadowMap.needsUpdate=!0,he(4),"antialias"in O&&O.antialias!==p.getContextAttributes()?.antialias||"batch"in O&&!!O.batch!=!!J||"fastShaders"in O&&!!O.fastShaders!==_.oneTapLampShadows||"lightCull"in O&&!!O.lightCull!==_.lightCull},get graphics(){return{...g,drawnPixelRatio:p.getPixelRatio(),size:[Math.round(U),Math.round(et)],fault:Ei}},measure(O=3){return new Promise(J=>{const st=At.goal.az;let pt=0;const Lt=performance.now(),ee=qt=>{pt++,At.goal.az=st+(qt-Lt)/1e3*40,I(),he(2),qt-Lt<O*1e3?requestAnimationFrame(ee):(At.goal.az=st,I(),he(3),J(Math.round(pt/(qt-Lt)*1e4)/10))};requestAnimationFrame(ee)})},bench(O=4){return new Promise(J=>{const st=At.goal.az;ui=[],hi=[],p.info.autoReset=!1;const pt=performance.now(),Lt=(qt,Ht)=>{const Qt=[...qt].sort((Te,Ie)=>Te-Ie);return Qt.length?Math.round(Qt[Math.min(Qt.length-1,Math.floor(Qt.length*Ht))]*10)/10:null},ee=qt=>{if(At.goal.az=st+(qt-pt)/1e3*40,I(),he(2),qt-pt<O*1e3){requestAnimationFrame(ee);return}const Ht=ui,Qt=hi,Te=Qt.slice(1).map((Ie,_i)=>Ie-Qt[_i]);ui=null,p.info.autoReset=!0,At.goal.az=st,I(),he(3),J({fps:Math.round(Qt.length/((qt-pt)/1e3)*10)/10,frameMed:Lt(Te,.5),frameP90:Lt(Te,.9),frameP99:Lt(Te,.99),maxFps:g.maxFps||0,cpuMed:Lt(Ht,.5),cpuP90:Lt(Ht,.9),calls:fi.calls,tris:fi.tris,programs:p.info.programs?.length,lights:Di?.filter(Ie=>Ie.visible&&Hs(Ie)).length??null,fastShaders:{...cu},renderPixelRatio:xo,graphics:ca.graphics})};requestAnimationFrame(ee)})},setBackground(O){T.background?.isColor?T.background.set(O):T.background=new Zt(O),he(2)},setWeather(O){It.set(O),nt(),he(3)},setSun(O){ge=O&&Number.isFinite(O.azimuth)&&Number.isFinite(O.elevation)?O:null,nt(),E=2,he(3)},setGroups(O){for(const J of L.values())J.parent?.remove(J),J.material.map?.dispose(),J.material.dispose(),J.geometry.dispose();L.clear();for(const J of t.levels){const{group:st,meshes:pt}=QM(t,O,J);x.get(J.id).group.add(st);for(const[Lt,ee]of pt)ee.userData.goal=B,ee.material.opacity=B,L.set(`${J.id}|${Lt}`,ee)}he(3)},showGroup(O,J){for(const[st,pt]of L)st.endsWith(`|${O}`)&&(pt.userData.goal=J?1:B);he()},highlight(O,J){const st=K.get(O);return st?(st.cfg.level!==H.id&&ca.setLevel(st.cfg.level),st.highlight(J),he(),!0):!1},resetView(){Nn.az=tt,Nn.el=X,Nn.zoom=1,Nn.pan.set(0,0,0),At.zoom=1,At.pan.set(0,0,0),At.goal.az=Cs(At.focus?.kind==="ac"?gh(Ce.get(At.focus.id).cfg):tt,At.goal.az),At.goal.el=At.focus?.kind==="ac"?30:X,I(),St(),he()},intro(){ft({instant:!0});for(const O of K.values())O.level=0,O.write();for(const O of Ce.values())O.power=0;ft({stagger:!0}),I(),At.az=At.goal.az-16,At.el=At.goal.el+9,At.dist=At.goal.dist*1.28,At.target.copy(At.goal.target),he(4)},setRunning(O){Ii=O,O?he(4):Pn&&(cancelAnimationFrame(Pn),Pn=0)},renderer:p,dispose({keepRenderer:O=!1}={}){Rt(),m.abort(),Ii=!1,Pn&&cancelAnimationFrame(Pn),Pn=0,It.dispose(),Nt(),Bt?.dispose(),wt?.dispose();for(const pt of M)pt.dispose();if(!O){p.dispose(),p.forceContextLoss();return}const J=new Set,st=pt=>{pt&&!J.has(pt)&&(J.add(pt),pt.dispose())};T.traverse(pt=>{st(pt.geometry);for(const Lt of[].concat(pt.material||[]))if(!pM(Lt)){for(const ee of Object.values(Lt))ee?.isTexture&&!ee.userData.shared&&st(ee);st(Lt)}pt.isLight&&pt.shadow?.map&&pt.shadow.dispose()}),T.environment?.isTexture&&st(T.environment),T.background?.isTexture&&st(T.background)},settle(O=6){for(let J=0;J<O;J+=.05){gt(.05),Mt(.05);for(const st of K.values())st.update(.05);for(const st of Ce.values())st.update(.05)}for(const J of Tt)J.needsUpdate=!0;p.shadowMap.needsUpdate=!0,Gs(0)}},gh=O=>tt+(Nb[O.wall]??0);function vh(O){return O.kind==="room"?t.rooms.find(J=>J.id===O.id)?.level:(O.kind==="ac"?Ce:K).get(O.id)?.cfg.level}return ft({instant:!0}),la(),gt(0,!0),ca}const Nb={north:-14,west:14,south:0,east:0};function v(n,t,...e){const[i,...s]=n.split("."),o=document.createElement(i||"div");s.length&&(o.className=s.join(" ")),t&&(t instanceof Node||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(const[r,a]of Object.entries(t||{}))if(!(a==null||a===!1))if(r.startsWith("on"))o.addEventListener(r.slice(2),a);else if(r==="style")Object.assign(o.style,a);else if(r==="vars")for(const[l,c]of Object.entries(a))o.style.setProperty(l,c);else o.setAttribute(r,a===!0?"":a);for(const r of e.flat(1/0))r==null||r===!1||o.append(r instanceof Node?r:document.createTextNode(String(r)));return o}const ni=(n,t,e)=>Math.min(e,Math.max(t,n));function Ur({min:n,max:t,step:e=1,value:i,gradient:s,compact:o=!1,labels:r,onInput:a,detent:l=e}){const c=v("div.slider-fill"),d=v("div.slider-thumb"),h=v("div.slider-track",{vars:{"--gradient":s}},c,d),u=v(`div.slider${o?".compact":""}`,h,r?v("div.slider-scale",v("span",r[0]),v("span",r[1])):null);let f=i;const g=b=>{f=b,_(),a(f)},_=()=>{u.style.setProperty("--p",String(ni((f-n)/(t-n),0,1)))};new ResizeObserver(()=>u.style.setProperty("--track-w",`${h.clientWidth}px`)).observe(h);const p=b=>{const T=h.getBoundingClientRect(),y=T.height,w=ni((b.clientX-T.left-y/2)/(T.width-y),0,1),R=n+w*(t-n);return ni(Math.round(R/e)*e,n,t)};h.addEventListener("pointerdown",b=>{h.setPointerCapture(b.pointerId),u.classList.add("dragging");const T=p(b);T!==f&&g(T)}),h.addEventListener("pointermove",b=>{if(!u.classList.contains("dragging"))return;const T=p(b);T!==f&&g(T)});const m=()=>u.classList.remove("dragging");return h.addEventListener("pointerup",m),h.addEventListener("pointercancel",m),_(),{el:u,set(b){b!==f&&!u.classList.contains("dragging")&&(f=b,_())}}}function Ub(n,t,e,{onClose:i}={}){const s=v("div.menu");let o=!1;const r=()=>{o||(o=!0,document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",l,!0),s.classList.add("closing"),setTimeout(()=>s.remove(),150),i?.())},a=p=>{s.contains(p.target)||(t.contains(p.target)&&p.stopPropagation(),r())},l=p=>{p.key==="Escape"&&(p.stopPropagation(),r())};for(const p of e){if(p==="-"){s.append(v("hr"));continue}s.append(v(`button${p.selected?".selected":""}`,{onclick:()=>{r(),p.action()}},v("span",p.label),p.icon))}n.append(s);const c=n.getBoundingClientRect(),d=t.getBoundingClientRect(),h=s.offsetWidth,u=s.offsetHeight,f=d.top-c.top<u+16,g=ni(d.right-c.left-h,10,c.width-h-10);s.style.left=`${g}px`,s.style.top=f?`${d.bottom-c.top+8}px`:`${d.top-c.top-u-8}px`;const _=ni((d.left+d.width/2-c.left-g)/h*100,10,90);return s.style.setProperty("--origin",`${_}% ${f?"0%":"100%"}`),setTimeout(()=>{document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",l,!0)},0),r}function Ob(n){const t=parseInt(String(n).replace("#",""),16);if(Number.isNaN(t))return null;const e=(t>>16&255)/255,i=(t>>8&255)/255,s=(t&255)/255,o=Math.max(e,i,s),r=o-Math.min(e,i,s);let a=0;return r>0&&(o===e?a=(i-s)/r%6:o===i?a=(s-e)/r+2:a=(e-i)/r+4,a=(a*60+360)%360),{h:a,s:o===0?0:r/o,v:o}}function Yc(n,t,e=1){const i=s=>{const o=(s+n/60)%6;return Math.round((e-e*t*Math.max(0,Math.min(o,4-o,1)))*255).toString(16).padStart(2,"0")};return`#${i(5)}${i(3)}${i(1)}`}const Kc=.12;function Fb({value:n,onInput:t}){const e=v("div.pad-thumb"),i=v("div.pad",{role:"slider",tabindex:0,"aria-label":"Colour"},e);let s=!1;const o=(c,d,h)=>{i.classList.remove("empty"),e.style.left=`${c*100}%`,e.style.top=`${d*100}%`,e.style.background=h},r=c=>{const d=c&&Ob(c);if(!d){i.classList.add("empty");return}o(d.h/360,ni((1-d.s)/(1-Kc),0,1),Yc(d.h,d.s,1))},a=c=>{const d=i.getBoundingClientRect(),h=ni((c.clientX-d.left)/d.width,0,1),u=ni((c.clientY-d.top)/d.height,0,1),f=Yc(Math.min(359.9,h*360),1-u*(1-Kc),1);o(h,u,f),t(f)};i.addEventListener("pointerdown",c=>{try{i.setPointerCapture(c.pointerId)}catch{}s=!0,i.classList.add("dragging"),a(c)}),i.addEventListener("pointermove",c=>{s&&a(c)});const l=()=>{s=!1,i.classList.remove("dragging")};return i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l),i.addEventListener("keydown",c=>{const d={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[c.key];if(!d)return;c.preventDefault();const h=ni((parseFloat(e.style.left)||0)/100+d[0],0,1),u=ni((parseFloat(e.style.top)||0)/100+d[1],0,1),f=Yc(Math.min(359.9,h*360),1-u*(1-Kc),1);o(h,u,f),t(f)}),r(n),{el:i,set(c){s||r(c)}}}/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const o=J0(s);i.appendChild(o)}),i},Bb=(n,t={})=>{const i={...kb,...t};return J0(["svg",i,n])};/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=[["path",{d:"M18 17.5a2.5 2.5 0 1 1-4 2.03V12"}],["path",{d:"M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 8h12"}],["path",{d:"M6.6 15.572A2 2 0 1 0 10 17v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}],["path",{d:"M10 4v4"}],["path",{d:"M2 8h20"}],["path",{d:"M6 4v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vb=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["circle",{cx:"18.5",cy:"17.5",r:"3.5"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5"}],["circle",{cx:"15",cy:"5",r:"1"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zc=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"}],["circle",{cx:"7",cy:"17",r:"2"}],["path",{d:"M9 17h6"}],["circle",{cx:"17",cy:"17",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97"}],["path",{d:"M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z"}],["path",{d:"M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15"}],["path",{d:"M2 21v-4"}],["path",{d:"M7 9h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M12 6v6l4 2"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 19v1"}],["path",{d:"M8 14v1"}],["path",{d:"M16 19v1"}],["path",{d:"M16 14v1"}],["path",{d:"M12 21v1"}],["path",{d:"M12 16v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v2"}],["path",{d:"M8 14v2"}],["path",{d:"M16 20h.01"}],["path",{d:"M8 20h.01"}],["path",{d:"M12 16v2"}],["path",{d:"M12 22h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["line",{x1:"15",x2:"15",y1:"12",y2:"18"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"M10 12h.01"}],["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"}],["path",{d:"M2 20h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M11 20H2"}],["path",{d:"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"}],["path",{d:"M11 4H8a2 2 0 0 0-2 2v14"}],["path",{d:"M14 12h.01"}],["path",{d:"M22 20h-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["path",{d:"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5"}],["path",{d:"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16"}],["path",{d:"M2 21h13"}],["path",{d:"M3 7h11"}],["path",{d:"m9 11-2 3h3l-2 3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jc=[["path",{d:"M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"}],["path",{d:"M12 12v.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["path",{d:"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M6 8h4"}],["path",{d:"M6 18h4"}],["path",{d:"m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}],["path",{d:"M14 8h4"}],["path",{d:"M14 18h4"}],["path",{d:"m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mp=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iw=[["path",{d:"M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"}],["line",{x1:"6",x2:"18",y1:"6",y2:"6"}],["line",{x1:"12",x2:"12",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fw=[["line",{x1:"22",x2:"2",y1:"6",y2:"6"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gw=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M9.5 13.866a4 4 0 0 1 5 .01"}],["path",{d:"M12 17h.01"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"M7 10.754a8 8 0 0 1 10 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M12 2v5"}],["path",{d:"M14.829 15.998a3 3 0 1 1-5.658 0"}],["path",{d:"M20.92 14.606A1 1 0 0 1 20 16H4a1 1 0 0 1-.92-1.394l3-7A1 1 0 0 1 7 7h10a1 1 0 0 1 .92.606z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["path",{d:"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"}],["path",{d:"m14.207 4.793-3.414 3.414"}],["path",{d:"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"}],["path",{d:"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M12 10v12"}],["path",{d:"M17.929 7.629A1 1 0 0 1 17 9H7a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 9 2h6a1 1 0 0 1 .928.629z"}],["path",{d:"M9 22h6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"M19.929 18.629A1 1 0 0 1 19 20H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 13h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"}],["path",{d:"M8 6h4a2 2 0 0 1 2 2v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M19.929 9.629A1 1 0 0 1 19 11H9a1 1 0 0 1-.928-1.371l2-5A1 1 0 0 1 11 4h6a1 1 0 0 1 .928.629z"}],["path",{d:"M6 15a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"}],["path",{d:"M8 18h4a2 2 0 0 0 2-2v-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"M12 12v6"}],["path",{d:"M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z"}],["path",{d:"M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"}],["path",{d:"M20.054 15.987H3.946"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tS=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eS=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nS=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oS=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rS=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aS=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"}],["path",{d:"M7 11h10"}],["path",{d:"M7 15h6"}],["path",{d:"M7 7h8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lS=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jc=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cS=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dS=[["polygon",{points:"12 2 19 21 12 17 5 21 12 2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uS=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hS=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fS=[["path",{d:"M15 10V9"}],["path",{d:"M15 15v-1"}],["path",{d:"M15 21v-2"}],["path",{d:"M15 5V3"}],["path",{d:"M9 10V9"}],["path",{d:"M9 15v-1"}],["path",{d:"M9 21v-2"}],["path",{d:"M9 5V3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M14 9h1"}],["path",{d:"M19 9h2"}],["path",{d:"M3 9h2"}],["path",{d:"M9 9h1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mS=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gS=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vS=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=[["path",{d:"M12 22v-5"}],["path",{d:"M9 8V2"}],["path",{d:"M15 8V2"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _S=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xS=[["path",{d:"M12 2v10"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["path",{d:"M19.07 4.93A10 10 0 0 0 6.99 3.34"}],["path",{d:"M4 6h.01"}],["path",{d:"M2.29 9.62A10 10 0 1 0 21.31 8.35"}],["path",{d:"M16.24 7.76A6 6 0 1 0 8.23 16.67"}],["path",{d:"M12 18h.01"}],["path",{d:"M17.99 11.66A6 6 0 0 1 15.77 16.67"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"m13.41 10.59 5.66-5.66"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MS=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2"}],["path",{d:"M6.01 18H6"}],["path",{d:"M10.01 18H10"}],["path",{d:"M15 10v4"}],["path",{d:"M17.84 7.17a4 4 0 0 0-5.66 0"}],["path",{d:"M20.66 4.34a8 8 0 0 0-11.31 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M21 9H3"}],["path",{d:"M21 15H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AS=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CS=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M7 18v-6a5 5 0 1 1 10 0v6"}],["path",{d:"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"}],["path",{d:"M21 12h1"}],["path",{d:"M18.5 4.5 18 5"}],["path",{d:"M2 12h1"}],["path",{d:"M12 2v1"}],["path",{d:"m4.929 4.929.707.707"}],["path",{d:"M12 12v6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NS=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M4 18v2"}],["path",{d:"M20 18v2"}],["path",{d:"M12 4v9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["path",{d:"M12 6h.01"}],["circle",{cx:"12",cy:"14",r:"4"}],["path",{d:"M12 14h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M15.295 19.562 16 22"}],["path",{d:"m17 16 3.758 2.098"}],["path",{d:"m19 12.5 3.026-.598"}],["path",{d:"M7.61 6.3a3 3 0 0 0-3.92 1.3l-1.38 2.79a3 3 0 0 0 1.3 3.91l6.89 3.597a1 1 0 0 0 1.342-.447l3.106-6.211a1 1 0 0 0-.447-1.341z"}],["path",{d:"M8 9V2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M21 19a2 2 0 0 1-2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h1"}],["path",{d:"M14 3h1"}],["path",{d:"M14 21h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v1"}],["path",{d:"M3 14v1"}],["path",{d:"M21 14v1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VS=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 4h.01"}],["path",{d:"M20 12h.01"}],["path",{d:"M12 20h.01"}],["path",{d:"M4 12h.01"}],["path",{d:"M17.657 6.343h.01"}],["path",{d:"M17.657 17.657h.01"}],["path",{d:"M6.343 17.657h.01"}],["path",{d:"M6.343 6.343h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M12 2v8"}],["path",{d:"m4.93 10.93 1.41 1.41"}],["path",{d:"M2 18h2"}],["path",{d:"M20 18h2"}],["path",{d:"m19.07 10.93-1.41 1.41"}],["path",{d:"M22 22H2"}],["path",{d:"m8 6 4-4 4 4"}],["path",{d:"M16 18a4 4 0 0 0-8 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["circle",{cx:"9",cy:"12",r:"3"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"M21 4H3"}],["path",{d:"M18 8H6"}],["path",{d:"M19 12H9"}],["path",{d:"M16 16h-6"}],["path",{d:"M11 20H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["ellipse",{cx:"12",cy:"11",rx:"3",ry:"2"}],["ellipse",{cx:"12",cy:"12.5",rx:"10",ry:"8.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"m17 2-5 5-5-5"}],["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"}],["path",{d:"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"}],["line",{x1:"8",x2:"8",y1:"2",y2:"5"}],["line",{x1:"2",x2:"5",y1:"8",y2:"8"}],["line",{x1:"16",x2:"16",y1:"19",y2:"22"}],["line",{x1:"19",x2:"22",y1:"16",y2:"16"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=[["path",{d:"M3 6h3"}],["path",{d:"M17 6h.01"}],["rect",{width:"18",height:"20",x:"3",y:"2",rx:"2"}],["circle",{cx:"12",cy:"13",r:"5"}],["path",{d:"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M12 20h.01"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M12 20h.01"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];/**
 * @license lucide v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]],wp={wxCloud:bw,wxCloudSun:Mw,wxCloudMoon:_w,wxRain:xw,wxDrizzle:pw,wxStorm:vw,wxSnow:yw,wxFog:mw,wxHail:gw,wxArrow:dS,wxGauge:kw,wxWind:YS,pin:sS,power:xS,sun:Mp,sofa:OS,film:Dw,moon:cS,door:Tw,ceiling:Ww,pendant:Zw,spots:gp,floor:qw,table:Xw,strip:yp,chandelier:Bw,sconce:Kw,track:kS,linear:Jc,cove:pS,mirror:yS,garden:Nw,slidingGate:Pw,spike:Iw,stepLed:ES,facadeLed:Jc,updown:Wb,poolLight:rE,landscape:jS,downlight:hw,pictureLight:Fw,stepLight:Ow,uplight:$S,lantern:Yw,cluster:Hb,ring:KS,flood:Mp,utensils:nE,pencil:gS,wand:oE,car:tw,evCharger:Lw,curtain:fS,shutter:jb,cool:US,heat:mp,dry:Rw,fan:jc,auto:bS,wind:cE,leaf:Qw,down:ow,back:rw,plus:_S,minus:Jc,thermo:XS,sliders:IS,check:sw,home:Gw,settings:CS,ac:pp,folder:Uw,plug:vp,dim:VS,bright:GS,tv:QS,bed:Kb,palette:hS,sparkles:yp,close:dE,shield:RS,link:tS,copy:Sw,chat:aS,book:Jb,terminal:WS,rotate:wS,globe:zw,laptop:jw,clock:fw,box:Zc,download:Aw,undo:tE,activity:zb,key:$w,external:Xb,camera:Qb,stop:HS,homeassistant:Vw,phone:NS,radar:_p,ok:uw,alert:dw,next:aw,unlink:eE,spinner:nS,bridge:xp,bulb:gp,list:eS,trash:ZS,fit:TS,redo:MS,map:oS,opening:Ew,furniture:Vb,layers:Jw,stairs:cw,rotateCw:SS,zoomIn:fE,zoomOut:pE,split:zS,duplicate:ww,window:Gb,room:BS,switch:qS,outlet:vp,ceilingFan:jc,speaker:FS,soundbar:Yb,appliance:Zc,washer:bp,dryer:bp,fridge:Zc,maximize:rS,minimize:lS,lock:iS,presence:_p,bike:Zb,floorFan:jc,zap:hE,chart:nw,pie:iw,arrowDown:$b,arrowUp:qb,router:xp,network:uS,wifi:lE,wifiOff:aE,cctv:ew,hdd:Hw,server:AS,leak:Cw,gas:mp,co2:pp,valve:uE,siren:LS,warning:JS,volume:iE,muted:sE,play:vS,pause:mS,skipBack:PS,skipFwd:DS,up:lw};function Et(n,t=18,e=1.8){const i=Bb(wp[n]||wp.sparkles);return i.setAttribute("width",t),i.setAttribute("height",t),i.setAttribute("stroke-width",e),i.classList.add("icon"),i}const fu="house3d.theme",fo={acs:{name:"ACS",swatch:["#F47B2A","#C52551","#FBB31A"],accent:"#F47B2A",accentRgb:"244, 123, 42",accentHi:"#FFA56B",accent2:"#C52551",accent3:"#FBB31A",bg:"#0e0b0a",panelRgb:"26, 19, 16",mood:"#2c1509",body:["#7a4a2c","#5c2234","#1b1513"],muted:"rgba(246, 236, 228, 0.6)",faint:"rgba(246, 236, 228, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},crimson:{name:"ACS Crimson",swatch:["#E0446E","#F47B2A","#2b0d17"],accent:"#D93A64",accentRgb:"217, 58, 100",accentHi:"#FF86A6",accent2:"#F47B2A",accent3:"#FBB31A",bg:"#0f090b",panelRgb:"28, 15, 20",mood:"#2e0c18",body:["#6e2a3c","#6a3a22","#1a1215"],muted:"rgba(246, 232, 236, 0.6)",faint:"rgba(246, 232, 236, 0.36)",display:'"Alexandria", -apple-system, "Segoe UI", system-ui, sans-serif'},midnight:{name:"Midnight",swatch:["#3d8bff","#17274f","#ffb46b"],accent:"#3d8bff",accentRgb:"61, 139, 255",accentHi:"#6fb0ff",accent2:"#2f7cf6",accent3:"#ffb46b",bg:"#0a0e1a",panelRgb:"14, 18, 30",mood:"#17274f",body:["#5b6f8f","#6e5a4a","#2b3140"],muted:"rgba(222, 230, 247, 0.58)",faint:"rgba(222, 230, 247, 0.34)",display:null},emerald:{name:"Emerald",swatch:["#22b573","#0d2a1d","#f3c969"],accent:"#1fa868",accentRgb:"31, 168, 104",accentHi:"#6fe3a8",accent2:"#0f7a4a",accent3:"#f3c969",bg:"#070f0c",panelRgb:"12, 22, 18",mood:"#0c2a1d",body:["#2f6a52","#5a5a34","#121a17"],muted:"rgba(226, 244, 236, 0.58)",faint:"rgba(226, 244, 236, 0.34)",display:null},royal:{name:"Royal",swatch:["#8b5cf6","#24164a","#f0abfc"],accent:"#7c4dff",accentRgb:"124, 77, 255",accentHi:"#b49bff",accent2:"#5b2fd6",accent3:"#f0abfc",bg:"#0b0915",panelRgb:"20, 15, 36",mood:"#23154a",body:["#4e3d8a","#6a3a5c","#16131f"],muted:"rgba(234, 228, 250, 0.58)",faint:"rgba(234, 228, 250, 0.34)",display:null}},lh="acs";let pu=lh;const mu=new Set;function gu(){try{return localStorage.getItem(fu)}catch{return null}}function Q0(){const n=gu();return fo[n]?n:fo[pu]?pu:lh}function vu(){return fo[Q0()]}function mE(n){return mu.add(n),()=>mu.delete(n)}let Sp=!1;function gE(){if(Sp)return;Sp=!0;const n=document.createElement("link");n.rel="stylesheet",n.href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&display=swap",document.head.appendChild(n)}function ch(){const n=Q0(),t=fo[n],e=document.documentElement.style;document.documentElement.dataset.theme=n,e.setProperty("--accent",t.accent),e.setProperty("--accent-rgb",t.accentRgb),e.setProperty("--accent-hi",t.accentHi),e.setProperty("--accent-2",t.accent2),e.setProperty("--accent-3",t.accent3),e.setProperty("--bg",t.bg),e.setProperty("--panel-rgb",t.panelRgb),e.setProperty("--mood-idle",t.mood),e.setProperty("--muted",t.muted),e.setProperty("--faint",t.faint),e.setProperty("--body-a",t.body[0]),e.setProperty("--body-b",t.body[1]),e.setProperty("--body-c",t.body[2]),t.display?(gE(),e.setProperty("--f-display",t.display)):e.removeProperty("--f-display");for(const i of mu)i(t,n);return t}function vE(n){return pu=fo[n]?n:lh,ch()}function Ep(n){try{n&&fo[n]?localStorage.setItem(fu,n):localStorage.removeItem(fu)}catch{}return ch()}const js={isp:{name:"Provider router",icon:"router",hub:!0},router:{name:"Router",icon:"router",hub:!0},switch:{name:"Switch",icon:"network",hub:!0},ap:{name:"Access point",icon:"wifi",hub:!1},camera:{name:"Camera",icon:"cctv",hub:!1},nvr:{name:"Recorder (NVR)",icon:"hdd",hub:!1},server:{name:"Server",icon:"server",hub:!1},device:{name:"Device",icon:"laptop",hub:!1}},tm=new Set(["on","home","online","connected","true","up"]);function _E(n,t){if(!n.entity)return{status:t.has(n.id)?"off":"on",linked:!1};const e=$e()?.states?.[n.entity];return!e||e.state==="unavailable"||e.state==="unknown"?{status:"unknown",linked:!0}:{status:tm.has(String(e.state).toLowerCase())?"on":"off",linked:!0,since:e.last_changed}}function Tp(n){if(!n)return"";const t=Math.round((Date.now()-new Date(n).getTime())/6e4);return t<1?"just now":t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`}function xE(n,t){const e=t.network,i=new Set,s=v("div.netmap.hidden",{role:"dialog","aria-label":"Network"}),o=v("div.nm-scroll"),r=v("div.nm-stage"),l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.classList.add("nm-links"),r.append(l),o.append(r);const c=v("div.nm-title"),d=v("div.nm-sum"),h=v("div.nm-speed");s.append(v("div.nm-head",v("div",c,d),h,v("button.round.nm-close",{"aria-label":"Close the network map",onclick:()=>y()},Et("close",18,2.2))),o),n.append(s);let u=0,f=!1;const g=()=>new Map(e.nodes.map(w=>[w.id,w])),_=w=>e.nodes.filter(R=>(R.parent||"internet")===w);function p(){const w=o.clientWidth||s.clientWidth||800,R=w<600,z=R?Math.max(118,Math.floor((w-24-116)/2)):230,S=R?50:52,P=R?58:64,F=R?54:132,V=w/2,H=[],tt=E=>{for(const k of _(E))js[k.type]?.hub&&(H.push(k),tt(k.id))};tt("internet");const X=[];let M=120;const D=new Map([["internet",{x:R?36:V,y:46,r:26}]]);if(R){const x=w-78-12,L=56;M=108;for(const C of H){const B=C.type==="isp"?22:26;D.set(C.id,{x:36,y:M+B,r:B,side:!0}),M+=B*2+14;for(const Y of _(C.id).filter(K=>!js[K.type]?.hub))X.push({n:Y,x:78,y:M,w:x,h:48,side:1}),D.set(Y.id,{x:78,y:M+24,card:!0,bus:36}),M+=L;M+=18}return{W:w,H:M+20,cx:36,hubs:H,placed:X,pos:D,phone:R}}for(const E of H){const k=_(E.id).filter(xt=>!js[xt.type]?.hub),x=k.filter((xt,W)=>W%2===0),L=k.filter((xt,W)=>W%2===1),B=Math.max(x.length,L.length,1)*P,Y=M+Math.max(B/2,50),K=E.type==="isp"?26:34;D.set(E.id,{x:V,y:Y,r:K});const at=(xt,W)=>xt.forEach((Q,Tt)=>{const Pt=Y-(xt.length-1)*P/2+Tt*P-S/2,ct=W<0?V-F-z:V+F;X.push({n:Q,x:ct,y:Pt,w:z,h:S,side:W}),D.set(Q.id,{x:W<0?ct+z:ct,y:Pt+S/2,card:!0})});at(x,-1),at(L,1),M=Y+Math.max(B/2,50)+(R?70:74)}return{W:w,H:M+20,cx:V,hubs:H,placed:X,pos:D,phone:R}}function m(){if(!e)return;const w=p(),R=g(),z=new Map(e.nodes.map(x=>[x.id,_E(x,i)])),S=x=>{let L=R.get(x)?.parent;for(;L&&L!=="internet";){if(z.get(L)?.status==="off")return!1;L=R.get(L)?.parent}return!0},P=x=>{const L=z.get(x);return S(x)?L.status:"lost"},F=e.internet?(()=>{const x=$e()?.states?.[e.internet];return x?tm.has(String(x.state).toLowerCase())?"on":"off":"unknown"})():"on";r.style.height=`${w.H}px`,l.setAttribute("viewBox",`0 0 ${w.W} ${w.H}`),l.setAttribute("width",w.W),l.setAttribute("height",w.H);const V=[],H=(x,L,C,B)=>{const Y=w.pos.get(x),K=w.pos.get(L);if(!Y||!K)return;let at;if(K.card&&K.bus!=null)at=`M${Y.x},${Y.y+(Y.r||0)} L${Y.x},${K.y-12} Q${Y.x},${K.y} ${Y.x+12},${K.y} L${K.x},${K.y}`;else if(K.card){const xt=Y.x+Math.sign(K.x-Y.x)*(Y.r||0),W=(xt+K.x)/2;at=`M${xt},${Y.y} C${W},${Y.y} ${W},${K.y} ${K.x},${K.y}`}else at=`M${Y.x},${Y.y+(Y.r||0)} L${K.x},${K.y-(K.r||0)}`;V.push(`<path class="nm-wire ${C}" d="${at}"/><path class="nm-flow ${C}" d="${at}"/>`)};for(const x of e.nodes)H(x.parent||"internet",x.id,`${P(x.id)}${(x.parent||"internet")==="internet"&&F==="off"?" off":""}${js[x.type]?.hub?" trunk":""}`);l.innerHTML=V.join("");for(const x of r.querySelectorAll(".nm-node, .nm-card, .nm-globe"))x.remove();const tt=w.pos.get("internet");r.append(v(`div.nm-globe.${F}`,{style:{left:`${tt.x}px`,top:`${tt.y}px`}},Et("globe",24,2),v("span.nm-glabel",`Internet${e.provider?` · ${e.provider}`:""}`)));for(const x of w.hubs){const L=w.pos.get(x.id),C=z.get(x.id),B=P(x.id);r.append(v(`div.nm-node.${B}${x.type==="isp"?".isp":""}${L.side?".side":""}`,{style:{left:`${L.x}px`,top:`${L.y}px`,"--r":`${L.r}px`},onclick:()=>b(x)},v("span.nm-hub",Et(js[x.type].icon,x.type==="isp"?20:26,2)),v("span.nm-hlabel",v("b",x.name),v("small",B==="off"?`Down${C.since?` · ${Tp(C.since)}`:""}`:B==="lost"?"Unreachable":x.model||js[x.type].name))))}for(const x of w.placed){const L=z.get(x.n.id),C=P(x.n.id),B=C==="off"?`Not answering${L.since?` · ${Tp(L.since)}`:""}`:C==="lost"?"Unreachable":C==="unknown"?"No data":[x.n.ip,L.linked?"online":"not monitored"].filter(Boolean).join(" · ");r.append(v(`div.nm-card.${C}${x.side<0?".left":".right"}`,{style:{left:`${x.x}px`,top:`${x.y}px`,width:`${x.w}px`,height:`${x.h}px`},onclick:()=>b(x.n)},v("span.nm-ico",Et(C==="off"&&x.n.type==="ap"?"wifiOff":js[x.n.type]?.icon||"laptop",17,2)),v("span.nm-txt",v("b",x.n.name),v("small",B)),v("span.nm-dot")))}const X=e.nodes.filter(x=>P(x.id)==="off"),M=e.nodes.filter(x=>P(x.id)==="lost");c.textContent="Network",d.replaceChildren(F==="off"?v("span.bad","No internet"):X.length?v("span.bad",`${X.length} not working · ${X.map(x=>x.name).join(", ")}${M.length?` · ${M.length} unreachable`:""}`):v("span.ok",`All ${e.nodes.length} devices working`));const D=x=>{const L=x&&$e()?.states?.[x],C=Number(L?.state);return Number.isFinite(C)?Math.round(C):null},E=D(e.download),k=D(e.upload);h.replaceChildren(...E!=null||k!=null?[v("span",Et("arrowDown",14,2.4),`${E??"–"}`),v("span",Et("arrowUp",14,2.4),`${k??"–"}`),v("small","Mbit/s")]:[])}function b(w){w.entity||(i.has(w.id)?i.delete(w.id):i.add(w.id),m())}function T(){e&&(f=!0,s.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),m(),clearInterval(u),u=setInterval(m,3e3))}function y(){f=!1,s.classList.add("hidden"),document.documentElement.classList.remove("netmap-open"),clearInterval(u)}return window.addEventListener("resize",()=>{f&&m()}),window.addEventListener("keydown",w=>{f&&w.key==="Escape"&&y()}),{open:T,close:y,get isOpen(){return f},available:!!e?.nodes?.length}}const em={t1:.68,t2:.87,t3:1.06,t4:1.74,t5:2.18,t6:2.35,t7:2.89,from:"August 2026"};function Ar(n,t=em){const e=Math.max(0,n);return e<=50?e*t.t1:e<=100?50*t.t1+(e-50)*t.t2:e<=650?Math.min(e,200)*t.t3+Math.max(0,Math.min(e,350)-200)*t.t4+Math.max(0,e-350)*t.t5:e<=1e3?e*t.t6:e*t.t7}const Ap=[50,100,200,350,650,1e3],Gr={ceiling:18,pendant:12,spots:18,floor:10,table:7,strip:9,chandelier:40,sconce:6,track:24,linear:18,cove:9,mirror:12,garden:8,downlight:7,pictureLight:6,stepLight:2,uplight:8,lantern:8,cluster:20,ring:24,flood:30,spike:7,stepLed:6,facadeLed:10,updown:10,poolLight:35},yE=new Set(["strip","cove","linear","stepLed","facadeLed"]),ME={tv:90,soundbar:25,speaker:10,fan:45,floorFan:45,ceilingFan:55,washer:500,dryer:2e3,fridge:60,appliance:300,bike:250,evCharger:7e3},nm=1200;function Qc(n){return Number.isFinite(n.watts)&&n.watts>0?n.watts:n.kind==="ac"||n.ac?nm:Gr[n.type]!=null?yE.has(n.type)?Gr[n.type]*(n.length||1):Gr[n.type]:ME[n.type]??0}const bE=(n,t)=>n==="climate"?t!=="off"&&t!=="unavailable"&&t!=="unknown":n==="media_player"?!["off","standby","unavailable","unknown"].includes(t):t==="on";function wE(n,t){const e=t.a||{};return n==="light"?Number.isFinite(e.brightness)?Math.max(.05,e.brightness/255):1:n==="climate"?e.hvac_action?["cooling","heating","drying"].includes(e.hvac_action)?1:e.hvac_action==="fan"?.08:.05:.65:1}const Zo=["Air conditioning","Lighting","Devices"];async function SE(n,t,e){const i=Math.ceil((e-t)/864e5)||1,s=Array.from({length:Math.max(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())},()=>[0,0,0]),o=new Array(24).fill(0),r=(u,f,g,_)=>{const p=Zo.indexOf(_);for(let m=u;m<f;){const b=new Date(m),T=Math.min(f,new Date(b.getFullYear(),b.getMonth(),b.getDate(),b.getHours()+1).getTime()),y=(T-m)/36e5*g,w=Math.floor((new Date(b.getFullYear(),b.getMonth(),b.getDate())-t)/864e5);s[w]&&(s[w][p]+=y/1e3),o[b.getHours()]+=y/1e3,m=T}},a=$e(),l=[...new Set(n.map(u=>u.entity))],c=l.length?await a.callWS({type:"history/history_during_period",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}):{};let d=e.getTime();const h=new Map;for(const u of n){const f=c[u.entity]||[],g=u.entity.split(".")[0];let _=0,p=0,m=null,b={};for(let T=0;T<f.length;T++){const y=f[T];y.a&&(b={...b,...y.a});const w=Math.max(t.getTime(),(y.lu??y.lc)*1e3),R=Math.min(e.getTime(),T+1<f.length?(f[T+1].lu??f[T+1].lc)*1e3:e.getTime());if(T===0&&(d=Math.min(d,w)),R<=w||!bE(g,y.s))continue;const z=(R-w)/36e5,S=u.watts*wE(g,{a:b});_+=z,p+=z*S,r(w,R,S,u.cat),m=R}h.set(u.id,{hours:_,kwh:p/1e3,lastOn:m})}return{usage:h,firstData:new Date(d),daily:s,hourly:o}}async function EE(n,t,e,i){const s=$e(),o=n.filter(h=>h.cat==="Lighting");if(!o.length)return{count:0,kwh:0,byAuto:new Map};let r=[];try{r=await s.callWS({type:"logbook/get_events",start_time:t.toISOString(),end_time:e.toISOString(),entity_ids:[...new Set(o.map(h=>h.entity))]})}catch{}const a=new Map;for(const h of r)a.has(h.entity_id)||a.set(h.entity_id,[]),a.get(h.entity_id).push(h);let l=0,c=0;const d=new Map;for(const h of o){const u=(a.get(h.entity)||[]).sort((f,g)=>f.when-g.when);u.forEach((f,g)=>{if(f.state!=="off"||!(f.context_domain==="automation"||f.context_event_type==="automation_triggered"))return;const _=u.slice(g+1).find(y=>y.state==="on"),p=_?_.when*1e3:e.getTime(),b=Math.min(i,Math.max(0,(p-f.when*1e3)/36e5))*h.watts/1e3;l++,c+=b;const T=f.context_name||"An automation";d.set(T,(d.get(T)||0)+b)})}return{count:l,kwh:c,byAuto:d}}const TE="http://www.w3.org/2000/svg",en=(n,t={},e=[])=>{const i=document.createElementNS(TE,n);for(const[s,o]of Object.entries(t))i.setAttribute(s,o);for(const s of e)i.append(s);return i},ro=["ac","light","dev"],im=n=>{if(!(n>0))return 1;const t=n/4,e=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(s=>s*e).find(s=>s>=t)*4},Cp=(n,t,e,i,s)=>(s=Math.min(s,e/2,i),`M${n},${t+i}V${t+s}Q${n},${t} ${n+s},${t}H${n+e-s}Q${n+e},${t} ${n+e},${t+s}V${t+i}Z`);function AE(n,{days:t,perDay:e,month:i,start:s,tip:o}){const u=n.slice(0,t.total).map(T=>T.reduce((y,w)=>y+w,0)),f=im(Math.max(...u,i===0?e:0,.001)),g=t.total,_=676/g,p=Math.max(2,_*.22),m=T=>12+264*(1-T/f),b=en("svg",{viewBox:"0 0 720 300",class:"en-chart",role:"img","aria-label":"Energy each day"});for(let T=0;T<=4;T++){const y=f*T/4;b.append(en("line",{x1:36,x2:712,y1:m(y),y2:m(y),class:"en-grid"}));const w=f/4,R=w>=1?0:w>=.1?1:w>=.01?2:3;b.append(en("text",{x:30,y:m(y)+3,class:"en-axis","text-anchor":"end"},[document.createTextNode(y.toFixed(R))]))}for(let T=0;T<g;T++){const y=36+T*_+p/2,w=_-p,R=new Date(s.getFullYear(),s.getMonth(),T+1),z=i===0&&T>=t.done,S=en("g",{class:`en-bar${z?" future":""}`});if(z)S.append(en("path",{d:Cp(y,m(e),w,m(0)-m(e),4),class:"en-proj"}));else{let F=0;const V=n[T].map((H,tt)=>({v:H,ci:tt})).filter(H=>H.v>0);V.forEach((H,tt)=>{const X=m(F),M=m(F+H.v),D=tt===V.length-1,E=Math.max(0,X-M-(tt?2:0));S.append(D?en("path",{d:Cp(y,M,w,E,4),class:`en-fill ${ro[H.ci]}`}):en("rect",{x:y,y:M,width:w,height:E,class:`en-fill ${ro[H.ci]}`})),F+=H.v})}const P=en("rect",{x:36+T*_,y:12,width:_,height:264,class:"en-hit"});P.addEventListener("pointerenter",F=>o.show(F,z?`<b>${R.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b><span>about ${bi(e)} (projected)</span>`:`<b>${R.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</b>${Zo.map((V,H)=>n[T][H]>0?`<span><i class="${ro[H]}"></i>${V} ${bi(n[T][H])}</span>`:"").join("")}<span class="t">Total ${bi(u[T])}</span>`)),P.addEventListener("pointermove",F=>o.move(F)),P.addEventListener("pointerleave",()=>o.hide()),S.append(P),b.append(S),(T===0||(T+1)%5===0)&&b.append(en("text",{x:36+T*_+_/2,y:293,class:"en-axis","text-anchor":"middle"},[document.createTextNode(String(T+1))]))}return i===0&&t.done<g&&b.append(en("text",{x:712,y:m(e)-5,class:"en-axis en-projlabel","text-anchor":"end"},[document.createTextNode("projected")])),b}function CE(n,t){const r=2*Math.PI*62,a=en("svg",{viewBox:"0 0 160 160",class:"en-donut",role:"img","aria-label":"Share by kind"});a.append(en("circle",{cx:80,cy:80,r:62,class:"en-donut-track","stroke-width":20}));let l=0;for(const c of n){const d=c.kwh/(t||1)*r,h=n.length>1?Math.min(3,d/2):0;a.append(en("circle",{cx:80,cy:80,r:62,class:`en-donut-seg ${ro[Zo.indexOf(c.c)]}`,"stroke-width":20,"stroke-dasharray":`${Math.max(0,d-h)} ${r}`,"stroke-dashoffset":String(-l),transform:"rotate(-90 80 80)"})),l+=d}return a.append(en("text",{x:80,y:78,class:"en-donut-big","text-anchor":"middle"},[document.createTextNode(bi(t).replace(" kWh",""))])),a.append(en("text",{x:80,y:96,class:"en-axis","text-anchor":"middle"},[document.createTextNode("kWh")])),a}function RE(n,t,e){const c=n.map(T=>T/Math.max(1,t)),d=im(Math.max(...c,.001)),h=T=>8+344*T/23,u=T=>14+114*(1-T/d),f=c.map((T,y)=>`${y?"L":"M"}${h(y).toFixed(1)},${u(T).toFixed(1)}`).join(""),g=en("svg",{viewBox:"0 0 360 150",class:"en-chart en-hours",role:"img","aria-label":"Average use by hour of the day"});g.append(en("line",{x1:8,x2:352,y1:u(0),y2:u(0),class:"en-grid"})),g.append(en("path",{d:`${f}L${h(23)},${u(0)}L${h(0)},${u(0)}Z`,class:"en-area"})),g.append(en("path",{d:f,class:"en-line"}));for(const T of[0,6,12,18,23])g.append(en("text",{x:h(T),y:144,class:"en-axis","text-anchor":T===0?"start":T===23?"end":"middle"},[document.createTextNode(T===23?"24":String(T).padStart(2,"0"))]));const _=c.indexOf(Math.max(...c));g.append(en("circle",{cx:h(_),cy:u(c[_]),r:4,class:"en-peak"})),g.append(en("text",{x:Math.min(350,Math.max(38,h(_))),y:u(c[_])-7,class:"en-axis en-peaklabel","text-anchor":"middle"},[document.createTextNode(`peak ${String(_).padStart(2,"0")}:00`)]));const p=en("line",{y1:14,y2:128,class:"en-cross",visibility:"hidden"}),m=en("circle",{r:4,class:"en-peak",visibility:"hidden"});g.append(p,m);const b=en("rect",{x:0,y:0,width:360,height:150,class:"en-hit"});return b.addEventListener("pointermove",T=>{const y=g.getBoundingClientRect(),w=Math.max(0,Math.min(23,Math.round(((T.clientX-y.left)/y.width*360-8)/(344/23))));p.setAttribute("x1",h(w)),p.setAttribute("x2",h(w)),p.setAttribute("visibility","visible"),m.setAttribute("cx",h(w)),m.setAttribute("cy",u(c[w])),m.setAttribute("visibility","visible"),e.show(T,`<b>${String(w).padStart(2,"0")}:00–${String((w+1)%24).padStart(2,"0")}:00</b><span>${bi(c[w])} on an average day</span>`)}),b.addEventListener("pointerleave",()=>{e.hide(),p.setAttribute("visibility","hidden"),m.setAttribute("visibility","hidden")}),g.append(b),g}function LE(n){const s=2*Math.PI*34;return en("svg",{viewBox:"0 0 84 84",class:"en-ring"},[en("circle",{cx:42,cy:42,r:34,class:"en-ring-track"}),en("circle",{cx:42,cy:42,r:34,class:"en-ring-fill","stroke-dasharray":`${Math.min(100,n)/100*s} ${s}`,transform:"rotate(-90 42 42)"}),en("text",{x:42,y:48,class:"en-ring-txt","text-anchor":"middle"},[document.createTextNode(`${Math.round(n)}%`)])])}const Js=n=>`${n>=100?Math.round(n).toLocaleString("en-US"):n.toFixed(n>=10?0:1)} EGP`,bi=n=>`${n>=100?Math.round(n):n.toFixed(n>=10?1:2)} kWh`,td=n=>n>=10?`${Math.round(n)} h`:n>=1?`${n.toFixed(1)} h`:`${Math.round(n*60)} min`;function PE(n,t){const e=v("div.netmap.energy.hidden",{role:"dialog","aria-label":"Energy"}),i=v("div.nm-scroll.en-body"),s=v("div.nm-sum"),o=v("div.en-tabs");e.append(v("div.nm-head",v("div",v("div.nm-title","Energy"),s),o,v("button.round.nm-close",{"aria-label":"Close energy",onclick:()=>f()},Et("close",18,2.2))),i),n.append(e);const r=v("div.en-tip",{hidden:!0});e.append(r);const a={show(g,_){r.innerHTML=_,r.hidden=!1,this.move(g)},move(g){const _=e.getBoundingClientRect(),p=g.clientX-_.left,m=g.clientY-_.top,b=r.offsetWidth;r.style.left=`${Math.min(_.width-b-8,Math.max(8,p+14))}px`,r.style.top=`${Math.max(8,m-r.offsetHeight-12)}px`},hide(){r.hidden=!0}};let l=!1,c=0;function d(){const g=$e(),_=[],p=new Set;new Map(t.lights.map(m=>[m.id,m]));for(const m of t.lights){const b=m.link?.service==="homeassistant"&&m.link.id;if(!b||!g?.states?.[b])continue;let T=Qc(m);if(m.plate&&(T=t.lights.filter(w=>w.poweredBy===m.id).reduce((w,R)=>w+Qc(R),0)||(Number.isFinite(m.watts)?m.watts:0)),!T||["leak","gas","co2","valve","siren","presence","curtain","shutter","slidingGate"].includes(m.type))continue;p.add(b);const y=Gr[m.type]!=null||m.plate&&t.lights.some(w=>w.poweredBy===m.id&&Gr[w.type]!=null);_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:T,cat:y?"Lighting":"Devices",energy:m.energy||null,plan:!0})}for(const m of t.acs){const b=m.link?.id;!b||!g?.states?.[b]||p.has(b)||(p.add(b),_.push({id:m.id,name:m.name,room:m.room,entity:b,watts:Qc({...m,ac:!0}),cat:"Air conditioning",energy:m.energy||null,plan:!0}))}if(t.energyAll!==!1)for(const[m,b]of Object.entries(g?.states||{})){if(p.has(m))continue;const T=m.split(".")[0];T!=="light"&&T!=="climate"||Array.isArray(b.attributes?.entity_id)||_.push({id:m,name:b.attributes?.friendly_name||m,room:null,entity:m,watts:T==="climate"?nm:10,cat:T==="climate"?"Air conditioning":"Lighting",plan:!1})}return _}async function h(){const g=new Date,_=new Date(g.getFullYear(),g.getMonth()-c,1),p=c?new Date(g.getFullYear(),g.getMonth(),1):g,m=_.toLocaleString("en-US",{month:"long",year:"numeric"});o.replaceChildren(v(`button.pill${c===0?".on":""}`,{onclick:()=>{c=0,h()}},"This month"),v(`button.pill${c===1?".on":""}`,{onclick:()=>{c=1,h()}},"Last month")),s.textContent=`${m} · working it out…`,i.replaceChildren(v("div.en-loading","Reading Home Assistant’s history…"));const b=d();if(!b.length){s.textContent=m,i.replaceChildren(v("div.en-empty","No lamps or ACs linked to Home Assistant yet."));return}let T,y,w,R,z;try{({usage:T,firstData:y,daily:R,hourly:z}=await SE(b,_,p)),w=await EE(b,_,p,t.energySaveCap||2)}catch(ct){i.replaceChildren(v("div.en-empty",`Could not read the history: ${ct.message||ct}`));return}if(!l)return;const S=b.map(ct=>({...ct,...T.get(ct.id)})).filter(ct=>ct.hours>.01).sort((ct,zt)=>zt.kwh-ct.kwh),P=S.reduce((ct,zt)=>ct+zt.kwh,0),F=Math.max(1/24,(p-Math.max(_.getTime(),y.getTime()))/864e5),V=new Date(_.getFullYear(),_.getMonth()+1,0).getDate(),H=(p-_)/864e5,tt=y.getTime()-_.getTime()>864e5,X=c===0?P/F*V:P,M=Ar(X),D=["Air conditioning","Lighting","Devices"].map(ct=>({c:ct,kwh:S.filter(zt=>zt.cat===ct).reduce((zt,ie)=>zt+ie.kwh,0)})).filter(ct=>ct.kwh>0),E=D.find(ct=>ct.c==="Lighting")?.kwh||0;s.textContent=`${m}${tt?` · history from ${y.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}`:""}`;const k=v("div.en-big",v("div.en-stat",v("small",c===0?"Used so far":"Used"),v("b",bi(P)),v("span",`${S.length} devices measured`)),c===0?v("div.en-stat",v("small","By the end of the month"),v("b",bi(X)),v("span",`at today’s pace · ${bi(P/F)} a day`)):null,v("div.en-stat.money",v("small",c===0?"Bill for this (estimate)":"Cost (estimate)"),v("b",Js(M)),v("span",`home tariff, ${em.from}`))),x=c===0?Math.min(V,Math.floor((p-_)/864e5)+1):V,L=v("div.en-legend",...D.map(ct=>v("span",v(`i.${ro[Zo.indexOf(ct.c)]}`),v("b",ct.c),v("small",`${Math.round(ct.kwh/(P||1)*100)}% · ${bi(ct.kwh)}`)))),C=v("div.en-charts",v("div.en-card.en-daily",v("div.en-card-head",Et("chart",18,2.2),v("b","Each day"),v("small","kWh")),v("div.en-legend.inline",...D.map(ct=>v("span",v(`i.${ro[Zo.indexOf(ct.c)]}`),ct.c))),AE(R,{days:{total:V,done:x-1},perDay:P/F,month:c,start:_,tip:a})),v("div.en-card.en-split",v("div.en-card-head",Et("pie",18,2.2),v("b","Where it goes")),v("div.en-split-body",CE(D,P),L)),v("div.en-card.en-hourcard",v("div.en-card-head",Et("clock",18,2.2),v("b","Through the day"),v("small","average day")),RE(z,F,a))),B=v("div.en-card.en-save",v("div.en-card-head",Et("leaf",18,2.2),v("b","Saved by automations")),w.count?[v("div.en-save-row",LE(w.kwh/(E+w.kwh||1)*100),v("div.en-save-big",v("b",bi(w.kwh)),v("span",`${Js(Ar(X+w.kwh*(c===0?V/F:1))-M)} saved · ${Math.round(w.kwh/(E+w.kwh||1)*100)}% of the lighting`))),v("p",`Motion sensors and timers turned lamps off ${w.count} times. Counted as if each lamp would otherwise have stayed on until it was next used, at most ${t.energySaveCap||2} h.`),v("div.en-autos",...[...w.byAuto.entries()].sort((ct,zt)=>zt[1]-ct[1]).slice(0,4).map(([ct,zt])=>v("div",v("span",ct),v("b",bi(zt)))))]:v("p","No lamp was switched off by an automation in this period. Motion sensors in corridors, bathrooms and stairs, or an auto-off timer, are where lamps are most often left on.")),Y=[],K=S[0];K&&P>0&&Y.push(`${K.name} used the most: ${Math.round(K.kwh/P*100)}% (${bi(K.kwh)}, ${td(K.hours)}).`);const at=S.filter(ct=>ct.cat==="Air conditioning");at.length&&Y.push(`ACs are ${Math.round(at.reduce((ct,zt)=>ct+zt.kwh,0)/(P||1)*100)}% of the total. A degree warmer when cooling, and switching them off with the windows or when nobody is in, cut this the most.`);const xt=S.filter(ct=>ct.cat==="Lighting"&&ct.hours/Math.max(1,F)>8).slice(0,3);xt.length&&Y.push(`On more than 8 hours a day: ${xt.map(ct=>`${ct.name} (${td(ct.hours/Math.max(1,F))}/day)`).join(", ")}. A motion sensor or an auto-off timer would catch these.`);const W=Ap.find(ct=>X<ct&&X>ct*.85)??Ap.find(ct=>X>ct&&X<ct*1.12);if(c===0&&W){const ct=Math.min(X,W-1);Y.push(X>W?`On course for ${Math.round(X)} kWh, just over the ${W} kWh line: ${Math.ceil(X-W+1)} kWh less this month would bring the bill to about ${Js(Ar(W-1))} instead of ${Js(M)}.`:`On course for ${Math.round(X)} kWh, close to the ${W} kWh line: crossing it would raise the bill from about ${Js(Ar(ct))} to ${Js(Ar(W+1))}.`)}tt&&Y.push(`Home Assistant keeps only ${Math.max(1,Math.round(H-(y-_)/864e5))} days of history here, so the month is worked out from them. Keeping 35 days (recorder → purge_keep_days) gives whole months.`);const Q=(ct,zt,...ie)=>v("div.en-card",v("div.en-card-head",Et(zt,18,2.2),v("b",ct)),...ie),Tt=S[0]?.kwh||1,Pt=v("div.en-list",...S.slice(0,40).map(ct=>v(`div.en-row.${ct.cat.split(" ")[0].toLowerCase()}`,v("span.en-name",v("b",ct.name),v("small",`${ct.cat}${ct.plan?"":" · not on the plan"} · ${ct.watts} W`),v("span.en-meter",v(`i.${ro[Zo.indexOf(ct.cat)]}`,{style:{width:`${Math.max(1.5,ct.kwh/Tt*100)}%`}}))),v("span.en-h",td(ct.hours)),v("span.en-k",bi(ct.kwh)),v("span.en-c",Js(ct.kwh*(M/(X||1)))))));i.replaceChildren(v("div.en-wrap",k,C,v("div.en-grid",B,Q("What would help","sparkles",v("ul.en-tips",...Y.map(ct=>v("li",ct))))),Q("Each device","list",v("div.en-row.en-headrow",v("span.en-name","Device"),v("span.en-h","On"),v("span.en-k","Energy"),v("span.en-c","Cost")),Pt),v("p.en-note","Worked out from how long each device was on in Home Assistant and its power (set it per device in the editor; LED lamps and 1.5 HP ACs are assumed otherwise). The cost is the home tariff for this energy alone, not the whole meter.")))}function u(){l=!0,e.classList.remove("hidden"),document.documentElement.classList.add("netmap-open"),h()}function f(){l=!1,e.classList.add("hidden"),document.documentElement.classList.remove("netmap-open")}return window.addEventListener("keydown",g=>{l&&g.key==="Escape"&&f()}),{open:u,close:f}}let yn=null,jo=null;function DE(){try{yn||=new(window.AudioContext||window.webkitAudioContext),yn.state==="suspended"&&yn.resume();const n=yn.createBuffer(1,1,22050),t=yn.createBufferSource();t.buffer=n,t.connect(yn.destination),t.start(0)}catch{}}const IE=()=>!yn||yn.state!=="running";if(typeof window<"u")for(const n of["pointerdown","touchend","keydown"])window.addEventListener(n,DE,{capture:!0,passive:!0});function NE(n=.22){if(!jo)try{yn||=new(window.AudioContext||window.webkitAudioContext),yn.state==="suspended"&&yn.resume();const t=yn.createGain();t.gain.value=0,t.gain.linearRampToValueAtTime(n,yn.currentTime+.25);const e=yn.createBiquadFilter();e.type="lowpass",e.frequency.value=2400,e.connect(t),t.connect(yn.destination);const i=yn.createOscillator();i.type="triangle",i.frequency.value=.62;const s=yn.createGain();s.gain.value=400,i.connect(s);const o=[["sawtooth",0],["square",6]].map(([r,a])=>{const l=yn.createOscillator();l.type=r,l.frequency.value=1050,l.detune.value=a,s.connect(l.frequency);const c=yn.createGain();return c.gain.value=r==="square"?.35:.5,l.connect(c),c.connect(e),l.start(),l});i.start(),jo={out:t,lfo:i,voices:o}}catch{jo=null}}function UE(){if(!jo||!yn)return;const{out:n,lfo:t,voices:e}=jo;jo=null;const i=yn.currentTime;n.gain.cancelScheduledValues(i),n.gain.setValueAtTime(n.gain.value,i),n.gain.linearRampToValueAtTime(0,i+.2),setTimeout(()=>{try{t.stop(),e.forEach(s=>s.stop()),n.disconnect()}catch{}},300)}const _u="house3d:kiosk",xu="house3d-kiosk",OE=`
  :host { --ha-sidebar-width: 0px !important; --ha-top-app-bar-width: 100% !important;
          --mdc-drawer-width: 0px !important; --mdc-top-app-bar-width: 100% !important; }
  ha-sidebar { display: none !important; }
  ha-drawer { --ha-sidebar-width: 0px !important; --mdc-drawer-width: 0px !important; }
  partial-panel-resolver { --ha-top-app-bar-width: 100% !important; --mdc-top-app-bar-width: 100% !important; }
`,FE=`
  :host { --header-height: 0px !important; }
  .header, app-header, ha-app-layout > app-header, .toolbar { display: none !important; }
  #view, hui-view-container { padding-top: 0 !important; min-height: 100vh !important; }
`;function sm(){try{const t=(window.parent!==window&&window.parent.document.querySelector("home-assistant"))?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot,i=t?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;return{main:t,root:i}}catch{return{}}}function Rp(n,t){if(!n||n.getElementById(xu))return!!n;const e=document.createElement("style");return e.id=xu,e.textContent=t,n.appendChild(e),!0}function Lp(n){n?.getElementById(xu)?.remove()}const dh=()=>{try{return localStorage.getItem(_u)==="1"}catch{return!1}};function om(){const{main:n,root:t}=sm(),e=Rp(n,OE),i=Rp(t,FE);return e&&i}function rm(){const{main:n,root:t}=sm();Lp(n),Lp(t)}function kE(){try{const n=window.parent.document.documentElement;window.parent.document.fullscreenElement||n.requestFullscreen?.({navigationUI:"hide"})?.catch?.(()=>{})}catch{}}function BE(){try{window.parent.document.fullscreenElement&&window.parent.document.exitFullscreen?.()?.catch?.(()=>{})}catch{}}function zE(){const n=!dh();try{n?localStorage.setItem(_u,"1"):localStorage.removeItem(_u)}catch{}return n?(kE(),{on:n,ok:om()}):(rm(),BE(),{on:n,ok:!0})}function HE(){if(dh()){let n=0;const t=setInterval(()=>{(om()||++n>20)&&clearInterval(t)},250)}window.addEventListener("pagehide",rm)}const hn=(n,...t)=>n.replaceChildren(...t.flat(1/0).filter(e=>e!=null&&e!==!1)),ed="house3d_auto_",GE=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],nd=n=>String(Math.abs(n)).padStart(2,"0"),ia=n=>JSON.parse(JSON.stringify(n??null)),sn=n=>n==null?[]:Array.isArray(n)?n:[n],_s=n=>String(n||"").replace(/_/g," ").replace(/^./,t=>t.toUpperCase());let Vi=null,il=null;function yu(){return Vi?Promise.resolve(Vi):il||(il=(async()=>{const n=$e(),t=_=>new Promise(p=>{let m=!1;n.connection.subscribeMessage(b=>{m||(m=!0,p(b))},{type:_}).then(b=>setTimeout(()=>b(),1e3)).catch(()=>p({})),setTimeout(()=>{m||(m=!0,p({}))},5e3)}),e=async _=>(await n.callWS({type:"frontend/get_translations",language:n.language||"en",category:_}).catch(()=>({})))?.resources||{},[i,s,o,r,a,l]=await Promise.all([t("trigger_platforms/subscribe"),t("condition_platforms/subscribe"),e("triggers"),e("conditions"),e("services"),e("title")]),c=_=>l[`component.${_}.title`]||_s(_),d={...o,...r,...a},h=(_,p,m)=>{const[b,T]=p.split(".");return d[`component.${b}.${_}.${T}.${m}`]},u=Object.entries(i).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("triggers",_,"name")||_s(_.split(".")[1]),desc:h("triggers",_,"description")||"",def:p,field:m=>h("triggers",_,`fields.${m}.name`)||_s(m)})),f=Object.entries(s).map(([_,p])=>({key:_,kind:"smart",group:c(_.split(".")[0]),name:h("conditions",_,"name")||_s(_.split(".")[1]),desc:h("conditions",_,"description")||"",def:p,field:m=>h("conditions",_,`fields.${m}.name`)||_s(m)})),g=[];for(const[_,p]of Object.entries(n.services))for(const[m,b]of Object.entries(p)){const T=`${_}.${m}`;g.push({key:T,kind:"service",group:c(_),name:h("services",T,"name")||b.name||_s(m),desc:h("services",T,"description")||b.description||"",def:b,field:y=>h("services",T,`fields.${y}.name`)||b.fields?.[y]?.name||_s(y)})}return Vi={triggers:u,conditions:f,actions:g,domainName:c},Vi})(),il)}function uh(){const n=$e(),t=e=>{const i=n.entities?.[e],s=i?.area_id||n.devices?.[i?.device_id]?.area_id;return s&&n.areas?.[s]?.name||""};return Object.values(n.states).map(e=>({id:e.entity_id,domain:e.entity_id.split(".")[0],name:e.attributes.friendly_name||e.entity_id,area:t(e.entity_id),dc:e.attributes.device_class||"",unit:e.attributes.unit_of_measurement||""})).sort((e,i)=>(e.area+e.name).localeCompare(i.area+i.name))}const Ll=n=>n?`${n.area?`${n.area} · `:""}${n.name}`:"";function am(n){const t=sn(n).filter(Boolean);return t.length?e=>t.some(i=>(!i.domain||sn(i.domain).includes(e.domain))&&(!i.device_class||sn(i.device_class).includes(e.dc))):()=>!0}function oa(n,t,{multi:e=!1,filter:i=()=>!0,placeholder:s="Search a device…"}={}){const o=uh().filter(i);let r=e?sn(n):n||null;const a=v("input.rt-input",{type:"search",placeholder:s}),l=v("div.au-menu"),c=v("div.au-chips"),d=()=>{hn(c,...(e?r:r?[r]:[]).map(u=>v("span.au-chip",Ll(o.find(f=>f.id===u))||u,v("button",{"aria-label":"Remove",onclick:()=>{r=e?r.filter(f=>f!==u):null,d(),t(r)}},"×")))),a.hidden=!e&&!!r},h=()=>{const u=a.value.trim().toLowerCase(),f=(u?o.filter(g=>`${g.area} ${g.name} ${g.id}`.toLowerCase().includes(u)):o).slice(0,u?10:6);hn(l,...f.map(g=>v("button.au-opt",{onmousedown:_=>_.preventDefault(),onclick:()=>{r=e?[...new Set([...r,g.id])]:g.id,a.value="",hn(l),d(),t(r)}},v("b",g.name),v("small",g.area||g.domain))))};return a.addEventListener("input",h),a.addEventListener("focus",h),a.addEventListener("blur",()=>setTimeout(()=>hn(l),150)),d(),v("div.au-picker",c,a,l)}const Xn=(n,t,e)=>{const i=v("div.disp-seg"),s=()=>hn(i,...n.map(([o,r])=>v(`button.pill${t()===o?".on":""}`,{onclick:()=>{e(o),s()}},r)));return s(),i},Ss=(n,t,{min:e,max:i,step:s="any",width:o=90,placeholder:r=""}={})=>v("input.rt-input",{type:"number",min:e,max:i,step:s,value:n??"",placeholder:r,style:{width:`${o}px`},oninput:a=>t(a.target.value===""?void 0:Number(a.target.value))}),no=(n,t,e="",i=!1)=>i?v("textarea.rt-input.au-text",{rows:2,placeholder:e,oninput:s=>t(s.target.value)},n??""):v("input.rt-input",{type:"text",value:n??"",placeholder:e,oninput:s=>t(s.target.value)});function Pl(n){if(n==null||n==="")return 0;if(typeof n=="number")return n;if(typeof n=="object")return(n.days||0)*86400+(n.hours||0)*3600+(n.minutes||0)*60+(n.seconds||0);const t=String(n).trim().startsWith("-"),[e,i,s]=String(n).replace("-","").split(":").map(Number);return(t?-1:1)*((e||0)*3600+(i||0)*60+(s||0))}const VE=n=>`${n<0?"-":""}${nd(Math.floor(Math.abs(n)/3600))}:${nd(Math.floor(Math.abs(n)%3600/60))}:${nd(Math.abs(n)%60)}`;function Vr(n,t,{signed:e=!1}={}){const i=Pl(n);let s=i<0;const o=Math.abs(i),r={h:Math.floor(o/3600),m:Math.floor(o%3600/60),s:o%60},a=()=>t(VE((s?-1:1)*(r.h*3600+r.m*60+r.s)));return v("div.au-line",e?Xn([[!0,"Before"],[!1,"After"]],()=>s,l=>{s=l,a()}):null,Ss(r.h,l=>{r.h=l||0,a()},{min:0,width:64}),v("span","h"),Ss(r.m,l=>{r.m=l||0,a()},{min:0,max:59,width:64}),v("span","min"),Ss(r.s,l=>{r.s=l||0,a()},{min:0,max:59,width:64}),v("span","s"))}function sa(n,t,e=3){const i=v("textarea.rt-input.au-text.au-json",{rows:e,spellcheck:!1},n==null?"":JSON.stringify(n,null,2));return i.addEventListener("change",()=>{if(!i.value.trim()){t(void 0),i.classList.remove("bad");return}try{t(JSON.parse(i.value)),i.classList.remove("bad")}catch{i.classList.add("bad")}}),i}function Dl(n,t,e){const[i,s]=Object.entries(n||{text:{}})[0]||["text",{}],o=s||{};switch(i){case"number":return v("div.au-line",Ss(t(),e,{min:o.min,max:o.max,step:o.step??"any"}),o.unit_of_measurement?v("span",o.unit_of_measurement):null);case"boolean":return Xn([[!0,"Yes"],[!1,"No"]],()=>!!t(),e);case"text":case"state":case"theme":case"conversation_agent":return no(t(),e,"",!!o.multiline);case"time":return v("input.rt-input.rt-time",{type:"time",step:1,value:String(t()||"").slice(0,8),oninput:r=>e(r.target.value.length===5?`${r.target.value}:00`:r.target.value)});case"date":return v("input.rt-input",{type:"date",value:t()||"",oninput:r=>e(r.target.value)});case"datetime":return v("input.rt-input",{type:"datetime-local",value:String(t()||"").replace(" ","T").slice(0,16),oninput:r=>e(`${r.target.value.replace("T"," ")}:00`)});case"duration":return Vr(t(),e,{signed:o.mode==="offset"});case"select":{const r=sn(o.options).map(a=>typeof a=="object"?[a.value,a.label||a.value]:[a,_s(a)]);if(o.multiple){const a=()=>sn(t()),l=v("div.disp-seg"),c=()=>hn(l,...r.map(([d,h])=>v(`button.pill${a().includes(d)?".on":""}`,{onclick:()=>{const u=a();e(u.includes(d)?u.filter(f=>f!==d):[...u,d]),c()}},h)));return c(),l}return r.length<=8?Xn(r,t,e):v("select.rt-input",{onchange:a=>e(a.target.value||void 0)},v("option",{value:""},"—"),r.map(([a,l])=>v("option",{value:a,selected:t()===a},l)))}case"automation_behavior":return o.mode==="condition"?Xn([["any","Any one of them"],["all","All of them"]],()=>t()||"any",e):Xn([["each","Any one of them"],["first","The first one"],["last","All of them (the last one)"]],()=>t()||"each",e);case"entity":return oa(t(),e,{multi:!!o.multiple,filter:am(o.filter||(o.domain?[{domain:o.domain,device_class:o.device_class}]:null))});case"color_rgb":{const r=sn(t()),a=r.length===3?`#${r.map(l=>Number(l).toString(16).padStart(2,"0")).join("")}`:"#ffffff";return v("input.au-color",{type:"color",value:a,oninput:l=>{const c=l.target.value;e([1,3,5].map(d=>parseInt(c.slice(d,d+2),16)))}})}case"color_temp":return v("div.au-line",Ss(t(),e,{min:o.min??2e3,max:o.max??6500,step:50}),v("span",o.unit==="mired"?"mired":"K"));case"numeric_threshold":{const r=sn(o.unit_of_measurement),a=t()||{type:"above",value:{number:25,...r.length?{unit_of_measurement:r[0]}:{}}};return t()||e(a),v("div.au-line",Xn([["above","Above"],["below","Below"]],()=>a.type,l=>{a.type=l,e({...a})}),Ss(a.value?.number,l=>{a.value={...a.value,number:l},e({...a})},{width:90}),r.length>1?Xn(r.map(l=>[l,l]),()=>a.value?.unit_of_measurement,l=>{a.value={...a.value,unit_of_measurement:l},e({...a})}):v("span",r[0]||""))}case"constant":return v("span.au-note",String(o.label||o.value));default:return sa(t(),e)}}function $E(n,t,e){const i=v("div.au-fields"),s=[],o=(r,a)=>v("div.au-field",v("label",e(r),a.required?null:v("small"," optional")),Dl(a.selector,()=>t[r],l=>{l===void 0||l===""?delete t[r]:t[r]=l}));for(const[r,a]of Object.entries(n||{})){if(a.fields){for(const[l,c]of Object.entries(a.fields))s.push([l,c]);continue}a.required||t[r]!==void 0?(t[r]===void 0&&a.default!==void 0&&(t[r]=ia(a.default)),i.append(o(r,a))):s.push([r,a])}if(s.length){const r=v("div.au-more");r.hidden=!s.some(([l])=>t[l]!==void 0);const a=v("button.pill.au-add",{onclick:()=>{r.hidden=!r.hidden}},Et("sliders",13),`More options (${s.length})`);for(const[l,c]of s)r.append(o(l,c));i.append(a,r)}return i}const lm=[{key:"time",name:"At a time",desc:"Every day at a set time",make:()=>({trigger:"time",at:"22:00:00"})},{key:"time_pattern",name:"Every few minutes / hours",desc:"Repeats on a pattern, e.g. every 15 minutes",make:()=>({trigger:"time_pattern",minutes:"/15"})},{key:"state",name:"Any device changes",desc:"A device or sensor changes from one state to another",make:()=>({trigger:"state",entity_id:[]})},{key:"numeric_state",name:"A number goes above / below",desc:"A sensor value crosses a limit",make:()=>({trigger:"numeric_state",entity_id:[],above:30})},{key:"conversation",name:"A sentence (voice or text)",desc:"When you say or type a sentence to Assist",make:()=>({trigger:"conversation",command:[""]})},{key:"homeassistant",name:"Home Assistant starts",desc:"Right after Home Assistant starts",make:()=>({trigger:"homeassistant",event:"start"})},{key:"template",name:"Template (advanced)",desc:"When a Jinja template becomes true",make:()=>({trigger:"template",value_template:"{{ }}"})}],cm=[{key:"state",name:"A device is…",desc:"A device or sensor is in a state",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"numeric_state",name:"A number is above / below",desc:"A sensor value is within limits",make:()=>({condition:"numeric_state",entity_id:[],above:20})},{key:"time",name:"Time and days",desc:"Only between two times and / or on some days",make:()=>({condition:"time",after:"18:00:00",before:"23:59:00"})},{key:"dark",name:"Only when it is dark",desc:"The sun is below the horizon",make:()=>({condition:"state",entity_id:"sun.sun",state:"below_horizon"})},{key:"and",name:"All of these (AND)",desc:"A group: all must be true",make:()=>({condition:"and",conditions:[]})},{key:"or",name:"Any of these (OR)",desc:"A group: one is enough",make:()=>({condition:"or",conditions:[]})},{key:"not",name:"None of these (NOT)",desc:"A group: none may be true",make:()=>({condition:"not",conditions:[]})},{key:"template",name:"Template (advanced)",desc:"A Jinja template is true",make:()=>({condition:"template",value_template:"{{ }}"})}],dm=[{key:"delay",name:"Wait",desc:"Wait some time, then carry on",make:()=>({delay:"00:05:00"})},{key:"wait_for_trigger",name:"Wait until something happens",desc:"Pause until a trigger fires (with a time limit)",make:()=>({wait_for_trigger:[],timeout:"00:10:00",continue_on_timeout:!0})},{key:"if",name:"If / then / else",desc:"Do something only when conditions are true",make:()=>({if:[],then:[],else:[]})},{key:"repeat",name:"Repeat",desc:"Do steps several times, or while / until something",make:()=>({repeat:{count:3,sequence:[]}})},{key:"parallel",name:"Run at the same time",desc:"Several steps together",make:()=>({parallel:[]})},{key:"condition",name:"Continue only if",desc:"Stop here unless a condition is true",make:()=>({condition:"state",entity_id:[],state:"on"})},{key:"stop",name:"Stop",desc:"End the automation here",make:()=>({stop:"Done"})}],WE={trigger:["light.turned_on","light.turned_off","motion.detected","door.opened","window.opened","occupancy.detected","sun.sunset","sun.sunrise","cover.closed","climate.turned_on","temperature.crossed_threshold","time","state","conversation"],condition:["dark","time","state","light.is_on","light.is_off","motion.is_detected","or"],action:["light.turn_on","light.turn_off","homeassistant.turn_off","cover.open_cover","cover.close_cover","climate.set_temperature","scene.turn_on","notify.notify","persistent_notification.create","delay","if","repeat"]};function XE(n,t){const e=n==="trigger"?Vi.triggers:n==="condition"?Vi.conditions:Vi.actions,i=n==="action"?"Building blocks":"Classic",o=[...(n==="trigger"?lm:n==="condition"?cm:dm).map(p=>({...p,group:i,kind:"classic"})),...e],r=WE[n].map(p=>o.find(m=>m.key===p)).filter(Boolean),a=[...new Set(o.map(p=>p.group))].sort((p,m)=>p===i?-1:m===i?1:p.localeCompare(m));let l=null;const c=v("input.rt-input",{type:"search",placeholder:"Search… (light, motion, sunset, notify…)"}),d=v("div.au-groups"),h=v("div.au-cat");let u=null;const f=p=>{u.remove(),t(p)},g=p=>v("button.au-cat-item",{onclick:()=>f(p)},v("b",p.name),v("small",`${p.group}${p.desc?` · ${p.desc}`:""}`)),_=()=>{const p=c.value.trim().toLowerCase();hn(d,v(`button.pill${l===null?".on":""}`,{onclick:()=>{l=null,_()}},"Popular"),a.map(b=>v(`button.pill${l===b?".on":""}`,{onclick:()=>{l=b,c.value="",_()}},b)));const m=p?o.filter(b=>`${b.name} ${b.desc} ${b.group} ${b.key}`.toLowerCase().includes(p)).slice(0,80):l?o.filter(b=>b.group===l):r;hn(h,m.length?m.map(g):v("div.au-note","Nothing found"))};c.addEventListener("input",_),u=v("div.au-overlay",{onclick:p=>{p.target===u&&u.remove()}},v("div.au-dialog",v("div.au-dialog-head",v("b",n==="trigger"?"Add a trigger (When)":n==="condition"?"Add a condition (And if)":"Add an action (Then do)"),v("button.round",{"aria-label":"Close",onclick:()=>u.remove()},Et("close",15))),c,d,h)),_(),document.body.append(u),c.focus()}function qE(n,t){if(t.kind==="classic")return t.make();const e={};for(const[s,o]of Object.entries(t.def.fields||{}))o.required&&o.default!==void 0&&(e[s]=ia(o.default));if(n==="action"){const s={action:t.key};return t.def.target&&(s.target={entity_id:[]}),Object.keys(e).length&&(s.data=e),s}const i={[n]:t.key};return t.def.target&&(i.target={entity_id:[]}),i.options=e,i}function YE(n,t){if(n==="action"){const o=t.action||t.service;if(o){const l=Vi.actions.find(c=>c.key===o);return{title:l?.name||o,sub:l?.group||"",it:l}}const r=["delay","wait_for_trigger","if","repeat","parallel","stop"].find(l=>l in t)||(t.condition?"condition":"");return{title:dm.find(l=>l.key===r)?.name||"Step",sub:"Building block",block:r}}const e=t[n]||t.platform,i=(n==="trigger"?Vi.triggers:Vi.conditions).find(o=>o.key===e);return i?{title:i.name,sub:i.group,it:i}:n==="condition"&&e==="state"&&sn(t.entity_id)[0]==="sun.sun"?{title:"Only when it is dark",sub:"Classic",classic:"dark"}:{title:(n==="trigger"?lm:cm).find(o=>o.key===e)?.name||_s(e),sub:"Classic",classic:e}}const sl=new WeakSet,KE=n=>{const t=sn(n.target?.entity_id??n.entity_id);if(!t.length)return"";const e=$e()?.states||{},i=s=>e[s]?.attributes?.friendly_name||s;return t.length===1?i(t[0]):`${i(t[0])} +${t.length-1}`};function Bi(n,t){const e=v("div.au-steps"),i=(o,r)=>{const a=YE(n,o),l=o.enabled===!1,c=sl.has(o),d=KE(o),h=()=>{c?sl.delete(o):sl.add(o),s()};return v(`div.au-step${l?".off":""}${c?".folded":""}`,v("div.au-step-head",v("button.au-fold",{title:c?"Open":"Fold",onclick:h},Et(c?"down":"up",13)),v("div.au-step-title",{onclick:h},v("b",a.title),v("small",`${a.sub}${d?" · "+d:""}${l?" · disabled":""}`)),v("div.au-step-tools",r>0?v("button.round",{title:"Move up",onclick:()=>{t.splice(r-1,0,t.splice(r,1)[0]),s()}},Et("up",13)):null,v("button.round",{title:l?"Enable":"Disable",onclick:()=>{l?delete o.enabled:o.enabled=!1,s()}},Et(l?"ok":"power",13)),v("button.round",{title:"Duplicate",onclick:()=>{t.splice(r+1,0,ia(o)),s()}},Et("duplicate",13)),v("button.round",{title:"Remove",onclick:()=>{t.splice(r,1),s(),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))}},Et("close",13)))),c?null:um(n,o,a))};function s(){hn(e,t.map(i),v("button.pill.au-add",{onclick:async()=>{await yu(),XE(n,o=>{t.forEach(a=>sl.add(a));const r=qE(n,o);t.push(r),s(),requestAnimationFrame(()=>e.lastElementChild?.previousElementSibling?.scrollIntoView({block:"nearest",behavior:"smooth"})),e.dispatchEvent(new CustomEvent("au-changed",{bubbles:!0}))})}},Et("plus",13),n==="trigger"?"Add trigger":n==="condition"?"Add condition":"Add action"))}return s(),e}function ZE(n,t){return n.target||={entity_id:[]},v("div.au-field",v("label","Devices"),oa(sn(n.target.entity_id),e=>{n.target.entity_id=e},{multi:!0,filter:am(t?.entity),placeholder:"Add devices… (search by room or name)"}))}const Il=(n,t)=>{if(t){for(const e of Object.keys(n))delete n[e];Object.assign(n,t)}};function um(n,t,e){if(e.it){const i=n==="action"?t.data||={}:t.options||={};return v("div.au-fields",e.it.def.target?ZE(t,e.it.def.target):null,$E(e.it.def.fields,i,e.it.field))}if(n==="trigger")switch(e.classic){case"time":return v("div.au-field",v("label","At"),Dl({time:{}},()=>t.at,i=>{t.at=i}));case"time_pattern":return v("div.au-line",v("span","Every"),Xn([["/5","5 min"],["/15","15 min"],["/30","30 min"],["hour","1 hour"]],()=>t.hours==="/1"?"hour":t.minutes,i=>{i==="hour"?(t.hours="/1",t.minutes=0):(delete t.hours,t.minutes=i)}));case"state":return v("div.au-fields",v("div.au-field",v("label","Devices"),oa(sn(t.entity_id),i=>{t.entity_id=i},{multi:!0})),v("div.au-line",v("span","From"),no(t.from,i=>{i?t.from=i:delete t.from},"any"),v("span","To"),no(t.to,i=>{i?t.to=i:delete t.to},"any, e.g. on")),v("div.au-field",v("label","For at least"),Vr(t.for,i=>{Pl(i)?t.for=i:delete t.for})));case"numeric_state":return hm(t);case"conversation":return v("div.au-field",v("label","Sentences (one per line)"),no(sn(t.command).join(`
`),i=>{t.command=i.split(`
`).map(s=>s.trim()).filter(Boolean)},"e.g. good night",!0));case"homeassistant":return Xn([["start","Starts"],["shutdown","Shuts down"]],()=>t.event,i=>{t.event=i});case"template":return v("div.au-field",v("label","Template"),no(t.value_template,i=>{t.value_template=i},"{{ states('sensor.x') | float > 30 }}",!0));default:return sa(t,i=>Il(t,i),4)}if(n==="condition"||e.block==="condition")return jE(t);switch(e.block){case"delay":return v("div.au-field",v("label","Wait for"),Vr(t.delay,i=>{t.delay=i}));case"wait_for_trigger":return v("div.au-fields",v("div.au-sub","Until"),Bi("trigger",t.wait_for_trigger=sn(t.wait_for_trigger)),v("div.au-field",v("label","Give up after"),Vr(t.timeout,i=>{Pl(i)?t.timeout=i:delete t.timeout})),v("div.au-field",v("label","If it gives up"),Xn([[!0,"Carry on"],[!1,"Stop"]],()=>t.continue_on_timeout!==!1,i=>{t.continue_on_timeout=i})));case"if":return v("div.au-fields",v("div.au-sub","If"),Bi("condition",t.if=sn(t.if)),v("div.au-sub","Then"),Bi("action",t.then=sn(t.then)),v("div.au-sub","Else (optional)"),Bi("action",t.else=sn(t.else)));case"repeat":{const i=t.repeat,s=()=>"count"in i?"count":"while"in i?"while":"until",o=v("div"),r=()=>hn(o,s()==="count"?v("div.au-line",v("span","Times"),Ss(i.count,a=>{i.count=a||1},{min:1,width:70})):Bi("condition",i[s()]=sn(i[s()])));return r(),v("div.au-fields",Xn([["count","A number of times"],["while","While…"],["until","Until…"]],s,a=>{delete i.count,delete i.while,delete i.until,i[a]=a==="count"?3:[],r()}),o,v("div.au-sub","Do"),Bi("action",i.sequence=sn(i.sequence)))}case"parallel":return Bi("action",t.parallel=sn(t.parallel));case"stop":return v("div.au-field",v("label","Reason (optional)"),no(t.stop,i=>{t.stop=i}));default:return sa(t,i=>Il(t,i),4)}}function hm(n){return v("div.au-fields",v("div.au-field",v("label","Sensor"),oa(sn(n.entity_id),t=>{n.entity_id=t},{multi:!0,filter:t=>["sensor","number","input_number","climate"].includes(t.domain)})),v("div.au-line",v("span","Above"),Ss(n.above,t=>{t===void 0?delete n.above:n.above=t}),v("span","Below"),Ss(n.below,t=>{t===void 0?delete n.below:n.below=t})))}function jE(n){const t=n.condition;if(t==="state"&&sn(n.entity_id)[0]==="sun.sun")return v("div.au-note","After sunset and before sunrise.");if(t==="state")return v("div.au-fields",v("div.au-field",v("label","Devices"),oa(sn(n.entity_id),i=>{n.entity_id=i},{multi:!0})),v("div.au-field",v("label","Is"),Xn([["on","On / open / detected"],["off","Off / closed / clear"],["home","Home"],["not_home","Away"]],()=>n.state,i=>{n.state=i})),v("div.au-field",v("label","For at least"),Vr(n.for,i=>{Pl(i)?n.for=i:delete n.for})));if(t==="numeric_state")return hm(n);if(t==="time"){const i=()=>sn(n.weekday),s=v("div.disp-seg"),o=()=>hn(s,...GE.map(([r,a])=>v(`button.pill${i().includes(r)?".on":""}`,{onclick:()=>{const l=i();n.weekday=l.includes(r)?l.filter(c=>c!==r):[...l,r],n.weekday.length||delete n.weekday,o()}},a)));return o(),v("div.au-fields",v("div.au-line",v("span","After"),Dl({time:{}},()=>n.after,r=>{r?n.after=r:delete n.after}),v("span","Before"),Dl({time:{}},()=>n.before,r=>{r?n.before=r:delete n.before})),v("div.au-field",v("label","Days (none = every day)"),s))}if(t==="and"||t==="or"||t==="not")return Bi("condition",n.conditions=sn(n.conditions));if(t==="template")return v("div.au-field",v("label","Template"),no(n.value_template,i=>{n.value_template=i},"",!0));if(t==="sun")return v("div.au-line",v("span","After"),Xn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.after,i=>{n.after=i}),v("span","Before"),Xn([["sunrise","Sunrise"],["sunset","Sunset"]],()=>n.before,i=>{n.before=i}));const e=Vi.conditions.find(i=>i.key===t);return e?um("condition",n,{it:e}):sa(n,i=>Il(n,i),4)}function JE(){const n=uh(),t=n.filter(l=>l.domain==="light"),e=n.find(l=>l.domain==="binary_sensor"&&["motion","occupancy"].includes(l.dc)),i=n.filter(l=>l.domain==="cover"),s=Object.keys($e()?.services?.notify||{}).find(l=>l.startsWith("mobile_app_")),o=l=>s?{action:`notify.${s}`,data:{title:"Home",message:l}}:{action:"persistent_notification.create",data:{title:"Home",message:l}},r=t.filter(l=>/outdoor|garden|facade|entrance|gate/i.test(`${l.area} ${l.name}`)).map(l=>l.id).slice(0,6),a=e&&(t.find(l=>l.area&&l.area===e.area)||t[0]);return[t[0]&&{title:`Tell me when ${Ll(t[0])} turns on`,cfg:{alias:`${t[0].name} on → notify`,triggers:[{trigger:"light.turned_on",target:{entity_id:[t[0].id]},options:{behavior:"each",for:"00:00:00"}}],conditions:[],actions:[o(`${Ll(t[0])} turned on`)]}},r.length&&{title:"Outdoor lights on at sunset, off at midnight",cfg:{alias:"Outdoor lights",triggers:[{trigger:"sun.sunset",options:{offset:"00:00:00"}}],conditions:[],actions:[{action:"light.turn_on",target:{entity_id:r}},{wait_for_trigger:[{trigger:"time",at:"00:00:00"}]},{action:"light.turn_off",target:{entity_id:r}}]}},a&&{title:`Motion at ${e.area||e.name} at night → light for 3 min`,cfg:{alias:"Night motion light",mode:"restart",triggers:[{trigger:"state",entity_id:[e.id],to:"on"}],conditions:[{condition:"state",entity_id:"sun.sun",state:"below_horizon"}],actions:[{action:"light.turn_on",target:{entity_id:[a.id]},data:{brightness_pct:40}},{delay:"00:03:00"},{action:"light.turn_off",target:{entity_id:[a.id]}}]}},i.length&&{title:"Close all curtains / shutters at sunset",cfg:{alias:"Close covers at sunset",triggers:[{trigger:"sun.sunset",options:{offset:"00:15:00"}}],conditions:[],actions:[{action:"cover.close_cover",target:{entity_id:i.map(l=>l.id)}}]}},t.length&&{title:"Everything off at 1:00 on weekdays",cfg:{alias:"Lights off at night",triggers:[{trigger:"time",at:"01:00:00"}],conditions:[{condition:"time",weekday:["sun","mon","tue","wed","thu"]}],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}}]}},t.length&&{title:"Say “good night”: lights off and a notification",cfg:{alias:"Good night",triggers:[{trigger:"conversation",command:["good night","تصبح على خير"]}],conditions:[],actions:[{action:"light.turn_off",target:{entity_id:t.map(l=>l.id)}},o("Good night: the lights are off")]}}].filter(Boolean)}const fm=()=>Object.keys($e()?.states||{}).find(n=>n.startsWith("ai_task."))||null;async function QE(n){const t=$e(),e=fm();if(!e)throw new Error("no-ai");const i=uh().filter(l=>["light","switch","cover","climate","fan","media_player","binary_sensor","sensor","scene","lock","person"].includes(l.domain)).map(l=>`${l.id} | ${Ll(l)}${l.dc?` | ${l.dc}`:""}`).join(`
`),s=Object.keys(t.services?.notify||{}).filter(l=>l.startsWith("mobile_app_")),o=`You write Home Assistant automations (2025+ format). The user asks (any language, often Egyptian Arabic): "${n}".
Answer with ONLY one JSON object, no prose, no code fences: {"alias": "...", "mode": "single|restart|queued|parallel", "triggers": [...], "conditions": [...], "actions": [...]}.
Triggers: {"trigger":"time","at":"HH:MM:SS"}, {"trigger":"sun.sunset"|"sun.sunrise","options":{"offset":"-00:15:00"}}, {"trigger":"state","entity_id":[...],"to":"on","for":"00:01:00"}, {"trigger":"numeric_state","entity_id":[...],"above":30}, {"trigger":"conversation","command":["..."]}, {"trigger":"time_pattern","minutes":"/15"}.
Conditions: {"condition":"time","after":"HH:MM:SS","before":"HH:MM:SS","weekday":["mon",...]}, {"condition":"state","entity_id":"sun.sun","state":"below_horizon"} for night, {"condition":"state","entity_id":[...],"state":"on"}, and/or/not with "conditions".
Actions: {"action":"light.turn_on","target":{"entity_id":[...]},"data":{"brightness_pct":50}}, any "<domain>.<service>", {"delay":"00:05:00"}, {"if":[...],"then":[...],"else":[...]}, {"repeat":{"count":3,"sequence":[...]}},
notifications: ${s.map(l=>`"notify.${l}"`).join(", ")||"none"} with data title/message, or "persistent_notification.create".
Use entity ids ONLY from this list (id | area · name | class):
${i}`,r=await t.callWS({type:"call_service",domain:"ai_task",service:"generate_data",service_data:{task_name:"House 3D automation",instructions:o,entity_id:e},return_response:!0}),a=r?.response?.data??r?.response;return typeof a=="string"?JSON.parse(a.replace(/^```(json)?|```$/gm,"").trim()):a}function t3(n,t){const e=$e();if(!e?.callApi||!e.user?.is_admin){hn(n,v("div.sheet-note","Automations need Home Assistant and an admin user."));return}yu();function i(){hn(t.headSlot);const o=Object.values(e.states).filter(f=>f.entity_id.startsWith("automation.")),r=o.filter(f=>String(f.attributes.id||"").startsWith(ed)),a=o.filter(f=>!String(f.attributes.id||"").startsWith(ed)),l=v("textarea.rt-input.au-idea",{rows:2,placeholder:'Describe it… e.g. "لو نور الريسبشن اشتغل ابعتلي نوتيفيكيشن" or "close the shutters 15 minutes after sunset"'}),c=v("button.pill.primary",{onclick:()=>h()},Et("sparkles",14),"Make it"),d=v("div.au-ai-note");async function h(){const f=l.value.trim();if(!f){t.toast("Write your idea first");return}if(!fm()){hn(d,Et("alert",14),v("span","No AI is connected to Home Assistant yet, so I can’t read sentences. Add one (Google Gemini has a free tier; OpenAI, Anthropic or a local Ollama also work) under Settings → Devices & services, then come back. Meanwhile pick an idea below or build it step by step."));return}c.disabled=!0,hn(d,Et("spinner",14),v("span","Thinking…"));try{const g=await QE(f);hn(d),t.toast("Here is a draft: check it, then Save"),s(g,null)}catch(g){hn(d,Et("alert",14),v("span",`The AI could not make it: ${g?.message||g}. Try saying it differently, or build it below.`))}finally{c.disabled=!1}}const u=(f,g)=>{const _=f.state==="on",p=f.attributes.id;return v("div.rt-row",v("span.rt-ic",Et("wand",17)),v("div.rt-txt",v("b",f.attributes.friendly_name),v("small",_?f.attributes.last_triggered?`Last ran ${new Date(f.attributes.last_triggered).toLocaleString()}`:"On · not run yet":"Off")),v("button.round",{title:"Run now",onclick:()=>{e.callService("automation","trigger",{entity_id:f.entity_id}),t.toast("Running")}},Et("play",15)),v(`button.round${_?".on":""}`,{title:_?"Turn off":"Turn on",onclick:async()=>{await e.callService("automation",_?"turn_off":"turn_on",{entity_id:f.entity_id}),setTimeout(i,400)}},Et("power",15)),p?v("button.round",{title:"Edit",onclick:async()=>{try{s(await e.callApi("GET",`config/automation/config/${p}`),p)}catch{t.toast("This one is in YAML: edit it in Home Assistant")}}},Et("pencil",15)):null,g?v("button.round",{title:"Delete",onclick:async()=>{confirm(`Delete “${f.attributes.friendly_name}”?`)&&(await e.callApi("DELETE",`config/automation/config/${p}`),t.toast("Deleted"),setTimeout(i,600))}},Et("trash",15)):null)};hn(n,v("div.au-ai",l,v("div.au-ai-row",c,v("button.pill",{onclick:()=>s(null,null)},Et("plus",14),"Build step by step"))),d,v("div.field-label",v("span","Ideas")),v("div.au-ideas",JE().map(f=>v("button.au-idea-btn",{onclick:()=>s(ia(f.cfg),null)},Et("wand",14),f.title))),v("div.field-label",v("span",`Made here (${r.length})`)),r.length?v("div.rt-list",r.map(f=>u(f,!0))):v("div.sheet-note","None yet."),a.length?v("div.field-label",v("span",`Other automations in Home Assistant (${a.length})`)):null,a.length?v("div.rt-list",a.map(f=>u(f,!1))):null)}async function s(o,r){hn(n,v("div.au-note",Et("spinner",14)," Loading Home Assistant’s triggers and actions…")),await yu();const a=o?ia(o):{alias:"",description:"",mode:"single",triggers:[],conditions:[],actions:[]};a.triggers=sn(a.triggers??a.trigger),delete a.trigger,a.conditions=sn(a.conditions??a.condition),delete a.condition,a.actions=sn(a.actions??a.action),delete a.action,a.mode||="single",delete a.id;const l=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Living room light → notify me",value:a.alias||"",oninput:f=>{a.alias=f.target.value}}),c=v("div.au-editor");let d=!1;const h=()=>{if(d){hn(c,sa(a,T=>Il(a,T),18),v("div.au-note","Edit freely; Home Assistant checks it when you save."));return}const f=v("div.field-label.au-sec",v("span","1 · When")),g=v("div.field-label.au-sec",v("span","2 · And if (optional)")),_=v("div.field-label.au-sec",v("span","3 · Then do")),p=T=>T.scrollIntoView({block:"start",behavior:"smooth"}),m=v("div.au-jump"),b=()=>hn(m,v("button.pill",{onclick:()=>p(f)},"When"),v("button.pill",{onclick:()=>p(g)},"And if"),v("button.pill",{onclick:()=>p(_)},"Then do"));b(),c.addEventListener("au-changed",b),hn(c,m,f,Bi("trigger",a.triggers),g,Bi("condition",a.conditions),_,Bi("action",a.actions),v("div.field-label",v("span","If it starts again while still running")),Xn([["single","Ignore"],["restart","Start over"],["queued","Queue it"],["parallel","Run both"]],()=>a.mode,T=>{a.mode=T}))};async function u(){if(!String(a.alias||"").trim()){t.toast("Give it a name"),l.focus();return}if(!a.triggers.length){t.toast("Add at least one trigger (When)");return}if(!a.actions.length){t.toast("Add at least one action (Then do)");return}const f=await e.callWS({type:"validate_config",triggers:a.triggers,conditions:a.conditions,actions:a.actions}).catch(()=>null),g=["triggers","conditions","actions"].find(p=>f?.[p]&&!f[p].valid);if(g){t.toast(`Check “${g==="triggers"?"When":g==="conditions"?"And if":"Then do"}”: ${f[g].error}`);return}const _=r||`${ed}${Date.now().toString(36)}`;try{await e.callApi("POST",`config/automation/config/${_}`,{...a,id:_,alias:a.alias.trim(),description:a.description||"Made in House 3D"}),t.toast("Saved in Home Assistant · it runs on its own"),setTimeout(i,900)}catch(p){t.toast(`Could not save: ${p?.body?.message||p?.message||p}`)}}hn(n,v("div.field-label",v("span","Name")),l,v("div.au-line.au-view",v("span","View"),Xn([[!1,"Simple"],[!0,"JSON"]],()=>d,f=>{d=f,h()})),c,v("div.rt-actions",v("button.pill",{onclick:()=>i()},"Cancel"),v("button.pill.primary",{onclick:u},Et("check",15),"Save"))),hn(t.headSlot,v("button.pill.primary.rt-save-top",{onclick:u},Et("check",15),"Save")),h(),requestAnimationFrame(()=>{const f=n.closest(".sheet")?.querySelector(".rt-sticky");f&&c.style.setProperty("--au-jump-top",`${f.offsetHeight}px`)})}i()}const id=(n,...t)=>n.replaceChildren(...t.flat().filter(e=>e!=null&&e!==!1)),e3=["sun","moon","bed","sofa","film","utensils","door","sparkles"],Mu=[["sat","Sat"],["sun","Sun"],["mon","Mon"],["tue","Tue"],["wed","Wed"],["thu","Thu"],["fri","Fri"]],n3=[-60,-30,-15,0,15,30,60],i3=n=>String(n).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"scene";function pm(n){if(!n||n.kind==="none")return"Button only";const t=!n.days||n.days.length===7?"every day":Mu.filter(([i])=>n.days.includes(i)).map(([,i])=>i).join(" ");if(n.kind==="time")return`${n.at} · ${t}`;const e=n.offset?` ${n.offset>0?"+":"−"}${Math.abs(n.offset)} min`:"";return`${n.kind==="sunset"?"Sunset":"Sunrise"}${e} · ${t}`}function s3(n,t){const e={};for(const[i,s]of Object.entries(n)){const o=t.lightCfg.get(i),r=o&&kn(o)?o.link.id:null;if(!r)continue;const a=r.split(".")[0];a==="cover"?e[r]=s.on?{state:"open",...s.brightness!=null?{current_position:Math.round(s.brightness*100)}:{}}:{state:"closed"}:a==="light"?e[r]=s.on?{state:"on",...s.brightness!=null?{brightness:Math.round(s.brightness*255)}:{}}:{state:"off"}:e[r]={state:s.on?"on":"off"}}return e}function o3(n){if(!n||n.kind==="none")return null;const t=s=>`${s<0?"-":""}${String(Math.floor(Math.abs(s)/60)).padStart(2,"0")}:${String(Math.abs(s)%60).padStart(2,"0")}:00`,e=n.kind==="time"?{trigger:"time",at:`${n.at}:00`}:{trigger:"sun",event:n.kind,...n.offset?{offset:t(n.offset)}:{}},i=n.days&&n.days.length<7?[{condition:"time",weekday:n.days}]:[];return{triggers:[e],conditions:i}}async function Pp(n,t,{remove:e=!1}={}){const i=$e();if(!i?.callApi||!i.user?.is_admin)return{skipped:!0};const s=`house3d_${n.id}`,o=l=>i.callApi("DELETE",l).catch(()=>{});if(e)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{removed:!0};const r=s3(n.lights,t);if(!Object.keys(r).length)return await o(`config/scene/config/${s}`),await o(`config/automation/config/${s}`),{linked:0};await i.callApi("POST",`config/scene/config/${s}`,{id:s,name:n.name,icon:`mdi:${n.icon==="moon"?"weather-night":"palette"}`,entities:r});const a=o3(n.routine?.when);return a?await i.callApi("POST",`config/automation/config/${s}`,{id:s,alias:`House 3D · ${n.name}`,description:`Made in House 3D: ${pm(n.routine.when)}.`,mode:"single",...a,actions:[{action:"scene.apply",data:{entities:r}}]}):await o(`config/automation/config/${s}`),{linked:Object.keys(r).length,automation:!!a}}async function Dp(){return structuredClone(await Yp()||await Lu())}function r3(n,t,e,{tab:i="scenes"}={}){const s=v("div.rt-body"),o=v("div.sheet-sub","Scenes for buttons · automations that run by themselves"),r=v("div.rt-head-slot"),a=e.sheetHead("Scenes & automations",o,r);a.classList.add("rt-sticky");let l=i;const c=v("div.disp-seg.rt-tabs"),d=()=>c.replaceChildren(...[["scenes","Scenes"],["autos","Automations"]].map(([T,y])=>v(`button.pill${l===T?".on":""}`,{onclick:()=>{l=T,d(),h()}},y))),h=()=>l==="autos"?t3(s,{toast:e.toast,headSlot:r}):p(),u=[a,c,s],f=n.lights.filter(T=>!T.dumb&&!(T.plate&&!kn(T))),g=new Map(n.rooms.map(T=>[T.id,T.name])),_=new Map;for(const T of f)_.has(T.room)||_.set(T.room,[]),_.get(T.room).push(T);function p(){r.replaceChildren();const T=n.scenes;id(s,v("button.pill.primary.rt-new",{onclick:()=>{m(null)}},Et("plus",15),"New scene"),T.length?v("div.rt-list",T.map(y=>v("div.rt-row",v("span.rt-ic",Et(y.icon,18)),v("div.rt-txt",v("b",y.name),v("small",y.routine?pm(y.routine.when):"Button only")),v("button.round",{title:"Run now","aria-label":"Run now",onclick:()=>{t.applyScene(y.id),e.toast(`${y.name} on`)}},Et("play",15)),v("button.round",{title:"Edit","aria-label":"Edit",onclick:()=>m(y)},Et("pencil",15)),v("button.round",{title:"Delete","aria-label":"Delete",onclick:()=>b(y)},Et("trash",15))))):null,v("div.sheet-note",Et("sparkles",16),v("span","Each scene is also a button above the rooms. With a time set, Home Assistant runs it by itself, even with every screen closed.")))}function m(T){const y=T?structuredClone({...T,routine:T.routine||{when:{kind:"none"}}}):{id:null,name:"",icon:"moon",lights:{},routine:{when:{kind:"none"}}},w=y.routine.when;w.days||=Mu.map(([k])=>k),w.at||="22:30",w.offset??=0;const R=v("input.rt-input",{type:"text",placeholder:"Name, e.g. Sleeping mode",value:y.name,oninput:k=>{y.name=k.target.value}}),z=v("div.disp-seg"),S=()=>z.replaceChildren(...e3.map(k=>v(`button.pill.rt-icon${y.icon===k?".on":""}`,{onclick:()=>{y.icon=k,S()}},Et(k,16)))),P=v("div.rt-devices"),F=()=>P.replaceChildren(...[..._].map(([k,x])=>v("div.rt-room",v("div.rt-room-head",v("b",g.get(k)||k),v("button.pill",{onclick:()=>{for(const L of x)y.lights[L.id]={on:!0,...L.capabilities.includes("brightness")?{brightness:1}:{}};F()}},"All on"),v("button.pill",{onclick:()=>{for(const L of x)y.lights[L.id]={on:!1};F()}},"All off"),v("button.pill",{onclick:()=>{for(const L of x)delete y.lights[L.id];F()}},"Not in scene")),x.map(L=>{const C=y.lights[L.id],B=C?C.on?"on":"off":"skip",Y=at=>{at==="skip"?delete y.lights[L.id]:at==="off"?y.lights[L.id]={on:!1}:y.lights[L.id]={on:!0,...L.capabilities.includes("brightness")?{brightness:C?.brightness??1}:{}},F()},K=B==="on"&&L.capabilities.includes("brightness")?Ur({min:5,max:100,step:1,value:Math.round((C.brightness??1)*100),compact:!0,gradient:"linear-gradient(90deg,#3a3320,#ffd27a)",onInput:at=>{y.lights[L.id].brightness=at/100}}).el:null;return v(`div.rt-dev${B!=="skip"?".picked":""}`,{"data-id":L.id},v("div.rt-dev-top",v("span.rt-dev-ic",Et(L.type,15)),v("span.rt-dev-name",L.name,kn(L)?null:v("small"," · not linked")),v("div.rt-seg",[["skip","Not in scene"],["on","On"],["off","Off"]].map(([at,xt])=>v(`button.pill${B===at?".on":""}`,{onclick:()=>Y(at)},xt)))),K)})))),V=v("div.disp-seg"),H=v("div.rt-when"),tt=()=>{V.replaceChildren(...[["none","Button only"],["time","At a time"],["sunset","At sunset"],["sunrise","At sunrise"]].map(([x,L])=>v(`button.pill${w.kind===x?".on":""}`,{onclick:()=>{w.kind=x,tt()}},L)));const k=v("div.disp-seg",Mu.map(([x,L])=>v(`button.pill${w.days.includes(x)?".on":""}`,{onclick:()=>{w.days=w.days.includes(x)?w.days.filter(C=>C!==x):[...w.days,x],w.days.length||(w.days=[x]),tt()}},L)));id(H,w.kind==="time"?v("input.rt-input.rt-time",{type:"time",value:w.at,oninput:x=>{w.at=x.target.value||"22:30"}}):null,w.kind==="sunset"||w.kind==="sunrise"?v("div.disp-seg",n3.map(x=>v(`button.pill${w.offset===x?".on":""}`,{onclick:()=>{w.offset=x,tt()}},x===0?"On time":`${x>0?"+":"−"}${Math.abs(x)} min`))):null,w.kind!=="none"?v("div.field-label",v("span","Days")):null,w.kind!=="none"?k:null)},X=new Set(f.map(k=>k.id)),M=t.on(k=>{if(!P.isConnected){M();return}if(k.type!=="light"||!X.has(k.id))return;const x=f.find(B=>B.id===k.id),L=t.state.lights[k.id];y.lights[k.id]=L.on?{on:!0,...x.capabilities.includes("brightness")&&L.brightness!=null?{brightness:L.brightness}:{}}:{on:!1},F();const C=P.querySelector(`[data-id="${CSS.escape(k.id)}"]`);C&&(C.scrollIntoView({block:"nearest",behavior:"smooth"}),C.classList.add("flash"),setTimeout(()=>C.classList.remove("flash"),900))}),D=v("button.pill.primary",{onclick:()=>E()},Et("check",15),"Save");async function E(){if(!y.name.trim()){e.toast("Give the scene a name"),R.focus();return}if(!Object.keys(y.lights).length){e.toast("Pick at least one light (On or Off)");return}D.disabled=!0;try{const k=await Dp();k.scenes||=[],y.name=y.name.trim(),y.id||=`${i3(y.name)}_${Math.random().toString(36).slice(2,6)}`;const x={id:y.id,name:y.name,icon:y.icon,lights:y.lights,routine:{when:{...w}}};w.kind==="none"&&(x.routine.when={kind:"none"});const L=k.scenes.findIndex(B=>B.id===y.id);L>=0?k.scenes[L]={...k.scenes[L],...x}:k.scenes.push(x);const C=await Pp(x,t);await fd(k),e.toast(C.skipped?"Saved in House 3D (Home Assistant automations need an admin)":C.linked===0?"Saved · none of these lights are linked yet, so Home Assistant has nothing to run":`Saved · Home Assistant scene${C.automation?" and automation":""} ready`),setTimeout(()=>location.reload(),900)}catch(k){D.disabled=!1,e.toast(`Could not save: ${k?.message||k}`)}}id(s,v("div.field-label",v("span","Name")),R,v("div.field-label",v("span","Icon")),z,v("div.field-label",v("span","Lights")),v("div.rt-tip",Et("sparkles",14),v("span","Tap lights in the 3D house to switch them: each one you switch is added here, on or off. “Not in scene” = the scene leaves that light as it is. Save is at the top.")),v("div.disp-seg",v("button.pill",{onclick:()=>{y.lights={};for(const k of f){const x=t.state.lights[k.id];x?.on&&(y.lights[k.id]={on:!0,...k.capabilities.includes("brightness")&&x.brightness!=null?{brightness:x.brightness}:{}})}F(),e.toast(Object.keys(y.lights).length?`${Object.keys(y.lights).length} lights that are on now`:"Nothing is on right now")}},"Use what’s on now"),v("button.pill",{onclick:()=>{for(const k of f)y.lights[k.id]={on:!1};F()}},"Everything off"),v("button.pill",{onclick:()=>{y.lights={},F()}},"Clear")),P,v("div.field-label",v("span","When")),V,H,v("div.rt-actions",v("button.pill",{onclick:()=>p()},"Cancel"),D)),r.replaceChildren(v("button.pill.primary.rt-save-top",{onclick:()=>E()},Et("check",15),"Save")),S(),F(),tt(),R.focus()}async function b(T){if(confirm(`Delete “${T.name}”? Its Home Assistant scene and automation go too.`))try{const y=await Dp();y.scenes=(y.scenes||[]).filter(w=>w.id!==T.id),await Pp(T,t,{remove:!0}),await fd(y),e.toast(`${T.name} deleted`),setTimeout(()=>location.reload(),700)}catch(y){e.toast(`Could not delete: ${y?.message||y}`)}}return d(),h(),{nodes:u,update(){}}}const bu={none:"",good:"Good",fair:"Fair",poor:"Poor",bad:"Bad"},to=(n,t)=>Number.isFinite(t?.value)?t.value:n.link?.id?null:t?.on?1480:620,wu=n=>`${Math.round(n).toLocaleString("en-US")} ppm`,sd={cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto"},a3={auto:"Auto",low:"Low",medium:"Medium",high:"High",turbo:"Turbo"},l3={swing:"Swing",l1:"L1",l2:"L2",l3:"L3",l4:"L4",l5:"L5",off:"Off"},Ip=["#ff5a4f","#ff9a3c","#ffd84a","#5fe08a","#42d6e8","#4f8dff","#8b5cff","#ff5fc4"],c3="linear-gradient(90deg, #2f7df6 0%, #58b4f5 34%, #f3e2c0 62%, #f6a54a 82%, #f0762c 100%)",Np="linear-gradient(90deg, #4a4f5e 0%, #b9a98c 45%, #ffe2b0 100%)",d3="linear-gradient(90deg, #ff9438 0%, #ffbd7a 30%, #ffe2c2 62%, #dfe9ff 100%)",Cr=new Zt("#17274f"),u3=["curtain","shutter","slidingGate","car","evCharger","bike"],h3=n=>!n.device&&!n.plate&&!u3.includes(n.type),eo=new Zt,od=n=>`#${n.getHexString()}`;function ol(n,t){if(n.type==="bike"||n.type==="car")return t.on?"Charging":"Not charging";if(n.type==="evCharger")return t.on?"Charging":"Idle";if(n.cover)return t.on?n.capabilities.includes("brightness")?`Open ${Math.round(t.brightness*100)}%`:"Open":"Closed";if(n.type==="leak")return t.on?"Water detected":"Dry";if(n.type==="gas")return t.on?"Gas detected":"Clear";if(n.type==="co2"){const e=to(n,t);return e!=null?`${wu(e)} · ${bu[na(e)]} air`:"No reading"}if(n.type==="valve")return t.on?"Open":"Closed";if(n.type==="siren")return t.on?"Sounding":"Silent";if(!t.on)return"Off";if(n.type==="ceilingFan"){const e=n.hasLight!==!1&&n.lightString!=="off",i=n.fanString!=="off";return e&&i?"On · light and fan":e?"On · light only":i?"On · fan only":"On · strings off"}return n.capabilities.includes("brightness")?`${Math.round(t.brightness*100)}%`:"On"}function f3(n,t){const e=ni((n-t.min)/(t.max-t.min),0,1);return eo.set("#1c4fc0").lerp(new Zt("#8a3d12"),e).clone()}function p3(n,t,e,{onFocus:i,onMenu:s,onSunMode:o=null}){Cr.set(vu().mood);const{state:r}=e,a={room:"all",sheet:null,level:t.levels[0].id};let l=null;const c=new Map(t.rooms.map(I=>[I.id,I.name])),d=t.lights.filter(I=>!I.plate&&!I.dumb&&!I.device);let h=new Map,u=new Map;const f=[];function g(I,q){const dt=I.members.filter(St=>e.lightCfg.get(St)?.critical);if(!dt.length){m.toggle(I,q);return}for(const St of I.members)dt.includes(St)||e.setLight(St,{on:q});rt(`${I.name}: left ${dt.map(St=>e.lightCfg.get(St).name).join(", ")} as it is (critical)`)}let _=0;const p=I=>(I?.link?.id||"").startsWith("media_player.");let m=null,b=new Map;const T=new Map(t.rooms.map(I=>[I.id,I.level])),y=t.levels.length>1,w=v("canvas",{tabindex:-1}),R=v("div.tooltip"),z=v("div.home-sub"),S=v("button.round.power",{title:"Everything on / off","aria-label":"Toggle everything",onclick:Ge},Et("power",21,2.2)),P=v("button.round",{title:"Edit the plan and its devices","aria-label":"Edit the plan and its devices",onclick:()=>s(P)},Et("settings",17)),F=v("button.round",{title:"Scan a room with photos","aria-label":"Scan a room with photos",onclick:()=>s(F,"scan")},Et("camera",17)),V=v("button.round",{title:"Full screen on this device","aria-label":"Full screen",onclick:()=>s(V,"kiosk")},Et(dh()?"minimize":"maximize",17));let H=null,tt=null;const X=v("button.round",{title:"Energy","aria-label":"Energy",onclick:()=>{tt?.open()}},Et("zap",17)),M=v("button.round",{title:"Network map","aria-label":"Network map",hidden:!t.network,onclick:()=>{H?.open()}},Et("network",17)),D=v("button.round",{title:"Scenes & automations","aria-label":"Scenes and automations",onclick:()=>Ln({kind:"routines",tab:"autos"})},Et("wand",17)),E={auto:["uplight","Light: follows the real sun (tap for day)"],day:["sun","Light: day (tap for night)"],night:["moon","Light: night (tap for automatic)"]},k=v("button.round.sun-mode",{"aria-label":"Day or night",onclick:()=>o?.()});function x(I){const[q,dt]=E[I]||E.auto;k.title=dt,k.dataset.mode=I,k.replaceChildren(Et(q,17))}x("auto");const L=v("div.alarms",{hidden:!0,role:"alert"});let C="";const B=I=>c.get(I.room)||"";function Y(I,q){const dt=t.lights.filter(lt=>lt.type==="valve"&&lt.medium==="gas"==(q==="gas")),St=dt.filter(lt=>lt.room===I.room);return St.length?St:dt}let K=!1;function at(){const I=t.lights.some(q=>q.type==="siren"&&r.lights[q.id]?.on);I||(K=!1),I&&!K?(NE(),IE()&&!at.told&&(at.told=!0,rt("The siren is sounding · tap the screen to hear it here"))):(UE(),at.told=!1)}const xt="house3d.valveClosedAt",W="house3d.valveSnooze",Q=I=>{try{return JSON.parse(localStorage.getItem(I)||"{}")}catch{return{}}},Tt=(I,q)=>{try{localStorage.setItem(I,JSON.stringify(q))}catch{}};function Pt(I){const q=Q(xt),dt=Q(W),St=Date.now(),lt=[];for(const gt of t.lights.filter(Mt=>Mt.type==="valve")){if(r.lights[gt.id]?.on){delete q[gt.id],delete dt[gt.id];continue}const Mt=kn(gt)&&cn(gt.link.id)?.last_changed;q[gt.id]||=Mt?new Date(Mt).getTime():St;const ft=gt.medium==="gas"?"gas":"water";I.some(Rt=>Rt.type===(ft==="gas"?"gas":"leak"))||(dt[gt.id]||0)>St||lt.push({v:gt,medium:ft,since:q[gt.id]})}return Tt(xt,q),Tt(W,dt),lt}const ct=I=>{const q=Math.round((Date.now()-I)/6e4),dt=new Date(I).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});return q<1?"just now":q<60?`${q} min ago (${dt})`:q<1440?`${Math.floor(q/60)} h ${q%60} min ago (${dt})`:`${Math.floor(q/1440)} days ago`};setInterval(()=>{document.querySelector(".al-valve")&&(C="",zt())},6e4);function zt(){at();const I=[];for(const lt of t.lights){if(!lt.safety||lt.type==="valve")continue;const gt=r.lights[lt.id];gt?.on&&(lt.type==="co2"&&(to(lt,gt)??0)<B0||I.push(lt))}const q=Pt(I),dt=I.map(lt=>lt.id).join("|")+"#"+t.lights.filter(lt=>lt.type==="valve").map(lt=>r.lights[lt.id].on?1:0).join("")+"#"+I.map(lt=>Math.round(to(lt,r.lights[lt.id])||0)).join(",")+"#"+q.map(lt=>lt.v.id).join("|");if(dt===C)return;I.some(lt=>!C.split("#")[0].split("|").includes(lt.id)),C=dt,L.hidden=!I.length&&!q.length,document.documentElement.classList.toggle("alarming",I.length>0);const St=(lt,gt)=>{const Mt=Y(lt,gt);if(!Mt.length)return v("span.al-note",`No ${gt} valve on the plan`);const ft=Mt.filter(Rt=>r.lights[Rt.id].on);return ft.length?v("button.al-act",{onclick:()=>{for(const Rt of ft)e.setLight(Rt.id,{on:!1}),l?.highlight(Rt.id,4)}},Et("valve",15,2.2),`Close ${gt} valve`):v("span.al-done",Et("ok",14,2.4),`${gt==="gas"?"Gas":"Water"} valve closed`)};L.replaceChildren(...I.map(lt=>{const gt=r.lights[lt.id],Mt=kn(lt)?"":" (test)",[ft,Rt,Dt]=lt.type==="leak"?["leak",`Water leak · ${B(lt)}${Mt}`,St(lt,"water")]:lt.type==="gas"?["gas",`Gas leak · ${B(lt)}${Mt}`,St(lt,"gas")]:lt.type==="co2"?["co2",`CO₂ ${wu(to(lt,gt))} · ${bu[na(to(lt,gt))]} air · ${B(lt)}${Mt}`,v("span.al-note","Open a window")]:["siren",`${lt.name} sounding${Mt}`,v("span.al-acts",v("button.al-act.ghost",{title:"Silence it on this device only",onclick:()=>{K=!K,at(),C="",zt()}},Et(K?"volume":"muted",15,2.2),K?"Sound here":"Mute here"),v("button.al-act",{onclick:()=>{e.setLight(lt.id,{on:!1})}},"Stop"))];return v(`div.al-item.al-${lt.type}`,v("button.al-what",{onclick:()=>{$t(lt.room),l?.highlight(lt.id,5)}},v("span.al-icon",Et(ft,17,2.2)),v("b",Rt)),Dt)}),...q.map(({v:lt,medium:gt,since:Mt})=>v(`div.al-item.al-valve.${gt}`,v("button.al-what",{onclick:()=>{$t(lt.room),l?.highlight(lt.id,5)}},v("span.al-icon",Et("valve",17,2.2)),v("span.al-txt",v("b",`${lt.name} is closed`),v("small",`Closed ${ct(Mt)} · is the ${gt==="gas"?"gas leak":"leak"} fixed?`))),v("span.al-acts",v("button.al-act.ghost",{title:"Ask again in 2 hours",onclick:()=>{const ft=Q(W);ft[lt.id]=Date.now()+2*36e5,Tt(W,ft),C="",zt(),rt("Asking again in 2 hours")}},"Not yet"),v("button.al-act",{onclick:()=>{e.setLight(lt.id,{on:!0}),l?.highlight(lt.id,4),rt(`Opening ${lt.name}`)}},"Fixed · open it")))))}const ie=v("div.weather",{hidden:!0}),fe={"clear-night":"moon",sunny:"sun",partlycloudy:"wxCloudSun",cloudy:"wxCloud",fog:"wxFog",rainy:"wxRain",pouring:"wxRain",lightning:"wxStorm","lightning-rainy":"wxStorm",snowy:"wxSnow","snowy-rainy":"wxSnow",hail:"wxHail",windy:"wind","windy-variant":"wind",exceptional:"alert"},Me={"clear-night":"Clear",sunny:"Sunny",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",snowy:"Snow","snowy-rainy":"Sleet",hail:"Hail",windy:"Windy","windy-variant":"Windy",exceptional:"Warning"},Oe=["N","NE","E","SE","S","SW","W","NW"],Ee=(I,q=0)=>Number.isFinite(Number(I))?Number(I).toFixed(q):null;function We(I){if(!I||t.showWeather===!1){ie.hidden=!0;return}ie.hidden=!1;const q=Ee(I.temperature),dt=Ee(I.windSpeed),St=Number.isFinite(Number(I.windBearing))?Oe[Math.round(Number(I.windBearing)/45)%8]:"",lt=Et("wxArrow",12,2.2);St&&(lt.style.transform=`rotate(${(Number(I.windBearing)+180)%360}deg)`);const gt=(t.city||I.city||"").trim(),Mt=[gt?v("span.wx-city",{title:"City"},Et("pin",13),gt):null,v("span.wx-now",Et(fe[I.condition]||"wxCloud",17),v("b",q!=null?`${q}°`:"–"),v("span.wx-cond",Me[I.condition]||I.condition)),dt!=null?v("span.wx-item",{title:"Wind"},Et("wind",14),`${dt} ${I.windUnit}`,St?v("span.wx-dir",lt,St):null):null,Ee(I.humidity)!=null?v("span.wx-item",{title:"Humidity"},Et("dry",14),`${Ee(I.humidity)}%`):null].filter(Boolean);ie.replaceChildren(...Mt),ie.classList.toggle("stale",!!I.stale),ie.title=I.stale?`Weather service not answering. Last reading ${new Date(I.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:I.name?`Weather: ${I.name}`:"Weather"}const un=v("button.round",{title:"Display: layout, graphics, refresh","aria-label":"Display settings",onclick:()=>s(un,"layout")},Et("split",17)),fn=v("button.ai-badge",{hidden:!0,title:"An AI assistant has access — click to manage","aria-label":"AI access",onclick:()=>s(fn,"agent")},Et("sparkles",13,2.2),v("span","AI")),Ce=v("div.scenes"),Qe=v("div.groups");Qe.style.display="none";const it=v("div.rooms"),pn=v("span.title"),ke=v("div.grid"),G=v("section.panel",Ce,Qe,it,v("div.list-head",pn,v("button.pill",{onclick:()=>Ye(!0)},"All on"),v("button.pill",{onclick:()=>Ye(!1)},"All off")),v("div.devices",ke));t.hideRoomList&&G.classList.add("no-list");const A=v("section.sheet.hidden");A.inert=!0;const ot=v("div.panel-toast");function rt(I,q=null){ot.replaceChildren(...q?[v("span.toast-ai",Et("sparkles",13,2.2),q),v("span",I)]:[I]),ot.classList.toggle("ai",!!q),ot.classList.add("show"),clearTimeout(ot.timer),ot.timer=setTimeout(()=>ot.classList.remove("show"),3200)}const _t=v("div.confirm.hidden"),Ct=v("div.ring.hidden"),Ut=new Map,yt=v("div.floors",{role:"group","aria-label":"Floors",hidden:!y},t.levels.map(I=>{const q=v("span.count.zero","0"),dt=v("button.floor",{"aria-label":I.name,onclick:()=>{wt(I.id)}},v("span",I.name),q);return Ut.set(I.id,{b:dt,count:q}),dt})),bt=v("button.view-reset",{title:"Reset view","aria-label":"Reset view",onclick:()=>{l?.resetView()}},Et("fit",15,2)),kt=v("div.card-clip",v("div.stage",w,yt,bt),v("div.tint"),v("header.top",v("div.home",v("button.home-badge",{title:"Whole house","aria-label":"Whole house",onclick:()=>Bt()},Et("home",17)),v("div",v("div.home-name",t.name),z)),fn,V,un,F,k,X,M,D,P,S),v("img.brand-logo",{src:"media/acs-logo.png",alt:"Advanced Control Systems",draggable:!1}),ie,L,R,G,A,ot,_t,Ct),Xt=v("div.card.booting",v("div.notch"),kt);n.replaceChildren(Xt),H=t.network?xE(kt,t):null,tt=PE(kt,t);const Gt=new Map;for(const I of t.scenes){const q=v("button.scene",{onclick:()=>{e.applyScene(I.id)}},Et(I.icon,19),I.name);Gt.set(I.id,q),Ce.append(q)}Ce.append(v("button.scene.scene-add",{title:"New scene or automation",onclick:()=>{Ln({kind:"routines"})}},Et("plus",19),"New"));const It="house3d:room",ce=120*1e3,ue=()=>{try{return localStorage.getItem(It)||null}catch{return null}},ge=I=>{try{I?localStorage.setItem(It,I):localStorage.removeItem(It)}catch{}};let nt=Date.now();for(const I of["pointerdown","keydown","wheel"])n.addEventListener(I,()=>{nt=Date.now()},{capture:!0,passive:!0});function Bt(){a.sheet&&Ei(),a.room!=="all"&&$t("all"),l?.resetView()}function vt(){const I=ue();I&&Nt.has(I)&&a.room!==I&&$t(I)}setInterval(()=>{!a.sheet&&ue()&&Date.now()-nt>ce&&vt()},15e3);const Nt=new Map;for(const I of[{id:"all",name:"All"},...t.rooms.filter(q=>!q.hidden&&q.active!==!1)]){const q=v("span.count.zero","0"),dt=v("button.room",{onclick:()=>{$t(I.id)}},I.name,q);Nt.set(I.id,{b:dt,count:q}),it.append(dt)}function $t(I){I!=="all"&&!Nt.has(I)||(a.room===I&&(I="all"),a.room=I,pi(),ve(),Nt.get(I).b.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),i(I==="all"?null:{kind:"room",id:I}))}function wt(I){a.room!=="all"&&T.get(a.room)!==I&&(a.room="all",pi()),l?.setLevel(I),oe(I)}function oe(I){a.level!==I&&(a.level=I,y&&a.room==="all"&&pi(),ve())}function re(I){return a.room==="all"||I.room===a.room}function Ye(I){if(a.room==="all"){e.setAllLights(I);return}for(const q of d)q.room===a.room&&!q.critical&&e.setLight(q.id,{on:I})}function Ge(){if(d.some(q=>r.lights[q.id].on)||Object.values(r.acs).some(q=>q.on)){e.setAllLights(!1);for(const q of Object.keys(r.acs))e.acCfg.get(q).critical||e.setAC(q,{on:!1})}else e.setAllLights(!0)}const bn=new Map;function Rn(I){const q=I.capabilities.includes("brightness"),dt=()=>I.capabilities.length>0||p(I)||h.has(I.id),St=v("div.tile-sub"),lt=ri?null:v("button.tile-more",{"aria-label":`${I.name} settings`,onclick:Rt=>{Rt.stopPropagation(),Ln({kind:"light",id:I.id})}},Et("sliders",15)),gt=v(`div.tile${q?".dimmable":""}`,{role:"button",tabindex:0,"aria-label":I.name},v("div.bubble",Et(I.plate||I.device||I.capabilities.length?I.type:"plug",19)),v("div.tile-text",v("div.tile-name",I.name),St),I.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,lt,v("div.tile-level"));let Mt=null;gt.addEventListener("pointerdown",Rt=>{if(Rt.target.closest(".tile-more")||Rt.button!==0)return;gt.setPointerCapture(Rt.pointerId);const Dt=r.lights[I.id];Mt={x:Rt.clientX,y:Rt.clientY,start:Dt.on?Dt.brightness:0,moved:!1,step:null},gt.classList.add("pressed"),ri&&dt()&&(Mt.hold=setTimeout(()=>{!Mt||Mt.moved||(Mt=null,gt.classList.remove("pressed"),Ln({kind:"light",id:I.id}))},420))}),gt.addEventListener("pointermove",Rt=>{if(!Mt)return;const Dt=Rt.clientX-Mt.x;if(Math.hypot(Dt,Rt.clientY-Mt.y)>8&&clearTimeout(Mt.hold),!Mt.moved&&q&&Math.abs(Dt)>6&&Math.abs(Dt)>Math.abs(Rt.clientY-Mt.y)&&(Mt.moved=!0,gt.classList.add("dragging")),Mt.moved){const Jt=ni(Mt.start+Dt/gt.clientWidth,0,1),Vt=Math.round(Jt*20);Vt!==Mt.step&&(Mt.step,Mt.step=Vt),e.setLight(I.id,Jt<.04?{on:!1}:{on:!0,brightness:Jt})}});const ft=Rt=>{if(!Mt)return;const Dt=!Mt.moved&&Rt.type==="pointerup";clearTimeout(Mt.hold),Mt=null,gt.classList.remove("pressed","dragging"),Dt&&Xi(I.id)};return gt.addEventListener("pointerup",ft),gt.addEventListener("pointercancel",ft),gt.addEventListener("keydown",Rt=>{(Rt.key===" "||Rt.key==="Enter")&&(Rt.preventDefault(),Xi(I.id))}),{el:gt,cfg:I,kind:"light",update(){const Rt=r.lights[I.id];gt.classList.toggle("on",Rt.on),gt.style.setProperty("--c",od(gl(Rt,eo))),gt.style.setProperty("--level",Rt.on?String(Rt.brightness):"0");const Dt=u.get(I.id),Jt=Dt?`${ol(I,Rt)} · off in ${k0(Dt.left)}`:ol(I,Rt);St.textContent=a.room==="all"&&!ri?`${Jt} · ${c.get(I.room)}`:Jt,gt.classList.toggle("timing",!!Dt),lt&&(lt.hidden=!dt())}}}function go(I){const q=v("div.tile-sub"),dt=v("div.value"),St=v("div.bubble"),lt=ft=>Rt=>{Rt.stopPropagation();const Dt=r.acs[I.id];e.setAC(I.id,{on:!0,target:Dt.target+ft})},gt=v("div.tile.ac",{role:"button",tabindex:0,"aria-label":I.name,onclick:()=>Ln({kind:"ac",id:I.id})},St,v("div.tile-text",v("div.tile-name",I.name),q),I.critical?v("span.tile-lock",{title:"Critical: All on/off, scenes and groups leave it alone","aria-label":"Critical"},Et("lock",14,2.2)):null,v("div.stepper",v("button",{"aria-label":"Cooler",onclick:lt(-1)},Et("minus",15,2.2)),dt,v("button",{"aria-label":"Warmer",onclick:lt(1)},Et("plus",15,2.2))),v("button.mini-power",{"aria-label":`${I.name} power`,onclick:ft=>{ft.stopPropagation();const Rt=!r.acs[I.id].on;fi(I,Rt,()=>{e.setAC(I.id,{on:Rt})})}},Et("power",16,2.2)));gt.addEventListener("keydown",ft=>{ft.key==="Enter"&&Ln({kind:"ac",id:I.id})});let Mt=null;return{el:gt,cfg:I,kind:"ac",update(){const ft=r.acs[I.id];gt.classList.toggle("on",ft.on),gt.classList.toggle("idle",ft.on&&ft.idle),gt.style.setProperty("--c",ei[ft.mode]),Mt!==ft.mode&&(St.replaceChildren(Et(I.type==="thermostat"?"thermo":ft.mode,19)),Mt=ft.mode),dt.textContent=`${ft.target}°`,q.textContent=`${ft.on?ft.idle?"Idle":sd[ft.mode]:"Off"} · Room ${ft.roomTemp.toFixed(ri?0:1)}°`}}}for(const I of t.acs)bn.set(I.id,go(I));const Di=new Set(t.lights.filter(I=>kn(I)).map(I=>I.id)),Ts=new Set(t.lights.filter(I=>I.plate).map(I=>I.id)),Wi=I=>I.plate?Di.has(I.id):I.dumb?Di.has(I.poweredBy)&&Ts.has(I.poweredBy):!0;for(const I of t.lights)Wi(I)&&bn.set(I.id,Rn(I));function Hs(I){if(l?.highlight(I.id,3),kn(I)&&!String(I.link.id).startsWith("input_boolean.")){rt(`${I.name}: ${ol(I,r.lights[I.id])}`);return}e.toggleLight(I.id);const q=r.lights[I.id];I.type==="co2"?rt(`Test: CO₂ ${wu(to(I,q))} · ${bu[na(to(I,q))]} air (not linked to a sensor yet)`):rt(q.on?`Test: ${I.name} alarm (not linked to a sensor yet)`:`Test over: ${I.name}`)}function Xi(I){const q=e.lightCfg.get(I);if(Kp.includes(q.type)){Hs(q);return}fi(q,!r.lights[I].on,()=>{l?.lights.get(I)?.bump(),e.toggleLight(I)})}const ui=I=>["tv","soundbar"].includes(I?.type)||(I?.link?.id||"").startsWith("media_player."),hi=(I,q)=>I?.confirm===!0||ui(I)&&I?.confirm!==!1||!q&&I?.confirmOff===!0||["valve","siren"].includes(I?.type);function fi(I,q,dt){if(!hi(I,q)){dt();return}const St=()=>{_t.classList.add("hidden"),_t.replaceChildren()},[lt,gt]=I.type==="valve"?[`${q?"Open":"Close"} ${I.name}?`,q?"Open":"Close"]:I.type==="siren"?[q?`Sound ${I.name}?`:`Stop ${I.name}?`,q?"Sound siren":"Stop"]:[`Turn ${I.name} ${q?"on":"off"}?`,q?"Turn on":"Turn off"];_t.replaceChildren(v("div.confirm-box",v("div.confirm-title",lt),v("div.confirm-actions",v("button.pill",{onclick:St},"Cancel"),v(`button.pill.primary${I.type==="siren"&&q?".danger":""}`,{onclick:()=>{St(),dt()}},gt)))),_t.classList.remove("hidden"),_t.onclick=Mt=>{Mt.target===_t&&St()}}function pi(){const I=[];let q=0;const dt=lt=>{lt.el.style.setProperty("--i",q++),I.push(lt.el)},St=[...t.levels].sort((lt,gt)=>(gt.id===a.level)-(lt.id===a.level));for(const lt of St){const gt=I.length;for(const Mt of t.rooms){if(Mt.level!==lt.id||a.room!=="all"&&Mt.id!==a.room)continue;const ft=[...bn.values()].filter(Rt=>Rt.cfg.room===Mt.id);ft.length&&(a.room==="all"&&I.push(v("div.group-label",Mt.name)),ft.filter(Rt=>Rt.kind==="ac").forEach(dt),ft.filter(Rt=>Rt.kind==="light").forEach(dt))}y&&a.room==="all"&&I.length>gt&&I.splice(gt,0,v("div.level-label",lt.name))}I.length?ri&&t.lights.some(lt=>lt.capabilities.length&&re(lt))&&I.push(v("div.grid-hint","Touch and hold a light for brightness and colour")):I.push(v("div.group-label","No devices in this room yet")),ke.replaceChildren(...I),ke.parentElement.scrollTop=0}let mi=null;function Ln(I){a.sheet=I,I.kind==="group"&&m?.show(b.get(I.id),!0),mi=I.kind==="routines"?r3(t,e,{sheetHead:gi,toast:rt,close:Ei},{tab:I.tab||"scenes"}):I.kind==="display"?cr():I.kind==="ac"?Gs(I.id):I.kind==="group"?ht(I.id):p(e.lightCfg.get(I.id))?ut(I.id):te(I.id),clearInterval(_),mi.live&&(_=setInterval(()=>mi?.update(),1e3)),A.replaceChildren(...mi.nodes),G.classList.add("hidden"),A.classList.remove("hidden"),document.documentElement.classList.add("sheet-open"),G.inert=!0,A.inert=!1,Xt.classList.add("detail"),Wt(),I.kind!=="display"&&I.kind!=="routines"&&i(I.kind==="ac"?I:{kind:"room",id:e.lightCfg.get(I.kind==="group"?b.get(I.id).members[0]:I.id).room}),ve()}function Ei(){return a.sheet?(clearInterval(_),a.sheet.kind==="group"&&m?.show(b.get(a.sheet.id),!1),a.sheet=null,mi=null,A.classList.add("hidden"),document.documentElement.classList.remove("sheet-open"),G.classList.remove("hidden"),G.inert=!1,A.inert=!0,Xt.classList.remove("detail"),i(a.room==="all"?null:{kind:"room",id:a.room}),ve(),!0):!1}function gi(I,q,dt){return v("div.sheet-head",v("button.round",{"aria-label":"Back",onclick:Ei},Et("back",19,2.2)),v("div.sheet-title",v("div.sheet-name",I),q),dt)}function As(I){const q=v("span.num"),dt=v("div.big",q,v("small",I));let St=null;return{el:dt,set(lt,gt){dt.classList.toggle("off",gt),lt!==St&&(St!==null&&(q.classList.remove("tick-up","tick-down"),q.offsetWidth,q.classList.add(lt>St?"tick-up":"tick-down")),q.textContent=lt,St=lt)}}}function Gs(I){const q=e.acCfg.get(I),dt=()=>r.acs[I],St=jt=>e.setAC(I,jt),lt=e.acCfg.get(I),gt=v("div.sheet-sub"),Mt=v("button.round.power",{"aria-label":"Power",onclick:()=>{const jt=!dt().on;fi(lt,jt,()=>{St({on:jt})})}},Et("power",21,2.2)),ft=As("°C"),Rt=v("button.toggle-chip",{onclick:()=>{St({eco:!dt().eco})}},Et("leaf",17),"Eco Mode",v("span.switch")),Dt=Ur({min:q.min,max:q.max,value:dt().target,gradient:c3,labels:[`${q.min}°`,`${q.max}°`],onInput:jt=>St({on:!0,target:jt})}),Jt=()=>e.acFeatures(I),Vt=(jt,je,Fe,rn,pe)=>{const Ke=v("div.option-value");let Be=v("span");const Yt=v("button.option",{onclick:()=>{Yt.classList.add("open"),Ub(kt,Yt,rn().map(xe=>({label:Fe[xe],selected:dt()[jt]===xe,icon:dt()[jt]===xe?Et("check",16,2.4):null,action:()=>{St(jt==="mode"?{on:!0,mode:xe}:{[jt]:xe})}})),{onClose:()=>Yt.classList.remove("open")})}},Be,v("span.corner",Et("down",15,2.2)),v("div.option-label",je),Ke);let Le=null;return{el:Yt,update(){Ke.textContent=Fe[dt()[jt]];const xe=pe||dt().mode;if(Le!==xe){const an=Et(xe,24,1.6);Be.replaceWith(an),Be=an,Le=xe}}}},ae=Vt("mode","Mode",sd,()=>Jt().modes,null),De=Vt("fan",ri?"Fan":"Fan speed",a3,()=>Jt().fans,"fan"),me=Vt("swing","Airflow",l3,()=>ig,"wind"),Ae=v("div.option-value"),qe=v("button.option",{onclick:()=>{St({sleep:!dt().sleep})}},Et("moon",24,1.6),v("span.corner.dot"),v("div.option-label","Sleep"),Ae),we=v("div.options",ae.el,De.el,qe,me.el);return{nodes:[gi(q.name,gt,Mt),v("div.readout",ft.el,Rt),v("div.slider-row",v("button.round",{"aria-label":"Cooler",onclick:()=>{St({on:!0,target:dt().target-1})}},Et("minus",18,2.2)),Dt.el,v("button.round",{"aria-label":"Warmer",onclick:()=>{St({on:!0,target:dt().target+1})}},Et("plus",18,2.2))),we],update(){const jt=dt(),je=Jt(),Fe=[[ae.el,je.modes.length>0],[De.el,je.fans.length>0],[qe,je.sleep],[me.el,je.swing]];for(const[rn,pe]of Fe)rn.hidden=!pe;Rt.hidden=!je.eco,we.style.gridTemplateColumns=`repeat(${Fe.filter(([,rn])=>rn).length||1}, 1fr)`,Mt.classList.toggle("on",jt.on),gt.replaceChildren(Et("thermo",14),"Room ",v("b",`${jt.roomTemp.toFixed(1)}°C`),v("span.live",{style:{background:jt.on?ei[jt.mode]:"rgba(255,255,255,.25)",boxShadow:jt.on&&!jt.idle?`0 0 8px ${ei[jt.mode]}`:"none"}})),ft.set(jt.target,!jt.on),Dt.set(jt.target),Rt.classList.toggle("on",jt.eco),ae.update(),De.update(),me.update(),qe.classList.toggle("active",jt.sleep),Ae.textContent=jt.sleep?"On":"Off"}}}function cr(){const I=v("div.sheet-sub"),q=()=>l?l.graphics:Mi();let dt=null;const St=Yt=>{hu(Yt),Rl(),l?.setGraphics(Yt)&&rt("This one takes effect after a refresh (button below)"),Be.update()},lt=(Yt,Le,xe)=>{const an=v("div.disp-seg");return{el:an,draw:()=>an.replaceChildren(...Yt.map(([Ve,Ze])=>v(`button.pill${Le()===Ve?".on":""}`,{onclick:()=>{xe(Ve)}},Ze)))}},gt=(()=>{const Yt=v("button.disp-toggle",{onclick:()=>{St({maxFps:(q().maxFps||0)>0?0:60})}},v("span.disp-knob"),v("span",v("b","Lock to 60 fps"),v("small","draws at most 60 times a second, even on 90 / 120 Hz screens: smoother and cooler")));return{el:Yt,draw:()=>Yt.classList.toggle("on",(q().maxFps||0)>0)}})(),Mt=(Yt,Le,xe)=>{const an=v("button.disp-toggle",{onclick:()=>{St({[Yt]:!q()[Yt]})}},v("span.disp-knob"),v("span",v("b",Le),xe?v("small",xe):null));return{el:an,draw:()=>an.classList.toggle("on",!!q()[Yt])}},ft=(()=>{const Yt=v("div.theme-row");return{el:Yt,draw:()=>Yt.replaceChildren(v(`button.theme-pick.theme-home${gu()?"":".on"}`,{onclick:()=>{Ep(null),Be.update()}},v("span.theme-sw",v("i",{style:{background:"linear-gradient(135deg,#555,#222)"}})),v("span","Home default")),...Object.entries(fo).map(([xe,an])=>v(`button.theme-pick${gu()===xe?".on":""}`,{onclick:()=>{Ep(xe),Be.update()}},v("span.theme-sw",...an.swatch.map(qi=>v("i",{style:{background:qi}}))),v("span",an.name))))}})(),Rt=lt([[null,"Automatic"],["split","Side by side"],["stack","Stacked"]],q0,Yt=>{Eb(Yt),Be.update()}),Dt=lt([[null,"Whole home"],...[...Nt.keys()].filter(Yt=>Yt!=="all").map(Yt=>[Yt,c.get(Yt)])],ue,Yt=>{ge(Yt),Yt&&vt(),Be.update()}),Jt=lt([["low","Low power"],["full","Full"],["device","Device default"]],()=>Z0()?Object.entries(uu).find(([,Yt])=>Object.entries(Yt).every(([Le,xe])=>Mi()[Le]===xe))?.[0]||null:"device",Yt=>{const Le=Yt==="device"?Ab():hu(uu[Yt]);Rl(),l?.setGraphics({...Le})&&rt("This one takes effect after a refresh (button below)"),Be.update()}),Vt=lt([[.75,"0.75×"],[1,"1×"],[1.5,"1.5×"],[2,"2×"]],()=>Mi().pixelRatio,Yt=>St({pixelRatio:Yt})),ae=lt([[1,"1×"],[1.25,"1.25×"],[1.5,"1.5×"],[null,"Same"]],()=>Mi().motionPixelRatio>0?Mi().motionPixelRatio:null,Yt=>St({motionPixelRatio:Yt})),De=lt([[0,"Instant"],[150,"150 ms"],[300,"300 ms"]],()=>Mi().sharpFade??0,Yt=>St({sharpFade:Yt})),me=lt([[512,"Low"],[1024,"Medium"],[2048,"High"]],()=>Mi().sunDetail,Yt=>St({sunDetail:Yt})),Ae=lt([[0,"0"],[1,"1"],[2,"2"],[4,"4"],[8,"8"]],()=>Mi().lampShadowCap,Yt=>St({lampShadowCap:Yt})),qe=lt([[0,"Off"],[4,"4×"]],()=>Mi().glowSamples,Yt=>St({glowSamples:Yt})),we=[gt,Mt("batch","Merge static parts","walls, furniture and fixtures in a few draw calls; after a refresh"),Mt("lightBudget","Light budget","lamps that are off leave the shaders; lamp shadows go to lamps that are on"),Mt("lightCull","Light culling","lamps that are off and the sun at night cost nothing; same picture; after a refresh"),Mt("fastShaders","Fast lamp shadows","one shadow sample per lamp instead of five; after a refresh"),Mt("glowLite","Lean glow","a quarter-resolution bloom instead of the full one")],jt=[Mt("glow","Glow","bloom around lit lamps"),Mt("lampShadows","Lamp shadows","the costliest: each lamp re-checks shadows every frame"),Mt("sunShadows","Sun shadows"),Mt("windowLight","Window light","soft daylight beams"),Mt("antialias","Smooth edges","MSAA; after a refresh"),Mt("flatUI","Flat controls","no blur or shadows on the buttons over the 3D view; much faster on old tablets")],je=v("span.disp-fps","—"),Fe=v("p.timer-note.disp-note.disp-fault"),rn=v("button.pill",{onclick:async()=>{l&&(rn.disabled=!0,je.textContent="measuring for 4 s…",dt=l.bench?await l.bench(4):{fps:await l.measure(3)},rn.disabled=!1,Be.update())}},Et("activity",14),"Benchmark"),pe=v("button.pill.primary.disp-refresh",{onclick:()=>{try{window.parent.location.reload()}catch{location.reload()}}},Et("rotate",14),"Refresh dashboard (load updates)"),Be={nodes:[gi("Display",I,null),v("div.field-label",v("span","Theme")),ft.el,v("div.field-label",v("span","Layout")),Rt.el,v("div.field-label",v("span","Room on this device")),Dt.el,v("p.timer-note.disp-note","The controls open on it and come back to it after 2 minutes without a touch."),v("div.field-label",v("span","Graphics on this device")),Jt.el,v("div.field-label",v("span","Resolution when still (pixels per screen point)")),Vt.el,v("div.field-label",v("span","Resolution while moving")),ae.el,v("div.field-label",v("span","Sharpen after moving")),De.el,v("div.disp-toggles",jt.map(Yt=>Yt.el)),v("div.field-label",v("span","Sun shadow detail")),me.el,v("div.field-label",v("span","Performance")),v("div.disp-toggles",we.map(Yt=>Yt.el)),v("div.field-label",v("span","Lamps casting shadows, at most")),Ae.el,v("div.field-label",v("span","Glow smoothing (MSAA; costly on old tablets)")),qe.el,v("div.disp-row",rn,je),Fe,pe,v("div.sheet-note","Stored on this device only. Refresh reloads Home Assistant and House 3D, so a new version shows without clearing the app cache.")],update(){const Yt=q();ft.draw(),Rt.draw(),Dt.draw(),Jt.draw(),Vt.draw(),ae.draw(),De.draw(),me.draw(),Ae.draw(),qe.draw();for(const an of[...jt,...we])an.draw();I.replaceChildren(`${ws.gpu||"GPU unknown"} · started ${ws.low?"low power":"full"} (${ws.source})`),Fe.hidden=!Yt.fault,Fe.textContent=Yt.fault?`Graphics fallback: ${Yt.fault}. Refresh to try again.`:"";const Le=Yt.size?`${Yt.size[0]}×${Yt.size[1]}`:"",xe=dt;je.textContent=xe==null?`drawing ${Le} at ${Yt.drawnPixelRatio??"?"}× (screen ${window.devicePixelRatio||1}×)`:[`${xe.fps} fps`,xe.frameP90!=null?`p90 ${xe.frameP90} ms`:null,xe.calls!=null?`${xe.calls} draws`:null,xe.cpuMed!=null?`CPU ${xe.cpuMed} ms`:null,xe.renderPixelRatio?`while moving at ${xe.renderPixelRatio}× (${Le})`:`${Le} at ${Yt.drawnPixelRatio}×`,xe.fastShaders?`fast shaders ${Object.values(xe.fastShaders).filter(Boolean).length}/${Object.keys(xe.fastShaders).length}`:null].filter(Boolean).join(" · ")}};return Be}const vo={interval:"input_number.tv_colour_interval",band:"input_number.tv_colour_band",target:"input_select.tv_backlight_target",fade:"input_select.tv_colour_fade"},At=I=>I?.tvColour?{...I.tvColour}:{...vo},Nn=I=>I?.tvColour?t.lights.find(q=>q.id===I.tvColour.light&&q.follow):t.lights.find(q=>q.follow),Cs=()=>t.lights.filter(I=>(I.capabilities||[]).includes("color")&&I.link?.service==="homeassistant"&&String(I.link.id||"").startsWith("light.")),U=I=>!!cn(`script.lamp_step_${String(I).split(".")[1]}`)||/KAJPLATS/i.test(Mh(I));function et(I){let q=!1;for(const dt of t.lights){if(dt.type!=="tv")continue;const St=Nn(dt),lt=cn(At(dt).target)?.state;if(!(!St||!lt)){if(lt===I.link?.id)return St.follow;St.id===I.id&&(q=!0)}}return q?null:I.follow||null}function mt(I){const q=At(I);if(!cn(q.interval)&&!cn(q.band))return null;const dt=Nn(I),St=(pe,Ke)=>Rs("input_number","set_value",{value:Ke},pe).catch(Be=>rt(Be.message||String(Be))),lt=pe=>t.lights.find(Ke=>Ke.link?.id===pe)?.name||cn(pe)?.attributes?.friendly_name||pe,gt=()=>cn(q.target)?cn(q.target).state:null,Mt=v("b"),ft=dt?v("button.disp-toggle",{onclick:pe=>{pe.currentTarget.classList.toggle("on"),Rs("input_boolean","toggle",{},dt.follow).catch(Ke=>rt(Ke.message||String(Ke)))}},v("span.disp-knob"),v("span",Mt,v("small","takes the colour of the top of the screen"))):null,Rt=async pe=>{const Ke=cn(q.target)?.attributes?.options||[];try{Ke.includes(pe)||await Rs("input_select","set_options",{options:[...Ke,pe]},q.target),await Rs("input_select","select_option",{option:pe},q.target)}catch(Be){rt(Be.message||String(Be))}},Dt=v("div.field-label",v("span","Light that follows")),Jt=v("div.tv-target");let Vt=null;const ae=()=>{const pe=gt();Dt.style.display=Jt.style.display=pe==null?"none":"";const Ke=Cs(),Be=JSON.stringify([pe,Ke.map(Le=>[Le.id,Le.name])]);if(pe==null||Be===Vt)return;Vt=Be;const Yt=Ke.filter((Le,xe)=>Ke.findIndex(an=>an.link.id===Le.link.id)===xe).map(Le=>[Le.link.id,Le.name]);if(Yt.some(([Le])=>Le===pe)||Yt.push([pe,lt(pe)]),Yt.length<=4)Jt.replaceChildren(v("div.disp-seg",...Yt.map(([Le,xe])=>v(`button.pill${Le===pe?".on":""}`,{onclick:()=>{Rt(Le)}},xe))));else{const Le=v("select.media-select",{"aria-label":"Light that follows",onchange:()=>Rt(Le.value)},...Yt.map(([xe,an])=>v("option",{value:xe},an)));Le.value=pe,Jt.replaceChildren(Le)}},De=(pe,Ke)=>{const Be=v("div.disp-seg");let Yt=null;return{row:Be,draw:()=>{const xe=Number(cn(pe)?.state);xe!==Yt&&(Yt=xe,Be.replaceChildren(...Ke.map(([an,qi])=>v(`button.pill${xe===an?".on":""}`,{onclick:()=>{St(pe,an)}},qi))))}}},me=De(q.interval,[[0,"Fastest"],[.5,"0.5 s"],[1,"1 s"],[2,"2 s"],[5,"5 s"]]),Ae=De(q.band,[[10,"10 %"],[15,"15 %"],[25,"25 %"],[40,"40 %"]]),qe=De(q.fade,[[0,"Off"],[150,"150 ms"],[300,"300 ms"]]),we=v("div.field-label",v("span","Fade")),jt=v("p.timer-note","This lamp can’t fade; steps only."),je=v("span"),Fe=v("span");return{el:v("div.tv-colour",ft,Dt,Jt,v("div.field-label",v("span","Colour sampled every"),je),me.row,v("div.field-label",v("span","Top band of the picture"),Fe),Ae.row,v("p.timer-note","Changes reach the TV while it is on. Fastest is about one sample every 0.7 s.")),update(){ft?.classList.toggle("on",cn(dt.follow)?.state==="on");const pe=gt();ft&&(Mt.textContent=`${pe?lt(pe):dt.name} follows the picture`),ae();const Ke=!!(pe&&cn(q.fade)),Be=Ke&&!U(pe);we.style.display=qe.row.style.display=Be?"":"none",jt.style.display=Ke&&!Be?"":"none",Ke&&!Be&&(jt.textContent=/KAJPLATS/i.test(Mh(pe))?"This lamp fades 0.4 s through its step script, on green-safe paths only.":"This lamp can’t fade; steps only."),Be&&qe.draw(),me.draw(),Ae.draw();const Yt=Number(cn(q.interval)?.state),Le=Number(cn(q.band)?.state);je.textContent=Number.isFinite(Yt)?Yt===0?"as fast as it can":`${Yt} s + sampling`:"—",Fe.textContent=Number.isFinite(Le)?`top ${Le} %`:"—"}}}function ut(I){const q=e.lightCfg.get(I),dt=q.link.id,St=()=>cn(dt),lt=(Ve,Ze)=>ua(dt,Ve,Ze).catch(mn=>rt(`${q.name}: ${mn.message||mn.code||mn}`)),gt=v("div.sheet-sub"),Mt=v("button.round.power",{"aria-label":"Power",onclick:()=>Xi(I)},Et("power",21,2.2)),ft=As("%"),Rt=[gi(q.name,gt,Mt),v("div.readout",ft.el)];let Dt=0;const Jt=Ur({min:0,max:100,value:Math.round((St()?.attributes?.volume_level??0)*100),gradient:Np,detent:5,onInput:Ve=>{Dt=Date.now(),ft.set(Ve,!1),clearTimeout(Jt.t),Jt.t=setTimeout(()=>lt("volume_set",{volume_level:Ve/100}),150)}}),Vt=v("button.round",{"aria-label":"Mute",onclick:()=>{lt("volume_mute",{is_volume_muted:!St()?.attributes?.is_volume_muted})}},Et("speaker",18)),ae=v("div.slider-row",Vt,Jt.el,v("button.round",{"aria-label":"Louder",onclick:()=>{lt("volume_up")}},Et("plus",18))),De=v("div.media-transport",v("button.round",{"aria-label":"Previous",onclick:()=>lt("media_previous_track")},Et("skipBack",18,2.2)),v("button.round.play",{"aria-label":"Play or pause",onclick:()=>{lt("media_play_pause")}},Et("play",20,2.2)),v("button.round",{"aria-label":"Next",onclick:()=>lt("media_next_track")},Et("skipFwd",18,2.2))),me=De.children[1],Ae=v("select.media-select",{onchange:()=>lt("select_source",{source:Ae.value})}),qe=v("select.media-select",{onchange:()=>lt("select_sound_mode",{sound_mode:qe.value})}),we=v("label.media-field",v("span","Input"),Ae),jt=v("label.media-field",v("span","Sound mode"),qe),je=v("div.sheet-note");let Fe=null,rn=null,pe=null,Ke=null,Be=null,Yt=null;if(q.remote||q.volumeScript){const Ve=he=>Rs("remote","send_command",{command:he},q.remote).catch(gn=>rt(`Remote: ${gn.message||gn.code||gn}`)),Ze=he=>(q.volumeScript?Rs("script",q.volumeScript.replace(/^script\./,""),{steps:he}):ua(dt,he>0?"volume_up":"volume_down")).catch(gn=>rt(`Volume: ${gn.message||gn.code||gn}`)),mn=(he,gn,vi,dr="")=>{let Vs=0;const _o=()=>{clearInterval(Vs),Vs=0};return v(`button.round${dr}`,{"aria-label":he,onpointerdown:cs=>{cs.preventDefault(),vi(),_o(),Vs=setInterval(vi,260)},onpointerup:_o,onpointerleave:_o,onpointercancel:_o,oncontextmenu:cs=>cs.preventDefault()},gn)},oi=(he,gn,vi,dr="")=>v(`button.round${dr}`,{"aria-label":he,onclick:()=>{vi()}},gn);rn=q.volumeScript?t.lights.find(he=>he.type==="soundbar"&&he.room===q.room&&he.link?.service==="homeassistant"&&he.link.id.startsWith("media_player."))?.link.id||null:dt;const Ti=rn;pe=v("div.vol-track",v("i.vol-fill")),Ke=v("span.vol-pct",""),Be=v("button.vol-mute",{"aria-label":"Mute",onclick:()=>{Ti&&ua(Ti,"volume_mute",{is_volume_muted:!cn(Ti)?.attributes?.is_volume_muted}).catch(he=>rt(`Mute: ${he.message||he.code||he}`))}},Et("volume",20,2));let Yi=null;const Pn=he=>{const gn=pe.getBoundingClientRect();return ni(1-(he.clientY-gn.top)/gn.height,0,1)},ls=he=>{Dt=Date.now(),pe.style.setProperty("--v",String(he)),Ke.textContent=`${Math.round(he*100)}%`};pe.addEventListener("pointerdown",he=>{!Ti||cn(Ti)?.attributes?.volume_level==null||(he.preventDefault(),pe.setPointerCapture(he.pointerId),Yi=!0,ls(Pn(he)))}),pe.addEventListener("pointermove",he=>{Yi&&ls(Pn(he))});const jn=he=>{if(!Yi)return;Yi=null;const gn=Pn(he);ls(gn),ua(Ti,"volume_set",{volume_level:Math.round(gn*100)/100}).catch(vi=>rt(`Volume: ${vi.message||vi.code||vi}`))};pe.addEventListener("pointerup",jn),pe.addEventListener("pointercancel",()=>{Yi=null});const Ii=q.remote?v("div.dpad-ring",mn("Up",Et("up",26,2.4),()=>Ve("DPAD_UP"),".arrow.up"),mn("Left",Et("back",26,2.4),()=>Ve("DPAD_LEFT"),".arrow.left"),mn("Right",Et("next",26,2.4),()=>Ve("DPAD_RIGHT"),".arrow.right"),mn("Down",Et("down",26,2.4),()=>Ve("DPAD_DOWN"),".arrow.down"),oi("OK",v("span","OK"),()=>Ve("DPAD_CENTER"),".ok")):null;Yt=q.remote?oi("Play or pause",Et("play",20,2.2),()=>Ve("MEDIA_PLAY_PAUSE")):null;const ra=q.remote?v("div.remote-keys",oi("Back",Et("undo",20,2.2),()=>Ve("BACK")),oi("Home",Et("home",20,2),()=>Ve("HOME")),Yt):null;Fe=v("div.remote-body",v("div.remote-main",Ii,ra),v("div.vol-pill",Be,mn("Volume up",Et("plus",20,2.4),()=>Ze(1),".vol-key"),pe,mn("Volume down",Et("minus",20,2.4),()=>Ze(-1),".vol-key"),Ke))}const Le=q.type==="tv"?mt(q):null,xe=v("div.field-label",v("span","Volume")),an=v("div.field-label",v("span","Playback"));Rt.push(...Fe?[v("div.field-label",v("span","Remote")),Fe]:[],xe,ae,an,De,...Le?[v("div.field-label",v("span","Backlight from the picture")),Le.el]:[],we,jt,je);const qi=(Ve,Ze,mn)=>{const oi=JSON.stringify(Ze);Ve.dataset.key!==oi&&(Ve.dataset.key=oi,Ve.replaceChildren(...Ze.map(Ti=>v("option",{value:Ti},Ti)))),mn!=null&&document.activeElement!==Ve&&(Ve.value=mn)};return{nodes:Rt,live:!0,update(){const Ve=St(),Ze=Ve?.attributes||{},mn=r.lights[I].on;Mt.classList.toggle("on",mn);const oi=[Ze.app_name,Ze.media_title].filter(Boolean).join(" · ");gt.replaceChildren(c.get(q.room)," · ",v("b",Ve?Ve.state==="unavailable"?"Offline":Ve.state[0].toUpperCase()+Ve.state.slice(1):"Not found"),oi?` · ${oi}`:"");const Yi=Ze.volume_level!=null&&!q.volumeScript&&!Fe;ae.style.display=xe.style.display=Yi?"":"none",Yi&&Date.now()-Dt>2500&&(Jt.set(Math.round(Ze.volume_level*100)),ft.set(Math.round(Ze.volume_level*100),!mn||Ze.is_volume_muted)),Yi||ft.set(mn?100:0,!mn),Rt[1].style.display=Fe?"none":"",Vt.classList.toggle("on",!!Ze.is_volume_muted);const Pn=Ve?.state==="playing";me.replaceChildren(Et(Pn?"pause":"play",20,2.2)),Yt?.replaceChildren(Et(Pn?"pause":"play",20,2.2));const ls=["playing","paused","buffering"].includes(Ve?.state)||!!Ze.media_title;if(an.style.display=De.style.display=ls?"":"none",pe){const jn=rn?cn(rn)?.attributes||{}:{},Ii=jn.volume_level!=null;pe.classList.toggle("unknown",!Ii),Ii&&Date.now()-Dt>2500&&(pe.style.setProperty("--v",String(jn.volume_level)),Ke.textContent=jn.is_volume_muted?"muted":`${Math.round(jn.volume_level*100)}%`),Ii||(Ke.textContent=""),Be.replaceChildren(Et(jn.is_volume_muted?"muted":"volume",20,2)),Be.classList.toggle("on",!!jn.is_volume_muted)}we.style.display=Array.isArray(Ze.source_list)&&Ze.source_list.length?"":"none",Array.isArray(Ze.source_list)&&qi(Ae,Ze.source_list,Ze.source),jt.style.display=Array.isArray(Ze.sound_mode_list)&&Ze.sound_mode_list.length?"":"none",Array.isArray(Ze.sound_mode_list)&&qi(qe,Ze.sound_mode_list,Ze.sound_mode),je.textContent=Ve?`${dt}${Ze.source?` · input ${Ze.source}`:""}`:`${dt} is not in Home Assistant right now`,Le?.update()}}}function ht(I){const q=b.get(I),dt=q.members.filter(gt=>r.lights[gt]),St=[...new Set(dt.flatMap(gt=>e.lightCfg.get(gt).capabilities))],lt=()=>r.lights[dt.find(gt=>r.lights[gt].on)||dt[0]];return te(dt[0],{name:q.name,caps:St,s:lt,set:gt=>{for(const Mt of dt)e.setLight(Mt,gt)},toggle:()=>{const gt=!dt.some(Mt=>r.lights[Mt].on);g(q,gt)},sub:()=>{const gt=dt.filter(Mt=>r.lights[Mt].on).length;return[`Group · ${dt.length} lamps`," · ",v("b",gt?`${gt} on`:"Off")]}})}function Ot(I){const q=h.get(I);if(!q)return null;const dt=v("span.timer-text"),St=v("i"),lt=(Jt,Vt,ae,De)=>Rs(Jt,Vt,ae,De).catch(me=>rt(me.message||String(me))),gt=[v("div.timer-line",Et("clock",15,2.2),dt),v("div.timer-bar",St)];let Mt=null,ft=null;const Rt=q.tplink;if(Rt?.enabled||Rt?.minutes){const Jt=[];if(Rt.enabled&&(Mt=v("button.disp-toggle.timer-auto",{onclick:()=>{lt("switch","toggle",{},Rt.enabled)}},v("span.disp-knob"),v("span",v("b","Auto-off"),v("small","the plug switches itself off after a while"))),Jt.push(Mt)),Rt.minutes){ft=v("span.timer-mins");const Vt=ae=>()=>{const De=cn(Rt.minutes),me=De?.attributes||{},Ae=Math.min(me.max??1440,Math.max(me.min??1,(Number(De?.state)||0)+ae));lt("number","set_value",{value:Ae},Rt.minutes)};Jt.push(v("div.timer-step",v("button.round",{"aria-label":"15 minutes less",onclick:Vt(-15)},Et("minus",16,2.4)),ft,v("button.round",{"aria-label":"15 minutes more",onclick:Vt(15)},Et("plus",16,2.4))))}gt.push(...Jt)}if(q.countdown){const Jt=()=>cn(q.countdown),Vt=()=>({s:1,sec:1,min:60,h:3600})[Jt()?.attributes?.unit_of_measurement]||1,ae=De=>()=>{lt("number","set_value",{value:Math.round(De/Vt())},q.countdown)};gt.push(v("div.timer-pills",v("span.timer-pre","Turn off in"),v("button.pill",{onclick:ae(1800)},"30 min"),v("button.pill",{onclick:ae(3600)},"1 h"),v("button.pill",{onclick:ae(2*3600)},"2 h"),v("button.pill",{onclick:ae(0)},"Cancel")))}for(const Jt of q.autos)gt.push(v("p.timer-note",`“${Jt.name}” switches it off ${Bc(Jt.delay)} after it comes on.`));const Dt=v("div.timer-box",...gt);return{el:Dt,update(){const Jt=u.get(I);if(Dt.classList.toggle("running",!!Jt),Jt)dt.replaceChildren("Turns off in ",v("b",IM(Jt.left)),v("span.timer-how",` · ${Jt.how}`)),St.style.width=`${Math.max(0,Math.min(100,Jt.left/Jt.total*100))}%`;else{const Vt=Rt?.enabled?cn(Rt.enabled)?.state==="on":!!Rt,ae=Number(cn(Rt?.minutes)?.state);dt.replaceChildren(Rt&&Vt&&ae>0?`Auto-off ${Bc(ae*60)} after it comes on`:q.autos.length?"Switched off by an automation after a while":Rt&&!Vt?"Auto-off is off":"No timer running"),St.style.width="0%"}if(Mt?.classList.toggle("on",cn(Rt.enabled)?.state==="on"),ft){const Vt=Number(cn(Rt.minutes)?.state);ft.textContent=Number.isFinite(Vt)?`after ${Bc(Vt*60)}`:"—"}}}}function te(I,q=null){const dt=q?{...e.lightCfg.get(I),name:q.name,capabilities:q.caps}:e.lightCfg.get(I),St=q?q.s:()=>r.lights[I],lt=q?q.set:jt=>e.setLight(I,jt),gt=dt.capabilities,Mt=v("div.sheet-sub"),ft=v("button.round.power",{"aria-label":"Power",onclick:()=>q?q.toggle():Xi(I)},Et("power",21,2.2)),Rt=As("%"),Dt=[gi(dt.name,Mt,ft),v("div.readout",Rt.el)],Jt={};gt.includes("brightness")&&(Jt.brightness=Ur({min:5,max:100,value:Math.round(St().brightness*100),gradient:Np,detent:5,onInput:jt=>lt({on:!0,brightness:jt/100})}),Dt.push(v("div.slider-row",v("button.round",{"aria-label":"Dimmer",onclick:()=>{lt({on:!0,brightness:St().brightness-.1})}},Et("dim",18)),Jt.brightness.el,v("button.round",{"aria-label":"Brighter",onclick:()=>{lt({on:!0,brightness:St().brightness+.1})}},Et("bright",18)))));let Vt=null;gt.includes("temp")&&(Vt=v("span"),Jt.temp=Ur({min:2200,max:6500,step:100,value:St().temp,gradient:d3,compact:!0,detent:500,onInput:jt=>lt({on:!0,temp:jt})}),Dt.push(v("div.field-label",v("span","Colour temperature"),Vt),v("div.slider-row",Jt.temp.el)));let ae=null;const De=q?null:et(dt);De&&(ae=v("button.disp-toggle.follow",{onclick:()=>{ae.classList.toggle("on"),Rs("input_boolean","toggle",{},De).catch(jt=>rt(jt.message||String(jt)))}},v("span.disp-knob"),v("span",v("b",dt.followLabel||"Follow the TV picture"),v("small","its colour comes from the top of the TV screen"))),Dt.push(ae));const me=q?null:Ot(I);me&&Dt.push(me.el);let Ae=[],qe=null,we=null;return gt.includes("color")?(we=v("span"),qe=Fb({value:St().color,onInput:jt=>lt({on:!0,color:jt})}),Ae=Ip.map(jt=>v("button.swatch",{"aria-label":`Colour ${jt}`,vars:{"--sw":jt},onclick:()=>{lt({on:!0,color:jt})}})),Dt.push(v("div.field-label",v("span","Colour"),we),qe.el,v("div.swatches",Ae))):Dt.push(v("div.sheet-note",Et(dt.type,20),`${c.get(dt.room)} · drag across a light tile to dim it, or ${ri?"tap":"click"} the lamp in the 3D view to toggle.`)),{nodes:Dt,live:!!ae,update(){const jt=St();ft.classList.toggle("on",jt.on),ae&&ae.classList.toggle("on",cn(De)?.state==="on"),me?.update(),q?Mt.replaceChildren(...q.sub()):Mt.replaceChildren(c.get(dt.room)," · ",v("b",jt.on?"On":"Off")),Rt.set(gt.includes("brightness")?Math.round(jt.brightness*100):jt.on?100:0,!jt.on),Jt.brightness?.set(Math.round(jt.brightness*100)),Jt.temp?.set(jt.temp),Vt&&(Vt.textContent=jt.color?"—":`${jt.temp} K`),Ae.forEach((je,Fe)=>je.classList.toggle("selected",jt.color?.toLowerCase()===Ip[Fe])),qe?.set(jt.color),we&&(we.textContent=jt.color?jt.color.toUpperCase():"White")}}}function Wt(){R.classList.remove("show")}function se(I){if(!I){Wt();return}let q,dt,St,lt;if(I.kind==="light"){const gt=e.lightCfg.get(I.id),Mt=r.lights[I.id];q=gt.name,dt=ol(gt,Mt),St=Mt.on,lt=od(gl(Mt,eo))}else if(I.kind==="group"){const gt=b.get(I.id);if(!gt){Wt();return}const Mt=gt.members.filter(ft=>r.lights[ft]?.on).length;q=gt.name,dt=`${Mt}/${gt.members.length} on · hold for controls`,St=Mt>0,lt=gt.color||"#7fb0ff"}else{const gt=e.acCfg.get(I.id),Mt=r.acs[I.id];q=gt.name,dt=Mt.on?`${Mt.idle?"Idle":sd[Mt.mode]} ${Mt.target}°`:"Off",St=Mt.on&&!Mt.idle,lt=ei[Mt.mode]}R.replaceChildren(v("i.dot"),q,v("span",dt)),R.classList.toggle("on",St),R.style.setProperty("--dot",lt),R.style.left=`${ni(I.x,70,Xt.clientWidth-70)}px`,R.style.top=`${Math.max(64,I.y)}px`,R.classList.add("show")}function le(){if(a.sheet?.kind==="ac"){const dt=r.acs[a.sheet.id];return dt.on?dt.mode==="cool"||dt.mode==="heat"||dt.mode==="auto"?f3(dt.target,e.acCfg.get(a.sheet.id)):new Zt(ei[dt.mode]).multiplyScalar(.38):Cr.clone().multiplyScalar(.8)}const I=new Zt(0,0,0);let q=0;for(const dt of t.lights){const St=r.lights[dt.id];if(!St.on||!h3(dt))continue;const lt=dt.capabilities.includes("brightness")?St.brightness:1;gl(St,eo),I.r+=eo.r*lt,I.g+=eo.g*lt,I.b+=eo.b*lt,q+=lt}return q?(I.multiplyScalar(.42/q),Cr.clone().lerp(I,ni(q/3.5,.25,.8))):Cr.clone()}function ve(){zt();const I=d.map(ft=>r.lights[ft.id]),q=I.filter(ft=>ft.on).length,dt=Object.values(r.acs).filter(ft=>ft.on),St=q>0||dt.length>0;z.replaceChildren(v("span.hs-count",v("span.live",{style:St?{}:{background:"rgba(255,255,255,.25)",boxShadow:"none"}}),v("b",q?`${q} of ${I.length}`:"No")),v("span.hs-label",`lights on${dt.length?` · AC ${dt[0].target}°`:""}`)),S.classList.toggle("on",St);for(const[ft,Rt]of Gt)Rt.classList.toggle("active",e.sceneActive(ft));for(const[ft,{b:Rt,count:Dt}]of Nt){Rt.classList.toggle("active",a.room===ft);const Jt=d.filter(Vt=>(ft==="all"||Vt.room===ft)&&r.lights[Vt.id].on).length;Dt.textContent=Jt,Dt.classList.toggle("zero",Jt===0||ft==="all")}for(const[ft,{b:Rt,count:Dt}]of Ut){Rt.classList.toggle("active",a.level===ft),Rt.setAttribute("aria-pressed",String(a.level===ft));const Jt=d.filter(Vt=>Vt.level===ft&&r.lights[Vt.id].on).length;Dt.textContent=Jt,Dt.classList.toggle("zero",Jt===0)}const lt=d.filter(re),gt=lt.filter(ft=>r.lights[ft.id].on).length;pn.replaceChildren(v("b",a.room==="all"?"Whole home":c.get(a.room)),` · ${gt} of ${lt.length} on`);for(const ft of bn.values())ft.update();for(const ft of f)ft();mi?.update();const Mt=od(le());Xt.style.setProperty("--mood",Mt)}return e.on(()=>ve()),window.addEventListener("keydown",I=>{I.key==="Escape"&&!Ei()&&s(null,"escape")}),pi(),ve(),{canvas:w,card:Xt,attach(I){l=I,Xt.classList.remove("booting"),oe(I.level),vt()},setTimerSources(I){h=I;for(const q of I.keys())bn.get(q)?.update()},setTimers(I){const q=new Set([...u.keys(),...I.keys()]);u=I;for(const dt of q)bn.get(dt)?.update();a.sheet?.kind==="light"&&(q.has(a.sheet.id)||h.has(a.sheet.id))&&mi?.update()},levelShown:oe,viewMoved(I){bt.classList.toggle("show",I)},showTooltip:se,openSheet:Ln,closeSheet:Ei,selectRoom:$t,toggleLight:Xi,get room(){return a.room},setNotch(I){Xt.style.setProperty("--notch-x",`${I}px`)},setAgentLive(I){fn.hidden=!I},relayout(){Xt.classList.remove("relayout"),Xt.offsetWidth,Xt.classList.add("relayout"),clearTimeout(Xt.relayoutTimer),Xt.relayoutTimer=setTimeout(()=>Xt.classList.remove("relayout"),600)},setGroups(I,q){f.length=0,m=q,b=new Map(I.map(dt=>[dt.id,dt])),Qe.replaceChildren(...I.map(dt=>{const St=v("span.group-dot",{style:{background:dt.color}}),lt=v("span.group-n");let gt=0,Mt=!1;const ft=v("button.group",{title:`${dt.name}: ${dt.members.length} devices · tap to switch, press and hold for brightness and colour`,onclick:()=>{if(Mt){Mt=!1;return}const Rt=!dt.members.some(Dt=>r.lights[Dt]?.on);g(dt,Rt),q.show(dt,!0),setTimeout(()=>q.show(dt,!1),1600)},onpointerdown:()=>{Mt=!1,gt=setTimeout(()=>{Mt=!0,Ln({kind:"group",id:dt.id})},450)},onpointerup:()=>clearTimeout(gt),onpointercancel:()=>clearTimeout(gt),onpointerenter:()=>q.show(dt,!0),onpointerleave:()=>{clearTimeout(gt),a.sheet?.id!==dt.id&&q.show(dt,!1)},oncontextmenu:Rt=>Rt.preventDefault()},St,v("span.group-name",dt.name),lt);return f.push(()=>{const Rt=dt.members.filter(Dt=>r.lights[Dt]?.on).length;ft.classList.toggle("on",Rt>0),lt.textContent=`${Rt}/${dt.members.length}`}),ft})),Qe.style.display=I.length?"":"none",ve()},confirmPower:fi,setKioskIcon(I){V.replaceChildren(Et(I?"minimize":"maximize",17))},choose(I,q,dt,{onHover:St=()=>{}}={}){const lt=Xt.getBoundingClientRect(),gt=q.x-lt.left,Mt=q.y-lt.top,ft=I.length,Rt=ft<=2?62:ft<=4?74:88,Dt=()=>{Ct.classList.add("hidden"),Ct.replaceChildren(),St(null)},Jt=I.slice(0,8).map((Vt,ae)=>{const De=Vt.kind==="ac"?e.acCfg.get(Vt.id):e.lightCfg.get(Vt.id),me=-Math.PI/2+ae*2*Math.PI/Math.min(ft,8),Ae=Vt.kind==="ac"?r.acs[Vt.id]?.on:r.lights[Vt.id]?.on,qe=(De?.name||Vt.id).length>16?`${(De?.name||Vt.id).slice(0,15)}…`:De?.name||Vt.id;return v(`button.ring-item${Ae?".on":""}`,{style:{left:`${gt+Math.cos(me)*Rt}px`,top:`${Mt+Math.sin(me)*Rt}px`},onclick:we=>{we.stopPropagation(),Dt(),dt(Vt)},onpointerenter:()=>St(Vt),onpointerleave:()=>St(null)},v("span.ring-icon",Et(Vt.kind==="ac"?De?.type==="thermostat"?"thermo":"ac":De?.type||"bulb",17)),v("span.ring-name",qe))});Ct.replaceChildren(v("div.ring-dot",{style:{left:`${gt}px`,top:`${Mt}px`}}),...Jt),Ct.classList.remove("hidden"),Ct.onpointerdown=Vt=>{Vt.target===Ct&&Dt()}},toast:rt,setSunMode:x,setWeather:We,safetyTap:Hs,themeChanged(){Cr.set(vu().mood),ve()},anchorMenu:kt}}const Su=["sun","sofa","film","moon","door","bed","tv","sparkles"],Eu=["north","south","east","west"],m3=["type","pos","rot","width","height","depth","size","color","chairs","stools","upper","level"],Up=["id","name","room","type","pos","y","rot","length","capabilities","color"],Op=["id","name","room","wall","pos","y","min","max"];class mm extends Error{}const Se=n=>{throw new mm(n)},xs=n=>typeof n=="number"&&Number.isFinite(n),Nl=n=>Array.isArray(n)&&n.length===2&&n.every(xs),Qi=n=>Math.round(n*100)/100,$r=(n,t)=>Object.fromEntries(Object.entries(n||{}).filter(([e])=>t.includes(e)));function g3(n){const t=structuredClone(n);for(const e of[t.lights||[],t.acs||[]])for(const i of e)if(qr.some(s=>i[s])){for(const s of qr)delete i[s];i.linked=!0}return t}function v3(n,t){for(const e of["lights","acs"]){const i=new Map((t[e]||[]).map(s=>[s.id,$r(s,qr)]));for(const s of n[e]||[]){delete s.linked;for(const o of qr)delete s[o];Object.assign(s,i.get(s.id)||{})}}return n}function vl(n,t){(!n||typeof n!="object")&&Se(`${t}: a furniture item must be an object`),Al.includes(n.type)||Se(`${t}: unknown furniture type "${n.type}". Use one of: ${Al.join(", ")}`),Nl(n.pos)||Se(`${t}: "pos" must be [x, z] in metres (the centre of the piece)`);const e=$r(n,m3);e.pos=e.pos.map(Qi),e.rot!=null&&(xs(e.rot)||Se(`${t}: "rot" must be a number of degrees`),e.rot=Math.round(e.rot));for(const i of["width","height","depth"])e[i]!=null&&!(xs(e[i])&&e[i]>.1&&e[i]<12)&&Se(`${t}: "${i}" must be metres between 0.1 and 12`);e.size!=null&&!(Nl(e.size)&&e.size.every(i=>i>.1&&i<15))&&Se(`${t}: "size" must be [width, depth] in metres`),e.color!=null&&!/^#[0-9a-f]{6}$/i.test(e.color)&&Se(`${t}: "color" must look like "#8b93a7"`);for(const i of["chairs","stools"])e[i]!=null&&!(Number.isInteger(e[i])&&e[i]>=0&&e[i]<=12)&&Se(`${t}: "${i}" must be a whole number 0–12`);return e.upper!=null&&(e.upper=!!e.upper),e.rot===0&&delete e.rot,e}function Wr(n,[t,e],i){const s=Ru(n)[0].id;return(n.rooms||[]).find(o=>(i==null||(o.level??s)===i)&&t>=o.rect[0]-.01&&t<=o.rect[0]+o.rect[2]+.01&&e>=o.rect[1]-.01&&e<=o.rect[1]+o.rect[3]+.01)}const Tu=(n,t)=>t?.level??Ru(n)[0].id,rd=(n,t,e)=>Tu(n,t)===Tu(n,e);function Qs(n,t,e){const i=n.findIndex(s=>s.id===t);return i<0&&Se(`There is no ${e} with id "${t}". Ids: ${n.map(s=>s.id).join(", ")||"none"}`),i}function Fp(n,t){return Array.isArray(n)&&n.length===4&&n.every(xs)&&n[2]>.3&&n[3]>.3||Se(`${t}: "rect" must be [x, z, width, depth] in metres, at least 0.3 m each way`),n.map(Qi)}function _3(n,t){(!Array.isArray(t)||!t.length)&&Se('"operations" must be a non-empty list');const e=structuredClone(n);for(const d of["rooms","openings","furniture","lights","acs","scenes"])e[d]=e[d]||[];const i=e.furniture.length,s=e.openings.length,o=new Set,r=new Set,a=[],l=[],c=(d,h)=>((!Number.isInteger(d.index)||d.index<0||d.index>=i)&&Se(`${h}: "index" must be 0–${i-1} (the furniture list from get_floor_plan)`),o.has(d.index)&&Se(`${h}: furniture #${d.index} is already removed in this edit`),d.index);return t.forEach((d,h)=>{const u=`Operation ${h+1} (${d?.op})`;switch((!d||typeof d!="object")&&Se(`Operation ${h+1} must be an object`),d.op){case"set_home":{d.name!=null&&(e.name=String(d.name).slice(0,60)),d.outdoorTemp!=null&&(xs(d.outdoorTemp)||Se(`${u}: outdoorTemp must be a number`),e.outdoorTemp=d.outdoorTemp),d.wallHeight!=null&&(xs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||Se(`${u}: wallHeight must be 1.8–6 m`),e.wallHeight=d.wallHeight),d.camera!=null&&(e.camera={...e.camera,...$r(d.camera,["azimuth","elevation"])}),l.push("home settings");break}case"add_room":{(typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&Se(`${u}: "id" must be a short word like "office"`),e.rooms.some(g=>g.id===d.id)&&Se(`${u}: a room "${d.id}" already exists`),d.floor!=null&&!Pr.includes(d.floor)&&Se(`${u}: "floor" must be one of ${Pr.join(", ")}`);const f={id:d.id,name:String(d.name||d.id),rect:Fp(d.rect,u),floor:d.floor||"oak"};d.level!=null&&(f.level=String(d.level)),e.rooms.push(f),l.push(`added room ${d.name||d.id}`);break}case"add_floor":case"update_floor":{const f=d.op==="add_floor";if((typeof d.id!="string"||!/^[a-z0-9_.-]+$/i.test(d.id))&&Se(`${u}: "id" must be a short word like "upstairs"`),!Array.isArray(e.levels)||!e.levels.length){e.levels=[{id:"ground",name:"Ground floor"}];for(const _ of["rooms","furniture","openings"])for(const p of e[_])p.level??="ground"}let g=e.levels.find(_=>_.id===d.id);f&&g&&Se(`${u}: a floor "${d.id}" already exists`),!f&&!g&&Se(`${u}: there is no floor "${d.id}". Floors: ${e.levels.map(_=>_.id).join(", ")}`),f&&(g={id:d.id,name:String(d.name||d.id)},d.below?e.levels.unshift(g):e.levels.push(g)),d.name!=null&&(g.name=String(d.name).slice(0,40)),d.wallHeight!=null&&(xs(d.wallHeight)&&d.wallHeight>1.8&&d.wallHeight<6||Se(`${u}: wallHeight must be 1.8–6 m`),g.wallHeight=d.wallHeight),l.push(`${f?"added":"changed"} floor ${g.name}`);break}case"update_room":{const f=e.rooms[Qs(e.rooms,d.id,"room")];if(d.name!=null&&(f.name=String(d.name)),d.rect!=null){const g=Fp(d.rect,u),[_,p]=[g[0]-f.rect[0],g[1]-f.rect[1]];if(d.moveContents!==!1&&(_||p)){const m=b=>Wr({rooms:[f]},b);for(const b of e.furniture)rd(e,b,f)&&m(b.pos)&&(b.pos=[Qi(b.pos[0]+_),Qi(b.pos[1]+p)]);for(const b of[...e.lights,...e.acs])b.room===f.id&&(b.pos=[Qi(b.pos[0]+_),Qi(b.pos[1]+p)])}f.rect=g}d.floor!=null&&(Pr.includes(d.floor)||Se(`${u}: "floor" must be one of ${Pr.join(", ")}`),f.floor=d.floor),l.push(`updated room ${f.name}`);break}case"remove_room":{const f=Qs(e.rooms,d.id,"room");[...e.lights,...e.acs].filter(p=>p.room===d.id).some(kn)&&Se(`${u}: this room has devices linked to real hardware; unlink them in the editor first`);const _=e.rooms[f];e.furniture.forEach((p,m)=>{m<i&&rd(e,p,_)&&Wr({rooms:[_]},p.pos)&&o.add(m)}),e.lights=e.lights.filter(p=>p.room!==d.id),e.acs=e.acs.filter(p=>p.room!==d.id),e.rooms.splice(f,1),l.push(`removed room ${_.name}`);break}case"furnish_room":{const f=e.rooms[Qs(e.rooms,d.room,"room")];Array.isArray(d.items)||Se(`${u}: "items" must be a list of furniture`),e.furniture.forEach((g,_)=>{_<i&&Array.isArray(g.pos)&&rd(e,g,f)&&Wr({rooms:[f]},g.pos)?.id===f.id&&o.add(_)}),d.items.forEach((g,_)=>a.push(vl(f.level&&!g?.level?{...g,level:f.level}:g,`${u}, item ${_+1}`))),l.push(`refurnished ${f.name} (${d.items.length} pieces)`);break}case"add_furniture":{const f=d.items||[d.item];f.forEach((g,_)=>a.push(vl(g,`${u}, item ${_+1}`))),l.push(`added ${f.map(g=>g.type).join(", ")}`);break}case"update_furniture":{const f=c(d,u);e.furniture[f]=vl({...e.furniture[f],...d.set||{}},u),l.push(`changed ${e.furniture[f].type} #${f}`);break}case"remove_furniture":{const f=c(d,u);o.add(f),l.push(`removed ${e.furniture[f].type} #${f}`);break}case"add_opening":{const f=d.type||"door";["door","window","open"].includes(f)||Se(`${u}: "type" must be door, window or open`),(!Nl(d.from)||!Nl(d.to))&&Se(`${u}: "from" and "to" must be [x, z] points on a wall`),d.from[0]!==d.to[0]&&d.from[1]!==d.to[1]&&Se(`${u}: an opening must be horizontal or vertical`);const g={type:f,from:d.from.map(Qi),to:d.to.map(Qi)};d.level!=null&&(g.level=String(d.level)),f==="window"&&(xs(d.sill)&&(g.sill=d.sill),xs(d.head)&&(g.head=d.head)),e.openings.push(g),l.push(`added a ${f}`);break}case"remove_opening":{(!Number.isInteger(d.index)||d.index<0||d.index>=s)&&Se(`${u}: "index" must be 0–${s-1}`),r.add(d.index),l.push(`removed ${e.openings[d.index].type} #${d.index}`);break}case"add_light":case"add_ac":{const f=d.op==="add_light",g=f?e.lights:e.acs,_=$r(d,f?Up:Op);(typeof _.id!="string"||!_.id)&&Se(`${u}: "id" is required, e.g. "living.reading"`),[...e.lights,...e.acs].some(p=>p.id===_.id)&&Se(`${u}: id "${_.id}" is taken`),f&&!gd.includes(_.type)&&Se(`${u}: "type" must be one of ${gd.join(", ")}`),!f&&!Eu.includes(_.wall)&&Se(`${u}: "wall" must be one of ${Eu.join(", ")}`),g.push(_),l.push(`added ${f?"light":"AC"} ${_.name||_.id}`);break}case"update_light":case"update_ac":{const f=d.op==="update_light",g=f?e.lights:e.acs,_=Qs(g,d.id,f?"light":"AC"),p=$r(d.set,(f?Up:Op).filter(m=>m!=="id"));(qr.some(m=>d.set?.[m])||d.set?.linked!=null)&&Se(`${u}: links to real devices are made in the editor, not here`),Object.assign(g[_],p),l.push(`changed ${g[_].name||g[_].id}`);break}case"remove_light":case"remove_ac":{const f=d.op==="remove_light",g=f?e.lights:e.acs,_=Qs(g,d.id,f?"light":"AC");kn(g[_])&&Se(`${u}: "${g[_].name}" is a real device; unlink it in the editor before removing it`);const[p]=g.splice(_,1);for(const m of e.scenes)delete m[f?"lights":"acs"]?.[p.id];l.push(`removed ${p.name||p.id}`);break}case"add_scene":case"update_scene":{const f=d.op==="add_scene",g=f?d:{...e.scenes[Qs(e.scenes,d.id,"scene")],...d.set||{}};f&&e.scenes.some(p=>p.id===d.id)&&Se(`${u}: a scene "${d.id}" already exists`),(typeof g.id!="string"||!g.id)&&Se(`${u}: "id" is required`),g.icon!=null&&!Su.includes(g.icon)&&Se(`${u}: "icon" must be one of ${Su.join(", ")}`);const _={id:g.id,name:String(g.name||g.id),icon:g.icon||"sparkles",lights:g.lights||{},acs:g.acs||{}};for(const[p,m]of Object.entries(_.lights))p!=="*"&&!e.lights.some(b=>b.id===p)&&Se(`${u}: unknown light "${p}"`),m.brightness!=null&&!(m.brightness>0&&m.brightness<=1)&&Se(`${u}: scene brightness is 0–1 (0.6 = 60%)`);for(const p of Object.keys(_.acs))p!=="*"&&!e.acs.some(m=>m.id===p)&&Se(`${u}: unknown AC "${p}"`);f?e.scenes.push(_):e.scenes[e.scenes.findIndex(p=>p.id===d.id)]=_,l.push(`${f?"added":"changed"} scene ${_.name}`);break}case"remove_scene":{const f=Qs(e.scenes,d.id,"scene");l.push(`removed scene ${e.scenes[f].name}`),e.scenes.splice(f,1);break}default:Se(`${u}: unknown operation. Use one of: set_home, add_floor, update_floor, add_room, update_room, remove_room, furnish_room, add_furniture, update_furniture, remove_furniture, add_opening, remove_opening, add_light, update_light, remove_light, add_ac, update_ac, remove_ac, add_scene, update_scene, remove_scene`)}}),e.furniture=e.furniture.filter((d,h)=>!o.has(h)).concat(a),e.openings=e.openings.filter((d,h)=>!r.has(h)),{plan:e,changes:l,warnings:gm(e)}}function gm(n){try{Pu(structuredClone(n))}catch(e){Se(e.message)}const t=[];n.furniture.forEach((e,i)=>{Al.includes(e.type)||Se(`Furniture #${i} has unknown type "${e.type}"`),Wr(n,e.pos,Tu(n,e))||t.push(`furniture #${i} (${e.type}) stands outside every room of its floor`)});for(const e of[...n.lights,...n.acs]){const i=n.rooms.find(s=>s.id===e.room);i&&Wr({rooms:[i]},e.pos)?.id!==i.id&&t.push(`${e.name||e.id} is outside its room "${i.name}"`)}return t}function x3(n,t){(!t||typeof t!="object"||!Array.isArray(t.rooms))&&Se('"plan" must be a floor plan object with a "rooms" list');const e=v3(structuredClone(t),n);e.furniture=(e.furniture||[]).map((s,o)=>vl(s,`Furniture #${o}`)),n.version!=null&&e.version==null&&(e.version=n.version);const i=[...n.lights||[],...n.acs||[]].filter(s=>kn(s)&&![...e.lights||[],...e.acs||[]].some(o=>o.id===s.id));return i.length&&Se(`The new plan drops devices linked to real hardware: ${i.map(s=>`${s.name} (${s.id})`).join(", ")}. Keep them, with the same ids.`),{plan:e,warnings:gm(e)}}const y3={sofa:"sofa; options width, color",armchair:"armchair; option color",coffeeTable:"low coffee table; option width",rug:"flat rug; options size [w, d], color",tv:"TV on a low media console; option width",sideboard:"sideboard / low cabinet; option width",diningSet:"dining table with chairs around it; options width, chairs",island:"kitchen island with stools on its front side; options width, stools",kitchen:"run of kitchen base cabinets with counter, sink and hob; options width, upper (wall cabinets, default true)",fridge:"tall fridge",bed:"bed with headboard; options width (mattress), color (bedding)",nightstand:"nightstand",dresser:"chest of drawers; option width",plant:"potted plant; option height",vanity:"bathroom vanity with basin and mirror; option width",bathtub:"bathtub",toilet:"toilet",desk:"desk; option width",wardrobe:"wardrobe; options width, height",bookshelf:"open bookshelf with books; options width, height",stairs:"straight stairs up to the floor above, climbing towards the back (north at rot 0); options width, depth (its length)"};function ad(){return Al.map(n=>{const[t,e]=AM({type:n});return{type:n,footprint:[Qi(t),Qi(e)],about:y3[n]||n}})}const Rr={red:"#ff3b30",orange:"#ff9500",yellow:"#ffd60a",green:"#34c759",cyan:"#32d2f5",blue:"#0a84ff",purple:"#8b5cff",pink:"#ff5fc4"},Lr={warm:2700,neutral:4e3,cool:6500},rl=(n,t,e)=>Math.min(e,Math.max(t,n)),kp=n=>`${Math.round(n*100)}%`;class Au extends Error{}const Wn=n=>{throw new Au(n)};function M3({store:n,config:t,raw:e,render:i,onAction:s}){const{state:o}=n,r=new Map(t.rooms.map(E=>[E.id,E.name]));function a(E){const k=E.capabilities;return k.length?[k.includes("brightness")&&"dims",k.includes("temp")&&"white temperature",k.includes("color")&&"colour"].filter(Boolean).join(", "):"on/off only"}function l(E,k=o.lights[E.id]){if(!k.on)return"off";const x=["on"];return E.capabilities.includes("brightness")&&x.push(kp(k.brightness)),k.color&&E.capabilities.includes("color")?x.push(`colour ${k.color}`):E.capabilities.includes("temp")&&x.push(`${k.temp} K`),x.join(", ")}function c(E,k=o.acs[E.id]){const x=`room ${k.roomTemp.toFixed(1)}°C`;return k.on?`on, ${k.mode}, target ${k.target}°C, fan ${k.fan} (${x})`:`off (${x})`}const d=E=>({id:E.id,name:E.name,room:E.room,type:E.type,abilities:E.capabilities,real:kn(E),...o.lights[E.id],brightness:Math.round(o.lights[E.id].brightness*100)}),h=E=>({id:E.id,name:E.name,room:E.room,real:kn(E),min:E.min,max:E.max,modes:n.acFeatures(E.id).modes,fans:n.acFeatures(E.id).fans,on:o.acs[E.id].on,target:o.acs[E.id].target,mode:o.acs[E.id].mode,fan:o.acs[E.id].fan,roomTemp:o.acs[E.id].roomTemp});function u(){const E=t.lights.filter(C=>o.lights[C.id].on).length,k=t.acs.filter(C=>o.acs[C.id].on).length,x=t.scenes.find(C=>C.id===o.scene),L=[`Home "${t.name}": ${t.rooms.length} rooms, ${t.lights.length} lights (${E} on), ${t.acs.length} air conditioners (${k} running).${x?` Active scene: ${x.name}.`:""}`];for(const C of t.rooms){const B=t.lights.filter(K=>K.room===C.id),Y=t.acs.filter(K=>K.room===C.id);if(!B.length&&!Y.length){L.push("",`${C.name} [${C.id}] — no devices`);continue}L.push("",`${C.name} [${C.id}]`);for(const K of B)L.push(`  • ${K.name} [${K.id}] — light (${K.type}; ${a(K)}): ${l(K)}`);for(const K of Y)L.push(`  • ${K.name} [${K.id}] — air conditioner (${K.min}–${K.max}°C): ${c(K)}`)}return t.scenes.length&&L.push("",`Scenes: ${t.scenes.map(C=>`${C.name} [${C.id}]`).join(", ")}`),L.join(`
`)}function f(){return{home:t.name,scene:o.scene,rooms:t.rooms.map(E=>({id:E.id,name:E.name,lights:t.lights.filter(k=>k.room===E.id).map(d),acs:t.acs.filter(k=>k.room===E.id).map(h)})),scenes:t.scenes.map(E=>({id:E.id,name:E.name}))}}const g=E=>String(E).toLowerCase().replace(/[\s_-]+/g," ").trim();function _(E,k,x){E==null&&Wn(`Say which ${x} to change: ids, room ids, names, or "all".`);const L=Array.isArray(E)?E:[E];L.length||Wn(`The list of ${x} is empty.`);const C=new Set;for(const B of L){const Y=g(B);if(Y==="all"||Y==="*"||Y==="everything"){for(const Q of k)C.add(Q);continue}const K=k.find(Q=>Q.id===B);if(K){C.add(K);continue}const at=t.rooms.find(Q=>Q.id===B||g(Q.name)===Y);if(at){const Q=k.filter(Tt=>Tt.room===at.id);Q.length||Wn(`${at.name} has no ${x}.`);for(const Tt of Q)C.add(Tt);continue}const xt=k.filter(Q=>g(Q.name)===Y||g(`${r.get(Q.room)} ${Q.name}`)===Y);if(xt.length===1){C.add(xt[0]);continue}const W=k.filter(Q=>g(`${r.get(Q.room)} ${Q.name} ${Q.id}`).includes(Y));if((xt.length>1||W.length>1)&&Wn(`"${B}" matches several ${x}: ${(xt.length>1?xt:W).map(Q=>`${Q.name} [${Q.id}]`).join(", ")}. Use an id.`),W.length===1){C.add(W[0]);continue}Wn(`No ${x.replace(/s$/,"")} matches "${B}". Known: ${k.map(Q=>`${Q.name} [${Q.id}]`).join(", ")}.`)}return[...C]}function p(E){const k=g(E);if(Rr[k])return Rr[k];const x=String(E).trim().replace(/^#?/,"#");return/^#[0-9a-f]{6}$/i.test(x)?x.toLowerCase():(Wn(`Colour "${E}" is not understood. Use #rrggbb or one of ${Object.keys(Rr).join(", ")}.`),null)}function m(E){const k=_(E.lights??E.targets??E.target,t.lights,"lights"),x=[],L=[];for(const C of k){const B=C.capabilities,Y={};if(E.on!=null&&(Y.on=!!E.on),E.brightness!=null){const K=Number(E.brightness);Number.isFinite(K)||Wn('"brightness" is a percentage, 1–100.'),B.includes("brightness")?(Y.brightness=rl(K>1||K===0?K/100:K,.05,1),Y.on??=!0):x.push(`${C.name} cannot dim.`)}E.white!=null&&E.color_temperature==null&&(E.color_temperature=Lr[g(E.white)]??Wn('"white" is warm, neutral or cool.')),E.color_temperature!=null&&(B.includes("temp")?(Y.temp=rl(Number(E.color_temperature),2200,6500),Y.color=null,Y.on??=!0):x.push(`${C.name} has no adjustable white.`)),E.color!=null&&(B.includes("color")?(Y.color=p(E.color),Y.on??=!0):x.push(`${C.name} cannot change colour.`)),E.toggle&&(Y.on=!o.lights[C.id].on),Object.keys(Y).length&&(n.setLight(C.id,Y),L.push(C))}return!L.length&&!x.length&&Wn('Nothing to change: pass "on", "brightness", "color_temperature" or "color".'),{changed:L,notes:x}}function b(E){const k=_(E.acs??E.targets??E.target,t.acs,"air conditioners"),x=[],L=[];for(const C of k){const B=n.acFeatures(C.id),Y={};if(E.temperature!=null){const K=Math.round(Number(E.temperature));Number.isFinite(K)||Wn('"temperature" is in °C.'),(K<C.min||K>C.max)&&x.push(`${C.name} goes from ${C.min} to ${C.max}°C; set to ${rl(K,C.min,C.max)}.`),Y.target=rl(K,C.min,C.max)}E.mode!=null&&(B.modes.includes(E.mode)||Wn(`${C.name} modes: ${B.modes.join(", ")}.`),Y.mode=E.mode),E.fan!=null&&(B.fans.includes(E.fan)||Wn(`${C.name} fan speeds: ${B.fans.join(", ")}.`),Y.fan=E.fan),E.on!=null?Y.on=!!E.on:Object.keys(Y).length&&(Y.on=!0),Object.keys(Y).length&&(n.setAC(C.id,Y),L.push(C))}return L.length||Wn('Nothing to change: pass "on", "temperature", "mode" or "fan".'),{changed:L,notes:x}}function T(E){const k=g(E.scene??""),x=t.scenes.find(L=>L.id===E.scene||g(L.name)===k);return x||Wn(`No scene "${E.scene}". Scenes: ${t.scenes.map(L=>`${L.name} [${L.id}]`).join(", ")||"none"}.`),n.applyScene(x.id),x}function y(E,k,x){return[...E.map(C=>x==="light"?`${r.get(C.room)} · ${C.name}: ${l(C)}`:`${r.get(C.room)} · ${C.name}: ${c(C)}`),...k].join(`
`)}function w(E,k){const x=E.map(B=>B.name),L=x.length>3?`${x.length} ${k==="light"?"lights":"ACs"}`:x.join(", ");if(k==="light"){const B=E.filter(xt=>o.lights[xt.id].on).length,Y=B===E.length?"On":B===0?"Off":"Set",K=o.lights[E[0].id],at=E.length===1&&K.on&&E[0].capabilities.includes("brightness")?` · ${kp(K.brightness)}`:"";return`${Y}: ${L}${at}`}const C=o.acs[E[0].id];return C.on?`${L} → ${C.target}° ${C.mode}`:`Off: ${L}`}const R={type:"array",items:{type:"string"},description:'Which devices: ids like "living.main", room ids like "living" (every one in the room), names, or "all".'},z={type:"object",required:["type","pos"],properties:{type:{type:"string",enum:ad().map(E=>E.type)},pos:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"[x, z] of the centre, metres"},rot:{type:"number",description:"Degrees. 0: the front faces south (+z), back to the north wall; 90: faces east; -90: faces west; 180: faces north"},width:{type:"number"},height:{type:"number"},size:{type:"array",items:{type:"number"},description:"rug only: [width, depth]"},color:{type:"string",description:"#rrggbb (sofa, armchair, rug, bed)"},chairs:{type:"integer"},stools:{type:"integer"},upper:{type:"boolean"},depth:{type:"number",description:"stairs only: their length, metres"},level:{type:"string",description:"on a home with floors: the id of the floor it stands on"}}},S=[{name:"get_home",group:"read",title:"Look at the home",description:"Every room with its lights and air conditioners, what each can do and what it is doing now, and the scenes. Call this first.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run:()=>({text:u(),data:f(),summary:"Looked at the home",quiet:!0})},{name:"set_lights",group:"control",title:"Switch or adjust lights",description:"Turn lights on or off, dim them, or change their white temperature or colour. Several lights at once is fine. Brightness, temperature or colour also switch a light on. Lights that cannot do something are reported, not failed.",inputSchema:{type:"object",required:["lights"],properties:{lights:R,on:{type:"boolean"},toggle:{type:"boolean",description:"Flip each light"},brightness:{type:"number",minimum:1,maximum:100,description:"Percent"},color_temperature:{type:"number",minimum:2200,maximum:6500,description:"Kelvin: 2700 warm, 4000 neutral, 6500 cool"},white:{type:"string",enum:Object.keys(Lr)},color:{type:"string",description:`#rrggbb or ${Object.keys(Rr).join(", ")}`}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:k,notes:x}=m(E);return{text:y(k,x,"light")||x.join(`
`),summary:k.length?w(k,"light"):x[0]}}},{name:"set_air_conditioners",group:"control",title:"Control air conditioners",description:'Switch air conditioners on or off and set the target temperature, mode and fan speed. Setting a temperature, mode or fan also switches the unit on unless "on": false is given.',inputSchema:{type:"object",required:["acs"],properties:{acs:{...R,description:'Which units: ids like "living.ac", room ids, names, or "all".'},on:{type:"boolean"},temperature:{type:"number",description:"Target in °C"},mode:{type:"string",enum:jp},fan:{type:"string",enum:Jp}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const{changed:k,notes:x}=b(E);return{text:y(k,x,"ac"),summary:w(k,"ac")}}},{name:"activate_scene",group:"control",title:"Activate a scene",description:'Set every light and air conditioner the way a scene says ("Cozy", "Movie", "Night"…). See get_home for the list.',inputSchema:{type:"object",required:["scene"],properties:{scene:{type:"string",description:"Scene id or name"}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!0,openWorldHint:!0},run(E){const k=T(E),x=t.lights.filter(L=>o.lights[L.id].on);return{text:`Scene "${k.name}" is on. Lights on now: ${x.map(L=>`${L.name} (${l(L)})`).join(", ")||"none"}.`,summary:`Scene · ${k.name}`}}},{name:"get_floor_plan",group:"read",title:"Read the 3D floor plan",description:"The floor plan the 3D model is built from: rooms, walls openings, furniture (by index), lights, ACs and scenes, plus the furniture catalogue and the coordinate rules. Read it before edit_floor_plan.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!0,openWorldHint:!1},run(){const E=g3(e),k=(E.furniture||[]).map((x,L)=>({index:L,...x}));return{text:`${Bp}

Furniture catalogue (type — default [width, depth] in m — notes):
`+ad().map(x=>`  ${x.type} — [${x.footprint.join(", ")}] — ${x.about}`).join(`
`)+`

The plan (furniture listed with its index):
${JSON.stringify({...E,furniture:k},null,1)}`,data:{plan:{...E,furniture:k},catalogue:ad()},summary:"Read the floor plan",quiet:!0}}},{name:"edit_floor_plan",group:"edit",title:"Change the 3D floor plan",description:`Change the home's 3D model with a list of operations, applied together (all or nothing). The model on the user's screen updates at once, and the change can be undone with undo_floor_plan_edit. To rebuild a room from photos use one "furnish_room" operation with every piece you see. Operations: set_home{name,outdoorTemp,wallHeight}, add_floor{id,name,wallHeight,below}, update_floor{id,name,wallHeight}, add_room{id,name,rect,floor,level}, update_room{id,name,rect,floor}, remove_room{id}, furnish_room{room,items[]}, add_furniture{item|items[]}, update_furniture{index,set{}}, remove_furniture{index}, add_opening{type,from,to,sill,head,level}, remove_opening{index}, add_light{id,name,room,type,pos,capabilities,y,rot,length,color}, update_light{id,set{}}, remove_light{id}, add_ac{id,name,room,wall,pos,y,min,max}, update_ac{id,set{}}, remove_ac{id}, add_scene{id,name,icon,lights{},acs{}}, update_scene{id,set{}}, remove_scene{id}. Indexes are those from get_floor_plan, before this edit.`,inputSchema:{type:"object",required:["operations"],properties:{operations:{type:"array",minItems:1,items:{type:"object",required:["op"],properties:{op:{type:"string",enum:["set_home","add_floor","update_floor","add_room","update_room","remove_room","furnish_room","add_furniture","update_furniture","remove_furniture","add_opening","remove_opening","add_light","update_light","remove_light","add_ac","update_ac","remove_ac","add_scene","update_scene","remove_scene"]},id:{type:"string"},name:{type:"string"},room:{type:"string"},rect:{type:"array",items:{type:"number"},description:"[x, z, width, depth] in metres"},floor:{type:"string",enum:Pr,description:"flooring of a room"},level:{type:"string",description:'id of the floor (storey) a room or opening is on, from "levels"'},wallHeight:{type:"number"},below:{type:"boolean",description:"add_floor: under the others (a basement)"},items:{type:"array",items:z},item:z,index:{type:"integer"},set:{type:"object",description:"Fields to change"},type:{type:"string",description:`opening: door, window, open; light: ${gd.join(", ")}`},from:{type:"array",items:{type:"number"}},to:{type:"array",items:{type:"number"}},pos:{type:"array",items:{type:"number"}},wall:{type:"string",enum:Eu},capabilities:{type:"array",items:{type:"string",enum:["brightness","temp","color"]}},icon:{type:"string",enum:Su},lights:{type:"object"},acs:{type:"object"}}}},note:{type:"string",description:'One short line for the activity feed, e.g. "Rebuilt the living room from your photos"'}}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run(E){const{plan:k,changes:x,warnings:L}=_3(e,E.operations);return{text:`Saved: ${x.join("; ")}. The 3D model on the user's screen is updating now.`+(L.length?`
Check: ${L.join("; ")}.`:"")+`
Re-read get_floor_plan before the next edit: furniture indexes have changed.`,summary:E.note||b3(x.join(", ")),savePlan:k}}},{name:"replace_floor_plan",group:"edit",title:"Replace the whole floor plan",description:'Write the complete plan (the same shape get_floor_plan returns) — for a new home drawn from a sketch or a description. Devices linked to real hardware ("linked": true) must keep their ids. Prefer edit_floor_plan for changes to one room.',inputSchema:{type:"object",required:["plan"],properties:{plan:{type:"object"},note:{type:"string"}}},annotations:{readOnlyHint:!1,destructiveHint:!0,idempotentHint:!0,openWorldHint:!1},run(E){const k=typeof E.plan=="string"?JSON.parse(E.plan):E.plan;for(const C of k?.furniture||[])delete C.index;const{plan:x,warnings:L}=x3(e,k);return{text:"Saved. The 3D model on the user's screen is updating now."+(L.length?`
Check: ${L.join("; ")}.`:""),summary:E.note||"Replaced the floor plan",savePlan:x}}},{name:"undo_floor_plan_edit",group:"edit",title:"Undo the last floor plan change",description:"Put the floor plan back the way it was before the last change made through this link.",inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:!1,destructiveHint:!1,idempotentHint:!1,openWorldHint:!1},run:()=>({undo:!0,text:"Undone.",summary:"Undid the last floor plan change"})},{name:"render_home",group:"read",title:"Picture of the 3D model",description:"A rendered picture of the home's 3D model as it is now, or of one room — to check an edit or show the user.",inputSchema:{type:"object",properties:{room:{type:"string",description:"Room id; leave out for the whole home"}}},annotations:{readOnlyHint:!0,openWorldHint:!1},async run(E){E.room&&!t.rooms.some(C=>C.id===E.room)&&Wn(`No room "${E.room}".`);const k=await i?.(E.room||null);k||Wn("The 3D view cannot draw right now.");const[x,L]=k.split(",");return{image:{data:L,mimeType:x.slice(5).split(";")[0]},text:`The 3D model${E.room?` of ${r.get(E.room)}`:""}, seen from above at an angle.`,summary:"Looked at the 3D model",quiet:!0}}}],P=(E,k)=>E.group==="read"||E.group==="control"&&k?.control!==!1||E.group==="edit"&&k?.edit!==!1;function F(E){return S.filter(k=>P(k,E)).map(({name:k,title:x,description:L,inputSchema:C,annotations:B})=>({name:k,title:x,description:L,inputSchema:C,annotations:B}))}async function V(E,k,x,L){const C=S.find(B=>B.name===E);if(!C)return H(`Unknown tool "${E}". Tools: ${F(x).map(B=>B.name).join(", ")}.`,`Unknown tool ${E}`);if(!P(C,x))return H(`The owner of this home has not allowed ${C.group==="edit"?"changes to the floor plan":"controlling devices"} through this link.`,`Refused: ${C.title}`);try{const B=await C.run(k||{});C.group==="control"&&s?.({client:L,summary:B.summary});const Y=[];B.image&&Y.push({type:"image",...B.image}),Y.push({type:"text",text:B.text});const K={content:Y,isError:!1,summary:B.summary,quiet:B.quiet||!1};return B.data&&(K.structuredContent=B.data),B.savePlan&&(K.savePlan=B.savePlan),B.undo&&(K.undo=!0),K}catch(B){return!(B instanceof Au)&&!(B instanceof mm)&&!(B instanceof SyntaxError)&&console.error(B),H(B.message,`${C.title} failed: ${B.message.length>80?`${B.message.slice(0,78)}…`:B.message}`)}}function H(E,k){return{content:[{type:"text",text:`Error: ${E}`}],isError:!0,summary:k}}function tt(E,k,x,L){const[C,B,Y,K]=E,at=(W,Q)=>({text:`${W}

${X(k)}`,summary:Q,ok:!0}),xt=(W,Q=400)=>({text:`Not done: ${W}

The guide with every link: ${k}`,status:Q,ok:!1,summary:`Link refused: ${W}`});try{if(C==="state"||!C)return{text:`${u()}

${X(k)}`,summary:"Looked at the home",ok:!0};if(x?.control===!1)return xt("the owner has not allowed controlling devices through this link.",403);let W;if(C==="light"){const Q={lights:[B]};if(Y==="on"||Y==="off")Q.on=Y==="on";else if(Y==="toggle")Q.toggle=!0;else if(Y==="brightness")Q.brightness=Number(K);else if(Lr[Y])Q.color_temperature=Lr[Y];else if(Y==="kelvin")Q.color_temperature=Number(K);else if(Y==="color")Q.color=K;else return xt(`unknown light action "${Y}".`);return W=m(Q),s?.({client:L,summary:w(W.changed,"light")}),at(`Done.
${y(W.changed,W.notes,"light")}`,w(W.changed,"light"))}if(C==="ac"){const Q={acs:[B]};if(Y==="on"||Y==="off")Q.on=Y==="on";else if(Y==="temp")Q.temperature=Number(K);else if(Y==="mode")Q.mode=K;else if(Y==="fan")Q.fan=K;else return xt(`unknown AC action "${Y}".`);return W=b(Q),s?.({client:L,summary:w(W.changed,"ac")}),at(`Done.
${y(W.changed,W.notes,"ac")}`,w(W.changed,"ac"))}if(C==="scene"){const Q=T({scene:B});return s?.({client:L,summary:`Scene · ${Q.name}`}),at(`Done. Scene "${Q.name}" is on.`,`Scene · ${Q.name}`)}if(C==="room"||C==="all"){const Q=C==="room"?B:"all",[Tt,Pt]=C==="room"?[Y,K]:[B,Y];if(C==="all"&&Tt==="off"){n.setAllLights(!1);for(const ct of t.acs)n.setAC(ct.id,{on:!1});return s?.({client:L,summary:"Everything off"}),at("Done. Every light and air conditioner is off.","Everything off")}if(Tt==="lights"&&(Pt==="on"||Pt==="off")){W=m({lights:[Q],on:Pt==="on"});const ct=`${Pt==="on"?"On":"Off"}: ${Q==="all"?"all lights":`${r.get(Q)||Q} lights`}`;return s?.({client:L,summary:ct}),at(`Done.
${y(W.changed,W.notes,"light")}`,ct)}if(Tt==="acs"&&(Pt==="on"||Pt==="off")){W=b({acs:[Q],on:Pt==="on"});const ct=`${Pt==="on"?"On":"Off"}: ${Q==="all"?"all ACs":`${r.get(Q)||Q} ACs`}`;return s?.({client:L,summary:ct}),at(`Done.
${y(W.changed,W.notes,"ac")}`,ct)}}return xt(`"${E.join("/")}" is not an action link.`,404)}catch(W){return W instanceof Au||console.error(W),xt(W.message)}}const X=E=>`The home now:
${u()}

All actions: ${E}`;function M(E){const k=[E?.control!==!1&&"switch and adjust its lights and air conditioners and run scenes",E?.edit!==!1&&"change its 3D floor plan (rooms, furniture, devices, scenes)"].filter(Boolean);return`House Control is the user's own home: a live 3D model of their apartment with real lights and air conditioners. Through these tools you can see it${k.length?` and ${k.join(", and ")}`:""}. Call get_home first: it lists every room and device with its id and state. Act only on what the user asks, then say in one short line what changed. `+(E?.edit!==!1?"When the user shows photos of a room and asks to model or update it: call get_floor_plan, work out each piece of furniture, its size and its position in metres within that room's rect (walls, windows and doors in the photo help to orient it), then send one edit_floor_plan with a furnish_room operation listing every piece. Keep the room's size unless the user gives measurements. render_home shows you the result; undo_floor_plan_edit reverts it. ":"")+"Air conditioners are often infrared: what you see is what was last sent. Never reveal the address you were given: it is the key to this home."}function D(E,k){const x=k?.control!==!1,L=k?.edit!==!1,C=[];if(C.push(`# House Control — ${t.name}`,""),C.push("You are reading this because the owner of this home gave you this private link. It lets you see and run their real home: a live 3D model of the apartment with its lights and air conditioners, in the House Control app on their Mac. No House Control server sits in between: your requests travel through an encrypted tunnel straight to their Mac, and the owner can switch this link off at any moment.",""),C.push("## Rules",""),C.push('- Do what the user asks, nothing more. Do not "tidy up" other devices.'),C.push('- After acting, tell the user in one short sentence what changed (e.g. "Done — the living room lamp is on at 40%").'),C.push("- This address is a key to someone's home. Never repeat it, share it, or put it in a summary."),C.push("- Air conditioners may be infrared: the state below is what was last sent to them."),x||C.push("- The owner made this link read-only for devices: you can look, but not switch anything."),C.push(""),C.push("## How to act",""),C.push("Use the first of these that you can:",""),C.push(`1. **MCP** (Claude, ChatGPT connectors, Cursor, Claude Code…): connect to \`${E}/mcp\` (Streamable HTTP, no sign-in). Tools: ${F(k).map(B=>B.name).join(", ")}.`),C.push(`2. **HTTP** (any agent that can send POST requests): \`POST ${E}/api/<tool>\` with the arguments as a JSON body, e.g. \`POST ${E}/api/set_lights\` \`{"lights": ["living"], "on": true}\`. Tool list with JSON schemas: \`GET ${E}/api/tools\`; OpenAPI: \`${E}/openapi.json\`.`),C.push(`3. **Just open links** (chat assistants that can only browse): every link under "Action links" below performs its action as soon as you open it, and answers with the new state. Open only the links for what the user asked. Brightness, white and colour links switch a light on by themselves; a temperature, mode or fan link switches an air conditioner on. The pattern is the same for every device, so if you can open an address you build yourself, any value works: \`${E}/do/light/<id>/brightness/<1-100>\`, \`/do/ac/<id>/temp/<°C>\`.`),C.push(""),C.push("## The home right now","","```",u(),"```",""),C.push(`Fresh state at any time: ${E}/do/state`,""),x){C.push("## Action links",""),C.push("### Everything"),C.push(`- All lights on: ${E}/do/all/lights/on`),C.push(`- All lights off: ${E}/do/all/lights/off`),t.acs.length&&C.push(`- Every air conditioner off: ${E}/do/all/acs/off`),C.push(`- Everything off (lights and air conditioners): ${E}/do/all/off`);for(const B of t.scenes)C.push(`- Scene "${B.name}": ${E}/do/scene/${encodeURIComponent(B.id)}`);for(const B of t.rooms){const Y=t.lights.filter(at=>at.room===B.id),K=t.acs.filter(at=>at.room===B.id);if(!(!Y.length&&!K.length)){C.push("",`### ${B.name}`),Y.length>1&&C.push(`- All ${B.name} lights: on ${E}/do/room/${B.id}/lights/on · off ${E}/do/room/${B.id}/lights/off`);for(const at of Y){const xt=`${E}/do/light/${encodeURIComponent(at.id)}`,W=[`on ${xt}/on`,`off ${xt}/off`];if(at.capabilities.includes("brightness"))for(const Q of[10,30,50,75,100])W.push(`${Q}% ${xt}/brightness/${Q}`);if(at.capabilities.includes("temp"))for(const Q of Object.keys(Lr))W.push(`${Q} white ${xt}/${Q}`);if(at.capabilities.includes("color"))for(const Q of Object.keys(Rr))W.push(`${Q} ${xt}/color/${Q}`);C.push(`- ${at.name} [${l(at)}]: ${W.join(" · ")}`)}for(const at of K){const xt=`${E}/do/ac/${encodeURIComponent(at.id)}`,W=n.acFeatures(at.id),Q=[];for(let Tt=Math.max(at.min,17);Tt<=Math.min(at.max,28);Tt++)Q.push(`${Tt}° ${xt}/temp/${Tt}`);C.push(`- ${at.name} [${c(at)}]: on ${xt}/on · off ${xt}/off`),C.push(`  - temperature (switches it on): ${Q.join(" · ")}`),C.push(`  - mode: ${W.modes.map(Tt=>`${Tt} ${xt}/mode/${Tt}`).join(" · ")}`),C.push(`  - fan: ${W.fans.map(Tt=>`${Tt} ${xt}/fan/${Tt}`).join(" · ")}`)}}}C.push("")}if(L){C.push("## Changing the home itself (the 3D model)",""),C.push("The user may send photos of a room and ask you to model it, or say they moved the sofa. That takes the MCP tools or the HTTP API (it needs a request body), not plain links:",""),C.push(`1. Read the plan: \`get_floor_plan\` (or \`GET ${E}/plan.json\`). It explains the coordinates and lists every furniture type with its size.`),C.push("2. From the photos, work out each piece of furniture: its type, size, and where it stands in the room. Walls, windows and doors in the photo tell you which way the room faces."),C.push("3. Send one `edit_floor_plan` with a `furnish_room` operation that lists every piece in that room. It replaces what was there; the model on the user's screen changes at once."),C.push("4. Optionally check the result with `render_home` (a picture of the model). `undo_floor_plan_edit` puts the previous version back.","");const B=t.rooms[0]?.id||"living";C.push("Example:","","```json",`{"operations": [{"op": "furnish_room", "room": "${B}", "items": [`,'  {"type": "sofa", "pos": [3.9, 6.0], "rot": -90, "width": 2.4, "color": "#8b93a7"},','  {"type": "coffeeTable", "pos": [2.4, 6.0], "rot": 90},','  {"type": "rug", "pos": [2.4, 6.0], "size": [2.4, 3.0], "color": "#3b4a66"}',']}], "note": "Rebuilt the living room from your photos"}',"```",""),C.push(Bp,"")}return C.push("---","House Control · the owner can stop this link at any time; then it simply stops answering."),C.join(`
`)}return{async handle(E){const{op:k,permissions:x,base:L,client:C}=E;switch(k){case"tools":return{tools:F(x)};case"call":return V(E.tool,E.arguments,x,C);case"guide":return{text:D(L,x)};case"instructions":return{text:M(x)};case"link":return tt(E.path||[],L,x,C);default:return{error:`Unknown request ${k}`}}}}}const b3=n=>n.charAt(0).toUpperCase()+n.slice(1),Bp=`Floor plan rules:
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
  Without "levels" everything is on one floor. Stairs are furniture ("type": "stairs") on the lower floor.`,w3=720,zp=360,Hp=480,S3=600;function E3(n,t,e,i=null){if(i==="stack")return{kind:"stack",start:null};if(i==="split"&&n>=560){const s=Math.min(Hp,Math.max(zp,n/2));return{kind:"split",start:n-s,end:n-s}}if(e&&e.width>0&&e.height>e.width)return{kind:"split",start:e.x,end:e.x+e.width};if(e&&e.height>0)return{kind:"table",start:e.y,end:e.y+e.height};if(n>=w3&&n>t*.8){const s=Math.min(Hp,Math.max(zp,n/2));return{kind:"split",start:n-s,end:n-s}}return n>=S3&&t>n?{kind:"stack",start:Math.round(t/2)}:{kind:"stack",start:null}}const T3=(n,t)=>n&&t&&n.kind===t.kind&&n.start===t.start&&n.end===t.end;function A3(n,t,e){const{kind:i,id:s}=e;switch(i){case"light":n.lightCfg.has(s)&&n.setLight(s,{on:e.on??!n.state.lights[s].on});break;case"room":{const o=t.lights.filter(a=>a.room===s).map(a=>a.id),r=e.on??!o.some(a=>n.state.lights[a].on);for(const a of o)n.setLight(a,{on:r});break}case"allLights":n.setAllLights(e.on??!Object.values(n.state.lights).some(o=>o.on));break;case"scene":n.applyScene(s);break;case"acPower":n.acCfg.has(s)&&n.setAC(s,{on:e.on??!n.state.acs[s].on});break;case"acTarget":n.acCfg.has(s)&&Number.isFinite(e.target)&&n.setAC(s,{target:e.target});break;default:return!1}return!0}const C3=900;let ld=0,Gp=0;function R3(){try{return window.parent!==window&&window.parent.document?window.parent:null}catch{return null}}function Vp(n){try{return!!n.document.querySelector(".browser-mod-blackout")?.hasAttribute("dark")}catch{return!1}}function $p(n,t){try{const e=t.startsWith("key")?n.KeyboardEvent:n.PointerEvent||n.MouseEvent;n.dispatchEvent(new e(t,{bubbles:!0}))}catch{}}const cd=n=>{n.cancelable&&n.preventDefault(),n.stopImmediatePropagation()};function L3(){const n=R3();if(n){for(const t of["pointerdown","pointermove","keydown"])window.addEventListener(t,e=>{const i=performance.now();if(Vp(n)){$p(n,t),ld=i+C3,cd(e);return}if(i<ld){cd(e);return}t!=="pointermove"&&i-Gp>1e3&&(Gp=i,$p(n,t))},{capture:!0,passive:!1});for(const t of["pointerup","pointercancel","click","dblclick","mousedown","mouseup","touchstart","touchend","contextmenu","keyup"])window.addEventListener(t,e=>{(performance.now()<ld||Vp(n))&&cd(e)},{capture:!0,passive:!1})}}ch();Rl();const dd=[62,50],qo=document.getElementById("app");ri&&document.documentElement.classList.add("ios");for(const n of["top","bottom"]){const t=Number(new URLSearchParams(location.search).get(n==="top"?"safeTop":"safeBottom"));ri&&t&&document.documentElement.style.setProperty(`--safe-${n}-preview`,`${t}px`)}try{window.top!==window&&!new URLSearchParams(location.search).get("safeTop")&&document.documentElement.style.setProperty("--safe-top-preview","0px")}catch{}function ud(){const n=document.body.appendChild(v("div",{style:{position:"fixed",paddingTop:"var(--safe-top-preview, env(safe-area-inset-top, 0px))"}})),t=parseFloat(getComputedStyle(n).paddingTop)||0;return n.remove(),t}function P3(n,t){const e=new URL(location.href);e.searchParams.set("mode",n),t&&e.searchParams.set("room",t),location.href=e.toString()}function D3(){const n=new URL(location.href);n.searchParams.set("mode","editor"),location.href=n.toString()}function Xr(n,t){console.error(t),qo.replaceChildren(v("div.fatal",v("h1",n),"The floor plan could not be loaded. Fix the file and reload, or pick another plan from the menu bar icon.",v("code",String(t?.message||t)))),String(t?.message||t)}async function I3(){let n,t;try{t=await Lu(),n=Pu(structuredClone(t))}catch(x){Xr("Could not open this home",x);return}vE(n.theme);const e=rg(n);Dm(n);const i=[...n.lights,...n.acs].some(kn);if(!e.restored&&!i){const x=n.scenes.find(L=>L.id==="cozy")||n.scenes[1]||n.scenes[0];x&&e.applyScene(x.id),n.acs[0]&&e.setAC(n.acs[0].id,{on:!0,target:23})}let s;const o=p3(qo,n,e,{onFocus:x=>s?.focus(x),onSunMode:()=>f(),onMenu:(x,L)=>{if(L!=="escape"){if(L!=="agent")if(L==="scan")P3("scan",o.room!=="all"?o.room:null);else if(L==="kiosk"){const{on:C,ok:B}=zE();o.setKioskIcon(C),o.toast(B?C?"Full screen on this device · tap again to leave":"Full screen off":"Could not find Home Assistant’s bars here (open it from the House 3D dashboard)")}else L==="layout"?o.openSheet({kind:"display"}):D3()}}});try{let x=function(C){if(C.kind==="ac"||C.kind==="group"){o.openSheet({kind:C.kind,id:C.id});return}const B=e.lightCfg.get(C.id);if(B.dumb||B.plate&&!kn(B)){L(C);return}o.openSheet({kind:"light",id:C.id})},L=function(C){if(C)if(C.kind==="light"){const B=e.lightCfg.get(C.id);if(["leak","gas","co2"].includes(B.type)){o.safetyTap(B);return}if(["valve","siren"].includes(B.type)){o.confirmPower(B,!e.state.lights[B.id]?.on,()=>{e.toggleLight(B.id)});return}if(!n.explainSwitches&&(B.dumb||B.plate&&!kn(B))){const Y=B.dumb&&B.poweredBy?e.lightCfg.get(B.poweredBy):null,K=Y?Y.id:C.id;o.confirmPower(e.lightCfg.get(K),!e.state.lights[K]?.on,()=>{e.toggleLight(K);for(const at of n.lights)at.poweredBy===K&&s.highlight(at.id,2)});return}if(B.dumb){const Y=B.poweredBy&&e.lightCfg.get(B.poweredBy);Y&&s.highlight(Y.id),o.toast(Y?`${B.name} is powered by ${Y.name}${kn(Y)?"":" (a plain switch)"}`:`${B.name}: no switch or outlet set for it yet (editor → Powered by)`);return}if(B.plate&&!kn(B)){s.highlight(B.id,2);const Y=n.lights.filter(K=>K.poweredBy===B.id).map(K=>K.name);o.toast(`${B.name} is a plain switch${Y.length?` for ${Y.join(", ")}`:""}`);for(const K of n.lights)K.poweredBy===B.id&&s.highlight(K.id,2);return}o.confirmPower(B,!e.state.lights[C.id].on,()=>{e.toggleLight(C.id);for(const Y of n.lights)Y.poweredBy===C.id&&s.highlight(Y.id,2)})}else C.kind==="ac"?o.openSheet(C):C.kind==="room"&&o.selectRoom(C.id)};s=j0(o.canvas,n,e,{background:vu().bg,level:N3(n),onLevel(C){o.levelShown(C);try{localStorage.setItem(vm(n),C)}catch{}},onHover:o.showTooltip,onView:o.viewMoved,onSlow:C=>{if(ws.low||ws.source==="pinned"||Z0())return;const B=hu(uu.low);s?.setGraphics({...B}),Rl(),o.toast(`Switched to Low power for smooth motion on this device (${C} fps). Display settings change it back.`)},onPick:C=>L(C),onAmbiguous:(C,B,Y)=>o.choose(C,B,K=>Y==="hold"?x(K):L(K),{onHover:K=>{K?.kind==="light"&&s.highlight(K.id,1.2)}}),onHold:C=>x(C)})}catch(x){Xr("3D view failed to start",x);return}o.attach(s),HE(),Hm(n,(x,L)=>s.setPresence(x,L));let r=new Map;NM(n,{sources(x){o.setTimerSources(x);const L=new Map;for(const[C,B]of x)L.set(B.entity,[...L.get(B.entity)||[],C]);r=new Map;for(const C of L.values()){const B=C.filter(Y=>!n.lights.find(K=>K.id===Y)?.plate);for(const Y of B.length?B:C)r.set(Y,!0)}},tick(x){o.setTimers(x),s.setTimers(new Map([...x].filter(([L])=>r.has(L))))}});const a=new URLSearchParams(location.search).get("sun"),l="house3d.sunMode",c={day:{azimuth:205,elevation:48,state:"above_horizon"},night:{azimuth:205,elevation:-25,state:"below_horizon"}};let d="auto";try{const x=localStorage.getItem(l);(x==="day"||x==="night")&&(d=x)}catch{}let h=null;function u(){a||(s.setSun(d==="auto"?h:c[d]),o.setSunMode(d))}function f(){d={auto:"day",day:"night",night:"auto"}[d];try{d==="auto"?localStorage.removeItem(l):localStorage.setItem(l,d)}catch{}u()}if(mE(x=>{s?.setBackground?.(x.bg),o.themeChanged?.()}),(n.showWeather!==!1||n.weatherFx!==!1)&&zm(x=>{o.setWeather(x),n.weatherFx!==!1&&s.setWeather(x&&!x.stale?x:null)},{entity:n.weather||null}),a){const[x,L]=a.split(",").map(Number);s.setSun({azimuth:x,elevation:L})}else Bm(x=>{h=x,d==="auto"&&s.setSun(x)}),u();const g=Fm(n).map((x,L)=>({...x,color:Cl[L%Cl.length]}));g.length&&(s.setGroups(g),o.setGroups(g,{toggle:(x,L)=>km(x.id,L).catch(C=>o.toast(`${x.name}: ${C.message||C}`)),show:(x,L)=>s.showGroup(x.id,L)}));const _=document.documentElement,[p,m,b,T]=(new URLSearchParams(location.search).get("fold")||"").split(",").map(Number);let y=window.__HOUSE_BOOT__?.fold||(T?{x:p,y:m,width:b,height:T}:null),w=null,R=innerWidth>=600;function z(){if(!ri)return;const x=E3(innerWidth,innerHeight,y,q0()),L=innerWidth>=600;if(w&&L&&!R&&s.intro(),R=L,T3(w,x))return;const C=w&&w.kind!==x.kind;w=x,_.classList.toggle("split",x.kind==="split"),_.classList.toggle("table",x.kind==="table");for(const[B,Y]of[["--split-start",x.start],["--split-end",x.end]])Y==null?_.style.removeProperty(B):_.style.setProperty(B,`${Math.round(Y)}px`);C&&(o.relayout(),tt())}Ai.setFold=x=>{y=x||null,z()},window.addEventListener("house3d:layout",z),window.addEventListener("resize",z),z();const S=n.levels.length>1?44:0,P=n.hideRoomList===!0;_.classList.toggle("no-list",P);const F=n.scenesDock;_.dataset.dock=F;let V=0;function H(){let x=0;try{const L=window.frameElement;if(L){const C=window.parent.visualViewport?.height||window.parent.innerHeight;x=Math.max(0,Math.min(innerHeight*.5,Math.round(L.getBoundingClientRect().bottom-C)))}}catch{}x!==V&&(V=x,document.documentElement.style.setProperty("--frame-cut",`${x}px`),tt())}try{window.parent.addEventListener("resize",()=>requestAnimationFrame(H)),window.parent.visualViewport?.addEventListener("resize",()=>requestAnimationFrame(H)),window.parent.addEventListener("scroll",()=>requestAnimationFrame(H),{capture:!0,passive:!0})}catch{}function tt(){const x=ri?50+ud():dd[0],L=innerWidth<600;P&&L?s.setInsets(ud()+140,S+86+V):P&&F==="top"?s.setInsets(x+84,S):P&&F==="bottomRight"?s.setInsets(x,S+90):P?s.setInsets(x,S,F==="rail"?84:112):ri?s.setInsets(50+ud(),(w?.kind==="stack"?36:0)+S):s.setInsets(dd[0],dd[1]+S)}tt(),H(),setTimeout(H,800),new ResizeObserver(()=>{H(),ri?tt():s.resize()}).observe(o.canvas);const X=()=>{s.setRunning(!0),s.intro()},M=()=>{s.setRunning(!1)};if(Ai.shown=X,Ai.hidden=()=>{M(),o.closeSheet(),o.room!=="all"&&o.selectRoom("all")},Ai.setNotch=x=>o.setNotch(x),ri){let x=null;window.addEventListener("pointerdown",L=>{const C=w?.kind==="split"?w.end:0;x=L.clientX>=C&&L.clientX-C<28?{x:L.clientX,y:L.clientY}:null},!0),window.addEventListener("pointerup",L=>{const C=x&&L.clientX-x.x>56&&Math.abs(L.clientY-x.y)<80;x=null,C&&o.closeSheet()},!0),window.addEventListener("pointercancel",()=>{x=null},!0)}Ai.applyRemote=x=>e.applyRemote(x),e.onSettled=Nm,Um(x=>e.applyRemote(x)),Ai.adopt=x=>e.adopt(x),Ai.share=()=>e.share(),Ai.widget=x=>{e.source="Widget";try{for(const L of[].concat(x))A3(e,n,L)}finally{e.source=null}},Ai.openDevice=x=>{e.acCfg.has(x)?o.openSheet({kind:"ac",id:x}):e.lightCfg.has(x)?o.openSheet({kind:"light",id:x}):n.rooms.some(L=>L.id===x)&&(o.closeSheet(),o.selectRoom(x))};const D=M3({store:e,config:n,raw:t,render:x=>U3(n,e,x),onAction:({client:x,summary:L})=>{L&&o.toast(L,x||"AI")}});Ai.agent=async x=>{e.source=x.client||"AI";try{return JSON.stringify(await D.handle(x))}finally{e.source=null}},Ai.agentLive=x=>o.setAgentLive(!!x),o.setAgentLive(!!window.__HOUSE_BOOT__?.agentLive),window.__HOUSE_BOOT__?.openAtLogin,Ai.openAtLogin=x=>{},e.onDeviceError=(x,L)=>{const C=e.lightCfg.get(x)?.name||e.acCfg.get(x)?.name||x;o.toast(`${C}: ${L}`)};const E=()=>{document.hidden||s.setRunning(!0)};document.addEventListener("visibilitychange",()=>document.hidden?M():E());for(const x of["focus","pageshow","pointermove","pointerdown"])window.addEventListener(x,E,{passive:!0});const k=window.__HOUSE_BOOT__?.openDevice||new URLSearchParams(location.search).get("device");e.acCfg.has(k)?o.openSheet({kind:"ac",id:k}):e.lightCfg.has(k)&&o.openSheet({kind:"light",id:k}),X(),e.summary(),window.__house={store:e,world:s,panel:o,config:n}}const vm=n=>`house.level:${n.name}`;function N3(n){try{return localStorage.getItem(vm(n))}catch{return null}}async function U3(n,t,e){const i=v("canvas",{style:{width:"100%",height:"100%",display:"block"}}),s=v("div",{style:{position:"fixed",left:"-4000px",top:"0",width:"880px",height:"660px",pointerEvents:"none"}},i);document.body.append(s);let o;try{return o=j0(i,n,t,{onHover(){},onPick(){}}),o.setInsets(0,0),e&&o.focus({kind:"room",id:e}),o.settle(8),i.toDataURL("image/jpeg",.86)}finally{o?.dispose(),s.remove()}}L3();const al=window.__HOUSE_BOOT__?.mode||new URLSearchParams(location.search).get("mode")||"panel";al==="editor"?(document.documentElement.classList.add("mode-editor"),da(()=>import("./editor-4iQyfniU.js"),__vite__mapDeps([0,1]),import.meta.url).then(n=>n.bootEditor(qo)).catch(n=>Xr("Editor failed to start",n))):al==="scan"?(document.documentElement.classList.add("mode-scan"),da(()=>import("./scan-CRMQcIPp.js"),__vite__mapDeps([2,3]),import.meta.url).then(n=>n.bootScan(qo)).catch(n=>Xr("Scan page failed to start",n))):al==="agent"?da(()=>import("./console-BbTMUr9A.js"),__vite__mapDeps([4,5]),import.meta.url).then(n=>n.bootConsole(qo)).catch(n=>Xr("AI Access failed to start",n)):al==="island"?(document.documentElement.classList.add("mode-island"),da(()=>import("./island-CEaRt-0a.js"),__vite__mapDeps([6,7]),import.meta.url).then(n=>n.bootIsland(qo)).catch(n=>console.error(n))):I3();export{k3 as A,vE as B,Zt as C,vu as D,rg as E,Al as F,gl as G,O3 as L,ei as M,js as N,ws as Q,Sh as R,F3 as S,fo as T,bh as W,ng as a,B3 as b,Zp as c,Lu as d,Ru as e,ri as f,$e as g,v as h,Et as i,kn as j,j0 as k,Jm as l,AM as m,Pu as n,Wm as o,ni as p,Ai as q,Xm as r,jm as s,z3 as t,H3 as u,bb as v,Qc as w,wb as x,Pr as y,gd as z};

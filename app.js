const devices=[["iPhone 17 Pro","Central command centre","▣",true],["Apple Watch SE 2","Wrist controls","◷",true],["AirPods","Audio and voice","♫",true],["GoPro HERO12","Photography and recording","◎",true],["Meta Quest 3","Immersive workspace","◇",true],["Xbox Series X","Gaming system","⌁",true]];
const modes={Everyday:"Your normal daily setup.",Photography:"Ready for photos, video and spotting.",Gaming:"Your gaming setup and audio.",Travel:"Your mobile setup for going out."};
let selected="Everyday",tasks=[];
const $=s=>document.querySelector(s);
function renderDevices(){ $("#deviceList").innerHTML=devices.map((d,i)=>`<div class="device"><div class="device-icon">${d[2]}</div><div class="device-info"><b>${d[0]}</b><small>${d[1]}</small></div><button class="toggle ${d[3]?"on":""}" data-device="${i}">${d[3]?"IN SET":"OFF"}</button></div>`).join("");$("#deviceCount").textContent=devices.length;}
function setMode(name){selected=name;$("#profileName").textContent=name;$("#profileDesc").textContent=modes[name];document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.page==="home"));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="home"));}
function renderTasks(){ $("#missionList").innerHTML=tasks.map((t,i)=>`<li>${t}<button data-remove="${i}" aria-label="Remove task">×</button></li>`).join("");$("#missionCount").textContent=tasks.length;}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===b.dataset.page));}));
document.addEventListener("click",e=>{const jump=e.target.closest("[data-jump]");if(jump)document.querySelector(`[data-page="${jump.dataset.jump}"]`).click();const mode=e.target.closest("[data-mode]");if(mode)setMode(mode.dataset.mode);const dev=e.target.closest("[data-device]");if(dev){const d=devices[+dev.dataset.device];d[3]=!d[3];renderDevices();}const rem=e.target.closest("[data-remove]");if(rem){tasks.splice(+rem.dataset.remove,1);renderTasks();}});
$("#addMission").addEventListener("click",()=>{const v=$("#missionInput").value.trim();if(v){tasks.push(v);$("#missionInput").value="";renderTasks();}});
$("#missionInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("#addMission").click();});
renderDevices();renderTasks();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

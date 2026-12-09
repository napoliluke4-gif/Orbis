// Shared campaign/profile contract; existing storage keys retained for migration.
const OrbisCore={version:1, get active(){return campaigns[activeGov]||null}, get kp(){return Math.max(0,Number(learning.kp)||0)},get xp(){return campaigns.reduce((sum,c)=>sum+(Number(c.xp)||0),0)},canUnlock(k){return this.kp>=k},snapshot(){return {version:this.version,kp:this.kp,xp:this.xp,active:activeGov,campaigns:campaigns.length}},save(){govSave();persistAcademy();saveProfile();storeDesign()}};
if(!Array.isArray(campaigns))campaigns=[];
if(!Number.isInteger(activeGov)||activeGov<0||activeGov>=campaigns.length)activeGov=-1;
if(!learning||typeof learning!=='object')learning={done:{},kp:0,session:null};
learning.kp=OrbisCore.kp;learning.done=learning.done||{};
window.addEventListener('pagehide',()=>OrbisCore.save());

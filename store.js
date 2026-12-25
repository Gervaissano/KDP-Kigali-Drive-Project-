const KEY='kdd';
const blank=()=>({players:{},settings:{police:1,time:1,notice:''},admin:''});
function read(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)))}catch(e){return blank()}}
function write(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
const newPlayer=()=>({level:1,best:1,money:0,wins:0,caught:0,blocked:false});
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hash=t=>{let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return String(h)};

// logica-test van trialEnd/inTrial los van de pagina
const src=require('fs').readFileSync(require('path').join(__dirname,'..','app','app.js')+'','utf8');
const m=src.match(/const trialEnd=[\s\S]*?const inTrial=p=>trialEnd\(p\)>Date\.now\(\);/)[0];
const day=864e5,now=Date.now();
function run(ME,p){return new Function('ME',m+';return inTrial(arguments[1])')(ME,p)}
const t=(n,a,b)=>console.log(a===b?'OK  ':'FOUT',n);
t('guest nieuw',run(null,{created:now-1*day}),true);
t('guest oud',run(null,{created:now-9*day}),false);
t('remote kind, server: proef loopt',run({trialSrv:true,trialUntil:new Date(now+2*day).toISOString()},{remote:true,created:now}),true);
t('remote NIEUW kind, proef voorbij (valsspelen met nieuw kind)',run({trialSrv:true,trialUntil:new Date(now-1*day).toISOString()},{remote:true,created:now}),false);
t('remote, e-mail al gebruikt (geen trial)',run({trialSrv:true,trialUntil:null},{remote:true,created:now}),false);
t('remote, server nog niet gemigreerd = oude regel',run({trialSrv:false},{remote:true,created:now-1*day}),true);
t('kind-apparaat, proef voorbij',run(null,{remoteId:'x',trialSrv:true,trialUntil:new Date(now-1*day).toISOString(),created:now}),false);

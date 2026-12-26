/* Anonymous attribution: source code and event name only. No test answers, result, IDs or contact data. */
(function(w){
'use strict';
var sources={ig_stories:['instagram','stories','site'],ig_bio:['instagram','bio','site'],tg_lesson:['telegram','organic','free_lesson'],tg_post:['telegram','organic','post'],ig_dm_club:['instagram','dm','club'],mini_app:['telegram','mini_app','test'],vk_post:['vk','organic','post'],youtube_desc:['youtube','organic','description'],direct:['direct','none','site']};
var events={site_open:1,site_pay_click:1,site_test_click:1,site_channel_click:1,test_open:1,test_start:1,test_complete:1,test_channel_click:1};
var key='lilia.source.v1', q=new URLSearchParams(w.location.search||''), app=w.Telegram&&w.Telegram.WebApp, start=app&&app.initDataUnsafe&&app.initDataUnsafe.start_param;
function valid(x){return typeof x==='string'&&Object.prototype.hasOwnProperty.call(sources,x)?x:'';}
var source=valid(start)||valid(q.get('src'))||valid(q.get('s'));
if(!source){var u=q.get('utm_source'),m=q.get('utm_medium'),c=q.get('utm_content');source=u==='instagram'?(m==='stories'?'ig_stories':m==='bio'?'ig_bio':m==='dm'?'ig_dm_club':''):u==='telegram'?(m==='mini_app'?'mini_app':c==='free_lesson'?'tg_lesson':'tg_post'):u==='vk'?'vk_post':u==='youtube'?'youtube_desc':'';}
if(!source){try{source=valid(w.sessionStorage.getItem(key));}catch(e){}}
source=source||(app&&app.initData?'mini_app':'direct');
try{w.sessionStorage.setItem(key,source);}catch(e){}
function tagged(url){var t=new URL(url,w.location.href), spec=sources[source]; t.searchParams.set('src',source);t.searchParams.set('utm_source',spec[0]);t.searchParams.set('utm_medium',spec[1]);t.searchParams.set('utm_campaign','mezhdu_nami');t.searchParams.set('utm_content',spec[2]);return t.href;}
var last=Object.create(null);
function emit(event){if(!Object.prototype.hasOwnProperty.call(events,event))return false;var now=Date.now();if(last[event]&&now-last[event]<800)return false;last[event]=now;
 var endpoint=w.LiliaTrackingEndpoint;
 if(!endpoint||typeof endpoint!=='string'||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint))return false;
 var body=JSON.stringify({source:source,event:event,campaign:'mezhdu_nami'});
 try {if(w.navigator&&typeof w.navigator.sendBeacon==='function'&&w.navigator.sendBeacon(endpoint,new Blob([body],{type:'text/plain;charset=UTF-8'})))return true;
 w.fetch(endpoint,{method:'POST',mode:'no-cors',body:body,headers:{'Content-Type':'text/plain;charset=UTF-8'},keepalive:true}).catch(function(){});return true;}catch(e){return false;}
}
w.LiliaAttribution={source:source,tagUrl:tagged,emit:emit};
})(window);
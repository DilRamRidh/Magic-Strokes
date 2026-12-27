// Magic Strokes: net illaatheyum kalikkaan
var C='magic-strokes-1',FILES=['./','index.html','manifest.json','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(f){return c.add(new Request(f,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){if(n.indexOf('magic-strokes-')===0&&n!==C)return caches.delete(n)}))}).then(function(){return self.clients.claim()}));
});
// Net undenkil eppozhum puthiya version. 4 second-il kittiyillenkil save cheythath.
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||r.url.indexOf(self.registration.scope)!==0)return;
  var net=fetch(r.url,{cache:'no-cache'}).then(function(x){if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put(r.url,y)})}return x});
  function old(){return caches.match(r,{ignoreSearch:true})}
  var slow=new Promise(function(ok){setTimeout(function(){old().then(function(x){if(x)ok(x)})},4000)});
  e.respondWith(Promise.race([net,slow]).catch(function(){return old().then(function(x){return x||Response.error()})}));
});

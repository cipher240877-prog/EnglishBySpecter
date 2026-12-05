var V="specter-v1",SHELL=["./","index.html","assets/fonts/poppins-400.woff2","assets/fonts/poppins-500.woff2","assets/fonts/poppins-600.woff2","assets/fonts/poppins-700.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
if(r.method!=="GET"||u.origin!==location.origin||/\.mp3$/.test(u.pathname))return;
if(r.mode==="navigate"){e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(V).then(function(c){c.put("index.html",y)});return x}).catch(function(){return caches.match("index.html")}));return}
e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(x){var y=x.clone();caches.open(V).then(function(c){c.put(r,y)});return x})}))});

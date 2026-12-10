self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(function(){return new Response('<meta charset=utf-8><body style="font-family:Tahoma;text-align:center;padding:40px">لا يوجد اتصال بالإنترنت',{headers:{'Content-Type':'text/html; charset=utf-8'}})}))}});

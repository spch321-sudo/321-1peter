/* 321-1peter 已搬到 /321-1pe/ 。這個 Service Worker 只負責把舊畫面帶去新網址；
   不建立、也不清除任何快取（同一個 github.io 網域的快取由新版自己管理）。 */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim().then(function(){
    return self.clients.matchAll({type:'window'}).then(function(cs){
      cs.forEach(function(c){ try{ c.navigate(new URL('../321-1pe/', self.registration.scope).href); }catch(_){} });
    });
  }));
});

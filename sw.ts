

declare const self: ServiceWorkerGlobalScope

// 拦截所有 fetch 请求并打印日志
self.addEventListener('fetch', (event: FetchEvent) => {
  console.log('[SW] 拦截请求:', event.request.url);
  
  // 默认行为：直接通过 fetch 获取响应（不修改请求）
  event.respondWith(
    fetch(event.request).then(response => {
      console.log('[SW] 响应状态:', response.status);
      return response;
    })
  );
});
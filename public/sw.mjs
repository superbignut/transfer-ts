self.addEventListener("fetch", (e) => {
  console.log("[SW] 拦截请求:", e.request.url), e.respondWith(
    fetch(e.request).then((t) => (console.log("[SW] 响应状态:", t.status), t))
  );
});

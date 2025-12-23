(function (window, document, undefinedValue, _, resourcesUrl, __, ___, ____, componentsMeta, HTMLElementProto, ionicons, styleEl, scriptEl, scripts, currentScript) {
  "use strict";

  // 初始化全局对象 & 注入基础样式
  ionicons = window.ionicons = window.ionicons || {};
  ionicons.components = componentsMeta;

  const componentSelectors = componentsMeta
    .filter(item => item[2])
    .map(item => item[0]);

  if (componentSelectors.length) {
    styleEl = document.createElement("style");
    styleEl.innerHTML = `${componentSelectors.join(",")} {visibility:hidden;} .hydrated {visibility:inherit;}`;
    styleEl.setAttribute("data-styles", "");
    document.head.insertBefore(styleEl, document.head.firstChild);
  }

  // 定义组件就绪钩子
  (function (global, _, proto) {
    global["s-apps"] = global["s-apps"] || [];
    global["s-apps"].push("ionicons");

    if (!proto.componentOnReady) {
      proto.componentOnReady = function () {
        const element = this;

        function resolveReady(callback) {
          if (element.nodeName.indexOf("-") > 0) {
            const appList = global["s-apps"];
            let handledCount = 0;

            for (let i = 0; i < appList.length; i++) {
              const app = global[appList[i]];
              if (app && app.componentOnReady) {
                if (app.componentOnReady(element, callback)) {
                  return;
                }
                handledCount++;
              }
            }

            if (handledCount < appList.length) {
              global["s-cr"] = global["s-cr"] || [];
              global["s-cr"].push([element, callback]);
              return;
            }
          }
          callback(null);
        }

        return global.Promise 
          ? new global.Promise(resolveReady) 
          : { then: resolveReady };
      };
    }
  })(window, undefinedValue, HTMLElementProto);

  // 解析资源加载路径
  resourcesUrl = resourcesUrl || ionicons.resourcesUrl;
  scripts = document.querySelectorAll("script");
  let scriptIndex = scripts.length - 1;

  while (scriptIndex >= 0) {
    currentScript = scripts[scriptIndex];
    if (currentScript.src || currentScript.hasAttribute("data-resources-url")) {
      break;
    }
    scriptIndex--;
  }

  const dataResourcesUrl = currentScript?.getAttribute("data-resources-url");
  if (!resourcesUrl && dataResourcesUrl) {
    resourcesUrl = dataResourcesUrl;
  }

  if (!resourcesUrl && currentScript?.src) {
    const srcParts = currentScript.src.split("/");
    const srcDir = srcParts.slice(0, -1).join("/");
    resourcesUrl = `${srcDir}${srcDir ? "/" : ""}ionicons/`;
  }

  // 动态加载核心脚本
  scriptEl = document.createElement("script");

  const isESMSupported = (function (global, location, script) {
    if (location.search.indexOf("core=esm") > 0) {
      return false;
    }

    const basicSupport = 
      !location.search.indexOf("core=es5") > 0 &&
      location.protocol !== "file:" &&
      global.customElements && 
      global.customElements.define && 
      global.fetch && 
      global.CSS && 
      global.CSS.supports && 
      global.CSS.supports("color", "var(--c)") && 
      "noModule" in script;

    const importSupport = (function () {
      try {
        new Function('import("")');
        return true;
      } catch (e) {
        return false;
      }
    })();

    return basicSupport && importSupport;
  })(window, window.location, scriptEl);

  if (isESMSupported) {
    scriptEl.src = `${resourcesUrl}ionicons.eyhlcpv8.js`;
    scriptEl.setAttribute("type", "module");
    scriptEl.setAttribute("crossorigin", "anonymous");
  } else {
    scriptEl.src = `${resourcesUrl}ionicons.xcgugpyt.js`;
  }

  // 注入脚本到页面
  scriptEl.setAttribute("data-resources-url", resourcesUrl);
  scriptEl.setAttribute("data-namespace", "ionicons");
  document.head.appendChild(scriptEl);

})(
  window, 
  document, 
  0, 0, 0, 0, 0, 0,
  [
    ["ion-icon", "b4az4ysr", 1, [
      ["ariaLabel", 2, 1, "aria-label", 2],
      ["color", 1, 0, 1, 2],
      ["doc", 3, 0, 0, 0, "document"],
      ["el", 7],
      ["icon", 1, 0, 1, 2],
      ["ios", 1, 0, 1, 2],
      ["isServer", 3, 0, 0, 0, "isServer"],
      ["isVisible", 5],
      ["md", 1, 0, 1, 2],
      ["mode", 3, 0, 0, 0, "mode"],
      ["name", 1, 0, 1, 2],
      ["resourcesUrl", 3, 0, 0, 0, "resourcesUrl"],
      ["size", 1, 0, 1, 2],
      ["src", 1, 0, 1, 2],
      ["svgContent", 5],
      ["win", 3, 0, 0, 0, "window"]
    ], 1]
  ],
  HTMLElement.prototype
);
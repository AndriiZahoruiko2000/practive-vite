import{S as d,n as f}from"./assets/vendor-CVe2txu3.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function n(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=n(e);fetch(e.href,o)}})();const l=document.querySelector(".js-img-form"),c=document.querySelector(".js-gallery");let a=[];const m=new d(".gallery  a",{});function u(t){return`<li data-alt="${t.alt}">
      <a href="${t.src}"><img src="${t.src}" alt="${t.alt}" height="200"/></a>
       <button type="button" class="js-show-btn">show details</button>
    </li>`}function p(t){return t.map(u).join("")}function g(t,r){const n=JSON.stringify(r);localStorage.setItem(t,n)}function h(t){const r=localStorage.getItem(t);return r?JSON.parse(r):null}//!================================================
const y=t=>{t.preventDefault();const r=new FormData(l),n=r.get("image-url"),s=r.get("image-alt"),e={src:n,alt:s},o=u(e);c.insertAdjacentHTML("afterbegin",o),a.push(e),g("info",a),m.refresh(),l.reset()};//!================================================
const L=t=>{if(console.log(),t.target.nodeName!=="BUTTON")return;const r=t.target.closest("li").dataset.alt;f.alert({text:r})};//!================================================
const S=t=>{let r=h("info")||[];const n=p(r);c.innerHTML=n,a.push(...r)};//!================================================
l.addEventListener("submit",y());//!================================================
c.addEventListener("click",L);//!================================================
document.addEventListener("DOMContentLoaded",S);
//# sourceMappingURL=index.js.map

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();const Os="http://www.w3.org/2000/svg",z=Symbol("fragment"),Wn=Symbol("text"),Ps={className:"class",htmlFor:"for",tabIndex:"tabindex"},Ls=new Set("strokeWidth strokeLinecap strokeLinejoin strokeDasharray fillRule clipRule fillOpacity strokeOpacity paintOrder stopColor stopOpacity".split(" ")),$s=new Set(["value","checked","selected","disabled","required","hidden","multiple","readOnly"]);let be,qt,Tt=!1,Ft=[],As=0;function w(s,e,...t){return e??(e={}),{type:s,key:e.key,props:e,children:t}}function Ms(s,e){qt=()=>{t=pt(e,t,s,null,!1);const n=Ft;Ft=[];for(const r of n)r()};let t;qt()}function Rs(){Tt||(Tt=!0,queueMicrotask(()=>{Tt=!1,qt()}))}function bt(s){var t;const e=be.cursor++;return(t=be.slots)[e]??(t[e]=s())}function x(s){const e=be,t=bt(()=>({value:typeof s=="function"?s():s}));return[t.value,n=>{if(e.disposed)return;const r=typeof n=="function"?n(t.value):n;Object.is(r,t.value)||(t.value=r,Rs())}]}function ye(s){return bt(()=>({current:s}))}function Is(){return bt(()=>({value:"dom-"+ ++As})).value}function Ie(s,e){var r;const t=be,n=bt(()=>({}));e&&((r=n.dependencies)==null?void 0:r.length)===e.length&&e.every((i,a)=>Object.is(i,n.dependencies[a]))||(n.dependencies=e,Ft.push(()=>{var i;t.disposed||((i=n.cleanup)==null||i.call(n),n.cleanup=s())}))}function Us(){const s={value:void 0};return s.Provider=({value:e,children:t})=>(s.value=e,t),s}function Ns(s){return s.value}function zn(s){return Array.isArray(s)?w(z,null,...s):s==null||typeof s=="boolean"?w(z,null):typeof s=="object"?s:{type:Wn,props:{},children:[],value:String(s)}}function Je(s){return s.child?Je(s.child):s.dom}function ze(s){return s.child?ze(s.child):s.end??s.dom}function Wt(s){var e,t,n;s.disposed=!0,(e=s.slots)==null||e.forEach(r=>{var i;return(i=r.cleanup)==null?void 0:i.call(r)}),s.child&&Wt(s.child),(t=s.children)==null||t.forEach(Wt),(n=s.props)!=null&&n.ref&&(s.props.ref.current=null)}function Hn(s){Wt(s);const e=ze(s).nextSibling;let t=Je(s);for(;t!==e;){const n=t.nextSibling;t.remove(),t=n}}function mn(s,e,t,n,r,i){const a=t.flat(1/0).map(zn),o=new Map(e.filter(g=>g.key!=null).map(g=>[g.key,g])),l=e.filter(g=>g.key==null),c=new Set;let d=0,h=n?n.nextSibling:s.firstChild;const p=a.map(g=>{const _=g.key!=null?o.get(g.key):l[d++];_&&Je(_)===h&&(h=ze(_).nextSibling);const f=pt(s,_,g,h??r,i);if(_&&c.add(_),ze(f).nextSibling!==h){const m=[],y=ze(f);for(let S=Je(f);S&&(m.push(S),S!==y);S=S.nextSibling);for(const S of m)s.insertBefore(S,h??r)}return f});for(const g of e)c.has(g)||Hn(g);return p}function pt(s,e,t,n,r){const i=zn(t);if(e&&(e.type!==i.type||e.key!==i.key)){const l=Je(e),c=pt(s,null,i,l,r);return Hn(e),c}const a=e??{type:i.type,key:i.key};if(typeof i.type=="function"){a.slots??(a.slots=[]),a.cursor=0;const l=be;be=a;let c;try{c=i.type({...i.props,children:i.children})}finally{be=l}return a.child=pt(s,a.child,c,n,r),a}if(i.type===z)return e||(a.dom=s.insertBefore(document.createComment(""),n),a.end=s.insertBefore(document.createComment(""),n)),a.children=mn(s,a.children??[],i.children,a.dom,a.end,r),a;if(i.type===Wn)return e?a.dom.data!==i.value&&(a.dom.data=i.value):a.dom=s.insertBefore(document.createTextNode(i.value),n),a;r||(r=i.type==="svg"),e||(a.dom=r?document.createElementNS(Os,i.type):document.createElement(i.type),s.insertBefore(a.dom,n));const o=a.props??{};for(const l of new Set([...Object.keys(o),...Object.keys(i.props)]))l==="value"&&!r&&"value"in a.dom||o[l]!==i.props[l]&&Qs(a.dom,l,o[l],i.props[l],r);return a.children=mn(a.dom,a.children??[],i.children,null,null,r&&i.type!=="foreignObject"),!r&&"value"in a.dom&&i.props.value!=null&&a.dom.value!==String(i.props.value)&&(a.dom.value=i.props.value),a.props=i.props,a}function Qs(s,e,t,n,r){if(e==="key")return;if(e==="ref"){t&&(t.current=null),n&&(n.current=s);return}if(e.startsWith("on")){const a=s.localName==="textarea"||s.localName==="input"&&!["checkbox","radio","file"].includes(s.type),o=e==="onChange"&&a?"input":e.slice(2).toLowerCase();t&&s.removeEventListener(o,t),n&&s.addEventListener(o,n);return}if(e==="style"){for(const a of Object.keys(t??{}))a in(n??{})||(s.style[a]="");Object.assign(s.style,n);return}if(!r&&$s.has(e)&&e in s){s[e]=e==="value"?n??"":!!n;return}const i=Ps[e]??(r&&Ls.has(e)?e.replace(/[A-Z]/g,a=>"-"+a.toLowerCase()):e);n==null||n===!1&&!e.startsWith("aria-")&&!e.startsWith("data-")?s.removeAttribute(i):s.setAttribute(i,n===!0&&!e.startsWith("aria-")&&!e.startsWith("data-")?"":String(n))}const Ds=`<template id="div-1">
  <div class="site-shell">
    <header class="site-header">
      <div class="header-inner">
        <button class="brand" aria-label="함께하개 홈" data-bind="0">
          <!--slot:1-->
          <span>함께하개</span>
        </button>
        <nav class="bookmark-nav" aria-label="주 메뉴">
          <!--slot:2-->
        </nav>
      </div>
      <!--slot:3-->
    </header>
    <div id="page-content" data-bind="4">
      <!--slot:5-->
      <!--slot:6-->
      <!--slot:7-->
      <!--slot:8-->
      <!--slot:9-->
    </div>
    <footer class="site-footer">
      <div>
        <span>함께하개</span>
      </div>
      <p>견주와 예비 견주를 위한 정보 교환 공간</p>
    </footer>
  </div>
</template>

<template id="button-2">
  <button data-bind="0">
    <span class="bookmark-label">
      <!--slot:1-->
    </span>
  </button>
</template>

<template id="div-3">
  <div class="user-bar">
    <!--slot:0-->
    <span>
      <!--slot:1-->
    </span>
    <button data-bind="2"><!--slot:3--> 로그아웃</button>
  </div>
</template>
`,Bs={clippath:"clipPath"},qs={viewbox:"viewBox",preserveaspectratio:"preserveAspectRatio",readonly:"readOnly"},Fs=new Set(["checked","disabled","hidden","multiple","readOnly","required","selected"]);function Kn(s){if(s.nodeType===Node.TEXT_NODE)return s.data.trim()?()=>s.data:null;if(s.nodeType===Node.COMMENT_NODE){const i=/^slot:(\d+)$/.exec(s.data);return i?a=>a[Number(i[1])]:null}if(s.nodeType!==Node.ELEMENT_NODE)return null;const e={};for(const i of s.attributes){if(i.name==="data-bind")continue;const a=qs[i.name]??i.name;e[a]=Fs.has(a)?!0:i.value}const t=s.getAttribute("data-bind"),n=Bs[s.localName]??s.localName,r=Array.from(s.childNodes,Kn).filter(Boolean);return i=>w(n,t===null?e:{...e,...i[Number(t)]},...r.map(a=>a(i)))}function G(s){const e=document.createElement("template");e.innerHTML=s;const t=new Map;for(const n of e.content.querySelectorAll("template")){const r=n.content.firstElementChild;r&&t.set(n.id,Kn(r))}return(n,r=[])=>{const i=t.get(n);if(!i)throw new Error("Unknown HTML template: "+n);return i(r)}}function R(s,e){return({size:t=24,strokeWidth:n=2,className:r="",children:i,...a})=>w("svg",{xmlns:"http://www.w3.org/2000/svg",width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round",className:"lucide lucide-"+s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()+" "+r,...a},e.map(([o,l])=>w(o,l)))}const Ws=R("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]),gn=R("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]),zs=R("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]),Hs=R("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),Ks=R("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),bn=R("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]),yn=R("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),vn=R("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]),Vs=R("GripVertical",[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]]),Gs=R("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]),Js=R("ImageOff",[["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}],["path",{d:"M10.41 10.41a2 2 0 1 1-2.83-2.83",key:"1bzlo9"}],["line",{x1:"13.5",x2:"6",y1:"13.5",y2:"21",key:"1q0aeu"}],["line",{x1:"18",x2:"21",y1:"12",y2:"15",key:"5mozeu"}],["path",{d:"M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59",key:"mmje98"}],["path",{d:"M21 15V5a2 2 0 0 0-2-2H9",key:"43el77"}]]),jt=R("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]),Vn=R("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]),Zs=R("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]),Xs=R("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]),wn=R("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]),Ys=R("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]),ft=R("PawPrint",[["circle",{cx:"11",cy:"4",r:"2",key:"vol9p0"}],["circle",{cx:"18",cy:"8",r:"2",key:"17gozi"}],["circle",{cx:"20",cy:"16",r:"2",key:"1v9bxh"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",key:"1ydw1z"}]]),er=R("PencilLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}],["path",{d:"m15 5 3 3",key:"1w25hb"}]]),tr=R("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]),nr=R("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]),sr=R("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),rr=R("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]),nn=R("Stethoscope",[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]]),Gn=R("CircleUser",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}],["path",{d:"M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662",key:"154egf"}]]),ir=R("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),ar=`<template id="main-1">
  <main class="home-extras adoption-page">
    <header class="adoption-intro">
      <h1>입양하개</h1>
      <p>가족을 기다리는 보호견을 만나고, 함께 살 준비부터 첫 주 계획까지 차근차근 확인해 보세요.</p>
      <nav aria-label="입양하개 바로가기">
        <a class="project-action" href="#adoption-listings">보호견 공고</a>
        <a class="project-action" href="#adoption">준비 체크리스트</a>
        <a class="project-action" href="#shelter-contact">보호센터 문의</a>
      </nav>
    </header>
    <!--slot:0-->
  </main>
</template>

<template id="article-2">
  <article id="adoption" class="project-card" aria-labelledby="adoption-title">
    <h2 id="adoption-title">입양 준비 가이드</h2>
    <p id="adoption-progress" aria-live="polite"><!--slot:0--> / <!--slot:1--> 완료</p>
    <progress aria-label="입양 준비 진행률" class="adoption-progress" data-bind="2"></progress>
    <p class="text-sm">체크한 내용은 이 브라우저에 저장돼요.</p>
    <!--slot:3-->
  </article>
</template>

<template id="fieldset-3">
  <fieldset class="adoption-check-group" data-bind="0">
    <legend>
      <!--slot:1-->
    </legend>
    <div class="adoption-checks">
      <!--slot:2-->
    </div>
  </fieldset>
</template>

<template id="label-4">
  <label data-bind="0">
    <input type="checkbox" data-bind="1">
    <!--slot:2-->
  </label>
</template>
`,or=`<template id="li-1">
  <li data-bind="0">
    <a target="_blank" rel="noopener noreferrer" data-bind="1">
      <div class="notice-photo">
        <!--slot:2-->
      </div>
      <div class="notice-copy">
        <span class="project-tag">
          <!--slot:3-->
        </span>
        <h3>
          <!--slot:4-->
        </h3>
        <p>
          <!--slot:5-->
        </p>
        <p>
          <!--slot:6-->
          <!--slot:7-->
        </p>
        <!--slot:8-->
        <!--slot:9-->
        <!--slot:10-->
        <!--slot:11-->
      </div>
    </a>
  </li>
</template>

<template id="img-2">
  <img loading="lazy" data-bind="0">
</template>

<template id="span-3">
  <span><!--slot:0-->공고 사진을 불러올 수 없어요</span>
</template>

<template id="p-4">
  <p class="text-sm">공고번호 <!--slot:0--></p>
</template>

<template id="p-5">
  <p class="text-sm">발견 장소 <!--slot:0--></p>
</template>

<template id="p-6">
  <p class="text-sm">특징 <!--slot:0--></p>
</template>

<template id="p-7">
  <p class="text-sm">공고 종료일 <!--slot:0--></p>
</template>

<template id="section-8">
  <section id="adoption-listings" class="adoption-section" aria-labelledby="notices-title">
    <div class="notice-header">
      <div>
        <h2 id="notices-title">
          <!--slot:0-->
        </h2>
        <p>공고 기간이 남은 보호견을 살펴보세요. 입양 가능 여부는 보호센터에 확인해 주세요.</p>
      </div>
      <form class="notice-region" data-bind="1">
        <label for="adoption-region">지역별 찾기</label>
        <div class="region-field">
          <select class="project-control" id="adoption-region" data-bind="2">
            <option value="">전국</option>
            <!--slot:3-->
          </select>
          <button class="project-action">조회</button>
        </div>
      </form>
    </div>
    <!--slot:8-->
    <!--slot:4-->
    <!--slot:5-->
    <!--slot:6-->
    <p class="text-sm">
      <a class="underline" target="_blank" rel="noreferrer" data-bind="7">공고 출처 · 국가동물보호정보시스템</a>
    </p>
  </section>
</template>

<template id="option-9">
  <option data-bind="0">
    <!--slot:1-->
  </option>
</template>

<template id="div-10">
  <div class="notice-controls">
    <button type="button" aria-label="이전 보호견 보기" data-bind="0">
      <!--slot:1-->
    </button>
    <button type="button" aria-label="다음 보호견 보기" data-bind="2">
      <!--slot:3-->
    </button>
  </div>
</template>

<template id="p-11">
  <p class="notice-status text-sm" role="status"><!--slot:0--> 확인한 공고<!--slot:1--><!--slot:2--></p>
</template>

<template id="button-12">
  <button type="button" class="underline" data-bind="0">다시 조회</button>
</template>

<template id="div-13">
  <div class="project-card notice-status" role="status">
    <p>공고를 불러오지 못했어요. 다시 조회하거나 원본 사이트에서 확인해 주세요.</p>
    <div class="flex flex-wrap gap-2 mt-3">
      <button class="project-action" data-bind="0">다시 조회</button>
      <a class="project-action" target="_blank" rel="noreferrer" data-bind="1">공식 입양대상 동물 보기</a>
    </div>
  </div>
</template>

<template id="p-14">
  <p class="project-card notice-status" role="status">보호견 공고를 불러오는 중이에요.</p>
</template>

<template id="ul-15">
  <ul class="notice-rail" aria-label="보호견 공고" tabindex="0" data-bind="0">
    <!--slot:1-->
  </ul>
</template>

<template id="p-16">
  <p class="project-card notice-status" role="status">이 지역에 공고 기간이 남은 보호견이 없어요. 다른 지역을 선택해 보세요.</p>
</template>

<template id="section-17">
  <section class="adoption-links" aria-label="입양 준비 가이드 및 보호센터 문의">
    <!--slot:0-->
    <article id="shelter-contact" class="project-card">
      <h3>보호센터에 문의하기</h3>
      <p>관심 있는 보호견의 공고번호를 적어두고 공고 상세의 연락처로 문의하세요. 센터마다 절차가 달라요.</p>
      <ul class="adoption-contact-questions">
        <li>지금 입양 신청이 가능한가요?</li>
        <li>건강 기록과 평소 생활 습관을 알려주실 수 있나요?</li>
        <li>가족이나 기존 반려동물과 만남을 진행할 수 있나요?</li>
        <li>방문 예약, 신청 서류, 교육은 어떻게 진행되나요?</li>
        <li>인계 날짜와 입양 후 문의 방법은 어떻게 되나요?</li>
      </ul>
      <a class="project-action" target="_blank" rel="noreferrer" data-bind="1">공식 목록에서 보호센터 확인</a>
    </article>
  </section>
</template>

<template id="snapshot-note">
  <p class="text-sm">배포 시점에 저장한 공식 공고입니다. 실시간 공고는 <a class="underline" href="https://www.animal.go.kr/front/awtis/public/publicList.do?menuNo=1000000055" target="_blank" rel="noreferrer">국가동물보호정보시스템</a>에서 확인하세요.</p>
</template>
`,B=G(or),Ct="https://www.animal.go.kr/front/awtis/protection/protectionList.do?menuNo=1000000060",lr=["서울","부산","대구","인천","광주","대전","울산","세종","경기","강원","충북","충남","전북","전남","경북","경남","제주"];function cr({dog:s}){var a;const[e,t]=x(!1),[n,r]=x(!1),i=(a=s.image_url)==null?void 0:a.replace(/^http:\/\//i,"https://");return B("li-1",[{id:"notice-"+s.id,className:`notice-card${n?" is-tilted":""}`,onAnimationEnd:()=>r(!1)},{onClick:()=>r(!0),href:"https://www.animal.go.kr/front/awtis/public/publicDtl.do?menuNo=1000000055&desertionNo="+encodeURIComponent(s.id),"aria-label":s.breed+" 공식 상세 공고 새 탭에서 보기"},i!=null&&i.startsWith("https://")&&!e?B("img-2",[{src:i,alt:s.breed+" 보호견 공고 사진",onError:()=>t(!0)}]):B("span-3",[w(Js,{size:22,"aria-hidden":"true"})]),s.process_state,s.breed||"보호견",[s.sex==="M"?"수컷":s.sex==="F"?"암컷":"",s.age].filter(Boolean).join(" · "),s.shelter_name,s.shelter_phone&&" · "+s.shelter_phone,s.notice_no&&B("p-4",[s.notice_no]),s.found_at&&B("p-5",[s.found_at]),s.features&&B("p-6",[s.features]),s.notice_end&&B("p-7",[s.notice_end])])}function dr({guide:s}){const[e,t]=x(""),[n,r]=x({region:"",request:0}),[i,a]=x(null),[o,l]=x(!1),[c,d]=x(),h=ye(new Map),p=ye(null);Ie(()=>{const f=new AbortController,m=window.setTimeout(()=>f.abort(),26e3);let y=!0;const S=new URLSearchParams;n.region&&S.set("region",n.region),fetch("/TogetherWithDog/adoption-official.json",{signal:f.signal,headers:{Accept:"application/json"}}).then(async E=>{if(!E.ok)throw new Error("Service unavailable");const L={ok:!0,data:(await E.json())[n.region]};if(!L.ok||!Array.isArray(L.data))throw new Error("Unexpected data");if(!y)return;const I=new Date(Date.now()+9*36e5).toISOString().slice(0,10),ee=L.data.filter(q=>q.notice_end&&q.notice_end>=I);h.current.set(n.region,{at:Date.now(),dogs:ee}),a(ee),d(void 0)}).catch(()=>{y&&l(!0)}).finally(()=>window.clearTimeout(m));const v=h.current.get(n.region);if(v&&Date.now()-v.at<864e5&&v.dogs.length){const E=new Date(Date.now()+324e5).toISOString().slice(0,10);a(v.dogs.filter(T=>T.notice_end&&T.notice_end>=E)),d(v.at)}return()=>{y=!1,window.clearTimeout(m),f.abort()}},[n]);function g(f){a(null),d(void 0),l(!1),r(m=>({region:f,request:m.request+1}))}function _(f){const m=p.current;m&&m.scrollBy({left:f*m.clientWidth*.82,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}return w(z,null,B("section-8",[n.region?n.region+"에서 보호 중인 강아지":"오늘 만나는 입양 공고",{onSubmit:f=>{f.preventDefault(),g(e)}},{value:e,onChange:f=>t(f.target.value)},lr.map(f=>B("option-9",[{key:f},f])),!!(i!=null&&i.length)&&B("div-10",[{onClick:()=>_(-1)},w(zs,{size:22}),{onClick:()=>_(1)},w(Hs,{size:22})]),c&&B("p-11",[new Date(c).toLocaleString("ko-KR",{timeZone:"Asia/Seoul",dateStyle:"medium",timeStyle:"short"}),o?" · 최신 조회에 실패했어요. ":" · 최신 공고를 확인 중이에요.",o&&B("button-12",[{onClick:()=>g(n.region)}])]),o&&!c?B("div-13",[{onClick:()=>g(n.region)},{href:Ct}]):i===null?B("p-14"):i.length?B("ul-15",[{key:n.request,ref:p},i.map(f=>w(cr,{dog:f,key:f.id}))]):B("p-16"),{href:Ct},B("snapshot-note")]),B("section-17",[s,{href:Ct}]))}const ot=G(ar),Jn=[{title:"가족과 생활 계획",items:[[0,"가족 모두와 입양에 합의하고 돌봄 역할을 정했어요."],[1,"주거지의 반려동물 규정을 확인하고 혼자 있는 시간을 고려했어요."],[3,"산책·훈련 시간을 확보하고 여행이나 외출 때 돌봄 계획을 정했어요."],[4,"알레르기와 기존 반려동물의 생활 공간을 가족과 상의했어요."]]},{title:"예산과 집 준비",items:[[2,"사료·용품·예방 관리·진료에 들어갈 비용을 점검했어요."],[5,"매달 쓸 예산과 갑작스러운 진료에 대비한 예산을 따로 적었어요."],[6,"물그릇, 잠자리, 이동장이나 안전벨트, 목줄과 배변용품을 준비했어요."],[7,"전선, 약품, 먹으면 위험한 물건을 치우고 현관과 창문을 점검했어요."]]},{title:"보호견 만나기",items:[[8,"관심 있는 공고의 번호와 보호센터 연락처를 기록했어요."],[9,"센터에 현재 상태와 입양 가능 여부, 방문 일정을 확인했어요."],[10,"성격, 산책 습관, 혼자 있는 시간, 다른 동물과 지낸 경험을 물었어요."],[11,"건강 기록, 준비 서류, 인계 절차를 센터와 확인했어요."]]},{title:"데려오는 날과 첫 주",items:[[12,"안전한 이동 수단과 집에서 조용히 쉴 공간을 마련했어요."],[13,"기존에 먹던 사료와 배변 습관 등 인계받을 내용을 적었어요."],[14,"이용할 동물병원을 정하고 건강 기록을 가져갈 계획을 세웠어요."],[15,"동물등록 또는 보호자 정보 변경이 필요한지 확인했어요."]]}],_n="dog-adoption-checklist",Ot=Jn.reduce((s,e)=>s+e.items.length,0);function hr(){const[s,e]=x(()=>{try{const n=JSON.parse(localStorage.getItem(_n)??"[]");return Array.isArray(n)?[...new Set(n.filter(r=>Number.isInteger(r)&&r>=0&&r<Ot))]:[]}catch{return[]}});function t(n){const r=s.includes(n)?s.filter(i=>i!==n):[...s,n];e(r);try{localStorage.setItem(_n,JSON.stringify(r))}catch{}}return ot("main-1",[w(dr,{guide:ot("article-2",[s.length,Ot,{value:s.length,max:Ot},Jn.map(n=>ot("fieldset-3",[{key:n.title},n.title,n.items.map(([r,i])=>ot("label-4",[{key:r},{checked:s.includes(r),onChange:()=>t(r)},i]))]))])})])}const ur=`<template id="main-1">
  <main>
    <section class="home-hero" aria-labelledby="hero-title">
      <div class="hero-lockup">
        <h1 id="hero-title" class="hero-type">
          <span class="sr-only">Together with Dog</span>
          <!--slot:0-->
        </h1>
      </div>
      <div role="img" data-bind="1">
        <div class="parade-track" aria-hidden="true">
          <!--slot:2-->
        </div>
      </div>
    </section>
    <div class="story-area">
      <div class="hero-bottom">
        <a href="#our-story">사이트 안내 </a>
        <button class="parade-toggle" data-bind="3">
          <!--slot:4-->
          <span>
            <!--slot:5-->
          </span>
        </button>
      </div>
      <div class="bone-divider" aria-hidden="true">
        <svg viewBox="0 0 1200 98" preserveAspectRatio="none">
          <path d="M0 72C0 44 20 12 63 12c45 0 63 68 116 68h842c53 0 71-68 116-68 43 0 63 32 63 60" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"></path>
        </svg>
      </div>
      <section id="our-story" aria-label="사이트 안내" data-bind="6">
        <div class="story-layout">
          <div class="chapter-list" role="tablist" aria-label="함께하개 소개">
            <!--slot:7-->
          </div>
          <div class="story-panel" id="chapter-panel" role="tabpanel" tabindex="0" data-bind="8">
            <div class="story-copy" data-bind="9">
              <h2>
                <!--slot:10-->
              </h2>
              <p>
                <!--slot:11-->
              </p>
              <!--slot:12-->
            </div>
            <div class="story-illustration">
              <!--slot:13-->
              <div class="illustration-ground"></div>
            </div>
          </div>
        </div>
      </section>
      <!--slot:14-->
    </div>
  </main>
</template>

<template id="div-2">
  <div class="parade-group" data-bind="0">
    <!--slot:1-->
  </div>
</template>

<template id="div-3">
  <div data-bind="0">
    <div class="parade-hop">
      <!--slot:1-->
    </div>
  </div>
</template>

<template id="button-4">
  <button role="tab" aria-controls="chapter-panel" data-bind="0">
    <span>
      <!--slot:1-->
    </span>
  </button>
</template>

<template id="story-action">
  <button class="story-cta" data-bind="0"><!--slot:1--></button>
</template>
`,pr=`<template id="div-1">
  <div class="home-extras">
    <section class="daily-breed" aria-labelledby="daily-breed">
      <div>
        <h2 id="daily-breed">오늘의 강아지</h2>
        <p class="breed-name">
          <!--slot:0-->
        </p>
        <p class="breed-description">
          <!--slot:1-->
        </p>
      </div>
      <figure class="breed-picture">
        <img loading="lazy" data-bind="2">
        <figcaption>
          <!--slot:3-->
        </figcaption>
      </figure>
    </section>
  </div>
</template>

<template id="a-2">
  <a href="https://pixabay.com/photos/toy-poodle-dog-puppy-pet-animal-6478265/" target="_blank" rel="noreferrer">사진 Javaistan · Pixabay</a>
</template>

<template id="a-3">
  <a href="https://dog.ceo/dog-api/" target="_blank" rel="noreferrer">사진 Dog CEO</a>
</template>
`,H=[{id:"corgi",label:"코기"},{id:"beagle",label:"비글"},{id:"terrier",label:"테리어"},{id:"pomeranian",label:"포메라니안"},{id:"dachshund",label:"닥스훈트"},{id:"poodle",label:"푸들"},{id:"pug",label:"퍼그"},{id:"dalmatian",label:"달마시안"},{id:"shiba",label:"시바견"},{id:"labrador",label:"래브라도 리트리버"}],Pt=G(pr),kn=["카디건 웰시 코기는 목양견 출신입니다. 짧은 다리와 긴 몸을 가졌고, 산책과 놀이를 즐기는 친구가 많아요.","비글은 후각을 쓰는 활동을 즐기는 하운드입니다. 산책 중 냄새를 탐색할 시간을 충분히 주세요.","테리어는 여러 견종을 아우르는 그룹입니다. 생김새도 다양하고, 탐색 놀이를 즐기는 친구가 많아요.","포메라니안은 풍성한 이중모가 특징입니다. 엉키기 쉬운 부분을 살피며 빗질해 주세요.","닥스훈트의 이름은 독일어로 오소리 사냥개를 뜻해요. 기다란 몸과 짧은 다리가 특징이에요.","푸들은 크기에 따라 여러 종류가 있어요. 곱슬털은 엉키기 쉬워 꾸준히 빗질하고 미용 일정을 챙겨 주세요.","퍼그는 둥근 머리와 짧은 주둥이가 특징입니다. 더운 날에는 시원한 곳에서 쉬도록 해 주세요.","달마시안은 흰 바탕에 점박이 무늬를 가진 견종이에요. 산책과 놀이 시간을 충분히 마련해 주세요."];function fr(){const e=Math.floor((Date.now()+324e5)/864e5)%kn.length;return Pt("div-1",[H[e].label,kn[e],{src:"/TogetherWithDog/breeds/"+H[e].id+".jpg",alt:H[e].label+" 사진"},H[e].id==="poodle"?Pt("a-2"):Pt("a-3")])}const mr=`<template id="svg-1">
  <svg viewBox="0 0 260 190" fill="none" aria-hidden="true" data-bind="0">
    <g stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <!--slot:1-->
      <!--slot:2-->
      <!--slot:3-->
      <!--slot:4-->
      <!--slot:5-->
      <!--slot:6-->
      <!--slot:7-->
      <!--slot:8-->
      <!--slot:9-->
    </g>
  </svg>
</template>

<template id="path-2">
  <path d="M199 115Q237 98 227 66Q214 78 209 98" fill="#fde6bc"></path>
</template>

<template id="path-3">
  <path d="M92 104C111 87 187 86 202 112Q214 144 186 149H101Z" fill="#fcd18a"></path>
</template>

<template id="path-4">
  <path class="parade-front-paw" d="M113 140V167Q104 176 99 165L98 139" fill="#fcd18a"></path>
</template>

<template id="path-5">
  <path class="parade-front-paw" d="M144 145V169Q135 179 130 168V145" fill="#fcd18a"></path>
</template>

<template id="path-6">
  <path class="parade-rear-paw" d="M187 140L192 165Q184 176 178 168L170 144" fill="#fcd18a"></path>
</template>

<template id="path-7">
  <path d="M60 70L52 47Q39 48 35 77M91 70L102 46Q114 56 111 84" fill="#fcd18a"></path>
</template>

<template id="path-8">
  <path d="M104 78Q87 59 60 68Q32 72 29 98Q28 120 58 125Q89 133 108 112Q121 94 104 78Z" fill="#fff9ed"></path>
</template>

<template id="path-9">
  <path d="M47 110Q34 122 24 113Q17 101 32 100"></path>
</template>

<template id="ellipse-10">
  <ellipse cx="76" cy="101" rx="8" ry="6" fill="currentColor" stroke="none"></ellipse>
</template>

<template id="circle-11">
  <circle cx="52" cy="89" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="circle-12">
  <circle cx="91" cy="87" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-13">
  <path d="M75 108V114M67 114Q74 122 82 113M114 109L109 127"></path>
</template>

<template id="path-14">
  <path d="M155 99Q146 114 160 123Q179 128 184 103" fill="#eaa24a" stroke="none"></path>
</template>

<template id="path-15">
  <path d="M190 105Q220 83 216 66Q238 93 202 121" fill="#fcd18a"></path>
</template>

<template id="path-16">
  <path d="M88 99Q113 77 174 92Q209 96 205 128Q202 144 176 144H100Z" fill="#fff9ed"></path>
</template>

<template id="path-17">
  <path class="parade-front-paw" d="M107 136L103 168Q90 176 89 164L91 134" fill="#fff9ed"></path>
</template>

<template id="path-18">
  <path class="parade-front-paw" d="M135 141V169Q124 176 121 165V140" fill="#fff9ed"></path>
</template>

<template id="path-19">
  <path class="parade-rear-paw" d="M184 136L191 164Q183 177 176 166L169 140" fill="#fff9ed"></path>
</template>

<template id="path-20">
  <path d="M56 65Q78 43 104 68L111 106Q96 131 63 122L40 104Z" fill="#fcd18a"></path>
</template>

<template id="path-21">
  <path d="M48 66Q29 61 27 82Q19 108 34 112Q54 111 59 75M98 66Q115 61 125 79Q138 105 119 112Q103 111 92 80" fill="#d99343"></path>
</template>

<template id="path-22">
  <path d="M57 99Q76 90 96 102Q109 119 81 127Q49 128 50 113Z" fill="#fff9ed"></path>
</template>

<template id="circle-23">
  <circle cx="61" cy="85" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="circle-24">
  <circle cx="91" cy="85" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-25">
  <path d="M71 103Q79 98 86 103L79 111Z" fill="currentColor"></path>
</template>

<template id="path-26">
  <path d="M79 112V118M70 117Q79 124 87 116"></path>
</template>

<template id="path-27">
  <path d="M155 94Q142 105 153 118Q171 122 177 96" fill="#fcd18a" stroke="none"></path>
</template>

<template id="path-28">
  <path d="M192 105Q209 74 226 72Q223 107 201 123" fill="#fcd18a"></path>
</template>

<template id="path-29">
  <path d="M96 100Q130 83 181 96Q211 103 200 135Q179 154 108 141Z" fill="#fcd18a"></path>
</template>

<template id="path-30">
  <path class="parade-front-paw" d="M111 138L109 169Q99 178 94 165L95 132" fill="#fcd18a"></path>
</template>

<template id="path-31">
  <path class="parade-front-paw" d="M139 145L141 167Q131 179 127 168L124 142" fill="#fcd18a"></path>
</template>

<template id="path-32">
  <path class="parade-rear-paw" d="M185 138L194 165Q186 177 180 167L171 144" fill="#fcd18a"></path>
</template>

<template id="path-33">
  <path d="M65 75L52 39Q67 39 83 66M89 70L105 39Q114 55 106 85" fill="#fff9ed"></path>
</template>

<template id="path-34">
  <path d="M61 70L31 105Q24 114 39 115L68 110Q93 129 108 106L112 86Q101 64 80 67Z" fill="#fff9ed"></path>
</template>

<template id="path-35">
  <path d="M35 103L28 108L36 112Z" fill="currentColor"></path>
</template>

<template id="circle-36">
  <circle cx="75" cy="87" r="4" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-37">
  <path d="M53 108Q57 119 69 113M109 112L95 131"></path>
</template>

<template id="path-38">
  <path d="M89 93Q108 94 102 109Q87 115 89 93Z" fill="#eaa24a" stroke="none"></path>
</template>

<template id="path-39">
  <path d="M198 100Q226 69 239 90L233 99L242 106L230 113Q226 130 206 123" fill="#fff9ed"></path>
</template>

<template id="path-40">
  <path d="M100 101L111 88L125 94L139 85L149 92L166 87L173 96L190 92L193 106L207 110L201 124L209 134L195 139L196 151L179 150L174 162L159 151L145 159L131 150L117 156L111 144L97 143Z" fill="#fff9ed"></path>
</template>

<template id="path-41">
  <path class="parade-front-paw" d="M117 144L114 168Q104 179 98 166L99 141" fill="#fff9ed"></path>
</template>

<template id="path-42">
  <path class="parade-rear-paw" d="M180 147L186 168Q177 178 170 166L164 148" fill="#fff9ed"></path>
</template>

<template id="path-43">
  <path d="M51 70L39 57L40 80L25 77L34 91L22 103L35 108L28 121L46 122L46 135L64 130L74 140L84 129L99 135L100 119L113 115L105 101L116 91L103 84L107 70L90 74L83 59L70 69L59 58Z" fill="#fff9ed"></path>
</template>

<template id="path-44">
  <path d="M39 79Q25 62 24 78Q18 93 38 99M99 78Q121 62 123 80Q129 96 106 100" fill="#fcd18a"></path>
</template>

<template id="circle-45">
  <circle cx="54" cy="96" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="circle-46">
  <circle cx="88" cy="96" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-47">
  <path d="M65 106Q72 102 79 106L72 113Z" fill="currentColor"></path>
</template>

<template id="path-48">
  <path d="M72 113V120M62 118Q71 128 82 118"></path>
</template>

<template id="path-49">
  <path d="M128 111L132 119M154 104L159 111M179 125L184 133M145 137L150 144"></path>
</template>

<template id="path-50">
  <path d="M214 119Q239 104 236 81Q249 99 231 127" fill="#fcd18a"></path>
</template>

<template id="path-51">
  <path d="M70 112Q108 100 192 109Q225 112 227 133Q230 151 204 153L81 151Z" fill="#eaa24a"></path>
</template>

<template id="path-52">
  <path class="parade-front-paw" d="M88 145L87 168Q79 174 75 166V143" fill="#eaa24a"></path>
</template>

<template id="path-53">
  <path class="parade-front-paw" d="M112 149L111 168Q102 173 99 165V148" fill="#eaa24a"></path>
</template>

<template id="path-54">
  <path class="parade-rear-paw" d="M196 148L199 166Q192 175 187 166L184 147" fill="#eaa24a"></path>
</template>

<template id="path-55">
  <path class="parade-rear-paw" d="M217 145L223 165Q217 173 212 165L205 149" fill="#eaa24a"></path>
</template>

<template id="path-56">
  <path d="M44 77Q61 59 79 77Q92 88 87 110Q80 132 53 129L30 118Q20 108 31 99Z" fill="#fcd18a"></path>
</template>

<template id="path-57">
  <path d="M67 77Q87 66 95 84L94 115Q84 134 75 116L67 93Z" fill="#d99343"></path>
</template>

<template id="path-58">
  <path d="M32 105L21 107Q17 113 26 116L40 116" fill="#fff9ed"></path>
</template>

<template id="ellipse-59">
  <ellipse cx="25" cy="108" rx="5" ry="4" fill="currentColor" stroke="none"></ellipse>
</template>

<template id="circle-60">
  <circle cx="52" cy="94" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-61">
  <path d="M40 116Q46 124 55 116M86 126L81 141"></path>
</template>

<template id="path-62">
  <path d="M121 118Q153 111 175 120" stroke="#fcd18a" stroke-width="8"></path>
</template>

<template id="path-63">
  <path d="M188 109Q218 86 213 68"></path>
</template>

<template id="path-64">
  <path d="M206 55Q216 45 225 57Q240 58 232 72Q234 86 220 83Q207 88 202 75Q193 64 206 55Z" fill="#fff9ed"></path>
</template>

<template id="path-65">
  <path d="M91 105Q127 91 168 103Q196 111 188 136Q164 145 107 136Z" fill="#fcd18a"></path>
</template>

<template id="path-66">
  <path class="parade-front-paw" d="M105 131L100 163" stroke-width="9" stroke="#fcd18a"></path>
</template>

<template id="path-67">
  <path class="parade-front-paw" d="M126 137L126 165" stroke-width="9" stroke="#fcd18a"></path>
</template>

<template id="path-68">
  <path class="parade-rear-paw" d="M171 135L180 163" stroke-width="9" stroke="#fcd18a"></path>
</template>

<template id="path-69">
  <path class="parade-rear-paw" d="M181 129L193 158" stroke-width="9" stroke="#fcd18a"></path>
</template>

<template id="path-70">
  <path class="parade-front-paw" d="M93 151Q101 143 109 152Q121 155 113 166Q111 179 99 171Q85 174 88 161Z" fill="#fff9ed"></path>
</template>

<template id="path-71">
  <path class="parade-front-paw" d="M120 154Q128 146 136 155Q147 161 137 169Q136 180 125 172Q113 176 114 163Z" fill="#fff9ed"></path>
</template>

<template id="path-72">
  <path class="parade-rear-paw" d="M174 151Q184 144 190 153Q205 157 195 168Q193 180 182 172Q168 176 169 163Z" fill="#fff9ed"></path>
</template>

<template id="path-73">
  <path d="M54 64Q57 49 70 55Q80 43 89 56Q107 50 110 68Q126 77 113 88L103 112 63 116 44 90Q33 73 54 64Z" fill="#fff9ed"></path>
</template>

<template id="path-74">
  <path d="M54 82Q34 72 32 93Q25 112 44 121Q60 121 62 103M102 81Q120 73 124 91Q132 110 113 120Q99 120 96 102" fill="#fcd18a"></path>
</template>

<template id="path-75">
  <path d="M63 83Q87 70 100 93L103 111Q88 133 64 119Q51 106 63 83Z" fill="#fff9ed"></path>
</template>

<template id="circle-76">
  <circle cx="69" cy="95" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="circle-77">
  <circle cx="91" cy="94" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-78">
  <path d="M74 106Q81 101 88 106L81 112Z" fill="currentColor"></path>
</template>

<template id="path-79">
  <path d="M81 112V119M72 116Q81 125 91 115"></path>
</template>

<template id="path-80">
  <path d="M102 118L92 133L66 127" fill="#f59e0b"></path>
</template>

<template id="path-81">
  <path d="M187 110Q217 77 227 98Q234 120 213 121Q198 118 210 106" fill="#fcd18a"></path>
</template>

<template id="path-82">
  <path d="M96 103Q132 83 174 99Q204 106 199 136Q185 156 113 144Z" fill="#fcd18a"></path>
</template>

<template id="path-83">
  <path class="parade-front-paw" d="M113 139L110 166Q99 176 95 165L96 137" fill="#fcd18a"></path>
</template>

<template id="path-84">
  <path class="parade-front-paw" d="M142 146L144 168Q134 178 128 165V144" fill="#fcd18a"></path>
</template>

<template id="path-85">
  <path class="parade-rear-paw" d="M183 138L193 164Q185 177 179 166L169 145" fill="#fcd18a"></path>
</template>

<template id="path-86">
  <path d="M43 68L35 52Q53 47 67 66M92 64Q104 47 119 55L108 80" fill="#d99343"></path>
</template>

<template id="path-87">
  <path d="M51 65Q79 49 101 65Q123 85 112 112Q100 135 66 127Q37 124 33 99Q30 78 51 65Z" fill="#fcd18a"></path>
</template>

<template id="path-88">
  <path d="M48 92Q62 81 74 97Q84 82 101 94L103 113Q84 132 60 119Z" fill="#d99343"></path>
</template>

<template id="circle-89">
  <circle cx="54" cy="84" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="circle-90">
  <circle cx="94" cy="83" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-91">
  <path d="M65 103Q74 96 84 103L75 111Z" fill="currentColor"></path>
</template>

<template id="path-92">
  <path d="M75 111V116M64 114Q69 122 75 116Q81 122 87 114M62 71Q75 65 88 71"></path>
</template>

<template id="path-93">
  <path d="M104 123L96 136"></path>
</template>

<template id="path-94">
  <path d="M194 108Q217 85 222 66Q234 90 205 124" fill="#fff9ed"></path>
</template>

<template id="path-95">
  <path d="M95 101Q123 86 177 96Q208 103 204 128Q191 147 110 139Z" fill="#fff9ed"></path>
</template>

<template id="path-96">
  <path class="parade-front-paw" d="M111 132L106 170Q96 179 91 166L94 130" fill="#fff9ed"></path>
</template>

<template id="path-97">
  <path class="parade-front-paw" d="M138 140L137 171Q128 179 124 167L124 138" fill="#fff9ed"></path>
</template>

<template id="path-98">
  <path class="parade-rear-paw" d="M186 133L196 167Q190 178 181 169L171 139" fill="#fff9ed"></path>
</template>

<template id="path-99">
  <path d="M48 66Q70 52 95 67L109 96Q110 119 83 124L46 118 28 105Z" fill="#fff9ed"></path>
</template>

<template id="path-100">
  <path d="M81 67Q103 54 114 76Q125 105 109 109Q94 112 89 88Z" fill="#a96e37"></path>
</template>

<template id="path-101">
  <path d="M37 99L23 103Q21 112 34 113L47 111" fill="#fff9ed"></path>
</template>

<template id="ellipse-102">
  <ellipse cx="28" cy="104" rx="5" ry="4" fill="currentColor" stroke="none"></ellipse>
</template>

<template id="circle-103">
  <circle cx="60" cy="84" r="3" fill="currentColor" stroke="none"></circle>
</template>

<template id="path-104">
  <path d="M50 111Q57 120 66 110M105 119L100 133"></path>
</template>

<template id="g-105">
  <g fill="#a96e37" stroke="none">
    <path d="M124 101Q139 94 143 106Q139 120 128 116Q120 114 124 101Z"></path>
    <ellipse cx="175" cy="115" rx="10" ry="8" transform="rotate(-23 175 115)"></ellipse>
    <ellipse cx="153" cy="135" rx="7" ry="5"></ellipse>
    <ellipse cx="104" cy="151" rx="5" ry="7"></ellipse>
    <circle cx="54" cy="65" r="5"></circle>
    <circle cx="191" cy="136" r="5"></circle>
  </g>
</template>

<template id="path-106">
  <path fill="#e5a95f" data-bind="0"></path>
</template>

<template id="path-107">
  <path d="M90 103Q125 84 170 92Q212 97 206 132Q198 151 112 142Z" data-bind="0"></path>
</template>

<template id="path-108">
  <path class="parade-front-paw" d="M107 133L100 169Q91 176 88 166L91 130" fill="#fbedce"></path>
</template>

<template id="path-109">
  <path class="parade-front-paw" d="M132 140L128 170Q120 178 115 168L117 139" fill="#fbedce"></path>
</template>

<template id="path-110">
  <path class="parade-rear-paw" d="M183 135L192 167Q185 177 176 168L168 138" fill="#fbedce"></path>
</template>

<template id="path-111">
  <path d="M44 78Q62 53 89 65Q113 74 108 104Q99 128 70 126L34 115Q23 102 44 78Z" data-bind="0"></path>
</template>

<template id="path-112">
  <path fill="#c88849" data-bind="0"></path>
</template>

<template id="path-113">
  <path d="M35 99Q59 91 73 108Q67 129 42 118L29 110Z" fill="#fff5e1"></path>
</template>

<template id="circle-114">
  <circle cx="58" cy="85" r="3.5" fill="currentColor" stroke="none"></circle>
</template>

<template id="ellipse-115">
  <ellipse cx="34" cy="105" rx="6" ry="4" fill="currentColor" stroke="none"></ellipse>
</template>

<template id="path-116">
  <path d="M39 113Q48 122 60 113"></path>
</template>
`,u=G(mr);function xn({variant:s=0,className:e=""}){const t=(s%H.length+H.length)%H.length;return u("svg-1",[{className:e,"data-breed":H[t].id},t===0&&w(z,null,u("path-2"),u("path-3"),u("path-4"),u("path-5"),u("path-6"),u("path-7"),u("path-8"),u("path-9"),u("ellipse-10"),u("circle-11"),u("circle-12"),u("path-13"),u("path-14")),t===1&&w(z,null,u("path-15"),u("path-16"),u("path-17"),u("path-18"),u("path-19"),u("path-20"),u("path-21"),u("path-22"),u("circle-23"),u("circle-24"),u("path-25"),u("path-26"),u("path-27")),t===2&&w(z,null,u("path-28"),u("path-29"),u("path-30"),u("path-31"),u("path-32"),u("path-33"),u("path-34"),u("path-35"),u("circle-36"),u("path-37"),u("path-38")),t===3&&w(z,null,u("path-39"),u("path-40"),u("path-41"),u("path-42"),u("path-43"),u("path-44"),u("circle-45"),u("circle-46"),u("path-47"),u("path-48"),u("path-49")),t===4&&w(z,null,u("path-50"),u("path-51"),u("path-52"),u("path-53"),u("path-54"),u("path-55"),u("path-56"),u("path-57"),u("path-58"),u("ellipse-59"),u("circle-60"),u("path-61"),u("path-62")),t===5&&w(z,null,u("path-63"),u("path-64"),u("path-65"),u("path-66"),u("path-67"),u("path-68"),u("path-69"),u("path-70"),u("path-71"),u("path-72"),u("path-73"),u("path-74"),u("path-75"),u("circle-76"),u("circle-77"),u("path-78"),u("path-79"),u("path-80")),t===6&&w(z,null,u("path-81"),u("path-82"),u("path-83"),u("path-84"),u("path-85"),u("path-86"),u("path-87"),u("path-88"),u("circle-89"),u("circle-90"),u("path-91"),u("path-92"),u("path-93")),t===7&&w(z,null,u("path-94"),u("path-95"),u("path-96"),u("path-97"),u("path-98"),u("path-99"),u("path-100"),u("path-101"),u("ellipse-102"),u("circle-103"),u("path-104"),u("g-105")),t>=8&&w(z,null,u("path-106",[{d:t===8?"M190 114Q226 112 227 85Q223 69 209 77Q195 87 211 94Q207 104 189 100":"M188 106Q218 91 242 98Q239 110 202 124"}]),u("path-107",[{fill:t===8?"#e5a95f":"#dcb279"}]),u("path-108"),u("path-109"),u("path-110"),u("path-111",[{fill:t===8?"#e5a95f":"#dcb279"}]),u("path-112",[{d:t===8?"M48 77L49 46Q64 48 73 67M77 66Q91 46 103 48L103 84":"M72 69Q94 52 110 70Q119 93 100 106Q86 100 80 82Z"}]),u("path-113"),u("circle-114"),u("ellipse-115"),u("path-116"))])}const gr=`<template id="svg-1">
  <svg class="handwritten-title" viewBox="0 0 550 160" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
      <g transform="rotate(-4 160 78)">
        <path d="M5 22 37 10 40 26 29 29 28 73 17 78 19 32 7 38Z"></path>
        <path d="M64 20C48 20 45 38 45 55 44 72 51 81 62 76 78 71 85 50 82 34 81 23 73 17 64 20ZM64 33C73 28 73 42 69 54 65 66 58 68 58 56 57 46 59 36 64 33Z"></path>
        <path d="M119 22C107 13 93 21 88 37 81 58 85 78 98 77L117 65 122 42 105 46 102 57 110 55 107 63 100 66C93 66 97 46 101 37 105 30 110 31 115 35Z"></path>
        <path d="m126 20 30-5-1 13-16 3-2 12 14-3-2 12-13 3-2 12 18-4-2 13-31 5Z"></path>
        <path d="m161 15 37-4-1 15-13 1-3 48-13 3 4-49-12 2Z"></path>
        <path d="m203 15 12-3-2 23 12-3 3-25 11 2-4 67-13 2 2-32-12 3-1 26-12 3Z"></path>
        <path d="m245 17 29-5-1 14-15 1-2 12 13-2-2 12-13 3-2 12 18-2-2 12-31 5Z"></path>
        <path d="m281 15 16-4C316 8 323 26 314 42L306 49 317 68 304 75 294 55 291 77 279 79ZM294 25 293 42C309 39 308 24 294 25Z"></path>
        <path d="m68 96 11-3 1 25 10-27 10 1-1 27 11-30 11 2-21 50-12-2 2-22-10 25-11-3Z"></path>
        <path d="m128 90 13-1-4 49-12 3Z"></path>
        <path d="m147 89 33-2-1 12-10-1-3 40-12 2 3-40-11 2Z"></path>
        <path d="m188 90 11-2-2 18 12-2 2-18 11 1-3 49-12 2 1-22-12 2-1 23-12-1Z"></path>
      </g>
      <g class="dog-lettering" fill="currentColor" fill-rule="evenodd">
        <path d="M343 13C359 1 378 4 389 14 410 33 411 52 398 73 386 94 367 110 349 126L337 40C335 29 336 20 343 13ZM354 44 359 71C369 63 375 52 369 44 365 39 358 41 354 44Z"></path>
        <path d="M417 50C402 52 391 68 390 87 387 110 398 126 415 128 436 129 450 110 452 89 455 66 438 46 423 49ZM421 74C411 75 408 93 414 101 423 109 432 95 431 85 431 77 427 73 421 74Z"></path>
        <path d="M502 40C490 14 478 6 468 15 453 27 447 49 448 73 449 101 461 136 473 139L481 127 478 104 486 99 492 139 506 135 498 89 510 85 508 68 474 80 471 93C465 88 463 72 466 57 469 42 477 35 487 49Z"></path>
      </g>
    </g>
  </svg>
</template>
`,br=G(gr);function yr(){return br("svg-1")}function vr(){const s=ye(null),[e,t]=x("idle");return Ie(()=>{const n=s.current;if(!n)return;const r=window.matchMedia("(prefers-reduced-motion: reduce)");if(r.matches||!("IntersectionObserver"in window)){t("visible");return}let i=0;t("pending");const a=new IntersectionObserver(([l])=>{l.isIntersecting&&(i=window.requestAnimationFrame(()=>t("visible")),a.disconnect())},{threshold:.12,rootMargin:"0px 0px -32px 0px"}),o=()=>{r.matches&&(t("visible"),a.disconnect())};return r.addEventListener("change",o),a.observe(n),()=>{a.disconnect(),window.cancelAnimationFrame(i),r.removeEventListener("change",o)}},[]),{ref:s,state:e}}const qe=G(ur),Se=[{label:"함께하개",desc:`반려견의 건강 정보를 알아보고, 견주들과 경험을 나누는 공간입니다.
입양 준비부터 보호견 찾기까지 한곳에서 살펴보세요.`,variant:1},{label:"돌봐주개",desc:`강아지 그림의 부위를 누르면 질병과 증상, 세척법, 행동 정보를 볼 수 있어요.
목줄의 뼈다귀를 누르면 지역별 동물병원도 찾을 수 있습니다.`,action:"건강 정보 살펴보기",target:"care",variant:0},{label:"소통하개",desc:`강아지 사진과 반려생활 이야기를 올리고, 궁금한 점을 물어보세요.
게시글과 댓글로 견주들의 경험을 나눌 수 있어요.`,action:"커뮤니티 보기",target:"community",variant:3},{label:"입양하개",desc:`지역별 보호견 공고를 살펴보고, 가족과의 합의부터 데려온 첫 주까지 체크리스트로 준비해 보세요.
보호센터에 연락하기 전에 물어볼 질문도 모아두었어요.`,action:"입양하개 둘러보기",target:"adoption",variant:5},{label:"등록하개",desc:`로그인하거나 새 계정을 만들 수 있어요.
회원가입 후 닉네임을 설정해 커뮤니티에 참여하세요.`,action:"로그인 · 회원가입",target:"register",variant:2}];function wr({onNavigate:s}){const[e,t]=x(0),[n,r]=x(!1),[i]=x(()=>{const c=Math.floor(Math.random()*H.length),d=(c+1+Math.floor(Math.random()*(H.length-1)))%H.length;return[c,d]}),[a]=x(()=>H.map((c,d)=>d).filter(c=>!i.includes(c)).map(c=>({index:c,draw:Math.random()})).sort((c,d)=>c.draw-d.draw).slice(0,2).map(({index:c})=>c)),o=Se[e],l=vr();return qe("main-1",[w(yr,null),{"aria-label":H.length+"종의 강아지 행렬",className:`dog-parade ${n?"is-paused":""}`},[0,1].map(c=>qe("div-2",[{key:c},H.map((d,h)=>qe("div-3",[{className:`parade-friend friend-${h}${h===i[0]?" is-hopping hop-front":h===i[1]?" is-hopping hop-zigzag":a.includes(h)?" is-shaking":""}`,key:d.id},w(xn,{variant:h})]))])),{onClick:()=>r(!n),"aria-label":n?"강아지 행진 재생":"강아지 행진 일시정지","aria-pressed":n},n?w(nr,{size:12}):w(Ys,{size:12}),n?"재생":"일시정지",{ref:l.ref,className:`story-section reveal-${l.state}`},Se.map((c,d)=>qe("button-4",[{key:c.label,id:`chapter-${d}`,"aria-selected":e===d,tabIndex:e===d?0:-1,onClick:()=>t(d),onKeyDown:h=>{var g;let p=d;if(h.key==="ArrowDown"||h.key==="ArrowRight")p=(d+1)%Se.length;else if(h.key==="ArrowUp"||h.key==="ArrowLeft")p=(d+Se.length-1)%Se.length;else if(h.key==="Home")p=0;else if(h.key==="End")p=Se.length-1;else return;h.preventDefault(),t(p),(g=document.getElementById(`chapter-${p}`))==null||g.focus()},className:e===d?"selected":""},c.label])),{"aria-labelledby":`chapter-${e}`},{key:e},o.label,o.desc,o.action&&qe("story-action",[{onClick:()=>s(o.target)},o.action]),w(xn,{variant:o.variant}),w(fr,null)])}const _r=`<template id="main-1">
  <main class="care-layout">
    <header class="care-heading">
      <h1>우리 강아지, <span>건강하게</span> 돌봐요</h1>
      <p>강아지 그림이나 버튼에서 부위를 선택하세요. 목줄을 누르면 동물병원을 찾을 수 있어요.</p>
    </header>
    <div class="care-grid">
      <div class="care-picker">
        <!--slot:0-->
        <div class="care-choices" role="group" aria-label="부위와 동물병원 선택">
          <!--slot:1-->
          <button type="button" class="care-vet-choice" aria-controls="care-results" data-bind="2"><!--slot:3--> 동물병원 찾기</button>
        </div>
      </div>
      <div id="care-results" class="care-results" role="region" tabindex="0" data-bind="4">
        <!--slot:5-->
      </div>
    </div>
  </main>
</template>

<template id="button-2">
  <button type="button" aria-controls="care-results" data-bind="0"><span aria-hidden="true">
      <!--slot:1-->
    </span><!--slot:2--><!--slot:3--></button>
</template>

<template id="div-3">
  <div class="space-y-3" data-bind="0">
    <!--slot:1-->
    <!--slot:2-->
  </div>
</template>

<template id="div-4">
  <div class="care-empty">
    <!--slot:0-->
    <h2>어디가 궁금한가요?</h2>
    <p>부위를 선택하면 질병, 세척법, 행동 반응과 관련 경험담을 볼 수 있어요.</p>
  </div>
</template>

<template id="section-5">
  <section class="project-card space-y-3" data-bind="0">
    <h3><!--slot:1--> 관련 경험담</h3>
    <!--slot:2-->
    <button class="project-action" data-bind="3">소통하개에서 관련 글 보기</button>
  </section>
</template>

<template id="p-6">
  <p role="status">경험담을 불러오는 중이에요.</p>
</template>

<template id="p-7">
  <p>
    <!--slot:0-->
  </p>
</template>

<template id="ul-8">
  <ul class="space-y-2">
    <!--slot:0-->
  </ul>
</template>

<template id="li-9">
  <li data-bind="0">
    <button class="text-left underline line-clamp-2 break-all" data-bind="1">
      <!--slot:2-->
    </button>
  </li>
</template>
`,kr=`<template id="div-1">
  <div class="care-dog relative w-full max-w-[300px] mx-auto">
    <svg viewBox="36 54 338 324" class="w-full h-auto" aria-label="강아지 부위별 건강 정보" role="group">
      <defs>
        <!--slot:0-->
      </defs>
      <ellipse cx="215" cy="366" rx="112" ry="9" fill="#e9d5b7" opacity=".28"></ellipse>
      <g stroke="#ad773e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <g data-bind="1">
          <path d="M309 218C341 206 362 174 354 145Q350 127 338 132Q328 136 335 147Q342 166 322 177L304 191" fill="#f5be70"></path>
          <path d="M337 133Q348 128 353 142Q347 152 337 148Q330 141 337 133Z" fill="#fff9ed" stroke="none"></path>
        </g>
        <g data-bind="2">
          <path d="M166 190Q201 157 251 166Q299 170 318 211Q338 259 298 286Q267 311 209 296Q173 285 160 252Z" fill="#f5be70"></path>
          <path d="M193 244Q218 214 257 234Q286 250 278 275Q253 300 214 282Q190 273 193 244Z" fill="#fff4dc" stroke="none"></path>
          <g data-bind="3">
            <path d="M258 216Q273 202 288 214Q301 231 289 245Q276 256 260 244Q250 233 258 216Z" fill="#eaa24a" stroke="none"></path>
            <path d="M261 231Q267 221 275 225M277 241Q284 234 286 228" fill="none" stroke="#d28e3e" stroke-width="2"></path>
          </g>
          <path d="M223 174Q249 166 271 179" fill="none" stroke="#ffe0a7" stroke-width="5"></path>
        </g>
        <g data-bind="4">
          <path d="M179 275Q163 295 161 329Q160 345 174 345Q186 345 187 331L193 285" fill="#e3a456"></path>
          <path d="M259 283Q262 304 263 333Q266 346 280 344Q292 342 289 328L284 286" fill="#e3a456"></path>
          <path d="M193 282Q188 315 190 344Q190 360 204 360Q221 361 221 346L220 289" fill="#f5be70"></path>
          <path d="M295 277Q303 309 306 342Q308 359 292 360Q276 360 275 346L267 287" fill="#f5be70"></path>
          <path d="M168 337L168 343M176 337L176 344M197 352L197 358M207 352L207 359M272 336L272 343M283 351L283 358M294 351L294 359" fill="none" stroke-width="1.7"></path>
        </g>
        <path d="M77 143C78 99 108 72 151 73C197 70 225 104 225 147Q226 199 184 220Q146 239 108 214Q74 192 77 143Z" fill="#f9ce89"></path>
        <g data-bind="5">
          <path d="M94 99Q75 90 62 105Q48 125 60 151Q67 168 84 160Q96 149 97 128Q99 111 94 99Z" fill="#d99343"></path>
          <path d="M83 109Q69 104 65 123Q61 144 73 150Q84 145 85 125Z" fill="#f5be70" stroke="none"></path>
        </g>
        <g data-bind="6">
          <path d="M205 103Q224 95 237 111Q248 129 240 153Q233 171 218 162Q206 151 204 132Q201 114 205 103Z" fill="#d99343"></path>
          <path d="M215 113Q228 106 233 125Q239 145 226 153Q215 148 213 130Z" fill="#f5be70" stroke="none"></path>
        </g>
        <g fill="#eaa78a" stroke="none" opacity=".65">
          <ellipse cx="108" cy="163" rx="9" ry="4"></ellipse>
          <ellipse cx="192" cy="163" rx="9" ry="4"></ellipse>
        </g>
        <ellipse cx="150" cy="182" rx="40" ry="33" fill="#fff9ed" stroke="none"></ellipse>
        <g data-bind="7">
          <!--slot:8-->
        </g>
        <g data-bind="9">
          <path d="M140 173Q150 166 160 173Q161 178 151 182Q142 179 140 173Z" fill="#68462f" stroke="#68462f" stroke-width="1.6"></path>
          <path d="M144 173Q148 171 151 172" stroke="#fff0d6" stroke-width="1.6"></path>
        </g>
        <g data-bind="10">
          <path d="M150 182V189Q142 200 135 191M150 189Q157 200 165 191" fill="none" stroke-width="2.3"></path>
          <path d="M143 199Q151 204 158 198Q159 210 151 212Q144 210 143 199Z" fill="#eead9a" stroke="none"></path>
          <path d="M151 202V208" stroke="#d68f7c" stroke-width="1.2"></path>
        </g>
        <g role="button" tabindex="0" aria-label="목줄 뼈다귀: 동물병원 찾기" data-bind="11">
          <path d="M91 215Q149 243 209 215" fill="none" stroke="#d48743" stroke-width="10"></path>
          <path d="M95 214Q150 238 204 214" fill="none" stroke="#fff0d6" stroke-width="1.3" stroke-dasharray="3 5"></path>
          <circle cx="150" cy="228" r="3" fill="#b3834a" stroke-width="1.5"></circle>
          <path d="M138 238C130 227 123 242 134 244C122 252 134 262 140 251H160C166 262 178 252 166 244C177 242 170 227 162 238Z" fill="#fff9ed" stroke-width="1.8"></path>
          <path d="M91 215Q149 243 209 215" fill="none" stroke="transparent" stroke-width="16"></path>
          <rect x="122" y="225" width="56" height="39" rx="12" fill="transparent" stroke="none"></rect>
        </g>
      </g>
      <!--slot:12-->
      <!--slot:13-->
    </svg>
    <span class="sr-only" role="status">
      <!--slot:14-->
    </span>
  </div>
</template>

<template id="clipPath-2">
  <clipPath data-bind="0">
    <ellipse cy="143" rx="11" ry="12" data-bind="1"></ellipse>
  </clipPath>
</template>

<template id="g-3">
  <g class="care-eye" data-bind="0">
    <ellipse cy="143" rx="11" ry="12" fill="#fffdf8" stroke="#9b6839" stroke-width="1.6" data-bind="1"></ellipse>
    <g stroke="none" data-bind="2">
      <g class="care-pupil" data-bind="3">
        <circle cy="143" r="7" fill="#34261d" data-bind="4"></circle>
        <circle cy="140.5" r="2.1" fill="#fff" data-bind="5"></circle>
      </g>
    </g>
  </g>
</template>

<template id="g-4">
  <g role="button" tabindex="0" data-bind="0">
    <ellipse fill="transparent" class="care-hotspot-outline" stroke="#d19045" stroke-width="1.4" stroke-dasharray="3 4" data-bind="1"></ellipse>
    <!--slot:2-->
  </g>
</template>

<template id="g-5">
  <g pointer-events="none">
    <rect width="44" height="19" rx="9" fill="#805332" data-bind="0"></rect>
    <text text-anchor="middle" fill="#fff" font-size="10" font-weight="600" font-family="inherit" data-bind="1">
      <!--slot:2-->
    </text>
  </g>
</template>

<template id="g-6">
  <g pointer-events="none">
    <rect x="110" y="267" width="80" height="22" rx="11" fill="#688667"></rect>
    <text x="150" y="282" text-anchor="middle" fill="#fff" font-size="10" font-weight="600" font-family="inherit">동물병원 찾기</text>
  </g>
</template>
`,Ee={ears:{x:73,y:121,r:24,label:"귀"},eyes:{x:150,y:143,r:28,label:"눈"},nose:{x:150,y:176,r:14,label:"코"},mouth:{x:150,y:203,r:15,label:"입"},fur:{x:271,y:236,r:28,label:"피부"},paws:{x:232,y:344,r:28,label:"발"},tail:{x:340,y:162,r:26,label:"꼬리"},back:{x:262,y:175,r:23,label:"등"}};function xr(s,e){if(!e)return{x:0,y:0};const t=e.x-s.x,n=e.y-s.y,r=Math.hypot(t,n);if(r<.001)return{x:0,y:0};const i=Math.min(3.6,r/10);return{x:t/r*i,y:n/r*i}}const Te=G(kr);function Sr({selectedPart:s,onSelectPart:e,collarActive:t,onCollarClick:n}){const[r,i]=x(null),[a,o]=x(!1),[l,c]=x(null),d=Is().replace(/:/g,""),h=t?{x:150,y:242}:s&&Ee[s]?(l==null?void 0:l.part)===s?l:Ee[s]:null,p=f=>s===f?" is-selected":"";function g(f,m){const y=m==null?void 0:m.currentTarget.ownerSVGElement,S=y==null?void 0:y.getScreenCTM();if(m&&y&&S){const k=y.createSVGPoint();k.x=m.clientX,k.y=m.clientY;const v=k.matrixTransform(S.inverse());c({x:v.x,y:v.y,part:f})}else c({...Ee[f],part:f});e(f)}function _(f,m){(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),m())}return Te("div-1",[[127,173].map((f,m)=>Te("clipPath-2",[{key:f,id:`${d}-eye-${m}`},{cx:f}])),{className:`care-tail care-part-motion${p("tail")}`,style:{transformOrigin:"311px 218px"}},{className:`care-body care-part-motion${p("back")}`,style:{transformOrigin:"231px 283px"}},{className:`care-fur care-part-motion${p("fur")}`,style:{transformOrigin:"270px 234px"}},{className:`care-paws care-part-motion${p("paws")}`,style:{transformOrigin:"213px 293px"}},{className:`care-ear-left care-part-motion${p("ears")}`,style:{transformOrigin:"87px 105px"}},{className:`care-ear-right care-part-motion${p("ears")}`,style:{transformOrigin:"212px 107px"}},{className:`care-eyes care-part-motion${p("eyes")}`,style:{transformOrigin:"150px 143px"}},[127,173].map((f,m)=>{const y=xr({x:f,y:143},h);return Te("g-3",[{key:f},{cx:f},{clipPath:`url(#${d}-eye-${m})`},{style:{transform:`translate(${y.x}px, ${y.y}px)`},"data-gaze-x":y.x.toFixed(3),"data-gaze-y":y.y.toFixed(3)},{cx:f},{cx:f-2.2}])}),{className:`care-nose care-part-motion${p("nose")}`,style:{transformOrigin:"150px 175px"}},{className:`care-mouth care-part-motion${p("mouth")}`,style:{transformOrigin:"150px 190px"}},{className:`care-collar${t?" is-active":""}`,style:{transformOrigin:"150px 228px"},"aria-pressed":!!t,onMouseEnter:()=>o(!0),onMouseLeave:()=>o(!1),onClick:n,onKeyDown:f=>_(f,()=>n==null?void 0:n())},Object.entries(Ee).map(([f,m])=>{const y=s===f||r===f,S=f==="eyes"?38:f==="paws"?80:m.r,k=f==="eyes"?17:f==="paws"?23:m.r;return Te("g-4",[{key:f,"aria-label":`${m.label} 정보 보기`,"aria-pressed":s===f,className:`care-hotspot${y?" is-active":""}${s===f?" is-selected":""}`,onMouseEnter:()=>i(f),onMouseLeave:()=>i(null),onFocus:()=>i(f),onBlur:()=>i(null),onClick:v=>g(f,v),onKeyDown:v=>_(v,()=>g(f))},{cx:m.x,cy:m.y,rx:S,ry:k},y&&Te("g-5",[{x:m.x-22,y:m.y-k-26},{x:m.x,y:m.y-k-13},m.label])])}),(t||a)&&Te("g-6"),s&&Ee[s]?`${Ee[s].label} 정보를 선택했습니다.`:t?"동물병원 찾기를 선택했습니다.":"강아지 그림의 부위를 선택하세요."])}const Er=`<template id="div-1">
  <div class="bg-white rounded-3xl shadow-lg border border-amber-100 overflow-hidden">
    <div class="bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-5">
      <div class="flex items-center gap-3">
        <span class="text-3xl">
          <!--slot:0-->
        </span>
        <div>
          <h2 class="text-2xl font-bold text-white"><!--slot:1--> 정보</h2>
          <p class="text-white/80 text-sm mt-0.5">질병, 세척법, 행동 반응을 확인하세요</p>
        </div>
      </div>
    </div>
    <div class="flex border-b border-amber-100">
      <!--slot:2-->
      <!--slot:3-->
      <!--slot:4-->
    </div>
    <div class="p-6 max-h-[420px] overflow-y-auto">
      <!--slot:5-->
      <!--slot:6-->
      <!--slot:7-->
    </div>
    <div class="border-t border-amber-100 p-4 bg-amber-50/50">
      <button class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-white font-bold hover:from-amber-500 hover:to-orange-500 transition-all shadow-md hover:shadow-lg active:scale-[0.98]" data-bind="8"><!--slot:9--> 관련 경험 나누기</button>
    </div>
  </div>
</template>

<template id="div-2">
  <div class="space-y-4">
    <!--slot:0-->
  </div>
</template>

<template id="div-3">
  <div class="bg-rose-50 rounded-2xl p-4 border border-rose-100" data-bind="0">
    <div class="flex items-center gap-2 mb-2">
      <!--slot:1-->
      <h3 class="font-bold text-rose-900">
        <!--slot:2-->
      </h3>
    </div>
    <p class="text-sm text-gray-700 leading-relaxed mb-3">
      <!--slot:3-->
    </p>
    <div>
      <p class="text-xs font-semibold text-rose-700 mb-1.5">주요 증상</p>
      <div class="flex flex-wrap gap-1.5">
        <!--slot:4-->
      </div>
    </div>
  </div>
</template>

<template id="span-4">
  <span class="text-xs bg-white px-2.5 py-1 rounded-full text-rose-700 border border-rose-200" data-bind="0">
    <!--slot:1-->
  </span>
</template>

<template id="div-5">
  <div class="space-y-4">
    <div class="bg-sky-50 rounded-2xl p-5 border border-sky-100">
      <div class="flex items-center gap-2 mb-3">
        <!--slot:0-->
        <h3 class="font-bold text-sky-900">세척 방법</h3>
      </div>
      <p class="text-sm text-gray-700 leading-relaxed">
        <!--slot:1-->
      </p>
    </div>
    <div class="bg-amber-50 rounded-2xl p-5 border border-amber-100">
      <div class="flex items-center gap-2 mb-2">
        <!--slot:2-->
        <h3 class="font-bold text-amber-900">권장 주기</h3>
      </div>
      <p class="text-lg font-bold text-amber-700">
        <!--slot:3-->
      </p>
    </div>
    <div class="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
      <h3 class="font-bold text-emerald-900 mb-3">세척 팁</h3>
      <ul class="space-y-2">
        <!--slot:4-->
      </ul>
    </div>
  </div>
</template>

<template id="li-6">
  <li class="flex items-start gap-2 text-sm text-gray-700" data-bind="0">
    <span class="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
    <span>
      <!--slot:1-->
    </span>
  </li>
</template>

<template id="div-7">
  <div class="space-y-4">
    <!--slot:0-->
  </div>
</template>

<template id="div-8">
  <div class="bg-violet-50 rounded-2xl p-4 border border-violet-100" data-bind="0">
    <h3 class="font-bold text-violet-900 mb-1">
      <!--slot:1-->
    </h3>
    <p class="text-sm text-gray-700 leading-relaxed mb-2">
      <!--slot:2-->
    </p>
    <div class="bg-white rounded-xl p-3 border border-violet-100">
      <p class="text-xs font-semibold text-violet-600 mb-1">무슨 의미일까?</p>
      <p class="text-sm text-gray-700">
        <!--slot:3-->
      </p>
    </div>
  </div>
</template>

<template id="button-9">
  <button data-bind="0">
    <!--slot:1-->
    <!--slot:2-->
  </button>
</template>
`,re=G(Er);function Tr({partInfo:s,onWritePost:e}){const[t,n]=x("diseases");return re("div-1",[s.emoji,s.label,w(Lt,{active:t==="diseases",onClick:()=>n("diseases"),icon:w(nn,{className:"w-4 h-4"}),label:"질병"}),w(Lt,{active:t==="cleaning",onClick:()=>n("cleaning"),icon:w(bn,{className:"w-4 h-4"}),label:"세척법"}),w(Lt,{active:t==="behaviors",onClick:()=>n("behaviors"),icon:w(Ws,{className:"w-4 h-4"}),label:"행동 반응"}),t==="diseases"&&re("div-2",[s.diseases.map((r,i)=>re("div-3",[{key:i},w(Gs,{className:"w-4 h-4 text-rose-500",fill:"currentColor"}),r.name,r.description,r.symptoms.map((a,o)=>re("span-4",[{key:o},a]))]))]),t==="cleaning"&&re("div-5",[w(bn,{className:"w-5 h-5 text-sky-500"}),s.cleaning.method,w(rr,{className:"w-4 h-4 text-amber-600"}),s.cleaning.frequency,s.cleaning.tips.map((r,i)=>re("li-6",[{key:i},r]))]),t==="behaviors"&&re("div-7",[s.behaviors.map((r,i)=>re("div-8",[{key:i},r.title,r.description,r.meaning]))]),{onClick:e},s.label])}function Lt({active:s,onClick:e,icon:t,label:n}){return re("button-9",[{onClick:e,className:`flex-1 flex items-center justify-center gap-1.5 py-3.5 text-sm font-semibold border-b-2 transition-colors ${s?"border-amber-500 text-amber-700 bg-amber-50/50":"border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-50"}`},t,n])}const jr="modulepreload",Cr=function(s){return"/TogetherWithDog/"+s},Sn={},Ye=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(t.map(l=>{if(l=Cr(l),l in Sn)return;Sn[l]=!0;const c=l.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${d}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":jr,c||(h.as="script"),h.crossOrigin="",h.href=l,o&&h.setAttribute("nonce",o),document.head.appendChild(h),c)return new Promise((p,g)=>{h.addEventListener("load",p),h.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},Or=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>Ye(async()=>{const{default:n}=await Promise.resolve().then(()=>Ue);return{default:n}},void 0).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)};class sn extends Error{constructor(e,t="FunctionsError",n){super(e),this.name=t,this.context=n}}class Pr extends sn{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class En extends sn{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Tn extends sn{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var zt;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(zt||(zt={}));var Lr=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};class $r{constructor(e,{headers:t={},customFetch:n,region:r=zt.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=Or(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var n;return Lr(this,void 0,void 0,function*(){try{const{headers:r,method:i,body:a}=t;let o={},{region:l}=t;l||(l=this.region);const c=new URL(`${this.url}/${e}`);l&&l!=="any"&&(o["x-region"]=l,c.searchParams.set("forceFunctionRegion",l));let d;a&&(r&&!Object.prototype.hasOwnProperty.call(r,"Content-Type")||!r)&&(typeof Blob<"u"&&a instanceof Blob||a instanceof ArrayBuffer?(o["Content-Type"]="application/octet-stream",d=a):typeof a=="string"?(o["Content-Type"]="text/plain",d=a):typeof FormData<"u"&&a instanceof FormData?d=a:(o["Content-Type"]="application/json",d=JSON.stringify(a)));const h=yield this.fetch(c.toString(),{method:i||"POST",headers:Object.assign(Object.assign(Object.assign({},o),this.headers),r),body:d}).catch(f=>{throw new Pr(f)}),p=h.headers.get("x-relay-error");if(p&&p==="true")throw new En(h);if(!h.ok)throw new Tn(h);let g=((n=h.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim(),_;return g==="application/json"?_=yield h.json():g==="application/octet-stream"?_=yield h.blob():g==="text/event-stream"?_=h:g==="multipart/form-data"?_=yield h.formData():_=yield h.text(),{data:_,error:null,response:h}}catch(r){return{data:null,error:r,response:r instanceof Tn||r instanceof En?r.context:void 0}}})}}var Z=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Ar(s){if(s.__esModule)return s;var e=s.default;if(typeof e=="function"){var t=function n(){return this instanceof n?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};t.prototype=e.prototype}else t={};return Object.defineProperty(t,"__esModule",{value:!0}),Object.keys(s).forEach(function(n){var r=Object.getOwnPropertyDescriptor(s,n);Object.defineProperty(t,n,r.get?r:{enumerable:!0,get:function(){return s[n]}})}),t}var K={},rn={},yt={},et={},vt={},wt={},Mr=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},Re=Mr();const Rr=Re.fetch,Zn=Re.fetch.bind(Re),Xn=Re.Headers,Ir=Re.Request,Ur=Re.Response,Ue=Object.freeze(Object.defineProperty({__proto__:null,Headers:Xn,Request:Ir,Response:Ur,default:Zn,fetch:Rr},Symbol.toStringTag,{value:"Module"})),Nr=Ar(Ue);var _t={};Object.defineProperty(_t,"__esModule",{value:!0});let Qr=class extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}};_t.default=Qr;var Yn=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(wt,"__esModule",{value:!0});const Dr=Yn(Nr),Br=Yn(_t);let qr=class{constructor(e){var t,n;this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=new Headers(e.headers),this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=(t=e.shouldThrowOnError)!==null&&t!==void 0?t:!1,this.signal=e.signal,this.isMaybeSingle=(n=e.isMaybeSingle)!==null&&n!==void 0?n:!1,e.fetch?this.fetch=e.fetch:typeof fetch>"u"?this.fetch=Dr.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=new Headers(this.headers),this.headers.set(e,t),this}then(e,t){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json");const n=this.fetch;let r=n(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async i=>{var a,o,l,c;let d=null,h=null,p=null,g=i.status,_=i.statusText;if(i.ok){if(this.method!=="HEAD"){const S=await i.text();S===""||(this.headers.get("Accept")==="text/csv"||this.headers.get("Accept")&&(!((a=this.headers.get("Accept"))===null||a===void 0)&&a.includes("application/vnd.pgrst.plan+text"))?h=S:h=JSON.parse(S))}const m=(o=this.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),y=(l=i.headers.get("content-range"))===null||l===void 0?void 0:l.split("/");m&&y&&y.length>1&&(p=parseInt(y[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(h)&&(h.length>1?(d={code:"PGRST116",details:`Results contain ${h.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},h=null,p=null,g=406,_="Not Acceptable"):h.length===1?h=h[0]:h=null)}else{const m=await i.text();try{d=JSON.parse(m),Array.isArray(d)&&i.status===404&&(h=[],d=null,g=200,_="OK")}catch{i.status===404&&m===""?(g=204,_="No Content"):d={message:m}}if(d&&this.isMaybeSingle&&(!((c=d==null?void 0:d.details)===null||c===void 0)&&c.includes("0 rows"))&&(d=null,g=200,_="OK"),d&&this.shouldThrowOnError)throw new Br.default(d)}return{error:d,data:h,count:p,status:g,statusText:_}});return this.shouldThrowOnError||(r=r.catch(i=>{var a,o,l;return{error:{message:`${(a=i==null?void 0:i.name)!==null&&a!==void 0?a:"FetchError"}: ${i==null?void 0:i.message}`,details:`${(o=i==null?void 0:i.stack)!==null&&o!==void 0?o:""}`,hint:"",code:`${(l=i==null?void 0:i.code)!==null&&l!==void 0?l:""}`},data:null,count:null,status:0,statusText:""}})),r.then(e,t)}returns(){return this}overrideTypes(){return this}};wt.default=qr;var Fr=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(vt,"__esModule",{value:!0});const Wr=Fr(wt);let zr=class extends Wr.default{select(e){let t=!1;const n=(e??"*").split("").map(r=>/\s/.test(r)&&!t?"":(r==='"'&&(t=!t),r)).join("");return this.url.searchParams.set("select",n),this.headers.append("Prefer","return=representation"),this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:r,referencedTable:i=r}={}){const a=i?`${i}.order`:"order",o=this.url.searchParams.get(a);return this.url.searchParams.set(a,`${o?`${o},`:""}${e}.${t?"asc":"desc"}${n===void 0?"":n?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){const r=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:r=n}={}){const i=typeof r>"u"?"offset":`${r}.offset`,a=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(a,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.method==="GET"?this.headers.set("Accept","application/json"):this.headers.set("Accept","application/vnd.pgrst.object+json"),this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:r=!1,wal:i=!1,format:a="text"}={}){var o;const l=[e?"analyze":null,t?"verbose":null,n?"settings":null,r?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=(o=this.headers.get("Accept"))!==null&&o!==void 0?o:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${a}; for="${c}"; options=${l};`),a==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(e){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${e}`),this}};vt.default=zr;var Hr=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(et,"__esModule",{value:!0});const Kr=Hr(vt);let Vr=class extends Kr.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){const n=Array.from(new Set(t)).map(r=>typeof r=="string"&&new RegExp("[,()]").test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(e,`in.(${n})`),this}contains(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t=="string"?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:n,type:r}={}){let i="";r==="plain"?i="pl":r==="phrase"?i="ph":r==="websearch"&&(i="w");const a=n===void 0?"":`(${n})`;return this.url.searchParams.append(e,`${i}fts${a}.${t}`),this}match(e){return Object.entries(e).forEach(([t,n])=>{this.url.searchParams.append(t,`eq.${n}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){const r=n?`${n}.or`:"or";return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}};et.default=Vr;var Gr=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(yt,"__esModule",{value:!0});const Fe=Gr(et);let Jr=class{constructor(e,{headers:t={},schema:n,fetch:r}){this.url=e,this.headers=new Headers(t),this.schema=n,this.fetch=r}select(e,{head:t=!1,count:n}={}){const r=t?"HEAD":"GET";let i=!1;const a=(e??"*").split("").map(o=>/\s/.test(o)&&!i?"":(o==='"'&&(i=!i),o)).join("");return this.url.searchParams.set("select",a),n&&this.headers.append("Prefer",`count=${n}`),new Fe.default({method:r,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch})}insert(e,{count:t,defaultToNull:n=!0}={}){var r;const i="POST";if(t&&this.headers.append("Prefer",`count=${t}`),n||this.headers.append("Prefer","missing=default"),Array.isArray(e)){const a=e.reduce((o,l)=>o.concat(Object.keys(l)),[]);if(a.length>0){const o=[...new Set(a)].map(l=>`"${l}"`);this.url.searchParams.set("columns",o.join(","))}}return new Fe.default({method:i,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:r,defaultToNull:i=!0}={}){var a;const o="POST";if(this.headers.append("Prefer",`resolution=${n?"ignore":"merge"}-duplicates`),t!==void 0&&this.url.searchParams.set("on_conflict",t),r&&this.headers.append("Prefer",`count=${r}`),i||this.headers.append("Prefer","missing=default"),Array.isArray(e)){const l=e.reduce((c,d)=>c.concat(Object.keys(d)),[]);if(l.length>0){const c=[...new Set(l)].map(d=>`"${d}"`);this.url.searchParams.set("columns",c.join(","))}}return new Fe.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch})}update(e,{count:t}={}){var n;const r="PATCH";return t&&this.headers.append("Prefer",`count=${t}`),new Fe.default({method:r,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch})}delete({count:e}={}){var t;const n="DELETE";return e&&this.headers.append("Prefer",`count=${e}`),new Fe.default({method:n,url:this.url,headers:this.headers,schema:this.schema,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch})}};yt.default=Jr;var es=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(rn,"__esModule",{value:!0});const Zr=es(yt),Xr=es(et);let Yr=class ts{constructor(e,{headers:t={},schema:n,fetch:r}={}){this.url=e,this.headers=new Headers(t),this.schemaName=n,this.fetch=r}from(e){const t=new URL(`${this.url}/${e}`);return new Zr.default(t,{headers:new Headers(this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new ts(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:n=!1,get:r=!1,count:i}={}){var a;let o;const l=new URL(`${this.url}/rpc/${e}`);let c;n||r?(o=n?"HEAD":"GET",Object.entries(t).filter(([h,p])=>p!==void 0).map(([h,p])=>[h,Array.isArray(p)?`{${p.join(",")}}`:`${p}`]).forEach(([h,p])=>{l.searchParams.append(h,p)})):(o="POST",c=t);const d=new Headers(this.headers);return i&&d.set("Prefer",`count=${i}`),new Xr.default({method:o,url:l,headers:d,schema:this.schemaName,body:c,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch})}};rn.default=Yr;var Ne=Z&&Z.__importDefault||function(s){return s&&s.__esModule?s:{default:s}};Object.defineProperty(K,"__esModule",{value:!0});K.PostgrestError=K.PostgrestBuilder=K.PostgrestTransformBuilder=K.PostgrestFilterBuilder=K.PostgrestQueryBuilder=K.PostgrestClient=void 0;const ns=Ne(rn);K.PostgrestClient=ns.default;const ss=Ne(yt);K.PostgrestQueryBuilder=ss.default;const rs=Ne(et);K.PostgrestFilterBuilder=rs.default;const is=Ne(vt);K.PostgrestTransformBuilder=is.default;const as=Ne(wt);K.PostgrestBuilder=as.default;const os=Ne(_t);K.PostgrestError=os.default;var ei=K.default={PostgrestClient:ns.default,PostgrestQueryBuilder:ss.default,PostgrestFilterBuilder:rs.default,PostgrestTransformBuilder:is.default,PostgrestBuilder:as.default,PostgrestError:os.default};const{PostgrestClient:ti,PostgrestQueryBuilder:mo,PostgrestFilterBuilder:go,PostgrestTransformBuilder:bo,PostgrestBuilder:yo,PostgrestError:vo}=ei;class ni{static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",constructor:WebSocket};if(typeof globalThis<"u"&&typeof globalThis.WebSocket<"u")return{type:"native",constructor:globalThis.WebSocket};if(typeof global<"u"&&typeof global.WebSocket<"u")return{type:"native",constructor:global.WebSocket};if(typeof globalThis<"u"&&typeof globalThis.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&globalThis.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};if(typeof process<"u"){const t=process.versions;if(t&&t.node){const n=t.node,r=parseInt(n.replace(/^v/,"").split(".")[0]);return r>=22?typeof globalThis.WebSocket<"u"?{type:"native",constructor:globalThis.WebSocket}:{type:"unsupported",error:`Node.js ${r} detected but native WebSocket not found.`,workaround:"Provide a WebSocket implementation via the transport option."}:{type:"unsupported",error:`Node.js ${r} detected without native WebSocket support.`,workaround:`For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`}}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.constructor)return e.constructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static createWebSocket(e,t){const n=this.getWebSocketConstructor();return new n(e,t)}static isWebSocketSupported(){try{const e=this.detectEnvironment();return e.type==="native"||e.type==="ws"}catch{return!1}}}const si="2.15.5",ri=`realtime-js/${si}`,ii="1.0.0",Ht=1e4,ai=1e3,oi=100;var He;(function(s){s[s.connecting=0]="connecting",s[s.open=1]="open",s[s.closing=2]="closing",s[s.closed=3]="closed"})(He||(He={}));var Q;(function(s){s.closed="closed",s.errored="errored",s.joined="joined",s.joining="joining",s.leaving="leaving"})(Q||(Q={}));var Y;(function(s){s.close="phx_close",s.error="phx_error",s.join="phx_join",s.reply="phx_reply",s.leave="phx_leave",s.access_token="access_token"})(Y||(Y={}));var Kt;(function(s){s.websocket="websocket"})(Kt||(Kt={}));var ge;(function(s){s.Connecting="connecting",s.Open="open",s.Closing="closing",s.Closed="closed"})(ge||(ge={}));class li{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),n=new TextDecoder;return this._decodeBroadcast(e,t,n)}_decodeBroadcast(e,t,n){const r=t.getUint8(1),i=t.getUint8(2);let a=this.HEADER_LENGTH+2;const o=n.decode(e.slice(a,a+r));a=a+r;const l=n.decode(e.slice(a,a+i));a=a+i;const c=JSON.parse(n.decode(e.slice(a,e.byteLength)));return{ref:null,topic:o,event:l,payload:c}}}class ls{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer),this.timer=void 0}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}}var A;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(A||(A={}));const jn=(s,e,t={})=>{var n;const r=(n=t.skipTypes)!==null&&n!==void 0?n:[];return Object.keys(e).reduce((i,a)=>(i[a]=ci(a,s,e,r),i),{})},ci=(s,e,t,n)=>{const r=e.find(o=>o.name===s),i=r==null?void 0:r.type,a=t[s];return i&&!n.includes(i)?cs(i,a):Vt(a)},cs=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return pi(e,t)}switch(s){case A.bool:return di(e);case A.float4:case A.float8:case A.int2:case A.int4:case A.int8:case A.numeric:case A.oid:return hi(e);case A.json:case A.jsonb:return ui(e);case A.timestamp:return fi(e);case A.abstime:case A.date:case A.daterange:case A.int4range:case A.int8range:case A.money:case A.reltime:case A.text:case A.time:case A.timestamptz:case A.timetz:case A.tsrange:case A.tstzrange:return Vt(e);default:return Vt(e)}},Vt=s=>s,di=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},hi=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},ui=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch(e){return console.log(`JSON parse error: ${e}`),s}return s},pi=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,n=s[t];if(s[0]==="{"&&n==="}"){let i;const a=s.slice(1,t);try{i=JSON.parse("["+a+"]")}catch{i=a?a.split(","):[]}return i.map(o=>cs(e,o))}return s},fi=s=>typeof s=="string"?s.replace(" ","T"):s,ds=s=>{let e=s;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")+"/api/broadcast"};class $t{constructor(e,t,n={},r=Ht){this.channel=e,this.event=t,this.payload=n,this.timeout=r,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var n;return this._hasReceived(e)&&t((n=this.receivedResp)===null||n===void 0?void 0:n.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);const e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(n=>n.status===e).forEach(n=>n.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var Cn;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Cn||(Cn={}));class Ke{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.enabled=!1,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const n=(t==null?void 0:t.events)||{state:"presence_state",diff:"presence_diff"};this.channel._on(n.state,{},r=>{const{onJoin:i,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel._joinRef(),this.state=Ke.syncState(this.state,r,i,a),this.pendingDiffs.forEach(l=>{this.state=Ke.syncDiff(this.state,l,i,a)}),this.pendingDiffs=[],o()}),this.channel._on(n.diff,{},r=>{const{onJoin:i,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(r):(this.state=Ke.syncDiff(this.state,r,i,a),o())}),this.onJoin((r,i,a)=>{this.channel._trigger("presence",{event:"join",key:r,currentPresences:i,newPresences:a})}),this.onLeave((r,i,a)=>{this.channel._trigger("presence",{event:"leave",key:r,currentPresences:i,leftPresences:a})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,n,r){const i=this.cloneDeep(e),a=this.transformState(t),o={},l={};return this.map(i,(c,d)=>{a[c]||(l[c]=d)}),this.map(a,(c,d)=>{const h=i[c];if(h){const p=d.map(m=>m.presence_ref),g=h.map(m=>m.presence_ref),_=d.filter(m=>g.indexOf(m.presence_ref)<0),f=h.filter(m=>p.indexOf(m.presence_ref)<0);_.length>0&&(o[c]=_),f.length>0&&(l[c]=f)}else o[c]=d}),this.syncDiff(i,{joins:o,leaves:l},n,r)}static syncDiff(e,t,n,r){const{joins:i,leaves:a}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return n||(n=()=>{}),r||(r=()=>{}),this.map(i,(o,l)=>{var c;const d=(c=e[o])!==null&&c!==void 0?c:[];if(e[o]=this.cloneDeep(l),d.length>0){const h=e[o].map(g=>g.presence_ref),p=d.filter(g=>h.indexOf(g.presence_ref)<0);e[o].unshift(...p)}n(o,d,l)}),this.map(a,(o,l)=>{let c=e[o];if(!c)return;const d=l.map(h=>h.presence_ref);c=c.filter(h=>d.indexOf(h.presence_ref)<0),e[o]=c,r(o,c,l),c.length===0&&delete e[o]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{const r=e[n];return"metas"in r?t[n]=r.metas.map(i=>(i.presence_ref=i.phx_ref,delete i.phx_ref,delete i.phx_ref_prev,i)):t[n]=r,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}var On;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(On||(On={}));var Ve;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Ve||(Ve={}));var ae;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(ae||(ae={}));class an{constructor(e,t={config:{}},n){this.topic=e,this.params=t,this.socket=n,this.bindings={},this.state=Q.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new $t(this,Y.join,this.params,this.timeout),this.rejoinTimer=new ls(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=Q.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(r=>r.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=Q.closed,this.socket._remove(this)}),this._onError(r=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,r),this.state=Q.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=Q.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("error",r=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,r),this.state=Q.errored,this.rejoinTimer.scheduleTimeout())}),this._on(Y.reply,{},(r,i)=>{this._trigger(this._replyEventName(i),r)}),this.presence=new Ke(this),this.broadcastEndpointURL=ds(this.socket.endPoint),this.private=this.params.config.private||!1}subscribe(e,t=this.timeout){var n,r,i;if(this.socket.isConnected()||this.socket.connect(),this.state==Q.closed){const{config:{broadcast:a,presence:o,private:l}}=this.params,c=(r=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(g=>g.filter))!==null&&r!==void 0?r:[],d=!!this.bindings[Ve.PRESENCE]&&this.bindings[Ve.PRESENCE].length>0||((i=this.params.config.presence)===null||i===void 0?void 0:i.enabled)===!0,h={},p={broadcast:a,presence:Object.assign(Object.assign({},o),{enabled:d}),postgres_changes:c,private:l};this.socket.accessTokenValue&&(h.access_token=this.socket.accessTokenValue),this._onError(g=>e==null?void 0:e(ae.CHANNEL_ERROR,g)),this._onClose(()=>e==null?void 0:e(ae.CLOSED)),this.updateJoinPayload(Object.assign({config:p},h)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",async({postgres_changes:g})=>{var _;if(this.socket.setAuth(),g===void 0){e==null||e(ae.SUBSCRIBED);return}else{const f=this.bindings.postgres_changes,m=(_=f==null?void 0:f.length)!==null&&_!==void 0?_:0,y=[];for(let S=0;S<m;S++){const k=f[S],{filter:{event:v,schema:E,table:T,filter:L}}=k,I=g&&g[S];if(I&&I.event===v&&I.schema===E&&I.table===T&&I.filter===L)y.push(Object.assign(Object.assign({},k),{id:I.id}));else{this.unsubscribe(),this.state=Q.errored,e==null||e(ae.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=y,e&&e(ae.SUBSCRIBED);return}}).receive("error",g=>{this.state=Q.errored,e==null||e(ae.CHANNEL_ERROR,new Error(JSON.stringify(Object.values(g).join(", ")||"error")))}).receive("timeout",()=>{e==null||e(ae.TIMED_OUT)})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){return this.state===Q.joined&&e===Ve.PRESENCE&&(this.socket.log("channel",`resubscribe to ${this.topic} due to change in presence callbacks on joined channel`),this.unsubscribe().then(()=>this.subscribe())),this._on(e,t,n)}async send(e,t={}){var n,r;if(!this._canPush()&&e.type==="broadcast"){const{event:i,payload:a}=e,l={method:"POST",headers:{Authorization:this.socket.accessTokenValue?`Bearer ${this.socket.accessTokenValue}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:i,payload:a,private:this.private}]})};try{const c=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((r=c.body)===null||r===void 0?void 0:r.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(i=>{var a,o,l;const c=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&i("ok"),c.receive("ok",()=>i("ok")),c.receive("error",()=>i("error")),c.receive("timeout",()=>i("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=Q.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(Y.close,"leave",this._joinRef())};this.joinPush.destroy();let n=null;return new Promise(r=>{n=new $t(this,Y.leave,{},e),n.receive("ok",()=>{t(),r("ok")}).receive("timeout",()=>{t(),r("timed out")}).receive("error",()=>{r("error")}),n.send(),this._canPush()||n.trigger("ok",{})}).finally(()=>{n==null||n.destroy()})}teardown(){this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=Q.closed,this.bindings={}}async _fetchWithTimeout(e,t,n){const r=new AbortController,i=setTimeout(()=>r.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),a}_push(e,t,n=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let r=new $t(this,e,t,n);return this._canPush()?r.send():this._addToPushBuffer(r),r}_addToPushBuffer(e){if(e.startTimeout(),this.pushBuffer.push(e),this.pushBuffer.length>oi){const t=this.pushBuffer.shift();t&&(t.destroy(),this.socket.log("channel",`discarded push due to buffer overflow: ${t.event}`,t.payload))}}_onMessage(e,t,n){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,n){var r,i;const a=e.toLocaleLowerCase(),{close:o,error:l,leave:c,join:d}=Y;if(n&&[o,l,c,d].indexOf(a)>=0&&n!==this._joinRef())return;let p=this._onMessage(a,t,n);if(t&&!p)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(a)?(r=this.bindings.postgres_changes)===null||r===void 0||r.filter(g=>{var _,f,m;return((_=g.filter)===null||_===void 0?void 0:_.event)==="*"||((m=(f=g.filter)===null||f===void 0?void 0:f.event)===null||m===void 0?void 0:m.toLocaleLowerCase())===a}).map(g=>g.callback(p,n)):(i=this.bindings[a])===null||i===void 0||i.filter(g=>{var _,f,m,y,S,k;if(["broadcast","presence","postgres_changes"].includes(a))if("id"in g){const v=g.id,E=(_=g.filter)===null||_===void 0?void 0:_.event;return v&&((f=t.ids)===null||f===void 0?void 0:f.includes(v))&&(E==="*"||(E==null?void 0:E.toLocaleLowerCase())===((m=t.data)===null||m===void 0?void 0:m.type.toLocaleLowerCase()))}else{const v=(S=(y=g==null?void 0:g.filter)===null||y===void 0?void 0:y.event)===null||S===void 0?void 0:S.toLocaleLowerCase();return v==="*"||v===((k=t==null?void 0:t.event)===null||k===void 0?void 0:k.toLocaleLowerCase())}else return g.type.toLocaleLowerCase()===a}).map(g=>{if(typeof p=="object"&&"ids"in p){const _=p.data,{schema:f,table:m,commit_timestamp:y,type:S,errors:k}=_;p=Object.assign(Object.assign({},{schema:f,table:m,commit_timestamp:y,eventType:S,new:{},old:{},errors:k}),this._getPayloadRecords(_))}g.callback(p,n)})}_isClosed(){return this.state===Q.closed}_isJoined(){return this.state===Q.joined}_isJoining(){return this.state===Q.joining}_isLeaving(){return this.state===Q.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,n){const r=e.toLocaleLowerCase(),i={type:r,filter:t,callback:n};return this.bindings[r]?this.bindings[r].push(i):this.bindings[r]=[i],this}_off(e,t){const n=e.toLocaleLowerCase();return this.bindings[n]&&(this.bindings[n]=this.bindings[n].filter(r=>{var i;return!(((i=r.type)===null||i===void 0?void 0:i.toLocaleLowerCase())===n&&an.isEqual(r.filter,t))})),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const n in e)if(e[n]!==t[n])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(Y.close,{},e)}_onError(e){this._on(Y.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=Q.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=jn(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=jn(e.columns,e.old_record)),t}}const At=()=>{},lt={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},mi=[1e3,2e3,5e3,1e4],gi=1e4,bi=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class yi{constructor(e,t){var n;if(this.accessTokenValue=null,this.apiKey=null,this.channels=new Array,this.endPoint="",this.httpEndpoint="",this.headers={},this.params={},this.timeout=Ht,this.transport=null,this.heartbeatIntervalMs=lt.HEARTBEAT_INTERVAL,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.heartbeatCallback=At,this.ref=0,this.reconnectTimer=null,this.logger=At,this.conn=null,this.sendBuffer=[],this.serializer=new li,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.accessToken=null,this._connectionState="disconnected",this._wasManualDisconnect=!1,this._authPromise=null,this._resolveFetch=r=>{let i;return r?i=r:typeof fetch>"u"?i=(...a)=>Ye(async()=>{const{default:o}=await Promise.resolve().then(()=>Ue);return{default:o}},void 0).then(({default:o})=>o(...a)).catch(o=>{throw new Error(`Failed to load @supabase/node-fetch: ${o.message}. This is required for HTTP requests in Node.js environments without native fetch.`)}):i=fetch,(...a)=>i(...a)},!(!((n=t==null?void 0:t.params)===null||n===void 0)&&n.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey,this.endPoint=`${e}/${Kt.websocket}`,this.httpEndpoint=ds(e),this._initializeOptions(t),this._setupReconnectionTimer(),this.fetch=this._resolveFetch(t==null?void 0:t.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.conn!==null&&this.isConnected())){if(this._setConnectionState("connecting"),this._setAuthSafely("connect"),this.transport)this.conn=new this.transport(this.endpointURL());else try{this.conn=ni.createWebSocket(this.endpointURL())}catch(e){this._setConnectionState("disconnected");const t=e.message;throw t.includes("Node.js")?new Error(`${t}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`):new Error(`WebSocket not available: ${t}`)}this._setupConnectionHandlers()}}endpointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:ii}))}disconnect(e,t){if(!this.isDisconnecting())if(this._setConnectionState("disconnecting",!0),this.conn){const n=setTimeout(()=>{this._setConnectionState("disconnected")},100);this.conn.onclose=()=>{clearTimeout(n),this._setConnectionState("disconnected")},e?this.conn.close(e,t??""):this.conn.close(),this._teardownConnection()}else this._setConnectionState("disconnected")}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.channels=[],this.disconnect(),e}log(e,t,n){this.logger(e,t,n)}connectionState(){switch(this.conn&&this.conn.readyState){case He.connecting:return ge.Connecting;case He.open:return ge.Open;case He.closing:return ge.Closing;default:return ge.Closed}}isConnected(){return this.connectionState()===ge.Open}isConnecting(){return this._connectionState==="connecting"}isDisconnecting(){return this._connectionState==="disconnecting"}channel(e,t={config:{}}){const n=`realtime:${e}`,r=this.getChannels().find(i=>i.topic===n);if(r)return r;{const i=new an(`realtime:${e}`,t,this);return this.channels.push(i),i}}push(e){const{topic:t,event:n,payload:r,ref:i}=e,a=()=>{this.encode(e,o=>{var l;(l=this.conn)===null||l===void 0||l.send(o)})};this.log("push",`${t} ${n} (${i})`,r),this.isConnected()?a():this.sendBuffer.push(a)}async setAuth(e=null){this._authPromise=this._performAuth(e);try{await this._authPromise}finally{this._authPromise=null}}async sendHeartbeat(){var e;if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(t){this.log("error","error in heartbeat callback",t)}return}if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(t){this.log("error","error in heartbeat callback",t)}this._wasManualDisconnect=!1,(e=this.conn)===null||e===void 0||e.close(ai,"heartbeat timeout"),setTimeout(()=>{var t;this.isConnected()||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout()},lt.HEARTBEAT_TIMEOUT_FALLBACK);return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(t){this.log("error","error in heartbeat callback",t)}this._setAuthSafely("heartbeat")}onHeartbeat(e){this.heartbeatCallback=e}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(n=>n.topic===e&&(n._isJoined()||n._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic)}_onConnMessage(e){this.decode(e.data,t=>{if(t.topic==="phoenix"&&t.event==="phx_reply")try{this.heartbeatCallback(t.payload.status==="ok"?"ok":"error")}catch(c){this.log("error","error in heartbeat callback",c)}t.ref&&t.ref===this.pendingHeartbeatRef&&(this.pendingHeartbeatRef=null);const{topic:n,event:r,payload:i,ref:a}=t,o=a?`(${a})`:"",l=i.status||"";this.log("receive",`${l} ${n} ${r} ${o}`.trim(),i),this.channels.filter(c=>c._isMember(n)).forEach(c=>c._trigger(r,i,a)),this._triggerStateCallbacks("message",t)})}_clearTimer(e){var t;e==="heartbeat"&&this.heartbeatTimer?(clearInterval(this.heartbeatTimer),this.heartbeatTimer=void 0):e==="reconnect"&&((t=this.reconnectTimer)===null||t===void 0||t.reset())}_clearAllTimers(){this._clearTimer("heartbeat"),this._clearTimer("reconnect")}_setupConnectionHandlers(){this.conn&&("binaryType"in this.conn&&(this.conn.binaryType="arraybuffer"),this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_teardownConnection(){this.conn&&(this.conn.onopen=null,this.conn.onerror=null,this.conn.onmessage=null,this.conn.onclose=null,this.conn=null),this._clearAllTimers(),this.channels.forEach(e=>e.teardown())}_onConnOpen(){this._setConnectionState("connected"),this.log("transport",`connected to ${this.endpointURL()}`),this.flushSendBuffer(),this._clearTimer("reconnect"),this.worker?this.workerRef||this._startWorkerHeartbeat():this._startHeartbeat(),this._triggerStateCallbacks("open")}_startHeartbeat(){this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this.sendHeartbeat(),this.heartbeatIntervalMs)}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this.workerRef.terminate()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_onConnClose(e){var t;this._setConnectionState("disconnected"),this.log("transport","close",e),this._triggerChanError(),this._clearTimer("heartbeat"),this._wasManualDisconnect||(t=this.reconnectTimer)===null||t===void 0||t.scheduleTimeout(),this._triggerStateCallbacks("close",e)}_onConnError(e){this._setConnectionState("disconnected"),this.log("transport",`${e}`),this._triggerChanError(),this._triggerStateCallbacks("error",e)}_triggerChanError(){this.channels.forEach(e=>e._trigger(Y.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;const n=e.match(/\?/)?"&":"?",r=new URLSearchParams(t);return`${e}${n}${r}`}_workerObjectUrl(e){let t;if(e)t=e;else{const n=new Blob([bi],{type:"application/javascript"});t=URL.createObjectURL(n)}return t}_setConnectionState(e,t=!1){this._connectionState=e,e==="connecting"?this._wasManualDisconnect=!1:e==="disconnecting"&&(this._wasManualDisconnect=t)}async _performAuth(e=null){let t;e?t=e:this.accessToken?t=await this.accessToken():t=this.accessTokenValue,this.accessTokenValue!=t&&(this.accessTokenValue=t,this.channels.forEach(n=>{const r={access_token:t,version:ri};t&&n.updateJoinPayload(r),n.joinedOnce&&n._isJoined()&&n._push(Y.access_token,{access_token:t})}))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this.setAuth().catch(t=>{this.log("error",`error setting auth in ${e}`,t)})}_triggerStateCallbacks(e,t){try{this.stateChangeCallbacks[e].forEach(n=>{try{n(t)}catch(r){this.log("error",`error in ${e} callback`,r)}})}catch(n){this.log("error",`error triggering ${e} callbacks`,n)}}_setupReconnectionTimer(){this.reconnectTimer=new ls(async()=>{setTimeout(async()=>{await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()},lt.RECONNECT_DELAY)},this.reconnectAfterMs)}_initializeOptions(e){var t,n,r,i,a,o,l,c,d;if(this.transport=(t=e==null?void 0:e.transport)!==null&&t!==void 0?t:null,this.timeout=(n=e==null?void 0:e.timeout)!==null&&n!==void 0?n:Ht,this.heartbeatIntervalMs=(r=e==null?void 0:e.heartbeatIntervalMs)!==null&&r!==void 0?r:lt.HEARTBEAT_INTERVAL,this.worker=(i=e==null?void 0:e.worker)!==null&&i!==void 0?i:!1,this.accessToken=(a=e==null?void 0:e.accessToken)!==null&&a!==void 0?a:null,this.heartbeatCallback=(o=e==null?void 0:e.heartbeatCallback)!==null&&o!==void 0?o:At,e!=null&&e.params&&(this.params=e.params),e!=null&&e.logger&&(this.logger=e.logger),(e!=null&&e.logLevel||e!=null&&e.log_level)&&(this.logLevel=e.logLevel||e.log_level,this.params=Object.assign(Object.assign({},this.params),{log_level:this.logLevel})),this.reconnectAfterMs=(l=e==null?void 0:e.reconnectAfterMs)!==null&&l!==void 0?l:h=>mi[h-1]||gi,this.encode=(c=e==null?void 0:e.encode)!==null&&c!==void 0?c:(h,p)=>p(JSON.stringify(h)),this.decode=(d=e==null?void 0:e.decode)!==null&&d!==void 0?d:this.serializer.decode.bind(this.serializer),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e==null?void 0:e.workerUrl}}}class on extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function D(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}class vi extends on{constructor(e,t,n){super(e),this.name="StorageApiError",this.status=t,this.statusCode=n}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}}class Gt extends on{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}var wi=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};const hs=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>Ye(async()=>{const{default:n}=await Promise.resolve().then(()=>Ue);return{default:n}},void 0).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},_i=()=>wi(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield Ye(()=>Promise.resolve().then(()=>Ue),void 0)).Response:Response}),Jt=s=>{if(Array.isArray(s))return s.map(t=>Jt(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,n])=>{const r=t.replace(/([-_][a-z])/gi,i=>i.toUpperCase().replace(/[-_]/g,""));e[r]=Jt(n)}),e},ki=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)};var ve=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};const Mt=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),xi=(s,e,t)=>ve(void 0,void 0,void 0,function*(){const n=yield _i();s instanceof n&&!(t!=null&&t.noResolveJson)?s.json().then(r=>{const i=s.status||500,a=(r==null?void 0:r.statusCode)||i+"";e(new vi(Mt(r),i,a))}).catch(r=>{e(new Gt(Mt(r),r))}):e(new Gt(Mt(s),s))}),Si=(s,e,t,n)=>{const r={method:s,headers:(e==null?void 0:e.headers)||{}};return s==="GET"||!n?r:(ki(n)?(r.headers=Object.assign({"Content-Type":"application/json"},e==null?void 0:e.headers),r.body=JSON.stringify(n)):r.body=n,e!=null&&e.duplex&&(r.duplex=e.duplex),Object.assign(Object.assign({},r),t))};function tt(s,e,t,n,r,i){return ve(this,void 0,void 0,function*(){return new Promise((a,o)=>{s(t,Si(e,n,r,i)).then(l=>{if(!l.ok)throw l;return n!=null&&n.noResolveJson?l:l.json()}).then(l=>a(l)).catch(l=>xi(l,o,n))})})}function mt(s,e,t,n){return ve(this,void 0,void 0,function*(){return tt(s,"GET",e,t,n)})}function ne(s,e,t,n,r){return ve(this,void 0,void 0,function*(){return tt(s,"POST",e,n,r,t)})}function Zt(s,e,t,n,r){return ve(this,void 0,void 0,function*(){return tt(s,"PUT",e,n,r,t)})}function Ei(s,e,t,n){return ve(this,void 0,void 0,function*(){return tt(s,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),n)})}function us(s,e,t,n,r){return ve(this,void 0,void 0,function*(){return tt(s,"DELETE",e,n,r,t)})}var F=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};const Ti={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Pn={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class ji{constructor(e,t={},n,r){this.shouldThrowOnError=!1,this.url=e,this.headers=t,this.bucketId=n,this.fetch=hs(r)}throwOnError(){return this.shouldThrowOnError=!0,this}uploadOrUpdate(e,t,n,r){return F(this,void 0,void 0,function*(){try{let i;const a=Object.assign(Object.assign({},Pn),r);let o=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(a.upsert)});const l=a.metadata;typeof Blob<"u"&&n instanceof Blob?(i=new FormData,i.append("cacheControl",a.cacheControl),l&&i.append("metadata",this.encodeMetadata(l)),i.append("",n)):typeof FormData<"u"&&n instanceof FormData?(i=n,i.append("cacheControl",a.cacheControl),l&&i.append("metadata",this.encodeMetadata(l))):(i=n,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,l&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(l)))),r!=null&&r.headers&&(o=Object.assign(Object.assign({},o),r.headers));const c=this._removeEmptyFolders(t),d=this._getFinalPath(c),h=yield(e=="PUT"?Zt:ne)(this.fetch,`${this.url}/object/${d}`,i,Object.assign({headers:o},a!=null&&a.duplex?{duplex:a.duplex}:{}));return{data:{path:c,id:h.Id,fullPath:h.Key},error:null}}catch(i){if(this.shouldThrowOnError)throw i;if(D(i))return{data:null,error:i};throw i}})}upload(e,t,n){return F(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,n)})}uploadToSignedUrl(e,t,n,r){return F(this,void 0,void 0,function*(){const i=this._removeEmptyFolders(e),a=this._getFinalPath(i),o=new URL(this.url+`/object/upload/sign/${a}`);o.searchParams.set("token",t);try{let l;const c=Object.assign({upsert:Pn.upsert},r),d=Object.assign(Object.assign({},this.headers),{"x-upsert":String(c.upsert)});typeof Blob<"u"&&n instanceof Blob?(l=new FormData,l.append("cacheControl",c.cacheControl),l.append("",n)):typeof FormData<"u"&&n instanceof FormData?(l=n,l.append("cacheControl",c.cacheControl)):(l=n,d["cache-control"]=`max-age=${c.cacheControl}`,d["content-type"]=c.contentType);const h=yield Zt(this.fetch,o.toString(),l,{headers:d});return{data:{path:i,fullPath:h.Key},error:null}}catch(l){if(this.shouldThrowOnError)throw l;if(D(l))return{data:null,error:l};throw l}})}createSignedUploadUrl(e,t){return F(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e);const r=Object.assign({},this.headers);t!=null&&t.upsert&&(r["x-upsert"]="true");const i=yield ne(this.fetch,`${this.url}/object/upload/sign/${n}`,{},{headers:r}),a=new URL(this.url+i.url),o=a.searchParams.get("token");if(!o)throw new on("No token returned by API");return{data:{signedUrl:a.toString(),path:e,token:o},error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n))return{data:null,error:n};throw n}})}update(e,t,n){return F(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,n)})}move(e,t,n){return F(this,void 0,void 0,function*(){try{return{data:yield ne(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n==null?void 0:n.destinationBucket},{headers:this.headers}),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(D(r))return{data:null,error:r};throw r}})}copy(e,t,n){return F(this,void 0,void 0,function*(){try{return{data:{path:(yield ne(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n==null?void 0:n.destinationBucket},{headers:this.headers})).Key},error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(D(r))return{data:null,error:r};throw r}})}createSignedUrl(e,t,n){return F(this,void 0,void 0,function*(){try{let r=this._getFinalPath(e),i=yield ne(this.fetch,`${this.url}/object/sign/${r}`,Object.assign({expiresIn:t},n!=null&&n.transform?{transform:n.transform}:{}),{headers:this.headers});const a=n!=null&&n.download?`&download=${n.download===!0?"":n.download}`:"";return i={signedUrl:encodeURI(`${this.url}${i.signedURL}${a}`)},{data:i,error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(D(r))return{data:null,error:r};throw r}})}createSignedUrls(e,t,n){return F(this,void 0,void 0,function*(){try{const r=yield ne(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),i=n!=null&&n.download?`&download=${n.download===!0?"":n.download}`:"";return{data:r.map(a=>Object.assign(Object.assign({},a),{signedUrl:a.signedURL?encodeURI(`${this.url}${a.signedURL}${i}`):null})),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(D(r))return{data:null,error:r};throw r}})}download(e,t){return F(this,void 0,void 0,function*(){const r=typeof(t==null?void 0:t.transform)<"u"?"render/image/authenticated":"object",i=this.transformOptsToQueryString((t==null?void 0:t.transform)||{}),a=i?`?${i}`:"";try{const o=this._getFinalPath(e);return{data:yield(yield mt(this.fetch,`${this.url}/${r}/${o}${a}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(o){if(this.shouldThrowOnError)throw o;if(D(o))return{data:null,error:o};throw o}})}info(e){return F(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{const n=yield mt(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Jt(n),error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n))return{data:null,error:n};throw n}})}exists(e){return F(this,void 0,void 0,function*(){const t=this._getFinalPath(e);try{return yield Ei(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n)&&n instanceof Gt){const r=n.originalError;if([400,404].includes(r==null?void 0:r.status))return{data:!1,error:n}}throw n}})}getPublicUrl(e,t){const n=this._getFinalPath(e),r=[],i=t!=null&&t.download?`download=${t.download===!0?"":t.download}`:"";i!==""&&r.push(i);const o=typeof(t==null?void 0:t.transform)<"u"?"render/image":"object",l=this.transformOptsToQueryString((t==null?void 0:t.transform)||{});l!==""&&r.push(l);let c=r.join("&");return c!==""&&(c=`?${c}`),{data:{publicUrl:encodeURI(`${this.url}/${o}/public/${n}${c}`)}}}remove(e){return F(this,void 0,void 0,function*(){try{return{data:yield us(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(D(t))return{data:null,error:t};throw t}})}list(e,t,n){return F(this,void 0,void 0,function*(){try{const r=Object.assign(Object.assign(Object.assign({},Ti),t),{prefix:e||""});return{data:yield ne(this.fetch,`${this.url}/object/list/${this.bucketId}`,r,{headers:this.headers},n),error:null}}catch(r){if(this.shouldThrowOnError)throw r;if(D(r))return{data:null,error:r};throw r}})}listV2(e,t){return F(this,void 0,void 0,function*(){try{const n=Object.assign({},e);return{data:yield ne(this.fetch,`${this.url}/object/list-v2/${this.bucketId}`,n,{headers:this.headers},t),error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n))return{data:null,error:n};throw n}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,"")}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const Ci="2.12.1",Oi={"X-Client-Info":`storage-js/${Ci}`};var je=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};class Pi{constructor(e,t={},n,r){this.shouldThrowOnError=!1;const i=new URL(e);r!=null&&r.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes("storage.supabase.")&&(i.hostname=i.hostname.replace("supabase.","storage.supabase.")),this.url=i.href,this.headers=Object.assign(Object.assign({},Oi),t),this.fetch=hs(n)}throwOnError(){return this.shouldThrowOnError=!0,this}listBuckets(){return je(this,void 0,void 0,function*(){try{return{data:yield mt(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(this.shouldThrowOnError)throw e;if(D(e))return{data:null,error:e};throw e}})}getBucket(e){return je(this,void 0,void 0,function*(){try{return{data:yield mt(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(D(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return je(this,void 0,void 0,function*(){try{return{data:yield ne(this.fetch,`${this.url}/bucket`,{id:e,name:e,type:t.type,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n))return{data:null,error:n};throw n}})}updateBucket(e,t){return je(this,void 0,void 0,function*(){try{return{data:yield Zt(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(this.shouldThrowOnError)throw n;if(D(n))return{data:null,error:n};throw n}})}emptyBucket(e){return je(this,void 0,void 0,function*(){try{return{data:yield ne(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(D(t))return{data:null,error:t};throw t}})}deleteBucket(e){return je(this,void 0,void 0,function*(){try{return{data:yield us(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(this.shouldThrowOnError)throw t;if(D(t))return{data:null,error:t};throw t}})}}class Li extends Pi{constructor(e,t={},n,r){super(e,t,n,r)}from(e){return new ji(this.url,this.headers,e,this.fetch)}}const $i="2.57.4";let We="";typeof Deno<"u"?We="deno":typeof document<"u"?We="web":typeof navigator<"u"&&navigator.product==="ReactNative"?We="react-native":We="node";const Ai={"X-Client-Info":`supabase-js-${We}/${$i}`},Mi={headers:Ai},Ri={schema:"public"},Ii={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Ui={};var Ni=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};const Qi=s=>{let e;return s?e=s:typeof fetch>"u"?e=Zn:e=fetch,(...t)=>e(...t)},Di=()=>typeof Headers>"u"?Xn:Headers,Bi=(s,e,t)=>{const n=Qi(t),r=Di();return(i,a)=>Ni(void 0,void 0,void 0,function*(){var o;const l=(o=yield e())!==null&&o!==void 0?o:s;let c=new r(a==null?void 0:a.headers);return c.has("apikey")||c.set("apikey",s),c.has("Authorization")||c.set("Authorization",`Bearer ${l}`),n(i,Object.assign(Object.assign({},a),{headers:c}))})};var qi=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};function Fi(s){return s.endsWith("/")?s:s+"/"}function Wi(s,e){var t,n;const{db:r,auth:i,realtime:a,global:o}=s,{db:l,auth:c,realtime:d,global:h}=e,p={db:Object.assign(Object.assign({},l),r),auth:Object.assign(Object.assign({},c),i),realtime:Object.assign(Object.assign({},d),a),storage:{},global:Object.assign(Object.assign(Object.assign({},h),o),{headers:Object.assign(Object.assign({},(t=h==null?void 0:h.headers)!==null&&t!==void 0?t:{}),(n=o==null?void 0:o.headers)!==null&&n!==void 0?n:{})}),accessToken:()=>qi(this,void 0,void 0,function*(){return""})};return s.accessToken?p.accessToken=s.accessToken:delete p.accessToken,p}function zi(s){const e=s==null?void 0:s.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(Fi(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}const ps="2.71.1",$e=30*1e3,Xt=3,Rt=Xt*$e,Hi="http://localhost:9999",Ki="supabase.auth.token",Vi={"X-Client-Info":`gotrue-js/${ps}`},Yt="X-Supabase-Api-Version",fs={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Gi=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ji=10*60*1e3;class ln extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=n}}function j(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Zi extends ln{constructor(e,t,n){super(e,t,n),this.name="AuthApiError",this.status=t,this.code=n}}function Xi(s){return j(s)&&s.name==="AuthApiError"}class ms extends ln{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class ue extends ln{constructor(e,t,n,r){super(e,n,r),this.name=t,this.status=n}}class de extends ue{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function Yi(s){return j(s)&&s.name==="AuthSessionMissingError"}class ct extends ue{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class dt extends ue{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class ht extends ue{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}function ea(s){return j(s)&&s.name==="AuthImplicitGrantRedirectError"}class Ln extends ue{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class en extends ue{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function It(s){return j(s)&&s.name==="AuthRetryableFetchError"}class $n extends ue{constructor(e,t,n){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=n}}class tn extends ue{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const gt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),An=` 	
\r=`.split(""),ta=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<An.length;e+=1)s[An[e].charCodeAt(0)]=-2;for(let e=0;e<gt.length;e+=1)s[gt[e].charCodeAt(0)]=e;return s})();function Mn(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const n=e.queue>>e.queuedBits-6&63;t(gt[n]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const n=e.queue>>e.queuedBits-6&63;t(gt[n]),e.queuedBits-=6}}function gs(s,e,t){const n=ta[s];if(n>-1)for(e.queue=e.queue<<6|n,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(n===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function Rn(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},n={utf8seq:0,codepoint:0},r={queue:0,queuedBits:0},i=a=>{ra(a,n,t)};for(let a=0;a<s.length;a+=1)gs(s.charCodeAt(a),r,i);return e.join("")}function na(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function sa(s,e){for(let t=0;t<s.length;t+=1){let n=s.charCodeAt(t);if(n>55295&&n<=56319){const r=(n-55296)*1024&65535;n=(s.charCodeAt(t+1)-56320&65535|r)+65536,t+=1}na(n,e)}}function ra(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let n=1;n<6;n+=1)if(!(s>>7-n&1)){e.utf8seq=n;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function ia(s){const e=[],t={queue:0,queuedBits:0},n=r=>{e.push(r)};for(let r=0;r<s.length;r+=1)gs(s.charCodeAt(r),t,n);return new Uint8Array(e)}function aa(s){const e=[];return sa(s,t=>e.push(t)),new Uint8Array(e)}function oa(s){const e=[],t={queue:0,queuedBits:0},n=r=>{e.push(r)};return s.forEach(r=>Mn(r,t,n)),Mn(null,t,n),e.join("")}function la(s){return Math.round(Date.now()/1e3)+s}function ca(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(s){const e=Math.random()*16|0;return(s=="x"?e:e&3|8).toString(16)})}const X=()=>typeof window<"u"&&typeof document<"u",pe={tested:!1,writable:!1},bs=()=>{if(!X())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(pe.tested)return pe.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),pe.tested=!0,pe.writable=!0}catch{pe.tested=!0,pe.writable=!1}return pe.writable};function da(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((r,i)=>{e[i]=r})}catch{}return t.searchParams.forEach((n,r)=>{e[r]=n}),e}const ys=s=>{let e;return s?e=s:typeof fetch>"u"?e=(...t)=>Ye(async()=>{const{default:n}=await Promise.resolve().then(()=>Ue);return{default:n}},void 0).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},ha=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",Ae=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},fe=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},ce=async(s,e)=>{await s.removeItem(e)};class kt{constructor(){this.promise=new kt.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}kt.promiseConstructor=Promise;function Ut(s){const e=s.split(".");if(e.length!==3)throw new tn("Invalid JWT structure");for(let n=0;n<e.length;n++)if(!Gi.test(e[n]))throw new tn("JWT not in base64url format");return{header:JSON.parse(Rn(e[0])),payload:JSON.parse(Rn(e[1])),signature:ia(e[2]),raw:{header:e[0],payload:e[1]}}}async function ua(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function pa(s,e){return new Promise((n,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{const a=await s(i);if(!e(i,null,a)){n(a);return}}catch(a){if(!e(i,a)){r(a);return}}})()})}function fa(s){return("0"+s.toString(16)).substr(-2)}function ma(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=t.length;let r="";for(let i=0;i<56;i++)r+=t.charAt(Math.floor(Math.random()*n));return r}return crypto.getRandomValues(e),Array.from(e,fa).join("")}async function ga(s){const t=new TextEncoder().encode(s),n=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(n);return Array.from(r).map(i=>String.fromCharCode(i)).join("")}async function ba(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await ga(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Ce(s,e,t=!1){const n=ma();let r=n;t&&(r+="/PASSWORD_RECOVERY"),await Ae(s,`${e}-code-verifier`,r);const i=await ba(n);return[i,n===i?"plain":"s256"]}const ya=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function va(s){const e=s.headers.get(Yt);if(!e||!e.match(ya))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function wa(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function _a(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const ka=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;function Oe(s){if(!ka.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Nt(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const n=t.toString();if(n==="Symbol(Symbol.toPrimitive)"||n==="Symbol(Symbol.toStringTag)"||n==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function In(s){return JSON.parse(JSON.stringify(s))}var xa=function(s,e){var t={};for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&e.indexOf(n)<0&&(t[n]=s[n]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,n=Object.getOwnPropertySymbols(s);r<n.length;r++)e.indexOf(n[r])<0&&Object.prototype.propertyIsEnumerable.call(s,n[r])&&(t[n[r]]=s[n[r]]);return t};const me=s=>s.msg||s.message||s.error_description||s.error||JSON.stringify(s),Sa=[502,503,504];async function Un(s){var e;if(!ha(s))throw new en(me(s),0);if(Sa.includes(s.status))throw new en(me(s),s.status);let t;try{t=await s.json()}catch(i){throw new ms(me(i),i)}let n;const r=va(s);if(r&&r.getTime()>=fs["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?n=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(n=t.error_code),n){if(n==="weak_password")throw new $n(me(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(n==="session_not_found")throw new de}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((i,a)=>i&&typeof a=="string",!0))throw new $n(me(t),s.status,t.weak_password.reasons);throw new Zi(me(t),s.status||500,n)}const Ea=(s,e,t,n)=>{const r={method:s,headers:(e==null?void 0:e.headers)||{}};return s==="GET"?r:(r.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e==null?void 0:e.headers),r.body=JSON.stringify(n),Object.assign(Object.assign({},r),t))};async function O(s,e,t,n){var r;const i=Object.assign({},n==null?void 0:n.headers);i[Yt]||(i[Yt]=fs["2024-01-01"].name),n!=null&&n.jwt&&(i.Authorization=`Bearer ${n.jwt}`);const a=(r=n==null?void 0:n.query)!==null&&r!==void 0?r:{};n!=null&&n.redirectTo&&(a.redirect_to=n.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",l=await Ta(s,e,t+o,{headers:i,noResolveJson:n==null?void 0:n.noResolveJson},{},n==null?void 0:n.body);return n!=null&&n.xform?n==null?void 0:n.xform(l):{data:Object.assign({},l),error:null}}async function Ta(s,e,t,n,r,i){const a=Ea(e,n,r,i);let o;try{o=await s(t,Object.assign({},a))}catch(l){throw console.error(l),new en(me(l),0)}if(o.ok||await Un(o),n!=null&&n.noResolveJson)return o;try{return await o.json()}catch(l){await Un(l)}}function ie(s){var e;let t=null;Pa(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=la(s.expires_in)));const n=(e=s.user)!==null&&e!==void 0?e:s;return{data:{session:t,user:n},error:null}}function Nn(s){const e=ie(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,n)=>t&&typeof n=="string",!0)&&(e.data.weak_password=s.weak_password),e}function he(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function ja(s){return{data:s,error:null}}function Ca(s){const{action_link:e,email_otp:t,hashed_token:n,redirect_to:r,verification_type:i}=s,a=xa(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:n,redirect_to:r,verification_type:i},l=Object.assign({},a);return{data:{properties:o,user:l},error:null}}function Oa(s){return s}function Pa(s){return s.access_token&&s.refresh_token&&s.expires_in}const Qt=["global","local","others"];var La=function(s,e){var t={};for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&e.indexOf(n)<0&&(t[n]=s[n]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,n=Object.getOwnPropertySymbols(s);r<n.length;r++)e.indexOf(n[r])<0&&Object.prototype.propertyIsEnumerable.call(s,n[r])&&(t[n[r]]=s[n[r]]);return t};class $a{constructor({url:e="",headers:t={},fetch:n}){this.url=e,this.headers=t,this.fetch=ys(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t=Qt[0]){if(Qt.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Qt.join(", ")}`);try{return await O(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(n){if(j(n))return{data:null,error:n};throw n}}async inviteUserByEmail(e,t={}){try{return await O(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:he})}catch(n){if(j(n))return{data:{user:null},error:n};throw n}}async generateLink(e){try{const{options:t}=e,n=La(e,["options"]),r=Object.assign(Object.assign({},n),t);return"newEmail"in n&&(r.new_email=n==null?void 0:n.newEmail,delete r.newEmail),await O(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:Ca,redirectTo:t==null?void 0:t.redirectTo})}catch(t){if(j(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await O(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:he})}catch(t){if(j(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,n,r,i,a,o,l;try{const c={nextPage:null,lastPage:0,total:0},d=await O(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(t=e==null?void 0:e.page)===null||t===void 0?void 0:t.toString())!==null&&n!==void 0?n:"",per_page:(i=(r=e==null?void 0:e.perPage)===null||r===void 0?void 0:r.toString())!==null&&i!==void 0?i:""},xform:Oa});if(d.error)throw d.error;const h=await d.json(),p=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,g=(l=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&l!==void 0?l:[];return g.length>0&&(g.forEach(_=>{const f=parseInt(_.split(";")[0].split("=")[1].substring(0,1)),m=JSON.parse(_.split(";")[1].split("=")[1]);c[`${m}Page`]=f}),c.total=parseInt(p)),{data:Object.assign(Object.assign({},h),c),error:null}}catch(c){if(j(c))return{data:{users:[]},error:c};throw c}}async getUserById(e){Oe(e);try{return await O(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:he})}catch(t){if(j(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Oe(e);try{return await O(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:he})}catch(n){if(j(n))return{data:{user:null},error:n};throw n}}async deleteUser(e,t=!1){Oe(e);try{return await O(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:he})}catch(n){if(j(n))return{data:{user:null},error:n};throw n}}async _listFactors(e){Oe(e.userId);try{const{data:t,error:n}=await O(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:r=>({data:{factors:r},error:null})});return{data:t,error:n}}catch(t){if(j(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Oe(e.userId),Oe(e.id);try{return{data:await O(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(j(t))return{data:null,error:t};throw t}}}function Qn(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}function Aa(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}const Pe={debug:!!(globalThis&&bs()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")};class vs extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class Ma extends vs{}async function Ra(s,e,t){Pe.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",s,e);const n=new globalThis.AbortController;return e>0&&setTimeout(()=>{n.abort(),Pe.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",s)},e),await Promise.resolve().then(()=>globalThis.navigator.locks.request(s,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:n.signal},async r=>{if(r){Pe.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",s,r.name);try{return await t()}finally{Pe.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",s,r.name)}}else{if(e===0)throw Pe.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",s),new Ma(`Acquiring an exclusive Navigator LockManager lock "${s}" immediately failed`);if(Pe.debug)try{const i=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(i,null,"  "))}catch(i){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",i)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}}))}Aa();const Ia={url:Hi,storageKey:Ki,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Vi,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1};async function Dn(s,e,t){return await t()}const Le={};class Ze{constructor(e){var t,n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=Ze.nextInstanceID,Ze.nextInstanceID+=1,this.instanceID>0&&X()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const r=Object.assign(Object.assign({},Ia),e);if(this.logDebugMessages=!!r.debug,typeof r.debug=="function"&&(this.logger=r.debug),this.persistSession=r.persistSession,this.storageKey=r.storageKey,this.autoRefreshToken=r.autoRefreshToken,this.admin=new $a({url:r.url,headers:r.headers,fetch:r.fetch}),this.url=r.url,this.headers=r.headers,this.fetch=ys(r.fetch),this.lock=r.lock||Dn,this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,r.lock?this.lock=r.lock:X()&&(!((t=globalThis==null?void 0:globalThis.navigator)===null||t===void 0)&&t.locks)?this.lock=Ra:this.lock=Dn,this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:bs()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=Qn(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=Qn(this.memoryStorage)),X()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(i){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",i)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async i=>{this._debug("received broadcast notification from other tab or client",i),await this._notifyAllSubscribers(i.data.event,i.data.session,!1)})}this.initialize()}get jwks(){var e,t;return(t=(e=Le[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){Le[this.storageKey]=Object.assign(Object.assign({},Le[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=Le[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){Le[this.storageKey]=Object.assign(Object.assign({},Le[this.storageKey]),{cachedAt:e})}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${ps}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){var e;try{const t=da(window.location.href);let n="none";if(this._isImplicitGrantCallback(t)?n="implicit":await this._isPKCECallback(t)&&(n="pkce"),X()&&this.detectSessionInUrl&&n!=="none"){const{data:r,error:i}=await this._getSessionFromURL(t,n);if(i){if(this._debug("#_initialize()","error detecting session from URL",i),ea(i)){const l=(e=i.details)===null||e===void 0?void 0:e.code;if(l==="identity_already_exists"||l==="identity_not_found"||l==="single_identity_not_deletable")return{error:i}}return await this._removeSession(),{error:i}}const{session:a,redirectType:o}=r;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return j(t)?{error:t}:{error:new ms("Unexpected error during initialization",t)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,n,r;try{const i=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(t=e==null?void 0:e.options)===null||t===void 0?void 0:t.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(r=e==null?void 0:e.options)===null||r===void 0?void 0:r.captchaToken}},xform:ie}),{data:a,error:o}=i;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(i){if(j(i))return{data:{user:null,session:null},error:i};throw i}}async signUp(e){var t,n,r;try{let i;if("email"in e){const{email:d,password:h,options:p}=e;let g=null,_=null;this.flowType==="pkce"&&([g,_]=await Ce(this.storage,this.storageKey)),i=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:p==null?void 0:p.emailRedirectTo,body:{email:d,password:h,data:(t=p==null?void 0:p.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:p==null?void 0:p.captchaToken},code_challenge:g,code_challenge_method:_},xform:ie})}else if("phone"in e){const{phone:d,password:h,options:p}=e;i=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:h,data:(n=p==null?void 0:p.data)!==null&&n!==void 0?n:{},channel:(r=p==null?void 0:p.channel)!==null&&r!==void 0?r:"sms",gotrue_meta_security:{captcha_token:p==null?void 0:p.captchaToken}},xform:ie})}else throw new dt("You must provide either an email or phone number and a password");const{data:a,error:o}=i;if(o||!a)return{data:{user:null,session:null},error:o};const l=a.session,c=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(i){if(j(i))return{data:{user:null,session:null},error:i};throw i}}async signInWithPassword(e){try{let t;if("email"in e){const{email:i,password:a,options:o}=e;t=await O(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:i,password:a,gotrue_meta_security:{captcha_token:o==null?void 0:o.captchaToken}},xform:Nn})}else if("phone"in e){const{phone:i,password:a,options:o}=e;t=await O(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:i,password:a,gotrue_meta_security:{captcha_token:o==null?void 0:o.captchaToken}},xform:Nn})}else throw new dt("You must provide either an email or phone number and a password");const{data:n,error:r}=t;return r?{data:{user:null,session:null},error:r}:!n||!n.session||!n.user?{data:{user:null,session:null},error:new ct}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:r})}catch(t){if(j(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,n,r,i;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(n=e.options)===null||n===void 0?void 0:n.scopes,queryParams:(r=e.options)===null||r===void 0?void 0:r.queryParams,skipBrowserRedirect:(i=e.options)===null||i===void 0?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async signInWithWeb3(e){const{chain:t}=e;if(t==="solana")return await this.signInWithSolana(e);throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}async signInWithSolana(e){var t,n,r,i,a,o,l,c,d,h,p,g;let _,f;if("message"in e)_=e.message,f=e.signature;else{const{chain:m,wallet:y,statement:S,options:k}=e;let v;if(X())if(typeof y=="object")v=y;else{const T=window;if("solana"in T&&typeof T.solana=="object"&&("signIn"in T.solana&&typeof T.solana.signIn=="function"||"signMessage"in T.solana&&typeof T.solana.signMessage=="function"))v=T.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof y!="object"||!(k!=null&&k.url))throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");v=y}const E=new URL((t=k==null?void 0:k.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in v&&v.signIn){const T=await v.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},k==null?void 0:k.signInWithSolana),{version:"1",domain:E.host,uri:E.href}),S?{statement:S}:null));let L;if(Array.isArray(T)&&T[0]&&typeof T[0]=="object")L=T[0];else if(T&&typeof T=="object"&&"signedMessage"in T&&"signature"in T)L=T;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in L&&"signature"in L&&(typeof L.signedMessage=="string"||L.signedMessage instanceof Uint8Array)&&L.signature instanceof Uint8Array)_=typeof L.signedMessage=="string"?L.signedMessage:new TextDecoder().decode(L.signedMessage),f=L.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in v)||typeof v.signMessage!="function"||!("publicKey"in v)||typeof v!="object"||!v.publicKey||!("toBase58"in v.publicKey)||typeof v.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");_=[`${E.host} wants you to sign in with your Solana account:`,v.publicKey.toBase58(),...S?["",S,""]:[""],"Version: 1",`URI: ${E.href}`,`Issued At: ${(r=(n=k==null?void 0:k.signInWithSolana)===null||n===void 0?void 0:n.issuedAt)!==null&&r!==void 0?r:new Date().toISOString()}`,...!((i=k==null?void 0:k.signInWithSolana)===null||i===void 0)&&i.notBefore?[`Not Before: ${k.signInWithSolana.notBefore}`]:[],...!((a=k==null?void 0:k.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${k.signInWithSolana.expirationTime}`]:[],...!((o=k==null?void 0:k.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${k.signInWithSolana.chainId}`]:[],...!((l=k==null?void 0:k.signInWithSolana)===null||l===void 0)&&l.nonce?[`Nonce: ${k.signInWithSolana.nonce}`]:[],...!((c=k==null?void 0:k.signInWithSolana)===null||c===void 0)&&c.requestId?[`Request ID: ${k.signInWithSolana.requestId}`]:[],...!((h=(d=k==null?void 0:k.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||h===void 0)&&h.length?["Resources",...k.signInWithSolana.resources.map(L=>`- ${L}`)]:[]].join(`
`);const T=await v.signMessage(new TextEncoder().encode(_),"utf8");if(!T||!(T instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");f=T}}try{const{data:m,error:y}=await O(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:_,signature:oa(f)},!((p=e.options)===null||p===void 0)&&p.captchaToken?{gotrue_meta_security:{captcha_token:(g=e.options)===null||g===void 0?void 0:g.captchaToken}}:null),xform:ie});if(y)throw y;return!m||!m.session||!m.user?{data:{user:null,session:null},error:new ct}:(m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("SIGNED_IN",m.session)),{data:Object.assign({},m),error:y})}catch(m){if(j(m))return{data:{user:null,session:null},error:m};throw m}}async _exchangeCodeForSession(e){const t=await fe(this.storage,`${this.storageKey}-code-verifier`),[n,r]=(t??"").split("/");try{const{data:i,error:a}=await O(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:n},xform:ie});if(await ce(this.storage,`${this.storageKey}-code-verifier`),a)throw a;return!i||!i.session||!i.user?{data:{user:null,session:null,redirectType:null},error:new ct}:(i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),{data:Object.assign(Object.assign({},i),{redirectType:r??null}),error:a})}catch(i){if(j(i))return{data:{user:null,session:null,redirectType:null},error:i};throw i}}async signInWithIdToken(e){try{const{options:t,provider:n,token:r,access_token:i,nonce:a}=e,o=await O(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:r,access_token:i,nonce:a,gotrue_meta_security:{captcha_token:t==null?void 0:t.captchaToken}},xform:ie}),{data:l,error:c}=o;return c?{data:{user:null,session:null},error:c}:!l||!l.session||!l.user?{data:{user:null,session:null},error:new ct}:(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers("SIGNED_IN",l.session)),{data:l,error:c})}catch(t){if(j(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,n,r,i,a;try{if("email"in e){const{email:o,options:l}=e;let c=null,d=null;this.flowType==="pkce"&&([c,d]=await Ce(this.storage,this.storageKey));const{error:h}=await O(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:o,data:(t=l==null?void 0:l.data)!==null&&t!==void 0?t:{},create_user:(n=l==null?void 0:l.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:l==null?void 0:l.captchaToken},code_challenge:c,code_challenge_method:d},redirectTo:l==null?void 0:l.emailRedirectTo});return{data:{user:null,session:null},error:h}}if("phone"in e){const{phone:o,options:l}=e,{data:c,error:d}=await O(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:o,data:(r=l==null?void 0:l.data)!==null&&r!==void 0?r:{},create_user:(i=l==null?void 0:l.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l==null?void 0:l.captchaToken},channel:(a=l==null?void 0:l.channel)!==null&&a!==void 0?a:"sms"}});return{data:{user:null,session:null,messageId:c==null?void 0:c.message_id},error:d}}throw new dt("You must provide either an email or phone number.")}catch(o){if(j(o))return{data:{user:null,session:null},error:o};throw o}}async verifyOtp(e){var t,n;try{let r,i;"options"in e&&(r=(t=e.options)===null||t===void 0?void 0:t.redirectTo,i=(n=e.options)===null||n===void 0?void 0:n.captchaToken);const{data:a,error:o}=await O(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:ie});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const l=a.session,c=a.user;return l!=null&&l.access_token&&(await this._saveSession(l),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l)),{data:{user:c,session:l},error:null}}catch(r){if(j(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithSSO(e){var t,n,r;try{let i=null,a=null;return this.flowType==="pkce"&&([i,a]=await Ce(this.storage,this.storageKey)),await O(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&n!==void 0?n:void 0}),!((r=e==null?void 0:e.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:i,code_challenge_method:a}),headers:this.headers,xform:ja})}catch(i){if(j(i))return{data:null,error:i};throw i}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new de;const{error:r}=await O(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:r}})}catch(e){if(j(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:n,type:r,options:i}=e,{error:a}=await O(this.fetch,"POST",t,{headers:this.headers,body:{email:n,type:r,gotrue_meta_security:{captcha_token:i==null?void 0:i.captchaToken}},redirectTo:i==null?void 0:i.emailRedirectTo});return{data:{user:null,session:null},error:a}}else if("phone"in e){const{phone:n,type:r,options:i}=e,{data:a,error:o}=await O(this.fetch,"POST",t,{headers:this.headers,body:{phone:n,type:r,gotrue_meta_security:{captcha_token:i==null?void 0:i.captchaToken}}});return{data:{user:null,session:null,messageId:a==null?void 0:a.message_id},error:o}}throw new dt("You must provide either an email or phone number and a type")}catch(t){if(j(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),r=(async()=>(await n,await t()))();return this.pendingInLock.push((async()=>{try{await r}catch{}})()),r}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const n=t();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){const r=[...this.pendingInLock];await Promise.all(r),this.pendingInLock.splice(0,r.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await fe(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const n=e.expires_at?e.expires_at*1e3-Date.now()<Rt:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",e.expires_at),!n){if(this.userStorage){const a=await fe(this.userStorage,this.storageKey+"-user");a!=null&&a.user?e.user=a.user:e.user=Nt()}if(this.storage.isServer&&e.user){let a=this.suppressGetSessionWarning;e=new Proxy(e,{get:(l,c,d)=>(!a&&c==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),a=!0,this.suppressGetSessionWarning=!0),Reflect.get(l,c,d))})}return{data:{session:e},error:null}}const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{session:null},error:i}:{data:{session:r},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await O(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:he}):await this._useSession(async t=>{var n,r,i;const{data:a,error:o}=t;if(o)throw o;return!(!((n=a.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new de}:await O(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(i=(r=a.session)===null||r===void 0?void 0:r.access_token)!==null&&i!==void 0?i:void 0,xform:he})})}catch(t){if(j(t))return Yi(t)&&(await this._removeSession(),await ce(this.storage,`${this.storageKey}-code-verifier`)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async n=>{const{data:r,error:i}=n;if(i)throw i;if(!r.session)throw new de;const a=r.session;let o=null,l=null;this.flowType==="pkce"&&e.email!=null&&([o,l]=await Ce(this.storage,this.storageKey));const{data:c,error:d}=await O(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t==null?void 0:t.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:l}),jwt:a.access_token,xform:he});if(d)throw d;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers("USER_UPDATED",a),{data:{user:a.user},error:null}})}catch(n){if(j(n))return{data:{user:null},error:n};throw n}}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new de;const t=Date.now()/1e3;let n=t,r=!0,i=null;const{payload:a}=Ut(e.access_token);if(a.exp&&(n=a.exp,r=n<=t),r){const{session:o,error:l}=await this._callRefreshToken(e.refresh_token);if(l)return{data:{user:null,session:null},error:l};if(!o)return{data:{user:null,session:null},error:null};i=o}else{const{data:o,error:l}=await this._getUser(e.access_token);if(l)throw l;i={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:n-t,expires_at:n},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return{data:{user:i.user,session:i},error:null}}catch(t){if(j(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var n;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(n=a.session)!==null&&n!==void 0?n:void 0}if(!(e!=null&&e.refresh_token))throw new de;const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{user:null,session:null},error:i}:r?{data:{user:r.user,session:r},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(j(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e,t){try{if(!X())throw new ht("No browser detected.");if(e.error||e.error_description||e.error_code)throw new ht(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Ln("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new ht("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Ln("No code detected.");const{data:S,error:k}=await this._exchangeCodeForSession(e.code);if(k)throw k;const v=new URL(window.location.href);return v.searchParams.delete("code"),window.history.replaceState(window.history.state,"",v.toString()),{data:{session:S.session,redirectType:null},error:null}}const{provider_token:n,provider_refresh_token:r,access_token:i,refresh_token:a,expires_in:o,expires_at:l,token_type:c}=e;if(!i||!o||!a||!c)throw new ht("No session defined in URL");const d=Math.round(Date.now()/1e3),h=parseInt(o);let p=d+h;l&&(p=parseInt(l));const g=p-d;g*1e3<=$e&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${g}s, should have been closer to ${h}s`);const _=p-h;d-_>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",_,p,d):d-_<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",_,p,d);const{data:f,error:m}=await this._getUser(i);if(m)throw m;const y={provider_token:n,provider_refresh_token:r,access_token:i,expires_in:h,expires_at:p,refresh_token:a,token_type:c,user:f.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:y,redirectType:e.type},error:null}}catch(n){if(j(n))return{data:{session:null,redirectType:null},error:n};throw n}}_isImplicitGrantCallback(e){return!!(e.access_token||e.error_description)}async _isPKCECallback(e){const t=await fe(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var n;const{data:r,error:i}=t;if(i)return{error:i};const a=(n=r.session)===null||n===void 0?void 0:n.access_token;if(a){const{error:o}=await this.admin.signOut(a,e);if(o&&!(Xi(o)&&(o.status===404||o.status===401||o.status===403)))return{error:o}}return e!=="others"&&(await this._removeSession(),await ce(this.storage,`${this.storageKey}-code-verifier`)),{error:null}})}onAuthStateChange(e){const t=ca(),n={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,n),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{var n,r;try{const{data:{session:i},error:a}=t;if(a)throw a;await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",i)),this._debug("INITIAL_SESSION","callback id",e,"session",i)}catch(i){await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",i),console.error(i)}})}async resetPasswordForEmail(e,t={}){let n=null,r=null;this.flowType==="pkce"&&([n,r]=await Ce(this.storage,this.storageKey,!0));try{return await O(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(i){if(j(i))return{data:null,error:i};throw i}}async getUserIdentities(){var e;try{const{data:t,error:n}=await this.getUser();if(n)throw n;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(j(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{const{data:n,error:r}=await this._useSession(async i=>{var a,o,l,c,d;const{data:h,error:p}=i;if(p)throw p;const g=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(a=e.options)===null||a===void 0?void 0:a.redirectTo,scopes:(o=e.options)===null||o===void 0?void 0:o.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return await O(this.fetch,"GET",g,{headers:this.headers,jwt:(d=(c=h.session)===null||c===void 0?void 0:c.access_token)!==null&&d!==void 0?d:void 0})});if(r)throw r;return X()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n==null?void 0:n.url),{data:{provider:e.provider,url:n==null?void 0:n.url},error:null}}catch(n){if(j(n))return{data:{provider:e.provider,url:null},error:n};throw n}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var n,r;const{data:i,error:a}=t;if(a)throw a;return await O(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(r=(n=i.session)===null||n===void 0?void 0:n.access_token)!==null&&r!==void 0?r:void 0})})}catch(t){if(j(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const n=Date.now();return await pa(async r=>(r>0&&await ua(200*Math.pow(2,r-1)),this._debug(t,"refreshing attempt",r),await O(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:ie})),(r,i)=>{const a=200*Math.pow(2,r);return i&&It(i)&&Date.now()+a-n<$e})}catch(n){if(this._debug(t,"error",n),j(n))return{data:{session:null,user:null},error:n};throw n}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const n=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",n),X()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n},error:null}}async _recoverAndRefresh(){var e,t;const n="#_recoverAndRefresh()";this._debug(n,"begin");try{const r=await fe(this.storage,this.storageKey);if(r&&this.userStorage){let a=await fe(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:r.user},await Ae(this.userStorage,this.storageKey+"-user",a)),r.user=(e=a==null?void 0:a.user)!==null&&e!==void 0?e:Nt()}else if(r&&!r.user&&!r.user){const a=await fe(this.storage,this.storageKey+"-user");a&&(a!=null&&a.user)?(r.user=a.user,await ce(this.storage,this.storageKey+"-user"),await Ae(this.storage,this.storageKey,r)):r.user=Nt()}if(this._debug(n,"session from storage",r),!this._isValidSession(r)){this._debug(n,"session is not valid"),r!==null&&await this._removeSession();return}const i=((t=r.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<Rt;if(this._debug(n,`session has${i?"":" not"} expired with margin of ${Rt}s`),i){if(this.autoRefreshToken&&r.refresh_token){const{error:a}=await this._callRefreshToken(r.refresh_token);a&&(console.error(a),It(a)||(this._debug(n,"refresh failed with a non-retryable error, removing the session",a),await this._removeSession()))}}else if(r.user&&r.user.__isUserNotAvailableProxy===!0)try{const{data:a,error:o}=await this._getUser(r.access_token);!o&&(a!=null&&a.user)?(r.user=a.user,await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)):this._debug(n,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(n,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",r)}catch(r){this._debug(n,"error",r),console.error(r);return}finally{this._debug(n,"end")}}async _callRefreshToken(e){var t,n;if(!e)throw new de;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const r=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(r,"begin");try{this.refreshingDeferred=new kt;const{data:i,error:a}=await this._refreshAccessToken(e);if(a)throw a;if(!i.session)throw new de;await this._saveSession(i.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",i.session);const o={session:i.session,error:null};return this.refreshingDeferred.resolve(o),o}catch(i){if(this._debug(r,"error",i),j(i)){const a={session:null,error:i};return It(i)||await this._removeSession(),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(i),i}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,n=!0){const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});const i=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(l){i.push(l)}});if(await Promise.all(a),i.length>0){for(let o=0;o<i.length;o+=1)console.error(i[o]);throw i[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),n=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!n&&t.user&&await Ae(this.userStorage,this.storageKey+"-user",{user:t.user});const r=Object.assign({},t);delete r.user;const i=In(r);await Ae(this.storage,this.storageKey,i)}else{const r=In(t);await Ae(this.storage,this.storageKey,r)}}async _removeSession(){this._debug("#_removeSession()"),await ce(this.storage,this.storageKey),await ce(this.storage,this.storageKey+"-code-verifier"),await ce(this.storage,this.storageKey+"-user"),this.userStorage&&await ce(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&X()&&(window!=null&&window.removeEventListener)&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),$e);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((n.expires_at*1e3-e)/$e);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${$e}ms, refresh threshold is ${Xt} ticks`),r<=Xt&&await this._callRefreshToken(n.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof vs)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!X()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window==null||window.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){const r=[`provider=${encodeURIComponent(t)}`];if(n!=null&&n.redirectTo&&r.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n!=null&&n.scopes&&r.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType==="pkce"){const[i,a]=await Ce(this.storage,this.storageKey),o=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(a)}`});r.push(o.toString())}if(n!=null&&n.queryParams){const i=new URLSearchParams(n.queryParams);r.push(i.toString())}return n!=null&&n.skipBrowserRedirect&&r.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${e}?${r.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var n;const{data:r,error:i}=t;return i?{data:null,error:i}:await O(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(n=r==null?void 0:r.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(j(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var n,r;const{data:i,error:a}=t;if(a)return{data:null,error:a};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:l,error:c}=await O(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(n=i==null?void 0:i.session)===null||n===void 0?void 0:n.access_token});return c?{data:null,error:c}:(e.factorType==="totp"&&(!((r=l==null?void 0:l.totp)===null||r===void 0)&&r.qr_code)&&(l.totp.qr_code=`data:image/svg+xml;utf-8,${l.totp.qr_code}`),{data:l,error:null})})}catch(t){if(j(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;const{data:r,error:i}=t;if(i)return{data:null,error:i};const{data:a,error:o}=await O(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(n=r==null?void 0:r.session)===null||n===void 0?void 0:n.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",a),{data:a,error:o})})}catch(t){if(j(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;const{data:r,error:i}=t;return i?{data:null,error:i}:await O(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(n=r==null?void 0:r.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(j(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){const{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?{data:null,error:n}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const n=(e==null?void 0:e.factors)||[],r=n.filter(a=>a.factor_type==="totp"&&a.status==="verified"),i=n.filter(a=>a.factor_type==="phone"&&a.status==="verified");return{data:{all:n,totp:r,phone:i},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,n;const{data:{session:r},error:i}=e;if(i)return{data:null,error:i};if(!r)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:a}=Ut(r.access_token);let o=null;a.aal&&(o=a.aal);let l=o;((n=(t=r.user.factors)===null||t===void 0?void 0:t.filter(h=>h.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(l="aal2");const d=a.amr||[];return{data:{currentLevel:o,nextLevel:l,currentAuthenticationMethods:d},error:null}}))}async fetchJwk(e,t={keys:[]}){let n=t.keys.find(o=>o.kid===e);if(n)return n;const r=Date.now();if(n=this.jwks.keys.find(o=>o.kid===e),n&&this.jwks_cached_at+Ji>r)return n;const{data:i,error:a}=await O(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,n=i.keys.find(o=>o.kid===e),!n)?null:n}async getClaims(e,t={}){try{let n=e;if(!n){const{data:g,error:_}=await this.getSession();if(_||!g.session)return{data:null,error:_};n=g.session.access_token}const{header:r,payload:i,signature:a,raw:{header:o,payload:l}}=Ut(n);t!=null&&t.allowExpired||wa(i.exp);const c=!r.alg||r.alg.startsWith("HS")||!r.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(r.kid,t!=null&&t.keys?{keys:t.keys}:t==null?void 0:t.jwks);if(!c){const{error:g}=await this.getUser(n);if(g)throw g;return{data:{claims:i,header:r,signature:a},error:null}}const d=_a(r.alg),h=await crypto.subtle.importKey("jwk",c,d,!0,["verify"]);if(!await crypto.subtle.verify(d,h,a,aa(`${o}.${l}`)))throw new tn("Invalid JWT signature");return{data:{claims:i,header:r,signature:a},error:null}}catch(n){if(j(n))return{data:null,error:n};throw n}}}Ze.nextInstanceID=0;const Ua=Ze;class Na extends Ua{constructor(e){super(e)}}var Qa=function(s,e,t,n){function r(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{c(n.next(d))}catch(h){a(h)}}function l(d){try{c(n.throw(d))}catch(h){a(h)}}function c(d){d.done?i(d.value):r(d.value).then(o,l)}c((n=n.apply(s,e||[])).next())})};class Da{constructor(e,t,n){var r,i,a;this.supabaseUrl=e,this.supabaseKey=t;const o=zi(e);if(!t)throw new Error("supabaseKey is required.");this.realtimeUrl=new URL("realtime/v1",o),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",o),this.storageUrl=new URL("storage/v1",o),this.functionsUrl=new URL("functions/v1",o);const l=`sb-${o.hostname.split(".")[0]}-auth-token`,c={db:Ri,realtime:Ui,auth:Object.assign(Object.assign({},Ii),{storageKey:l}),global:Mi},d=Wi(n??{},c);this.storageKey=(r=d.auth.storageKey)!==null&&r!==void 0?r:"",this.headers=(i=d.global.headers)!==null&&i!==void 0?i:{},d.accessToken?(this.accessToken=d.accessToken,this.auth=new Proxy({},{get:(h,p)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(p)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((a=d.auth)!==null&&a!==void 0?a:{},this.headers,d.global.fetch),this.fetch=Bi(t,this._getAccessToken.bind(this),d.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers,accessToken:this._getAccessToken.bind(this)},d.realtime)),this.rest=new ti(new URL("rest/v1",o).href,{headers:this.headers,schema:d.db.schema,fetch:this.fetch}),this.storage=new Li(this.storageUrl.href,this.headers,this.fetch,n==null?void 0:n.storage),d.accessToken||this._listenForAuthEvents()}get functions(){return new $r(this.functionsUrl.href,{headers:this.headers,customFetch:this.fetch})}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},n={}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return Qa(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();const{data:n}=yield this.auth.getSession();return(t=(e=n.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:this.supabaseKey})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,storageKey:a,flowType:o,lock:l,debug:c},d,h){const p={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Na({url:this.authUrl.href,headers:Object.assign(Object.assign({},p),d),storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,flowType:o,lock:l,debug:c,fetch:h,hasCustomAuthorizationHeader:Object.keys(this.headers).some(g=>g.toLowerCase()==="authorization")})}_initRealtimeClient(e){return new yi(this.realtimeUrl.href,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e==null?void 0:e.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,n)=>{this._handleTokenChanged(t,"CLIENT",n==null?void 0:n.access_token)})}_handleTokenChanged(e,t,n){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==n?this.changedAccessToken=n:e==="SIGNED_OUT"&&(this.realtime.setAuth(),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}}const Ba=(s,e,t)=>new Da(s,e,t);function qa(){if(typeof window<"u"||typeof process>"u")return!1;const s=process.version;if(s==null)return!1;const e=s.match(/^v(\d+)\./);return e?parseInt(e[1],10)<=18:!1}qa()&&console.warn("⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217");const Fa="https://cbvihyeqqkhcbrmhwatp.supabase.co",Wa="sb_publishable_BYTsnkg3OzRcNNrkVy8lfQ_cWYGv034",M=Ba(Fa,Wa),Bn=["일상·사진","건강·돌봄","훈련·행동","입양·준비","자유 이야기"],za="id, nickname, content, image_url, created_at",Ha="id, nickname, title, content, body_part, created_at";async function ws(){var r;const[s,e]=await Promise.all([M.from("feed_posts").select("id, nickname, content, image_url, created_at, title, body_part, category, user_id").order("created_at",{ascending:!1}),M.from("community_posts").select(Ha).order("created_at",{ascending:!1})]),t=((r=s.error)==null?void 0:r.code)==="42703"?await M.from("feed_posts").select(za).order("created_at",{ascending:!1}):s,n=[...(t.data??[]).map(i=>({...i,source:"feed_posts"})),...(e.data??[]).map(i=>({...i,source:"community_posts"}))];return n.sort((i,a)=>Date.parse(a.created_at)-Date.parse(i.created_at)),{posts:n,error:!!(t.error||e.error),writable:!s.error}}const Ge=s=>s.source+":"+s.id,Dt=s=>s.category||(s.body_part?"건강·돌봄":"일상·사진"),Ka=s=>s.source==="feed_posts"?"feed_comments":"community_post_comments",Va=`<template id="div-1">
  <div class="bg-white rounded-3xl shadow-lg border border-teal-100 overflow-hidden">
    <div class="bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-5">
      <div class="flex items-center gap-3">
        <div class="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
          <!--slot:0-->
        </div>
        <div>
          <h2 class="text-xl font-bold text-white">동물병원 찾기</h2>
          <p class="text-white/80 text-sm mt-0.5">대한민국 지역별 동물병원 정보</p>
        </div>
      </div>
    </div>
    <div class="px-5 pt-5 pb-3">
      <div class="flex flex-wrap gap-2">
        <!--slot:1-->
      </div>
    </div>
    <div class="px-5 pb-5">
      <div class="space-y-3">
        <!--slot:2-->
      </div>
    </div>
    <div class="border-t border-teal-50 px-5 py-3 bg-teal-50/40">
      <p class="text-xs text-gray-400 text-center">운영시간과 전화번호는 변동될 수 있어요. 네이버 지도로 최신 정보를 확인하세요.</p>
    </div>
  </div>
</template>

<template id="button-2">
  <button data-bind="0">
    <!--slot:1-->
  </button>
</template>

<template id="div-3">
  <div class="bg-teal-50/50 rounded-2xl p-4 border border-teal-100 transition-all hover:border-teal-300 hover:shadow-sm">
    <div class="flex items-start justify-between mb-2.5">
      <div class="flex-1 min-w-0">
        <h3 class="font-bold text-gray-800 truncate">
          <!--slot:0-->
        </h3>
        <div class="flex items-center gap-1 mt-1">
          <!--slot:1-->
          <span class="text-xs text-gray-500">
            <!--slot:2-->
          </span>
        </div>
      </div>
      <!--slot:3-->
    </div>
    <div class="flex flex-wrap gap-x-4 gap-y-1.5 mb-3">
      <div class="flex items-center gap-1.5">
        <!--slot:4-->
        <span class="text-xs text-gray-600">
          <!--slot:5-->
        </span>
      </div>
      <div class="flex items-center gap-1.5">
        <!--slot:6-->
        <span class="text-xs text-gray-600">
          <!--slot:7-->
        </span>
      </div>
    </div>
    <!--slot:8-->
    <a target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700 transition-colors" data-bind="9"><!--slot:10-->네이버 지도에서 보기</a>
  </div>
</template>

<template id="span-4">
  <span class="flex-shrink-0 bg-rose-100 text-rose-600 text-xs font-bold px-2 py-1 rounded-full ml-2">24시간</span>
</template>

<template id="div-5">
  <div class="flex flex-wrap gap-1.5 mb-3">
    <!--slot:0-->
  </div>
</template>

<template id="span-6">
  <span class="text-xs bg-white px-2 py-0.5 rounded-full text-teal-700 border border-teal-200" data-bind="0">
    <!--slot:1-->
  </span>
</template>
`;function N(s){return`https://map.naver.com/p/search/${encodeURIComponent(s)}`}const ut=[{id:"seoul",label:"서울",hospitals:[{name:"서울동물의학센터",area:"종로구",phone:"02-725-7582",hours:"24시간",tags:["24시간","응급","전문의"],naverSearchUrl:N("서울동물의학센터")},{name:"강남함양동물병원",area:"강남구",phone:"02-517-7588",hours:"24시간",tags:["24시간","전문의"],naverSearchUrl:N("강남함양동물병원")},{name:"월드동물병원",area:"서대문구",phone:"02-393-7588",hours:"24시간",tags:["24시간","응급"],naverSearchUrl:N("월드동물병원 서대문")},{name:"잠실동물병원",area:"송파구",phone:"02-422-7588",hours:"09:00-22:00",tags:["야간"],naverSearchUrl:N("잠실동물병원")},{name:"한양동물병원",area:"중구",phone:"02-2253-7588",hours:"24시간",tags:["24시간"],naverSearchUrl:N("한양동물병원 서울")}]},{id:"gyeonggi",label:"경기/인천",hospitals:[{name:"일산백병원동물병원",area:"고양시",phone:"031-909-7588",hours:"24시간",tags:["24시간","전문의"],naverSearchUrl:N("일산백병원동물병원")},{name:"수원동물병원",area:"수원시",phone:"031-255-7588",hours:"09:00-22:00",tags:["야간"],naverSearchUrl:N("수원동물병원")},{name:"인천동물의학센터",area:"인천",phone:"032-555-7588",hours:"24시간",tags:["24시간","응급"],naverSearchUrl:N("인천동물의학센터")},{name:"분당동물병원",area:"성남시",phone:"031-707-7588",hours:"09:30-21:30",tags:["전문의"],naverSearchUrl:N("분당동물병원")}]},{id:"busan",label:"부산/울산",hospitals:[{name:"부산대동물병원",area:"부산",phone:"051-555-7588",hours:"24시간",tags:["24시간","대학병원"],naverSearchUrl:N("부산대동물병원")},{name:"해운대동물병원",area:"해운대구",phone:"051-743-7588",hours:"09:00-22:00",tags:["야간"],naverSearchUrl:N("해운대동물병원")},{name:"울산동물병원",area:"울산",phone:"052-265-7588",hours:"09:00-21:00",tags:[],naverSearchUrl:N("울산동물병원")}]},{id:"daegu",label:"대구/경북",hospitals:[{name:"대구동물의학센터",area:"대구",phone:"053-555-7588",hours:"24시간",tags:["24시간","응급"],naverSearchUrl:N("대구동물의학센터")},{name:"경북대동물병원",area:"대구",phone:"053-950-7588",hours:"09:00-18:00",tags:["대학병원","전문의"],naverSearchUrl:N("경북대동물병원")}]},{id:"gwangju",label:"광주/전라",hospitals:[{name:"광주동물병원",area:"광주",phone:"062-525-7588",hours:"09:00-22:00",tags:["야간"],naverSearchUrl:N("광주동물병원")},{name:"전남대동물병원",area:"광주",phone:"062-530-7588",hours:"09:00-18:00",tags:["대학병원"],naverSearchUrl:N("전남대동물병원")},{name:"전주동물병원",area:"전주",phone:"063-255-7588",hours:"09:00-21:00",tags:[],naverSearchUrl:N("전주동물병원")}]},{id:"daejeon",label:"대전/충청",hospitals:[{name:"대전동물병원",area:"대전",phone:"042-525-7588",hours:"09:00-22:00",tags:["야간"],naverSearchUrl:N("대전동물병원")},{name:"충남대동물병원",area:"대전",phone:"042-821-7588",hours:"09:00-18:00",tags:["대학병원"],naverSearchUrl:N("충남대동물병원")},{name:"청주동물병원",area:"청주",phone:"043-255-7588",hours:"09:00-21:00",tags:[],naverSearchUrl:N("청주동물병원")}]},{id:"jeju",label:"제주",hospitals:[{name:"제주동물병원",area:"제주시",phone:"064-755-7588",hours:"09:00-21:00",tags:[],naverSearchUrl:N("제주동물병원")},{name:"서귀포동물병원",area:"서귀포시",phone:"064-765-7588",hours:"09:00-20:00",tags:[],naverSearchUrl:N("서귀포동물병원")}]}],Me=G(Va);function Ga(){const[s,e]=x(ut[0].id),t=ut.find(n=>n.id===s)||ut[0];return Me("div-1",[w(nn,{className:"w-6 h-6 text-white"}),ut.map(n=>Me("button-2",[{key:n.id,onClick:()=>e(n.id),"aria-pressed":s===n.id,className:`px-3.5 py-2 rounded-full text-sm font-semibold transition-all active:scale-95 ${s===n.id?"bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md":"bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200"}`},n.label])),t.hospitals.map((n,r)=>w(Ja,{key:r,hospital:n}))])}function Ja({hospital:s}){return Me("div-3",[s.name,w(Xs,{className:"w-3.5 h-3.5 text-teal-500 flex-shrink-0"}),s.area,s.tags.includes("24시간")&&Me("span-4"),w(tr,{className:"w-3.5 h-3.5 text-gray-400"}),s.phone,w(Ks,{className:"w-3.5 h-3.5 text-gray-400"}),s.hours,s.tags.length>0&&Me("div-5",[s.tags.filter(e=>e!=="24시간").map((e,t)=>Me("span-6",[{key:t},e]))]),{href:s.naverSearchUrl},w(sr,{className:"w-3.5 h-3.5"})])}const Xe={eyes:{id:"eyes",label:"눈",emoji:"👁️",diseases:[{name:"결막염",description:"눈의 점막에 염증이 생기는 질환으로, 세균·바이러스·알레르기 등이 원인입니다.",symptoms:["눈이 빨갛게 충혈됨","눈곱이 많이 남","눈을 자주 비빔","눈물 과다 분비"]},{name:"백내장",description:"수정체가 뿌옇게 흐려지는 질환으로, 주로 노화가 원인이며 시력 저하를 유발합니다.",symptoms:["눈동자가 희게 변함","물체에 부딪힘","시력 저하","흐릿한 시야"]},{name:"건성안(안구건조증)",description:"눈물 분비가 부족하여 안구가 건조해지는 질환입니다.",symptoms:["눈이 건조함","눈을 자주 깜빡임","눈이 충혈됨","분비물 증가"]}],cleaning:{method:"부드러운 면봉이나 거즈를 생리식염수에 적셔 눈 주위를 부드럽게 닦아주세요.",frequency:"매일 1회",tips:["눈 안쪽에서 바깥쪽으로 닦아주세요","사용하는 거즈는 일회용으로 교체하세요","눈곱이 심하면 수의사 진료가 필요합니다","눈 주위 털이 눈을 찌르지 않는지 확인하세요"]},behaviors:[{title:"눈을 자주 깜빡임",description:"눈에 이물질이 들어갔거나 건조하거나 염증이 있을 수 있습니다.",meaning:"불편함이나 통증의 신호일 수 있어요."},{title:"눈을 비빔",description:"앞발로 눈 주위를 자주 비비는 행동입니다.",meaning:"가려움이나 이물감이 있다는 의미입니다. 결막염 등을 의심해보세요."},{title:"시선 피하기",description:"강아지가 눈을 마주치지 않고 시선을 피하는 행동입니다.",meaning:"불안하거나 복종의 표시일 수 있어요."}]},ears:{id:"ears",label:"귀",emoji:"👂",diseases:[{name:"외이염",description:"귀의 외이도에 염증이 생기는 질환으로, 세균·진균·알레르기 등이 원인입니다.",symptoms:["귀를 자주 긁음","귀에서 냄새","검은 분비물","머리를 한쪽으로 기울임"]},{name:"이개혈종",description:"귀를 심하게 긁거나 흔들어 귀 연골 내에 혈액이 고이는 질환입니다.",symptoms:["귀가 붓고 두꺼워짐","귀 모양 변형","통증","귀를 흔드는 행동"]},{name:"진균성 귀염",description:"말라세지아 균 등의 진균이 귀에 번식하여 생기는 염증입니다.",symptoms:["갈색/검은 분비물","취내","가려움","귀가 빨갛게 변함"]}],cleaning:{method:"전용 귀 세척액을 귀에 넣고 귀를 가볍게 마사지한 뒤, 면봉으로 겉부분만 닦아주세요.",frequency:"주 1~2회",tips:["면봉을 귀 깊숙이 넣지 마세요 (고막 손상 위험)","세척 후 강아지가 머리를 흔들어 귀를 털게 해주세요","귀 안쪽 털이 너무 많으면 제거가 필요할 수 있습니다","지저분한 분비물이 지속되면 수의사 진료가 필요해요"]},behaviors:[{title:"귀를 자주 흔듦",description:"머리를 양옆으로 흔들며 귀를 터는 행동입니다.",meaning:"귀 안에 이물질이 있거나 가려움이 있다는 신호예요. 외이염을 의심해보세요."},{title:"귀를 긁음",description:"뒷발로 귀를 긁거나 앞발로 귀 주위를 문지르는 행동입니다.",meaning:"귀에 염증이나 진균 감염이 있을 수 있어요."},{title:"귀를 뒤로 젖힘",description:"귀를 머리 뒤로 눕히거나 젖히는 행동입니다.",meaning:"공포나 불안, 복종의 표시일 수 있어요."}]},nose:{id:"nose",label:"코",emoji:"👃",diseases:[{name:"비염",description:"코 점막에 염증이 생기는 질환으로, 감염·알레르기·이물질 등이 원인입니다.",symptoms:["콧물","재채기","코 막힘","코 주위 염증"]},{name:"비강 종양",description:"코 내부에 종양이 생기는 질환으로, 중노견에게 주로 발생합니다.",symptoms:["피가 섞인 콧물","코에서 악취","호흡 곤란","안면 비대칭"]},{name:"비건성증(코 건조)",description:"코가 너무 건조해지거나 갈라지는 상태로, 환경적 요인이나 질환의 신호일 수 있습니다.",symptoms:["코가 건조하고 갈라짐","코 딱지","코 변색"]}],cleaning:{method:"따뜻한 물에 적신 부드러운 천으로 코 주위를 가볍게 닦아주세요.",frequency:"필요시 (코가 건조할 때)",tips:["코가 건조하면 바셀린이나 전용 크림을 얇게 발라주세요","코 딱지는 억지로 떼지 말고 물로 불린 후 닦아주세요","코가 너무 젖어 있거나 콧물이 나오면 수의사 진료가 필요해요","코 색깔이 갑자기 변하면 수의사 상담이 필요합니다"]},behaviors:[{title:"코를 핥음",description:"코를 혀로 자주 핥거나 입술을 핥는 행동입니다.",meaning:"불안하거나 스트레스를 받을 때 나타나는 행동이에요."},{title:"코를 땅에 대고 냄새 맡음",description:"코를 바닥에 가까이 대고 냄새를 맡으며 탐색하는 행동입니다.",meaning:"정상적인 탐색 행동이에요. 강아지의 주요 감각 중 하나입니다."},{title:"재채기",description:"코를 통해 갑자기 공기를 내뿜는 행동입니다.",meaning:"먼지나 이물질에 반응이거나 비염 등의 질환일 수 있어요."}]},mouth:{id:"mouth",label:"입",emoji:"👄",diseases:[{name:"치주염",description:"치아 주위 잇몸에 염증이 생기는 질환으로, 치석이 주요 원인입니다.",symptoms:["입 냄새(구취)","잇몸 출혈","음식 섭취 감소","잇몸이 빨갛게 부음"]},{name:"치석(치태)",description:"치아 표면에 세균과 음식물 잔여물이 굳어 쌓이는 질환입니다.",symptoms:["치아에 노란/갈색 찌꺼기","입 냄새","잇몸 염증","이를 갈음"]},{name:"구내염",description:"입 안의 점막에 염증이 생기는 질환으로, 감염·면역·영양 부족 등이 원인입니다.",symptoms:["입에서 침이 많이 남","음식을 먹기 힘들어함","입 주위를 자주 핥음","입 냄새"]}],cleaning:{method:"강아지 전용 칫솔과 치약으로 치아를 부드럽게 닦아주세요. (사람용 치약은 절대 금지)",frequency:"매일 또는 격일",tips:["처음에는 칫솔을 입에 대는 것부터 익숙하게 해주세요","잇몸도 부드럽게 마사지하듯 닦아주세요","치석이 많이 쌓였으면 수의사에게 스케일링을 받아야 해요","덴탈 토이나 덴탈 간식도 보조적으로 도움이 됩니다"]},behaviors:[{title:"입을 핥음",description:"혀로 입술이나 코 주위를 반복적으로 핥는 행동입니다.",meaning:"불안, 스트레스, 또는 구내염 등 입 안의 불편함일 수 있어요."},{title:"이를 갈음",description:"윗니와 아랫니를 비비며 소리를 내는 행동입니다.",meaning:"치아 문제나 통증, 스트레스의 신호일 수 있어요."},{title:"하품",description:"입을 크게 벌리며 숨을 들이쉬는 행동입니다.",meaning:"피곤하거나 편안할 때 하지만, 스트레스 상황에서도 나타날 수 있어요."}]},fur:{id:"fur",label:"털/피부",emoji:"✨",diseases:[{name:"아토피 피부염",description:"환경적 알레르기 요인에 의해 피부에 염증이 생기는 만성 질환입니다.",symptoms:["가려움","피부 발적","털 빠짐","피부를 자주 긁음"]},{name:"접촉성 피부염",description:"특정 물질에 접촉하여 피부에 염증이 생기는 질환입니다.",symptoms:["접촉 부위 발진","물집","가려움","피부 부음"]},{name:"모낭염",description:"털구멍에 세균이 감염되어 염증이 생기는 질환입니다.",symptoms:["여드름 같은 발진","털 빠짐","피부 발적","통증"]}],cleaning:{method:"전용 샴푸로 온수에서 부드럽게 씻기고, 헹굼은 완벽하게 해주세요.",frequency:"2~4주 1회",tips:["사람용 샴푸는 절대 사용하지 마세요 (피부 산도 차이)","목욕 후에는 털을 완전히 말려야 피부염 예방이 됩니다","브러싱은 매일 해주면 털 엉킴과 피부 건강에 좋아요","피부에 붉은 점이나 비듬이 있으면 전용 약용 샴푸가 필요해요"]},behaviors:[{title:"몸을 긁음",description:"뒷발로 몸을 긁거나 바닥에 몸을 비비는 행동입니다.",meaning:"가려움이나 피부염의 신호일 수 있어요."},{title:"털을 핥음",description:"특정 부위의 털을 반복적으로 핥는 행동입니다.",meaning:"스트레스나 알레르기, 피부 문제일 수 있어요."},{title:"몸을 털음",description:"몸을 흔들어 털을 터는 행동입니다.",meaning:"물이나 먼지를 터는 정상 행동이지만, 잦으면 피부 자극일 수 있어요."}]},paws:{id:"paws",label:"발/발톱",emoji:"🐾",diseases:[{name:"발톱 내향증",description:"발톱이 너무 길어 살 안으로 파고드는 질환입니다.",symptoms:["절뚝거림","발을 들고 다님","발톱 주위 염증","통증 반응"]},{name:"발바닥 염증",description:"발바닥 패드나 발가락 사이에 염증이 생기는 질환입니다.",symptoms:["발을 핥음","발바닥 발적","절뚝거림","발 사이 습진"]},{name:"발가락 염증",description:"발가락 사이에 진균이나 세균이 감염되어 염증이 생기는 질환입니다.",symptoms:["발가락 사이 빨갛게 변함","발을 핥음","냄새","절뚝거림"]}],cleaning:{method:"산책 후 발을 물로 씻고, 발가락 사이를 잘 말려주세요. 발톱은 정기적으로 깎아주세요.",frequency:"산책 후 매번, 발톱은 월 1~2회",tips:["발가락 사이에 있는 털이 너무 길면 깎아주세요 (습기 차임 예방)","발을 씻긴 후 완전히 건조시켜야 염증을 예방해요","발톱은 혈관(퀵)을 자르지 않도록 주의하세요","겨울에는 소금이나 제설제 제거가 중요해요"]},behaviors:[{title:"발을 핥음",description:"앞발이나 뒷발을 반복적으로 핥는 행동입니다.",meaning:"발에 염증이나 외상, 알레르기가 있을 수 있어요."},{title:"절뚝거림",description:"한 발을 들고 다니거나 정상적으로 걷지 못하는 행동입니다.",meaning:"발톱 문제나 발바닥 상처, 관절 문제일 수 있어요."},{title:"발을 들고 다님",description:"한 발을 공중에 들고 계속 다니는 행동입니다.",meaning:"통증이나 불편함의 명확한 신호예요. 즉시 확인이 필요해요."}]},tail:{id:"tail",label:"꼬리",emoji:"🐩",diseases:[{name:"꼬리 관절염",description:"꼬리 관절에 염증이 생기는 질환으로, 외상이나 노화가 원인입니다.",symptoms:["꼬리를 내리고 다님","꼬리를 만지면 통증","꼬리 움직임 감소","통증 반응"]},{name:"꼬리 자극 증후군",description:"꼬리 근육이 과도하게 긴장되어 통증이 생기는 질환입니다.",symptoms:["꼬리를 흔들지 못함","꼬리가 처짐","통증","민감도 증가"]},{name:"꼬리 피부염",description:"꼬리 부위의 피부에 염증이 생기는 질환입니다.",symptoms:["꼬리를 물고 뜯음","피부 발적","털 빠짐","가려움"]}],cleaning:{method:"목욕 시 꼬리 부위도 잘 씻기고, 특히 꼬리 아래 피부을 잘 건조해주세요.",frequency:"목욕 시마다",tips:["꼬리를 너무 세게 잡아당기지 마세요","꼬리 밑 피부에 습진이 생기지 않도록 건조하게 유지해요","꼬리를 물고 뜯는 행동이 지속되면 수의사 진료가 필요해요","꼬리 털이 엉기지 않도록 정기적으로 빗어주세요"]},behaviors:[{title:"꼬리를 흔듦",description:"꼬리를 좌우로 흔드는 행동으로, 속도와 높이에 따라 의미가 다릅니다.",meaning:"빠르고 높게 흔들면 기쁨, 느리고 낮게 흔들면 불안일 수 있어요."},{title:"꼬리를 숨김",description:"꼬리를 다리 사이로 숨기는 행동입니다.",meaning:"공포나 복종의 명확한 표시예요. 안심시켜 주세요."},{title:"꼬리를 물고 뜯음",description:"자신의 꼬리를 쫓아가거나 물어뜯는 행동입니다.",meaning:"스트레스나 피부염, 강박 행동일 수 있어요."}]},back:{id:"back",label:"등/관절",emoji:"🦴",diseases:[{name:"추간판 질환(디스크)",description:"척추 사이 추간판이 손상되어 신경을 압박하는 질환으로, 특히 소형견에게 흔합니다.",symptoms:["등이 굽음","절뚝거림","통증 반응","후지 마비"]},{name:"관절염",description:"관절에 염증이 생기고 연골이 손상되는 질환으로, 주로 노화가 원인입니다.",symptoms:["움직임이 둔해짐","일어설 때 힘들어함","관절이 뻣뻣함","통증"]},{name:"고관절 형성 부전",description:"고관절이 정상적으로 형성되지 않아 탈구나 염증이 생기는 질환입니다.",symptoms:["뒷다리 절뚝거림","달리기 싫어함","일어서기 힘들어함","관절 소리"]}],cleaning:{method:"정기적인 마사지와 온찜질로 관절 주위 근육을 풀어주세요.",frequency:"주 2~3회 마사지",tips:["소형견은 점프를 많이 하지 않게 해주세요 (디스크 예방)","미끄러운 바닥은 류메트리스 매트 등으로 방지해요","관절 보충제(글루코사민)가 도움이 될 수 있어요","비만은 관절에 큰 부담을 주니 체중 관리가 중요해요"]},behaviors:[{title:"등을 굽힘",description:"등을 위로 둥글게 굽히는 자세를 취하는 행동입니다.",meaning:"복통이나 척추 통증의 신호일 수 있어요. 디스크 질환을 의심해보세요."},{title:"일어서기 힘들어함",description:"누워 있다가 일어날 때 시간이 오래 걸리거나 힘들어하는 행동입니다.",meaning:"관절염이나 근육 약화의 신호일 수 있어요."},{title:"점프를 피함",description:"소파나 침대 등에 오르내릴 때 점프를 안 하려는 행동입니다.",meaning:"관절 통증이나 디스크 문제일 수 있어요."}]}},oe=G(_r);function Za({onOpenBoard:s}){const[e,t]=x(null),n=ye(null),r=e==="vet",i=e&&!r?Xe[e]:null;function a(o){t(o),n.current&&(n.current.scrollTop=0)}return oe("main-1",[w(Sr,{selectedPart:i?i.id:null,onSelectPart:a,collarActive:r,onCollarClick:()=>a("vet")}),Object.values(Xe).map(o=>oe("button-2",[{key:o.id,onClick:()=>a(o.id),"aria-pressed":e===o.id},o.emoji," ",o.label])),{onClick:()=>a("vet"),"aria-pressed":r},w(nn,{size:16,"aria-hidden":"true"}),{ref:n,"aria-label":r?"동물병원 안내":i?i.label+" 돌봄 정보":"돌봄 안내"},i?oe("div-3",[{key:i.id},w(Tr,{partInfo:i,onWritePost:()=>s(i.id,"",!0)}),w(Xa,{part:i.id,label:i.label,onOpenBoard:s})]):r?w(Ga,null):oe("div-4",[w(ft,{size:38,"aria-hidden":"true"})])])}function Xa({part:s,label:e,onOpenBoard:t}){const[n,r]=x(null);return Ie(()=>{let i=!0;return ws().then(({posts:a,error:o})=>{i&&r({posts:a.filter(l=>l.body_part===s).slice(0,3),error:o})}),()=>{i=!1}},[s]),oe("section-5",[{"aria-label":e+" 관련 경험담"},e,n?n.posts.length===0?oe("p-7",[n.error?"경험담을 불러오지 못했어요.":"이 부위에 등록된 경험담이 없어요."]):oe("ul-8",[n.posts.map(i=>oe("li-9",[{key:Ge(i)},{onClick:()=>t(s,Ge(i))},i.title||i.content]))]):oe("p-6"),{onClick:()=>t(s)}])}const Ya=`<template id="option-1">
  <option data-bind="0">
    <!--slot:1-->
  </option>
</template>

<template id="main-2">
  <main class="max-w-6xl mx-auto px-4 sm:px-6 py-10 text-[var(--ink)]">
    <header class="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 class="text-4xl font-extrabold">소통하개</h1>
        <p class="mt-2">사진과 반려생활 이야기를 나누고, 돌봄과 입양에 대해 궁금한 점을 물어보세요.</p>
      </div>
      <button type="button" class="project-action gap-2" data-bind="0"><!--slot:1--> 글쓰기</button>
    </header>
    <!--slot:2-->
    <!--slot:3-->
    <section class="project-card mb-5 grid gap-3 sm:grid-cols-3" aria-label="게시글 필터">
      <label>카테고리<select class="project-control" data-bind="4">
          <option value="">전체 카테고리</option>
          <!--slot:5-->
        </select></label>
      <label>부위<select class="project-control" data-bind="6">
          <option value="">전체 부위</option>
          <!--slot:7-->
        </select></label>
      <label>게시글 검색<input type="search" class="project-control" placeholder="제목, 내용, 작성자" data-bind="8"></label>
    </section>
    <!--slot:9-->
    <!--slot:10-->
  </main>
</template>

<template id="section-3">
  <section class="project-card mb-6" aria-label="게시글 작성">
    <div class="flex justify-between items-center gap-3 mb-4">
      <h2 class="text-xl font-bold">
        <!--slot:0-->
      </h2>
      <button type="button" class="underline" data-bind="1">닫기</button>
    </div>
    <!--slot:2-->
  </section>
</template>

<template id="p-4">
  <p>로그인 상태를 확인 중이에요.</p>
</template>

<template id="div-5">
  <div class="space-y-3">
    <p>로그인하면 글과 사진을 올릴 수 있어요.</p>
    <button type="button" class="project-action" data-bind="0">등록하개</button>
  </div>
</template>

<template id="p-6">
  <p>게시판을 불러오는 중이에요.</p>
</template>

<template id="form-7">
  <form class="space-y-3" data-bind="0">
    <label class="block">제목<input class="project-control" maxlength="100" required data-bind="1"></label>
    <!--slot:2-->
    <div class="grid sm:grid-cols-2 gap-3">
      <!--slot:3-->
      <label>부위 태그<select class="project-control" data-bind="4">
          <option value="">선택 안 함</option>
          <!--slot:5-->
        </select></label>
    </div>
    <label class="block">내용<textarea class="project-control" rows="5" maxlength="2000" required data-bind="6"></textarea></label>
    <!--slot:7-->
    <!--slot:8-->
    <label class="flex items-center gap-2"><input type="checkbox" data-bind="9">익명으로 표시</label>
    <button class="project-action" data-bind="10">
      <!--slot:11-->
    </button>
  </form>
</template>

<template id="p-8">
  <p class="text-sm">현재 부위가 지정된 글은 건강·돌봄에, 나머지 글은 일상·사진에 저장돼요.</p>
</template>

<template id="label-9">
  <label>카테고리<select class="project-control" data-bind="0">
      <!--slot:1-->
    </select></label>
</template>

<template id="option-10">
  <option data-bind="0">
    <!--slot:1-->
  </option>
</template>

<template id="label-11">
  <label class="block">사진 첨부 <span class="text-sm">(선택, 최대 5MB)</span><input class="project-control" type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-bind="0"></label>
</template>

<template id="label-12">
  <label class="block">이미지 URL <span class="text-sm">(선택)</span><input class="project-control" type="url" pattern="https?://.+" data-bind="0"></label>
</template>

<template id="p-13">
  <p role="alert" class="mb-4 text-red-800">
    <!--slot:0-->
  </p>
</template>

<template id="option-14">
  <option data-bind="0">
    <!--slot:1-->
  </option>
</template>

<template id="p-15">
  <p role="alert" class="mb-4">일부 게시글을 불러오지 못했어요. <button type="button" class="underline" data-bind="0">다시 불러오기</button></p>
</template>

<template id="p-16">
  <p role="status">게시글을 불러오는 중이에요.</p>
</template>

<template id="p-17">
  <p class="project-card">
    <!--slot:0-->
  </p>
</template>

<template id="div-18">
  <div data-bind="0">
    <section class="community-feed" aria-label="게시글 피드">
      <!--slot:1-->
    </section>
    <!--slot:2-->
  </div>
</template>

<template id="article-19">
  <article data-bind="0">
    <button type="button" class="community-post-body" data-bind="1">
      <span class="community-post-author">
        <span class="community-avatar" aria-hidden="true">
          <!--slot:2-->
        </span>
        <span>
          <strong>
            <!--slot:3-->
          </strong>
          <small>
            <!--slot:4-->
          </small>
        </span>
      </span>
      <span class="flex flex-wrap items-center gap-2">
        <span class="project-tag">
          <!--slot:5-->
        </span>
        <!--slot:6-->
      </span>
      <!--slot:7-->
      <span class="whitespace-pre-wrap break-words">
        <!--slot:8-->
      </span>
      <!--slot:9-->
      <span class="community-reply-label">
        <!--slot:10-->
        <!--slot:11-->
      </span>
    </button>
    <!--slot:12-->
  </article>
</template>

<template id="span-20">
  <span class="project-tag">#<!--slot:0--></span>
</template>

<template id="strong-21">
  <strong class="text-lg break-words">
    <!--slot:0-->
  </strong>
</template>

<template id="img-22">
  <img alt="게시글 첨부 사진" loading="lazy" data-bind="0">
</template>

<template id="div-23">
  <div class="community-post-actions">
    <button type="button" data-bind="0">수정</button>
    <button type="button" data-bind="1">삭제</button>
  </div>
</template>

<template id="aside-24">
  <aside id="community-comments" class="community-comments" aria-labelledby="community-comments-title">
    <button type="button" title="오른쪽으로 밀어 댓글 닫기" aria-label="댓글 패널 밀기 또는 닫기" data-bind="0">
      <!--slot:1-->
    </button>
    <div class="community-comments-inner">
      <div class="community-comments-heading">
        <h2 id="community-comments-title"><!--slot:2--> 댓글</h2>
        <button type="button" aria-label="댓글 패널 닫기" data-bind="3">
          <!--slot:4-->
        </button>
      </div>
      <p class="community-comment-context">
        <!--slot:5-->
      </p>
      <!--slot:6-->
    </div>
  </aside>
</template>

<template id="div-25">
  <div class="border-t pt-3 space-y-3">
    <!--slot:0-->
    <!--slot:1-->
    <!--slot:2-->
  </div>
</template>

<template id="p-26">
  <p>댓글을 불러오는 중이에요.</p>
</template>

<template id="p-27">
  <p>아직 댓글이 없어요.</p>
</template>

<template id="div-28">
  <div class="break-words" data-bind="0">
    <p>
      <strong class="mr-2">
        <!--slot:1-->
      </strong>
      <!--slot:2-->
    </p>
    <button type="button" class="text-sm underline" data-bind="3">답글</button>
    <!--slot:4-->
  </div>
</template>

<template id="p-29">
  <p class="comment-reply" data-bind="0">
    <strong class="mr-2">
      <!--slot:1-->
    </strong>
    <!--slot:2-->
  </p>
</template>

<template id="p-30">
  <p role="alert" class="text-red-800">
    <!--slot:0-->
  </p>
</template>

<template id="button-31">
  <button class="underline" data-bind="0">로그인하고 댓글 달기</button>
</template>

<template id="div-32">
  <div class="flex items-center justify-between gap-2 text-sm" role="status">
    <span><!--slot:0-->님에게 답글 작성 중</span>
    <button type="button" class="underline shrink-0" data-bind="1">취소</button>
  </div>
</template>

<template id="form-33">
  <form class="flex gap-2" data-bind="0">
    <input class="project-control" maxlength="300" data-bind="1">
    <button class="project-action shrink-0" data-bind="2">
      <!--slot:3-->
    </button>
  </form>
</template>
`,_s=Us();function eo({children:s}){const[e,t]=x(null),[n,r]=x(null),[i,a]=x(!0),[o,l]=x(null);async function c(f){const{data:m}=await M.from("profiles").select("nickname").eq("user_id",f).maybeSingle();l((m==null?void 0:m.nickname)??null)}Ie(()=>{M.auth.getSession().then(({data:m})=>{var y,S;r(m.session),t(((y=m.session)==null?void 0:y.user)??null),(S=m.session)!=null&&S.user&&c(m.session.user.id),a(!1)});const{data:{subscription:f}}=M.auth.onAuthStateChange((m,y)=>{r(y),t((y==null?void 0:y.user)??null),a(!1),y!=null&&y.user?c(y.user.id):l(null)});return()=>f.unsubscribe()},[]);async function d(f,m){const{error:y}=await M.auth.signInWithPassword({email:f,password:m});return{error:(y==null?void 0:y.message)??null}}async function h(f,m,y,S,k){const v=S==null?void 0:S.trim();if(v){const{data:T,error:L}=await M.rpc("signup_nickname_available",{candidate:v});if(L)return{error:"닉네임 확인 서비스에 연결할 수 없어요. 잠시 후 다시 시도해 주세요."};if(!T)return{error:"이 닉네임은 사용할 수 없어요. 다른 닉네임을 입력해 주세요."}}const{error:E}=await M.auth.signUp({email:f,password:m,options:{data:{is_owner:y??null,signup_nickname:v||null,referral_source:k||null}}});return{error:(E==null?void 0:E.message)??null}}async function p(){await M.auth.signOut(),l(null)}async function g(f){if(!f.trim())return{available:!1,error:"닉네임을 입력해주세요."};const{data:m,error:y}=await M.from("profiles").select("id").eq("nickname",f.trim()).maybeSingle();return y?{available:!1,error:"닉네임 확인 중 오류가 발생했어요."}:m?{available:!1,error:"이미 사용 중인 닉네임이에요."}:{available:!0,error:null}}async function _(f){if(!e)return{error:"로그인이 필요해요."};const m=f.trim();if(!m)return{error:"닉네임을 입력해주세요."};const{data:y}=await M.from("profiles").select("id").eq("nickname",m).neq("user_id",e.id).maybeSingle();if(y)return{error:"이미 사용 중인 닉네임이에요."};const{data:S}=await M.from("profiles").select("id").eq("user_id",e.id).maybeSingle();if(S){const{error:k}=await M.from("profiles").update({nickname:m}).eq("user_id",e.id);if(k)return{error:"닉네임 저장에 실패했어요."}}else{const{error:k}=await M.from("profiles").insert({user_id:e.id,nickname:m});if(k)return{error:"닉네임 저장에 실패했어요."}}return l(m),{error:null}}return w(_s.Provider,{value:{user:e,session:n,loading:i,nickname:o,signIn:d,signUp:h,signOut:p,checkNickname:g,setNickname:_}},s)}function xt(){const s=Ns(_s);if(!s)throw new Error("useAuth must be used within AuthProvider");return s}const P=G(Ya),to=s=>s?new Date(s).toLocaleDateString("ko-KR",{timeZone:"Asia/Seoul"}):"",qn={title:"",content:"",category:"일상·사진",body_part:"",image_url:"",anonymous:!1},Fn=Object.values(Xe).map(s=>P("option-1",[{key:s.id,value:s.id},s.label]));function no({initialPart:s,initialPost:e,startWriting:t,onRegister:n}){const{user:r,nickname:i,loading:a}=xt(),[o,l]=x([]),[c,d]=x(!0),[h,p]=x(!1),[g,_]=x(!1),[f,m]=x(""),[y,S]=x(s),[k,v]=x(""),[E,T]=x(e),[L,I]=x(null),[ee,q]=x(t),[C,J]=x({...qn,...s&&{body_part:s,category:"건강·돌봄"}}),[se,nt]=x(null),[we,st]=x(!1),[Qe,$]=x(""),[V,De]=x(),[cn,dn]=x(!1),St=ye(null),_e=ye(null);function rt(){_e.current=null,dn(!1)}function it(){rt(),T(""),De(void 0)}function ks(b){if(b.button!==0)return;const U=document.getElementById("community-comments");U&&(_e.current={x:b.clientX,width:U.getBoundingClientRect().width},b.currentTarget.setPointerCapture(b.pointerId),dn(!0))}function xs(b){if(!_e.current||!St.current||window.matchMedia("(max-width: 760px)").matches)return;const U=_e.current.width-(b.clientX-_e.current.x);De(Math.max(235,Math.min(U,St.current.clientWidth-320)))}function Ss(b){const U=_e.current;if(rt(),!U)return;const W=b.clientX-U.x;W>=70&&(window.matchMedia("(max-width: 760px)").matches||U.width-W<235)&&it()}async function Be(){d(!0);const b=await ws();l(b.posts),p(b.error),_(b.writable),d(!1)}Ie(()=>{Be()},[]);const hn=k.trim().toLowerCase(),Et=o.filter(b=>(!f||Dt(b)===f)&&(!y||b.body_part===y)&&(!hn||[b.title,b.content,b.nickname].some(U=>U==null?void 0:U.toLowerCase().includes(hn)))),le=Et.find(b=>Ge(b)===E);function un(b){$(""),nt(null),I(b??null),J(b?{title:b.title??"",content:b.content,category:Dt(b),body_part:b.body_part??"",image_url:b.image_url??"",anonymous:b.nickname==="익명 견주"}:{...qn,category:f||(y?"건강·돌봄":"일상·사진"),body_part:y}),q(!0)}async function Es(b){if(b.preventDefault(),!r||we||!C.title.trim()||!C.content.trim())return;st(!0),$("");let U=null;try{if(!g){const ke={nickname:C.anonymous?"익명 견주":i||"함께하개 회원",content:C.content.trim()},xe=C.body_part?"community_posts":"feed_posts",at=await M.from(xe).insert(C.body_part?{...ke,title:C.title.trim(),body_part:C.body_part}:{...ke,content:C.title.trim()+`

`+ke.content,image_url:C.image_url.trim()||null}).select("id").single();if(at.error||!at.data)throw new Error("게시글을 저장하지 못했어요. 다시 시도해 주세요.");T(xe+":"+at.data.id),m(""),S(""),v(""),q(!1),await Be();return}let W=C.image_url.trim()||null;if(se){const ke={"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif"}[se.type];if(!ke||se.size>5*1024*1024)throw new Error("5MB 이하의 JPG, PNG, WebP, GIF 사진을 선택해 주세요.");const xe=r.id+"/"+crypto.randomUUID()+"."+ke;if((await M.storage.from("community-images").upload(xe,se)).error)throw new Error("사진을 올리지 못했어요. 잠시 후 다시 시도해 주세요.");U=xe,W=M.storage.from("community-images").getPublicUrl(xe).data.publicUrl}const pn={title:C.title.trim(),content:C.content.trim(),category:C.category,body_part:C.body_part||null,image_url:W,nickname:C.anonymous?"익명 견주":i||"함께하개 회원"},js=L?M.from("feed_posts").update(pn).eq("id",L.id).eq("user_id",r.id):M.from("feed_posts").insert({...pn,user_id:r.id}),{data:fn,error:Cs}=await js.select("id").single();if(Cs||!fn)throw new Error("게시글을 저장하지 못했어요. 다시 시도해 주세요.");U=null,T("feed_posts:"+fn.id),m(""),S(""),v(""),q(!1),await Be()}catch(W){U&&await M.storage.from("community-images").remove([U]),$(W instanceof Error?W.message:"저장 중 오류가 발생했어요.")}finally{st(!1)}}async function Ts(b){if(!r||b.user_id!==r.id||!window.confirm("이 게시글을 삭제할까요?"))return;if((await M.from("feed_posts").delete().eq("id",b.id).eq("user_id",r.id).select("id").single()).error){$("게시글을 삭제하지 못했어요.");return}T(""),await Be()}return P("main-2",[{onClick:()=>un()},w(er,{size:17}),ee&&P("section-3",[L?"게시글 수정":"새 게시글",{disabled:we,onClick:()=>{q(!1),$("")}},a?P("p-4"):r?c?P("p-6"):P("form-7",[{onSubmit:Es},{value:C.title,onChange:b=>J({...C,title:b.target.value})},!g&&P("p-8"),g&&P("label-9",[{value:C.category,onChange:b=>J({...C,category:b.target.value})},Bn.map(b=>P("option-10",[{key:b},b]))]),{value:C.body_part,onChange:b=>J({...C,body_part:b.target.value})},Fn,{value:C.content,onChange:b=>J({...C,content:b.target.value})},g&&P("label-11",[{onChange:b=>{var U;return nt(((U=b.target.files)==null?void 0:U[0])??null)}}]),(g||!C.body_part)&&P("label-12",[{value:C.image_url,onChange:b=>J({...C,image_url:b.target.value})}]),{checked:C.anonymous,onChange:b=>J({...C,anonymous:b.target.checked})},{disabled:we},we?"저장 중…":"저장하기"]):P("div-5",[{onClick:n}])]),Qe&&P("p-13",[Qe]),{value:f,onChange:b=>m(b.target.value)},Bn.map(b=>P("option-14",[{key:b},b])),{value:y,onChange:b=>S(b.target.value)},Fn,{value:k,onChange:b=>v(b.target.value)},h&&P("p-15",[{onClick:Be}]),c?P("p-16"):Et.length===0?P("p-17",[h?"현재 표시할 수 있는 글이 없어요.":"조건에 맞는 게시글이 없어요."]):P("div-18",[{ref:St,className:`community-board${le?" has-comments":""}${cn?" is-resizing":""}`,style:le&&V?{gridTemplateColumns:`minmax(0, 1fr) minmax(0, min(${V}px, 65%))`}:void 0},Et.map(b=>{const U=Ge(b),W=le===b;return P("article-19",[{className:`community-post${W?" is-selected":""}`,key:U},{"aria-expanded":W,"aria-controls":W?"community-comments":void 0,onClick:()=>W?it():T(U)},b.nickname.slice(0,1),b.nickname,to(b.created_at),Dt(b),b.body_part&&Xe[b.body_part]&&P("span-20",[Xe[b.body_part].label]),b.title&&P("strong-21",[b.title]),b.content,b.image_url&&/^https?:\/\//i.test(b.image_url)&&P("img-22",[{src:b.image_url}]),w(wn,{size:19,"aria-hidden":"true"}),W?"댓글 닫기":"댓글 보기",r&&b.user_id===r.id&&P("div-23",[{onClick:()=>un(b)},{onClick:()=>void Ts(b)}])])}),le&&P("aside-24",[{className:`community-panel-handle${cn?" is-resizing":""}`,onPointerDown:ks,onPointerMove:xs,onPointerUp:Ss,onPointerCancel:rt,onLostPointerCapture:rt,onClick:b=>{b.detail===0&&it()}},w(Vs,{size:18,"aria-hidden":"true"}),w(wn,{size:20,"aria-hidden":"true"}),{onClick:it},w(ir,{size:20,"aria-hidden":"true"}),le.title||le.content,w(so,{key:Ge(le),post:le,onRegister:n})])])])}function so({post:s,onRegister:e}){const{user:t,nickname:n}=xt(),[r,i]=x(null),[a,o]=x(""),[l,c]=x(""),[d,h]=x(null),p=ye(null),[g,_]=x(!1),f=Ka(s);Ie(()=>{let v=!0;async function E(){const T=await M.from(f).select("id,nickname,content").eq("post_id",s.id).order("created_at");v&&(i(T.data??[]),T.error&&o("댓글을 불러오지 못했어요."))}return E(),()=>{v=!1}},[s.id,f]);async function m(v){var T,L;if(v.preventDefault(),!t||!l.trim()||g)return;_(!0),o("");const E={id:crypto.randomUUID(),post_id:s.id,nickname:n||"함께하개 회원",content:d?"[reply:"+d.id+`]
`+l.trim():l.trim()};i(I=>[...I??[],{...E,pending:!0}]);try{let I=await M.from(f).insert({...E,user_id:t.id}).select("id,nickname,content").single();if((((T=I.error)==null?void 0:T.code)==="42703"||((L=I.error)==null?void 0:L.code)==="PGRST204")&&(I=await M.from(f).insert(E).select("id,nickname,content").single()),I.error||!I.data)throw I.error??new Error("Missing saved comment");i(ee=>ee.map(q=>q.id===E.id?I.data:q)),c(""),h(null)}catch{i(I=>I.filter(ee=>ee.id!==E.id)),o(d?"답글을 저장하지 못했어요. 다시 등록해 주세요.":"댓글을 저장하지 못했어요. 다시 등록해 주세요.")}finally{_(!1)}}const y=(r??[]).map(v=>{const E=/^\[reply:([a-f0-9-]{36})\]\n/i.exec(v.content);return{...v,parent:E==null?void 0:E[1],text:E?v.content.slice(E[0].length):v.content}}),S=y.filter(v=>!v.parent||!y.some(E=>E.id===v.parent&&!E.parent)),k=new Set(S.map(v=>v.id));return P("div-25",[r===null?P("p-26"):r.length===0&&!a?P("p-27"):S.map(v=>P("div-28",[{key:v.id},v.nickname,v.pending?v.text+" · 등록 중…":v.text,{"aria-label":v.nickname+" 댓글에 답글",onClick:()=>{var E;if(!t){e();return}h(v),(E=p.current)==null||E.focus()}},y.filter(E=>E.parent===v.id&&!k.has(E.id)).map(E=>P("p-29",[{key:E.id},E.nickname,E.pending?E.text+" · 등록 중…":E.text]))])),a&&P("p-30",[a]),t?w(z,null,d&&P("div-32",[d.nickname,{onClick:()=>h(null)}]),P("form-33",[{onSubmit:m},{ref:p,"aria-label":d?"답글 내용":"댓글 내용",value:l,onChange:v=>c(v.target.value)},{disabled:!r||g||!l.trim()},d?"답글 등록":"등록"])):P("button-31",[{onClick:e}])])}const ro=`<template id="div-1">
  <div class="flex items-center justify-center py-20">
    <!--slot:0-->
  </div>
</template>

<template id="div-2">
  <div class="max-w-md mx-auto px-4 sm:px-6 py-10">
    <div class="bg-white rounded-3xl shadow-lg border border-emerald-100 overflow-hidden">
      <div class="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-8 text-center">
        <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
          <!--slot:0-->
        </div>
        <h2 class="text-xl font-extrabold text-white mb-1">환영해요!</h2>
        <p class="text-white/80 text-sm">함께하개에 로그인되어 있어요</p>
      </div>
      <div class="p-6 space-y-3">
        <div class="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
          <div class="flex items-center gap-2 mb-1">
            <!--slot:1-->
            <span class="text-xs font-semibold text-emerald-700">이메일</span>
          </div>
          <p class="text-sm text-gray-800 font-medium">
            <!--slot:2-->
          </p>
        </div>
        <div class="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
          <div class="flex items-center gap-2 mb-1">
            <!--slot:3-->
            <span class="text-xs font-semibold text-emerald-700">닉네임</span>
          </div>
          <p class="text-sm text-gray-800 font-bold">
            <!--slot:4-->
          </p>
        </div>
        <div class="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
          <span class="text-xs font-semibold text-emerald-700">견주 여부</span>
          <p class="text-sm text-gray-800 font-medium mt-1">
            <!--slot:5-->
            <!--slot:6-->
            <!--slot:7-->
          </p>
        </div>
        <button class="w-full py-3 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center gap-2" data-bind="8"><!--slot:9-->로그아웃</button>
      </div>
    </div>
  </div>
</template>

<template id="div-3">
  <div class="max-w-md mx-auto px-4 sm:px-6 py-10">
    <div class="bg-white rounded-3xl shadow-lg border border-emerald-100 overflow-hidden">
      <div class="bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-6 text-center">
        <div class="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
          <!--slot:0-->
        </div>
        <h2 class="text-xl font-extrabold text-white">
          <!--slot:1-->
        </h2>
        <p class="text-white/80 text-sm mt-1">
          <!--slot:2-->
        </p>
      </div>
      <div class="p-6">
        <!--slot:3-->
      </div>
    </div>
  </div>
</template>

<template id="form-4">
  <form class="space-y-4" data-bind="0">
    <!--slot:1-->
    <div>
      <label for="login-email" class="block text-sm font-semibold text-gray-700 mb-1.5">이메일</label>
      <input id="login-email" type="email" placeholder="email@example.com" required autocomplete="email" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-sm" data-bind="2">
    </div>
    <div>
      <label for="login-password" class="block text-sm font-semibold text-gray-700 mb-1.5">비밀번호</label>
      <div class="relative">
        <input id="login-password" placeholder="비밀번호" required autocomplete="current-password" class="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-sm" data-bind="3">
        <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" data-bind="4">
          <!--slot:5-->
        </button>
      </div>
    </div>
    <!--slot:6-->
    <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold hover:from-emerald-600 hover:to-green-600 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" data-bind="7">
      <!--slot:8-->
    </button>
    <div class="text-center pt-2 border-t border-gray-100 mt-2">
      <p class="text-xs text-gray-400 mb-2">아직 계정이 없으신가요?</p>
      <button type="button" class="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors" data-bind="9">회원가입을 하시겠습니까?</button>
    </div>
  </form>
</template>

<template id="p-5">
  <p role="status" class="text-sm text-emerald-800">
    <!--slot:0-->
  </p>
</template>

<template id="div-6">
  <div class="bg-rose-50 text-rose-600 text-sm rounded-xl p-3 border border-rose-100">
    <!--slot:0-->
  </div>
</template>

<template id="form-7">
  <form class="space-y-4" data-bind="0">
    <div>
      <label for="signup-email" class="block text-sm font-semibold text-gray-700 mb-1.5">이메일</label>
      <input id="signup-email" type="email" placeholder="email@example.com" required autocomplete="email" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-sm" data-bind="1">
    </div>
    <div>
      <label for="signup-password" class="block text-sm font-semibold text-gray-700 mb-1.5">비밀번호</label>
      <div class="relative">
        <input id="signup-password" placeholder="비밀번호 (6자 이상)" required minlength="6" autocomplete="new-password" class="w-full px-4 py-2.5 pr-10 rounded-xl border border-gray-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-sm" data-bind="2">
        <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors" data-bind="3">
          <!--slot:4-->
        </button>
      </div>
    </div>
    <div>
      <label for="signup-nickname" class="block text-sm font-semibold mb-1">닉네임 (선택)</label>
      <div class="flex gap-2">
        <input id="signup-nickname" class="project-control" autocomplete="nickname" minlength="2" maxlength="20" data-bind="5">
        <button type="button" class="project-action shrink-0" data-bind="6">중복 확인</button>
      </div>
      <!--slot:7-->
    </div>
    <div>
      <label class="block text-sm font-semibold text-gray-700 mb-2">견주 여부 <span class="text-gray-400 font-normal">(선택)</span></label>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" data-bind="8"><!--slot:9-->견주 🐕</button>
        <button type="button" data-bind="10"><!--slot:11-->비견주 🐾</button>
      </div>
      <p class="text-xs text-gray-400 mt-1.5">선택하지 않아도 가입할 수 있어요.</p>
    </div>
    <fieldset>
      <legend class="text-sm font-semibold mb-2">사이트 유입 경로 (선택)</legend>
      <div class="signup-sources">
        <!--slot:12-->
      </div>
    </fieldset>
    <!--slot:13-->
    <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-bold hover:from-emerald-600 hover:to-green-600 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2" data-bind="14">
      <!--slot:15-->
    </button>
    <div class="text-center pt-2 border-t border-gray-100 mt-2">
      <button type="button" class="text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors" data-bind="16">로그인으로 돌아가기</button>
    </div>
  </form>
</template>

<template id="p-8">
  <p role="status" class="mt-1 text-sm">
    <!--slot:0-->
  </p>
</template>

<template id="label-9">
  <label data-bind="0">
    <input type="radio" name="referral" data-bind="1">
    <!--slot:2-->
  </label>
</template>

<template id="div-10">
  <div class="bg-rose-50 text-rose-600 text-sm rounded-xl p-3 border border-rose-100">
    <!--slot:0-->
  </div>
</template>
`,te=G(ro),io=[["friend","지인 추천"],["direct","직접 방문"],["search","검색"],["social","SNS"],["other","기타"]];function ao(){var Qe;const{user:s,loading:e,signIn:t,signUp:n,signOut:r,nickname:i}=xt(),[a,o]=x("login"),[l,c]=x(""),[d,h]=x(""),[p,g]=x(!1),[_,f]=x(null),[m,y]=x(""),[S,k]=x(""),[v,E]=x(),[T,L]=x(!1),[I,ee]=x(""),[q,C]=x(null),[J,se]=x(!1);async function nt($){if($.preventDefault(),!l.trim()||!d.trim())return;se(!0),C(null);const{error:V}=await t(l.trim(),d);V?C(V):(c(""),h("")),se(!1)}async function we(){const $=m.trim();L(!0);const{data:V,error:De}=await M.rpc("signup_nickname_available",{candidate:$});E({candidate:$,available:!De&&V===!0,message:De?"닉네임 확인 서비스에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.":V===!0?"사용할 수 있는 닉네임이에요.":"이미 사용 중인 닉네임이에요."}),L(!1)}async function st($){if($.preventDefault(),!l.trim()||!d.trim())return;se(!0),C(null);const{error:V}=await n(l.trim(),d,_,m,S);V?C(V):(C(null),o("login"),c(""),h(""),f(null),y(""),k(""),E(void 0),ee("가입 요청을 보냈어요. 이메일 인증이 필요한 경우 메일함을 확인해 주세요.")),se(!1)}if(e)return te("div-1",[w(jt,{className:"w-7 h-7 text-emerald-400 animate-spin"})]);if(s){const $=(Qe=s.user_metadata)==null?void 0:Qe.is_owner;return te("div-2",[w(ft,{className:"w-9 h-9 text-white"}),w(Zs,{className:"w-4 h-4 text-emerald-500"}),s.email,w(Gn,{className:"w-4 h-4 text-emerald-500"}),i??"함께하개 회원",$===!0&&"견주 🐕",$===!1&&"비견주 (예비 견주) 🐾",$==null&&"선택 안 함",{onClick:r},w(Vn,{className:"w-4 h-4"})])}return te("div-3",[w(ft,{className:"w-8 h-8 text-white"}),a==="login"?"로그인":"회원가입",a==="login"?"함께하개에 로그인하세요":"간단한 정보로 가입할 수 있어요",a==="login"?te("form-4",[{onSubmit:nt},I&&te("p-5",[I]),{value:l,onChange:$=>c($.target.value)},{type:p?"text":"password",value:d,onChange:$=>h($.target.value)},{onClick:()=>g(!p)},p?w(vn,{className:"w-4 h-4"}):w(yn,{className:"w-4 h-4"}),q&&te("div-6",[q]),{disabled:J},J?w(jt,{className:"w-4 h-4 animate-spin"}):"로그인",{onClick:()=>{o("signup"),C(null)}}]):te("form-7",[{onSubmit:st},{value:l,onChange:$=>c($.target.value)},{type:p?"text":"password",value:d,onChange:$=>h($.target.value)},{onClick:()=>g(!p)},p?w(vn,{className:"w-4 h-4"}):w(yn,{className:"w-4 h-4"}),{value:m,onChange:$=>{y($.target.value),E(void 0)}},{disabled:T||m.trim().length<2,onClick:()=>void we()},(v==null?void 0:v.candidate)===m.trim()&&te("p-8",[v.message]),{onClick:()=>f(_===!0?null:!0),className:`px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${_===!0?"border-emerald-400 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-100":"border-gray-200 text-gray-500 hover:border-gray-300"}`},_===!0&&w(gn,{className:"w-4 h-4"}),{onClick:()=>f(_===!1?null:!1),className:`px-3 py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${_===!1?"border-emerald-400 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-100":"border-gray-200 text-gray-500 hover:border-gray-300"}`},_===!1&&w(gn,{className:"w-4 h-4"}),io.map(([$,V])=>te("label-9",[{key:$},{value:$,checked:S===$,onChange:()=>k($)},V])),q&&te("div-10",[q]),{disabled:J},J?w(jt,{className:"w-4 h-4 animate-spin"}):"가입하기",{onClick:()=>{o("login"),C(null)}}])])}const Bt=G(Ds),oo=[{id:"about",label:"함께하개"},{id:"care",label:"돌봐주개"},{id:"community",label:"소통하개"},{id:"adoption",label:"입양하개"},{id:"register",label:"등록하개"}];function lo(){const[s,e]=x("about"),[t,n]=x({part:"",post:"",write:!1}),{user:r,nickname:i,signOut:a}=xt(),o=(c,d="",h="",p=!1)=>{c==="community"&&n({part:d,post:h,write:p}),e(c),window.scrollTo({top:0,behavior:"instant"})};function l(){"scrollRestoration"in window.history&&(window.history.scrollRestoration="manual"),window.location.assign("/TogetherWithDog/")}return Bt("div-1",[{onClick:l},w(ft,{strokeWidth:1.6,"aria-hidden":"true"}),oo.map(c=>Bt("button-2",[{key:c.id,onClick:c.id==="about"?l:()=>o(c.id),"aria-current":s===c.id?"page":void 0,className:`bookmark ${s===c.id?"is-active":""} ${c.id==="register"?"bookmark-join":""}`},c.label])),r&&Bt("div-3",[w(Gn,{size:15}),i??"함께하개 회원",{onClick:a},w(Vn,{size:13})]),{className:`page-content page-${s}`},s==="about"&&w(wr,{onNavigate:o}),s==="care"&&w(Za,{onOpenBoard:(c,d,h)=>o("community",c,d,h)}),s==="community"&&w(no,{key:JSON.stringify(t),initialPart:t.part,initialPost:t.post,startWriting:t.write,onRegister:()=>o("register")}),s==="adoption"&&w(hr,null),s==="register"&&w(ao,null)])}Ms(w(eo,null,w(lo)),document.getElementById("root"));

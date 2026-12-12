/*! Third-party notices
agentation
PolyForm Shield License 1.0.0

Copyright (c) 2026 Benji Taylor

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to use,
copy, modify, and distribute the Software, subject to the following conditions:

1. You may not use the Software to provide a product or service that competes
   with the Software or any product or service offered by the Licensor that
   includes the Software.

2. You may not remove or obscure any licensing, copyright, or other notices
   included in the Software.

3. If you distribute the Software or any derivative works, you must include a
   copy of this license.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

For more information, see https://polyformproject.org/licenses/shield/1.0.0

react
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

react-dom
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

scheduler
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(()=>{var sv=Object.create;var Wm=Object.defineProperty;var cv=Object.getOwnPropertyDescriptor;var uv=Object.getOwnPropertyNames;var dv=Object.getPrototypeOf,_v=Object.prototype.hasOwnProperty;var Fl=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var fv=(e,t,n,l)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of uv(t))!_v.call(e,o)&&o!==n&&Wm(e,o,{get:()=>t[o],enumerable:!(l=cv(t,o))||l.enumerable});return e};var ke=(e,t,n)=>(n=e!=null?sv(dv(e)):{},fv(t||!e||!e.__esModule?Wm(n,"default",{value:e,enumerable:!0}):n,e));var r1=Fl(Ne=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_=Symbol.for("react.transitional.element"),hv=Symbol.for("react.portal"),mv=Symbol.for("react.fragment"),gv=Symbol.for("react.strict_mode"),yv=Symbol.for("react.profiler"),pv=Symbol.for("react.consumer"),bv=Symbol.for("react.context"),vv=Symbol.for("react.forward_ref"),xv=Symbol.for("react.suspense"),wv=Symbol.for("react.memo"),Pm=Symbol.for("react.lazy"),Sv=Symbol.for("react.activity"),kv=Symbol.for("react.view_transition"),Fm=Symbol.iterator;function Cv(e){return e===null||typeof e!="object"?null:(e=Fm&&e[Fm]||e["@@iterator"],typeof e=="function"?e:null)}var e1={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},t1=Object.assign,n1={};function Mi(e,t,n){this.props=e,this.context=t,this.refs=n1,this.updater=n||e1}Mi.prototype.isReactComponent={};Mi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Mi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function l1(){}l1.prototype=Mi.prototype;function C_(e,t,n){this.props=e,this.context=t,this.refs=n1,this.updater=n||e1}var M_=C_.prototype=new l1;M_.constructor=C_;t1(M_,Mi.prototype);M_.isPureReactComponent=!0;var Zm=Array.isArray;function S_(){}var Ot={H:null,A:null,T:null,S:null},o1=Object.prototype.hasOwnProperty;function E_(e,t,n){var l=n.ref;return{$$typeof:k_,type:e,key:t,ref:l!==void 0?l:null,props:n}}function Mv(e,t){return E_(e.type,t,e.props)}function T_(e){return typeof e=="object"&&e!==null&&e.$$typeof===k_}function Ev(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Km=/\/+/g;function w_(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ev(""+e.key):t.toString(36)}function Tv(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(S_,S_):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ci(e,t,n,l,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(a){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case k_:case hv:i=!0;break;case Pm:return i=e._init,Ci(i(e._payload),t,n,l,o)}}if(i)return o=o(e),i=l===""?"."+w_(e,0):l,Zm(o)?(n="",i!=null&&(n=i.replace(Km,"$&/")+"/"),Ci(o,t,n,"",function(d){return d})):o!=null&&(T_(o)&&(o=Mv(o,n+(o.key==null||e&&e.key===o.key?"":(""+o.key).replace(Km,"$&/")+"/")+i)),t.push(o)),1;i=0;var r=l===""?".":l+":";if(Zm(e))for(var s=0;s<e.length;s++)l=e[s],a=r+w_(l,s),i+=Ci(l,t,n,a,o);else if(s=Cv(e),typeof s=="function")for(e=s.call(e),s=0;!(l=e.next()).done;)l=l.value,a=r+w_(l,s++),i+=Ci(l,t,n,a,o);else if(a==="object"){if(typeof e.then=="function")return Ci(Tv(e),t,n,l,o);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Oc(e,t,n){if(e==null)return e;var l=[],o=0;return Ci(e,l,"","",function(a){return t.call(n,a,o++)}),l}function Nv(e){if(e._status===-1){var t=e._result,n=t();n.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,n.status===void 0&&(n.status="fulfilled",n.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,n.status===void 0&&(n.status="rejected",n.reason=l))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Jm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function a1(e){var t=Ot.T,n={};n.types=t!==null?t.types:null,Ot.T=n;try{var l=e(),o=Ot.S;o!==null&&o(n,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(S_,Jm)}catch(a){Jm(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ot.T=t}}function i1(e){var t=Ot.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else a1(i1.bind(null,e))}var Rv={map:Oc,forEach:function(e,t,n){Oc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Oc(e,function(){t++}),t},toArray:function(e){return Oc(e,function(t){return t})||[]},only:function(e){if(!T_(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ne.Activity=Sv;Ne.Children=Rv;Ne.Component=Mi;Ne.Fragment=mv;Ne.Profiler=yv;Ne.PureComponent=C_;Ne.StrictMode=gv;Ne.Suspense=xv;Ne.ViewTransition=kv;Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ot;Ne.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ot.H.useMemoCache(e)}};Ne.addTransitionType=i1;Ne.cache=function(e){return function(){return e.apply(null,arguments)}};Ne.cacheSignal=function(){return null};Ne.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=t1({},e.props),o=e.key;if(t!=null)for(a in t.key!==void 0&&(o=""+t.key),t)!o1.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(l[a]=t[a]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var i=Array(a),r=0;r<a;r++)i[r]=arguments[r+2];l.children=i}return E_(e.type,o,l)};Ne.createContext=function(e){return e={$$typeof:bv,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:pv,_context:e},e};Ne.createElement=function(e,t,n){var l,o={},a=null;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)o1.call(t,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(o[l]=t[l]);var i=arguments.length-2;if(i===1)o.children=n;else if(1<i){for(var r=Array(i),s=0;s<i;s++)r[s]=arguments[s+2];o.children=r}if(e&&e.defaultProps)for(l in i=e.defaultProps,i)o[l]===void 0&&(o[l]=i[l]);return E_(e,a,o)};Ne.createRef=function(){return{current:null}};Ne.forwardRef=function(e){return{$$typeof:vv,render:e}};Ne.isValidElement=T_;Ne.lazy=function(e){return{$$typeof:Pm,_payload:{_status:-1,_result:e},_init:Nv}};Ne.memo=function(e,t){return{$$typeof:wv,type:e,compare:t===void 0?null:t}};Ne.startTransition=a1;Ne.unstable_useCacheRefresh=function(){return Ot.H.useCacheRefresh()};Ne.use=function(e){return Ot.H.use(e)};Ne.useActionState=function(e,t,n){return Ot.H.useActionState(e,t,n)};Ne.useCallback=function(e,t){return Ot.H.useCallback(e,t)};Ne.useContext=function(e){return Ot.H.useContext(e)};Ne.useDebugValue=function(){};Ne.useDeferredValue=function(e,t){return Ot.H.useDeferredValue(e,t)};Ne.useEffect=function(e,t){return Ot.H.useEffect(e,t)};Ne.useEffectEvent=function(e){return Ot.H.useEffectEvent(e)};Ne.useId=function(){return Ot.H.useId()};Ne.useImperativeHandle=function(e,t,n){return Ot.H.useImperativeHandle(e,t,n)};Ne.useInsertionEffect=function(e,t){return Ot.H.useInsertionEffect(e,t)};Ne.useLayoutEffect=function(e,t){return Ot.H.useLayoutEffect(e,t)};Ne.useMemo=function(e,t){return Ot.H.useMemo(e,t)};Ne.useOptimistic=function(e,t){return Ot.H.useOptimistic(e,t)};Ne.useReducer=function(e,t,n){return Ot.H.useReducer(e,t,n)};Ne.useRef=function(e){return Ot.H.useRef(e)};Ne.useState=function(e){return Ot.H.useState(e)};Ne.useSyncExternalStore=function(e,t,n){return Ot.H.useSyncExternalStore(e,t,n)};Ne.useTransition=function(){return Ot.H.useTransition()};Ne.version="19.3.1"});var Yt=Fl((R7,s1)=>{"use strict";s1.exports=r1()});var p1=Fl(jt=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function D_(e,t){var n=e.length;e.push(t);e:for(;0<n;){var l=n-1>>>1,o=e[l];if(0<Lc(o,t))e[l]=t,e[n]=o,n=l;else break e}}function Zl(e){return e.length===0?null:e[0]}function Hc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var l=0,o=e.length,a=o>>>1;l<a;){var i=2*(l+1)-1,r=e[i],s=i+1,d=e[s];if(0>Lc(r,n))s<o&&0>Lc(d,r)?(e[l]=d,e[s]=n,l=s):(e[l]=r,e[i]=n,l=i);else if(s<o&&0>Lc(d,n))e[l]=d,e[s]=n,l=s;else break e}}return t}function Lc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}jt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(c1=performance,jt.unstable_now=function(){return c1.now()}):(N_=Date,u1=N_.now(),jt.unstable_now=function(){return N_.now()-u1});var c1,N_,u1,So=[],qo=[],Av=1,yl=null,Tn=3,z_=!1,Vr=!1,Wr=!1,O_=!1,f1=typeof setTimeout=="function"?setTimeout:null,h1=typeof clearTimeout=="function"?clearTimeout:null,d1=typeof setImmediate<"u"?setImmediate:null;function Bc(e){for(var t=Zl(qo);t!==null;){if(t.callback===null)Hc(qo);else if(t.startTime<=e)Hc(qo),t.sortIndex=t.expirationTime,D_(So,t);else break;t=Zl(qo)}}function L_(e){if(Wr=!1,Bc(e),!Vr)if(Zl(So)!==null)Vr=!0,Ti||(Ti=!0,Ei());else{var t=Zl(qo);t!==null&&B_(L_,t.startTime-e)}}var Ti=!1,Fr=-1,m1=5,g1=-1;function y1(){return O_?!0:!(jt.unstable_now()-g1<m1)}function R_(){if(O_=!1,Ti){var e=jt.unstable_now();g1=e;var t=!0;try{e:{Vr=!1,Wr&&(Wr=!1,h1(Fr),Fr=-1),z_=!0;var n=Tn;try{t:{for(Bc(e),yl=Zl(So);yl!==null&&!(yl.expirationTime>e&&y1());){var l=yl.callback;if(typeof l=="function"){yl.callback=null,Tn=yl.priorityLevel;var o=l(yl.expirationTime<=e);if(e=jt.unstable_now(),typeof o=="function"){yl.callback=o,Bc(e),t=!0;break t}yl===Zl(So)&&Hc(So),Bc(e)}else Hc(So);yl=Zl(So)}if(yl!==null)t=!0;else{var a=Zl(qo);a!==null&&B_(L_,a.startTime-e),t=!1}}break e}finally{yl=null,Tn=n,z_=!1}t=void 0}}finally{t?Ei():Ti=!1}}}var Ei;typeof d1=="function"?Ei=function(){d1(R_)}:typeof MessageChannel<"u"?(A_=new MessageChannel,_1=A_.port2,A_.port1.onmessage=R_,Ei=function(){_1.postMessage(null)}):Ei=function(){f1(R_,0)};var A_,_1;function B_(e,t){Fr=f1(function(){e(jt.unstable_now())},t)}jt.unstable_IdlePriority=5;jt.unstable_ImmediatePriority=1;jt.unstable_LowPriority=4;jt.unstable_NormalPriority=3;jt.unstable_Profiling=null;jt.unstable_UserBlockingPriority=2;jt.unstable_cancelCallback=function(e){e.callback=null};jt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):m1=0<e?Math.floor(1e3/e):5};jt.unstable_getCurrentPriorityLevel=function(){return Tn};jt.unstable_next=function(e){switch(Tn){case 1:case 2:case 3:var t=3;break;default:t=Tn}var n=Tn;Tn=t;try{return e()}finally{Tn=n}};jt.unstable_requestPaint=function(){O_=!0};jt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Tn;Tn=e;try{return t()}finally{Tn=n}};jt.unstable_scheduleCallback=function(e,t,n){var l=jt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?l+n:l):n=l,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Av++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>l?(e.sortIndex=n,D_(qo,e),Zl(So)===null&&e===Zl(qo)&&(Wr?(h1(Fr),Fr=-1):Wr=!0,B_(L_,n-l))):(e.sortIndex=o,D_(So,e),Vr||z_||(Vr=!0,Ti||(Ti=!0,Ei()))),e};jt.unstable_shouldYield=y1;jt.unstable_wrapCallback=function(e){var t=Tn;return function(){var n=Tn;Tn=t;try{return e.apply(this,arguments)}finally{Tn=n}}}});var v1=Fl((D7,b1)=>{"use strict";b1.exports=p1()});var S1=Fl(Nn=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dv=Yt();function w1(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qo(){}var zn={d:{f:Qo,r:function(){throw Error(w1(522))},D:Qo,C:Qo,L:Qo,m:Qo,X:Qo,S:Qo,M:Qo},p:0,findDOMNode:null},zv=Symbol.for("react.portal"),Ov=Symbol.for("react.recoverable"),x1=Symbol.for("react.optimistic_key");function Lv(e,t,n){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zv,key:l==null?null:l===x1?x1:""+l,children:e,containerInfo:t,implementation:n}}var Zr=Dv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $c(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zn;Nn.browser=function(e){return{$$typeof:Ov,_reason:e}};Nn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(w1(299));return Lv(e,t,null,n)};Nn.flushSync=function(e){var t=Zr.T,n=zn.p;try{if(Zr.T=null,zn.p=2,e)return e()}finally{Zr.T=t,zn.p=n,zn.d.f()}};Nn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,zn.d.C(e,t))};Nn.prefetchDNS=function(e){typeof e=="string"&&zn.d.D(e)};Nn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,l=$c(n,t.crossOrigin),o=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?zn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:l,integrity:o,fetchPriority:a}):n==="script"&&zn.d.X(e,{crossOrigin:l,integrity:o,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Nn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=$c(t.as,t.crossOrigin);zn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&zn.d.M(e)};Nn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,l=$c(n,t.crossOrigin);zn.d.L(e,n,{crossOrigin:l,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Nn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=$c(t.as,t.crossOrigin);zn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else zn.d.m(e)};Nn.requestFormReset=function(e){zn.d.r(e)};Nn.unstable_batchedUpdates=function(e,t){return e(t)};Nn.useFormState=function(e,t,n){return Zr.H.useFormState(e,t,n)};Nn.useFormStatus=function(){return Zr.H.useHostTransitionStatus()};Nn.version="19.3.1"});var Kr=Fl((O7,C1)=>{"use strict";function k1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(k1)}catch(e){console.error(e)}}k1(),C1.exports=S1()});var d2=Fl(bd=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var an=v1(),uy=Yt(),Bv=Kr();function H(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function dy(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function $s(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function _y(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fy(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M1(e){if($s(e)!==e)throw Error(H(188))}function Hv(e){var t=e.alternate;if(!t){if(t=$s(e),t===null)throw Error(H(188));return t!==e?null:e}for(var n=e,l=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(l=o.return,l!==null){n=l;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return M1(o),e;if(a===l)return M1(o),t;a=a.sibling}throw Error(H(188))}if(n.return!==l.return)n=o,l=a;else{for(var i=!1,r=o.child;r;){if(r===n){i=!0,n=o,l=a;break}if(r===l){i=!0,l=o,n=a;break}r=r.sibling}if(!i){for(r=a.child;r;){if(r===n){i=!0,n=a,l=o;break}if(r===l){i=!0,l=a,n=o;break}r=r.sibling}if(!i)throw Error(H(189))}}if(n.alternate!==l)throw Error(H(190))}if(n.tag!==3)throw Error(H(188));return n.stateNode.current===n?e:t}function hy(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=hy(e),t!==null)return t;e=e.sibling}return null}function Vn(e,t,n,l,o,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,o,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Vn(e.child,t,n,l,o,a))return!0;e=e.sibling}return!1}function ai(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E1(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function my(e){var t=[null,null],n=ai(e);return n===null||gy(t,e,n.child,{foundSelf:!1}),t}function gy(e,t,n,l){for(;n!==null;){if(n===t)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&gy(e,t,n.child,l))return!0;n=n.sibling}return!1}function on(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(H(559))}}var Li=null,mf=null;function $v(e,t,n){return e===n?!0:e===t?(Li=e,!0):!1}function Uv(e,t,n){return e===n?(mf=e,!1):e===t?(mf!==null&&(Li=e),!0):!1}function T1(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function gf(e,t,n){for(var l=0,o=e;o;o=n(o))l++;o=0;for(var a=t;a;a=n(a))o++;for(;0<l-o;)e=n(e),l--;for(;0<o-l;)t=n(t),o--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Rt=Object.assign,Yv=Symbol.for("react.element"),Uc=Symbol.for("react.transitional.element"),os=Symbol.for("react.portal"),Bi=Symbol.for("react.fragment"),yy=Symbol.for("react.strict_mode"),yf=Symbol.for("react.profiler"),py=Symbol.for("react.consumer"),no=Symbol.for("react.context"),M0=Symbol.for("react.forward_ref"),pf=Symbol.for("react.suspense"),bf=Symbol.for("react.suspense_list"),E0=Symbol.for("react.memo"),Fo=Symbol.for("react.lazy"),vf=Symbol.for("react.activity"),jv=Symbol.for("react.legacy_hidden"),Iv=Symbol.for("react.memo_cache_sentinel"),xf=Symbol.for("react.view_transition"),Xv=Symbol.for("react.recoverable"),N1=Symbol.iterator;function Jr(e){return e===null||typeof e!="object"?null:(e=N1&&e[N1]||e["@@iterator"],typeof e=="function"?e:null)}var qv=Symbol.for("react.client.reference");function wf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===qv?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Bi:return"Fragment";case yf:return"Profiler";case yy:return"StrictMode";case pf:return"Suspense";case bf:return"SuspenseList";case vf:return"Activity";case xf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case os:return"Portal";case no:return e.displayName||"Context";case py:return(e._context.displayName||"Context")+".Consumer";case M0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case E0:return t=e.displayName||null,t!==null?t:wf(e.type)||"Memo";case Fo:t=e._payload,e=e._init;try{return wf(e(t))}catch{}}return null}var as=Array.isArray,ve=uy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ht=Bv.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ga={pending:!1,data:null,method:null,action:null},Sf=[],Hi=-1;function co(e){return{current:e}}function pn(e){0>Hi||(e.current=Sf[Hi],Sf[Hi]=null,Hi--)}function Ht(e,t){Hi++,Sf[Hi]=e.current,e.current=t}var io=co(null),ws=co(null),oa=co(null),Cu=co(null);function Mu(e,t){switch(Ht(oa,t),Ht(ws,e),Ht(io,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Xg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Xg(t),e=Y5(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pn(io),Ht(io,e)}function lr(){pn(io),pn(ws),pn(oa)}function kf(e){var t=e.memoizedState;t!==null&&(fr._currentValue=t.memoizedState,Ht(Cu,e)),t=io.current;var n=Y5(t,e.type);t!==n&&(Ht(ws,e),Ht(io,n))}function Eu(e){ws.current===e&&(pn(io),pn(ws)),Cu.current===e&&(pn(Cu),fr._currentValue=Ga)}var H_,R1;function Vo(e){if(H_===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);H_=t&&t[1]||"",R1=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+H_+e+R1}var $_=!1;function U_(e,t){if(!e||$_)return"";$_=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(w){var _=w}Reflect.construct(e,[],h)}else{try{h.call()}catch(w){_=w}h=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new e}finally{h&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(w){_=w}(h=e())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(w){if(w&&_&&typeof w.stack=="string")return[w.stack,_.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=l.DetermineComponentFrameRoot(),i=a[0],r=a[1];if(i&&r){var s=i.split(`
`),d=r.split(`
`);for(o=l=0;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;for(;o<d.length&&!d[o].includes("DetermineComponentFrameRoot");)o++;if(l===s.length||o===d.length)for(l=s.length-1,o=d.length-1;1<=l&&0<=o&&s[l]!==d[o];)o--;for(;1<=l&&0<=o;l--,o--)if(s[l]!==d[o]){if(l!==1||o!==1)do if(l--,o--,0>o||s[l]!==d[o]){var f=`
`+s[l].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=l&&0<=o);break}}}finally{$_=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Vo(n):""}function Qv(e,t){switch(e.tag){case 26:case 27:case 5:return Vo(e.type);case 16:return Vo("Lazy");case 13:return e.child!==t&&t!==null?Vo("Suspense Fallback"):Vo("Suspense");case 19:return Vo("SuspenseList");case 0:case 15:return U_(e.type,!1);case 11:return U_(e.type.render,!1);case 1:return U_(e.type,!0);case 31:return Vo("Activity");case 30:return Vo("ViewTransition");default:return""}}function A1(e){try{var t="",n=null;do t+=Qv(e,n),n=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Cf=Object.prototype.hasOwnProperty,T0=an.unstable_scheduleCallback,Y_=an.unstable_cancelCallback,Gv=an.unstable_shouldYield,Vv=an.unstable_requestPaint,nl=an.unstable_now,Wv=an.unstable_getCurrentPriorityLevel,by=an.unstable_ImmediatePriority,vy=an.unstable_UserBlockingPriority,Tu=an.unstable_NormalPriority,Fv=an.unstable_LowPriority,xy=an.unstable_IdlePriority,Zv=an.log,Kv=an.unstable_setDisableYieldValue,Us=null,ll=null;function Jo(e){if(typeof Zv=="function"&&Kv(e),ll&&typeof ll.setStrictMode=="function")try{ll.setStrictMode(Us,e)}catch{}}var ol=Math.clz32?Math.clz32:ex,Jv=Math.log,Pv=Math.LN2;function ex(e){return e>>>=0,e===0?32:31-(Jv(e)/Pv|0)|0}var Yc=256,jc=262144,Ic=4194304;function ja(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ed(e,t,n){var l=e.pendingLanes;if(l===0)return 0;var o=0,a=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var r=l&134217727;return r!==0?(l=r&~a,l!==0?o=ja(l):(i&=r,i!==0?o=ja(i):n||(n=r&~e,n!==0&&(o=ja(n))))):(r=l&~a,r!==0?o=ja(r):i!==0?o=ja(i):n||(n=l&~e,n!==0&&(o=ja(n)))),o===0?0:t!==0&&t!==o&&(t&a)===0&&(a=o&-o,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:o}function Ys(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function wy(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-ol(n),o=1<<l;t|=e[l],n&=~o}return t}function tx(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sy(){var e=Ic;return Ic<<=1,(Ic&62914560)===0&&(Ic=4194304),e}function j_(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function js(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function nx(e,t,n,l,o,a){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var r=e.entanglements,s=e.expirationTimes,d=e.hiddenUpdates;for(n=i&~n;0<n;){var f=31-ol(n),h=1<<f;r[f]=0,s[f]=-1;var _=d[f];if(_!==null)for(d[f]=null,f=0;f<_.length;f++){var p=_[f];p!==null&&(p.lane&=-536870913)}n&=~h}l!==0&&ky(e,l,0),a!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=a&~(i&~t))}function ky(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-ol(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function Cy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var l=31-ol(n),o=1<<l;o&t|e[l]&t&&(e[l]|=t),n&=~o}}function My(e,t){var n=t&-t;return n=(n&42)!==0?1:N0(n),(n&(e.suspendedLanes|t))!==0?0:n}function N0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function R0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ey(){var e=ht.p;return e!==0?e:(e=window.event,e===void 0?32:s2(e.type))}function D1(e,t){var n=ht.p;try{return ht.p=e,t()}finally{ht.p=n}}var Bo=Math.random().toString(36).slice(2),gn="__reactFiber$"+Bo,Wn="__reactProps$"+Bo,gr="__reactContainer$"+Bo,z1="__reactEvents$"+Bo,lx="__reactListeners$"+Bo,ox="__reactHandles$"+Bo,O1="__reactResources$"+Bo,Is="__reactMarker$"+Bo,Nu="__reactLoad$"+Bo;function td(e){delete e[gn],delete e[Wn],delete e[lx],delete e[ox]}function qa(e){var t;if(t=e[gn])return t;for(var n=e.parentNode;n;){if(t=n[gr]||n[gn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Kg(e);e!==null;){if(n=e[gn])return n;e=Kg(e)}return t}e=n,n=e.parentNode}return null}function yr(e){if(e=e[gn]||e[gr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function is(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(H(33))}function Vi(e){var t=e[O1];return t||(t=e[O1]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function cn(e){e[Is]=!0}function Ty(e){e[Nu]=void 0}var Ny=new Set,Ry={};function ii(e,t){or(e,t),or(e+"Capture",t)}function or(e,t){for(Ry[e]=t,e=0;e<t.length;e++)Ny.add(t[e])}var ax=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),L1={},B1={};function ix(e){return Cf.call(B1,e)?!0:Cf.call(L1,e)?!1:ax.test(e)?B1[e]=!0:(L1[e]=!0,!1)}var st=!1;function H1(){var e=st;return st=!1,e}function iu(e,t,n){if(ix(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Xc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function ko(e,t,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,l)}}function Jn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ay(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function rx(e,t,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,a=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){n=""+i,a.call(this,i)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Mf(e){if(!e._valueTracker){var t=Ay(e)?"checked":"value";e._valueTracker=rx(e,t,""+e[t])}}function Dy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),l="";return e&&(l=Ay(e)?e.checked?"true":"false":e.value),e=l,e!==n?(t.setValue(e),!0):!1}var sx=/[\n"\\]/g;function wl(e){return e.replace(sx,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ef(e,t,n,l,o,a,i,r){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Jn(t)):e.value!==""+Jn(t)&&(e.value=""+Jn(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?I_(e,Jn(e.value)):I_(e,Jn(t)):n!=null?I_(e,Jn(n)):l!=null&&e.removeAttribute("value"),o==null&&a!=null&&(e.defaultChecked=!!a),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.name=""+Jn(r):e.removeAttribute("name")}function zy(e,t,n,l,o,a,i,r){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Mf(e);return}n=n!=null?""+Jn(n):"",t=t!=null?""+Jn(t):n,r||t===e.value||(e.value=t),e.defaultValue=t}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=r?e.checked:!!l,e.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Mf(e)}function I_(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Wi(e,t,n,l){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&l&&(e[n].defaultSelected=!0)}else{for(n=""+Jn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,l&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Oy(e,t,n){if(t!=null&&(t=""+Jn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Jn(n):""}function Ly(e,t,n,l){if(t==null){if(l!=null){if(n!=null)throw Error(H(92));if(as(l)){if(1<l.length)throw Error(H(93));l=l[0]}n=l}n==null&&(n=""),t=n}n=Jn(t),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),Mf(e)}function ar(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var cx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $1(e,t,n){var l=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,n):typeof n!="number"||n===0||cx.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function By(e,t,n){if(t!=null&&typeof t!="object")throw Error(H(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",st=!0);for(var o in t)l=t[o],t.hasOwnProperty(o)&&n[o]!==l&&($1(e,o,l),st=!0)}else for(var a in t)t.hasOwnProperty(a)&&$1(e,a,t[a])}function A0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ux=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ru(e){return dx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function lo(){}var Tf=null;function D0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $i=null,Fi=null;function U1(e){var t=yr(e);if(t&&(e=t.stateNode)){var n=e[Wn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ef(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+wl(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var l=n[t];if(l!==e&&l.form===e.form){var o=l[Wn]||null;if(!o)throw Error(H(90));Ef(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<n.length;t++)l=n[t],l.form===e.form&&Dy(l)}break e;case"textarea":Oy(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Wi(e,!!n.multiple,t,!1)}}}var X_=!1;function Hy(e,t,n){if(X_)return e(t,n);X_=!0;try{var l=e(t);return l}finally{if(X_=!1,($i!==null||Fi!==null)&&(md(),$i&&(t=$i,e=Fi,Fi=$i=null,U1(t),e)))for(t=0;t<e.length;t++)U1(e[t])}}function Ss(e,t){var n=e.stateNode;if(n===null)return null;var l=n[Wn]||null;if(l===null)return null;n=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(H(231,t,typeof n));return n}var Ro=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Nf=!1;if(Ro)try{Ni={},Object.defineProperty(Ni,"passive",{get:function(){Nf=!0}}),window.addEventListener("test",Ni,Ni),window.removeEventListener("test",Ni,Ni)}catch{Nf=!1}var Ni,Po=null,z0=null,su=null;function $y(){if(su)return su;var e,t=z0,n=t.length,l,o="value"in Po?Po.value:Po.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(l=1;l<=i&&t[n-l]===o[a-l];l++);return su=o.slice(e,1<l?1-l:void 0)}function cu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function qc(){return!0}function Y1(){return!1}function Hn(e){function t(n,l,o,a,i){this._reactName=n,this._targetInst=o,this.type=l,this.nativeEvent=a,this.target=i,this.currentTarget=null;for(var r in e)e.hasOwnProperty(r)&&(n=e[r],this[r]=n?n(a):a[r]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?qc:Y1,this.isPropagationStopped=Y1,this}return Rt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=qc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=qc)},persist:function(){},isPersistent:qc}),t}var ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nd=Hn(ba),Xs=Rt({},ba,{view:0,detail:0}),_x=Hn(Xs),q_,Q_,Pr,ld=Rt({},Xs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:O0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pr&&(Pr&&e.type==="mousemove"?(q_=e.screenX-Pr.screenX,Q_=e.screenY-Pr.screenY):Q_=q_=0,Pr=e),q_)},movementY:function(e){return"movementY"in e?e.movementY:Q_}}),j1=Hn(ld),fx=Rt({},ld,{dataTransfer:0}),hx=Hn(fx),mx=Rt({},Xs,{relatedTarget:0}),G_=Hn(mx),gx=Rt({},ba,{animationName:0,elapsedTime:0,pseudoElement:0}),yx=Hn(gx),px=Rt({},ba,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bx=Hn(px),vx=Rt({},ba,{data:0}),I1=Hn(vx),xx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kx(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Sx[e])?!!t[e]:!1}function O0(){return kx}var Cx=Rt({},Xs,{key:function(e){if(e.key){var t=xx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=cu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:O0,charCode:function(e){return e.type==="keypress"?cu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?cu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Mx=Hn(Cx),Ex=Rt({},ld,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),X1=Hn(Ex),Tx=Rt({},ba,{submitter:0}),Nx=Hn(Tx),Rx=Rt({},Xs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:O0}),Ax=Hn(Rx),Dx=Rt({},ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),zx=Hn(Dx),Ox=Rt({},ld,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lx=Hn(Ox),Bx=Rt({},ba,{newState:0,oldState:0,source:0}),Hx=Hn(Bx),$x=[9,13,27,32],L0=Ro&&"CompositionEvent"in window,cs=null;Ro&&"documentMode"in document&&(cs=document.documentMode);var Ux=Ro&&"TextEvent"in window&&!cs,Uy=Ro&&(!L0||cs&&8<cs&&11>=cs),q1=" ",Q1=!1;function Yy(e,t){switch(e){case"keyup":return $x.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ui=!1;function Yx(e,t){switch(e){case"compositionend":return jy(t);case"keypress":return t.which!==32?null:(Q1=!0,q1);case"textInput":return e=t.data,e===q1&&Q1?null:e;default:return null}}function jx(e,t){if(Ui)return e==="compositionend"||!L0&&Yy(e,t)?(e=$y(),su=z0=Po=null,Ui=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uy&&t.locale!=="ko"?null:t.data;default:return null}}var Ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G1(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ix[e.type]:t==="textarea"}function Iy(e,t,n,l){$i?Fi?Fi.push(l):Fi=[l]:$i=l,t=Ku(t,"onChange"),0<t.length&&(n=new nd("onChange","change",null,n,l),e.push({event:n,listeners:t}))}var us=null,ks=null;function Xx(e){H5(e,0)}function od(e){var t=is(e);if(Dy(t))return e}function V1(e,t){if(e==="change")return t}var Xy=!1;Ro&&(Ro?(Gc="oninput"in document,Gc||(V_=document.createElement("div"),V_.setAttribute("oninput","return;"),Gc=typeof V_.oninput=="function"),Qc=Gc):Qc=!1,Xy=Qc&&(!document.documentMode||9<document.documentMode));var Qc,Gc,V_;function W1(){us&&(us.detachEvent("onpropertychange",qy),ks=us=null)}function qy(e){if(e.propertyName==="value"&&od(ks)){var t=[];Iy(t,ks,e,D0(e)),Hy(Xx,t)}}function qx(e,t,n){e==="focusin"?(W1(),us=t,ks=n,us.attachEvent("onpropertychange",qy)):e==="focusout"&&W1()}function Qx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return od(ks)}function Gx(e,t){if(e==="click")return od(t)}function Vx(e,t){if(e==="input"||e==="change")return od(t)}function Wx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var il=typeof Object.is=="function"?Object.is:Wx;function Cs(e,t){if(il(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),l=Object.keys(t);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var o=n[l];if(!Cf.call(t,o)||!il(e[o],t[o]))return!1}return!0}function Rf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function F1(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Z1(e,t){var n=F1(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=t&&l>=t)return{node:n,offset:t-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=F1(n)}}function Qy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Rf(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rf(e.document)}return t}function B0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Fx=Ro&&"documentMode"in document&&11>=document.documentMode,Yi=null,Af=null,ds=null,Df=!1;function K1(e,t,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Df||Yi==null||Yi!==Rf(l)||(l=Yi,"selectionStart"in l&&B0(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ds&&Cs(ds,l)||(ds=l,l=Ku(Af,"onSelect"),0<l.length&&(t=new nd("onSelect","select",null,t,n),e.push({event:t,listeners:l}),t.target=Yi)))}function Ua(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ji={animationend:Ua("Animation","AnimationEnd"),animationiteration:Ua("Animation","AnimationIteration"),animationstart:Ua("Animation","AnimationStart"),transitionrun:Ua("Transition","TransitionRun"),transitionstart:Ua("Transition","TransitionStart"),transitioncancel:Ua("Transition","TransitionCancel"),transitionend:Ua("Transition","TransitionEnd")},W_={},Vy={};Ro&&(Vy=document.createElement("div").style,"AnimationEvent"in window||(delete ji.animationend.animation,delete ji.animationiteration.animation,delete ji.animationstart.animation),"TransitionEvent"in window||delete ji.transitionend.transition);function ri(e){if(W_[e])return W_[e];if(!ji[e])return e;var t=ji[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Vy)return W_[e]=t[n];return e}var Wy=ri("animationend"),Fy=ri("animationiteration"),Zy=ri("animationstart"),Zx=ri("transitionrun"),Kx=ri("transitionstart"),Jx=ri("transitioncancel"),Ky=ri("transitionend"),Jy=new Map,zf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zf.push("scrollEnd");function Yl(e,t){Jy.set(e,t),ii(t,[e])}var Px=0;function Ao(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ul.identifierPrefix;var n=Px++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function J1(e){if(e==null||typeof e=="string")return e;var t=null,n=nr;if(n!==null)for(var l=0;l<n.length;l++){var o=e[n[l]];if(o!=null){if(o==="none")return"none";t=t==null?o:t+(" "+o)}}return t??e.default}function Ho(e,t){return e=J1(e),t=J1(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ru=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bl=[],Ii=0,H0=0;function ad(){for(var e=Ii,t=H0=Ii=0;t<e;){var n=bl[t];bl[t++]=null;var l=bl[t];bl[t++]=null;var o=bl[t];bl[t++]=null;var a=bl[t];if(bl[t++]=null,l!==null&&o!==null){var i=l.pending;i===null?o.next=o:(o.next=i.next,i.next=o),l.pending=o}a!==0&&Py(n,o,a)}}function id(e,t,n,l){bl[Ii++]=e,bl[Ii++]=t,bl[Ii++]=n,bl[Ii++]=l,H0|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function $0(e,t,n,l){return id(e,t,n,l),Au(e)}function si(e,t){return id(e,null,null,t),Au(e)}function Py(e,t,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var o=!1,a=e.return;a!==null;)a.childLanes|=n,l=a.alternate,l!==null&&(l.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(o=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,o&&t!==null&&(o=31-ol(n),e=a.hiddenUpdates,l=e[o],l===null?e[o]=[t]:l.push(t),t.lane=n|536870912),a):null}function Au(e){if(50<xs)throw xs=0,bu=null,Error(H(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Xi={};function ew(e,t,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,t,n,l){return new ew(e,t,n,l)}function U0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function To(e,t){var n=e.alternate;return n===null?(n=Qn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ep(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uu(e,t,n,l,o,a){var i=0;if(l=e,typeof l=="function")U0(l)&&(i=1);else if(typeof l=="string")i=M4(e,n,io.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case vf:return e=Qn(31,n,t,o),e.elementType=vf,e.lanes=a,e;case Bi:return Va(n.children,o,a,t);case yy:i=8,o|=24;break;case yf:return e=Qn(12,n,t,o|2),e.elementType=yf,e.lanes=a,e;case pf:return e=Qn(13,n,t,o),e.elementType=pf,e.lanes=a,e;case bf:return e=Qn(19,n,t,o),e.elementType=bf,e.lanes=a,e;case jv:case xf:return e=o|32,e=Qn(30,n,t,e),e.elementType=xf,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case no:i=10;break e;case py:i=9;break e;case M0:i=11;break e;case E0:i=14;break e;case Fo:i=16,l=null;break e}i=29,n=Error(H(130,e===null?"null":typeof e,"")),l=null}return t=Qn(i,n,t,o),t.elementType=e,t.type=l,t.lanes=a,t}function Va(e,t,n,l){return e=Qn(7,e,l,t),e.lanes=n,e}function F_(e,t,n){return e=Qn(6,e,null,t),e.lanes=n,e}function tp(e){var t=Qn(18,null,null,0);return t.stateNode=e,t}function Z_(e,t,n){return t=Qn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var P1=new WeakMap;function Sl(e,t){if(typeof e=="object"&&e!==null){var n=P1.get(e);return n!==void 0?n:(t={value:e,source:t,stack:A1(t)},P1.set(e,t),t)}return{value:e,source:t,stack:A1(t)}}var qi=[],Qi=0,Du=null,Ms=0,vl=[],xl=0,ha=null,oo=1,ao="";function Mo(e,t){qi[Qi++]=Ms,qi[Qi++]=Du,Du=e,Ms=t}function np(e,t,n){vl[xl++]=oo,vl[xl++]=ao,vl[xl++]=ha,ha=e;var l=oo;e=ao;var o=32-ol(l)-1;l&=~(1<<o),n+=1;var a=32-ol(t)+o;if(30<a){var i=o-o%5;a=(l&(1<<i)-1).toString(32),l>>=i,o-=i,oo=1<<32-ol(t)+o|n<<o|l,ao=a+e}else oo=1<<a|n<<o|l,ao=e}function rd(e){e.return!==null&&(Mo(e,1),np(e,1,0))}function Y0(e){for(;e===Du;)Du=qi[--Qi],qi[Qi]=null,Ms=qi[--Qi],qi[Qi]=null;for(;e===ha;)ha=vl[--xl],vl[xl]=null,ao=vl[--xl],vl[xl]=null,oo=vl[--xl],vl[xl]=null}function lp(e,t){vl[xl++]=oo,vl[xl++]=ao,vl[xl++]=ha,oo=t.id,ao=t.overflow,ha=e}var un=null,Bt=null,Ye=!1,aa=null,kl=!1,Of=Error(H(519));function ma(e){var t=Error(H(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Es(Sl(t,e)),Of}function eg(e){var t=e.stateNode,n=e.type,l=e.memoizedProps;switch(t[gn]=e,t[Wn]=l,n){case"dialog":Ge("cancel",t),Ge("close",t);break;case"iframe":case"object":case"embed":Ge("load",t);break;case"video":case"audio":for(n=0;n<As.length;n++)Ge(As[n],t);break;case"source":Ge("error",t);break;case"img":case"image":case"link":Ge("error",t),Ge("load",t);break;case"details":Ge("toggle",t);break;case"input":Ge("invalid",t),zy(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ge("invalid",t);break;case"textarea":Ge("invalid",t),Ly(t,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||l.suppressHydrationWarning===!0||U5(t.textContent,n)?(l.popover!=null&&(Ge("beforetoggle",t),Ge("toggle",t)),l.onScroll!=null&&Ge("scroll",t),l.onScrollEnd!=null&&Ge("scrollend",t),l.onClick!=null&&(t.onclick=lo),t=!0):t=!1,t||ma(e,!0)}function zu(e){for(un=e.return;un;)switch(un.tag){case 5:case 31:case 13:kl=!1;return;case 27:case 3:kl=!0;return;default:un=un.return}}function Ri(e){if(e!==un)return!1;if(!Ye)return zu(e),Ye=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||p0(e.type,e.memoizedProps)),n=!n),n&&Bt&&ma(e),zu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(H(317));Bt=Zg(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(H(317));Bt=Zg(e)}else t===27?(t=Bt,va(e.type)?(e=w0,w0=null,Bt=e):Bt=t):Bt=un?Cl(e.stateNode.nextSibling):null;return!0}function Ka(){Bt=un=null,Ye=!1}function K_(){var e=aa;return e!==null&&(Xn===null?Xn=e:Xn.push.apply(Xn,e),aa=null),e}function Es(e){aa===null?aa=[e]:aa.push(e)}var Lf=co(null),ci=null,Eo=null;function ea(e,t,n){Ht(Lf,t._currentValue),t._currentValue=n}function No(e){e._currentValue=Lf.current,pn(Lf)}function du(e,t,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===n)break;e=e.return}}function Bf(e,t,n,l){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){var i=o.child;a=a.firstContext;e:for(;a!==null;){var r=a;a=o;for(var s=0;s<t.length;s++)if(r.context===t[s]){a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),du(a.return,n,e),l||(i=null);break e}a=r.next}}else if(o.tag===18){if(i=o.return,i===null)throw Error(H(341));i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),du(i,n,e),i=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=n,i=o.alternate,i!==null&&(i.lanes|=n),du(o.return,n,e),i=o.child,i=i!==null?i.sibling:null):i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===e){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}}function Ja(e,t,n,l){e=null;for(var o=t,a=!1;o!==null;){if(!a){if((o.flags&524288)!==0)a=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var i=o.alternate;if(i===null)throw Error(H(387));if(i=i.memoizedProps,i!==null){var r=o.type;il(o.pendingProps.value,i.value)||(e!==null?e.push(r):e=[r])}}else if(o===Cu.current){if(i=o.alternate,i===null)throw Error(H(387));i.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(fr):e=[fr])}o=o.return}return e!==null&&Bf(t,e,n,l),t.flags|=262144,e!==null}function Ou(e){for(e=e.firstContext;e!==null;){if(!il(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Pa(e){ci=e,Eo=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return op(ci,e)}function Vc(e,t){return ci===null&&Pa(e),op(e,t)}function op(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Eo===null){if(e===null)throw Error(H(308));Eo=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Eo=Eo.next=t;return n}var tw=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},nw=an.unstable_scheduleCallback,lw=an.unstable_NormalPriority,Pt={$$typeof:no,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function j0(){return{controller:new tw,data:new Map,refCount:0}}function qs(e){e.refCount--,e.refCount===0&&nw(lw,function(){e.controller.abort()})}function tg(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];n.indexOf(l)===-1&&n.push(l)}}}var rs=null;function ow(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var _s=null,Hf=0,ei=0,Zi=null;function aw(e,t){if(_s===null){var n=_s=[];Hf=0,ei=mh(),Zi={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Hf++,t.then(ng,ng),t}function ng(){if(--Hf===0&&(rs=null,_s!==null)){Zi!==null&&(Zi.status="fulfilled");var e=_s;_s=null,ei=0,Zi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function iw(e,t){var n=[],l={status:"pending",value:null,reason:null,then:function(o){n.push(o)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var o=0;o<n.length;o++)(0,n[o])(t)},function(o){for(l.status="rejected",l.reason=o,o=0;o<n.length;o++)(0,n[o])(void 0)}),l}var lg=ve.S;ve.S=function(e,t){if(w5=nl(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&aw(e,t),rs!==null)for(var n=ur;n!==null;)tg(n,rs),n=n.next;if(n=e.types,n!==null){for(var l=ur;l!==null;)tg(l,n),l=l.next;if(ei!==0){l=rs,l===null&&(l=rs=[]);for(var o=0;o<n.length;o++){var a=n[o];l.indexOf(a)===-1&&l.push(a)}}}lg!==null&&lg(e,t)};var Wa=co(null);function I0(){var e=Wa.current;return e!==null?e:Nt.pooledCache}function _u(e,t){t===null?Ht(Wa,Wa.current):Ht(Wa,t.pool)}function ap(){var e=I0();return e===null?null:{parent:Pt._currentValue,pool:e}}var pr=Error(H(460)),X0=Error(H(474)),sd=Error(H(542)),Lu={then:function(){}};function og(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ip(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(lo,lo),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ig(e),e===void 0&&!("reason"in t)?Error(H(600)):e;default:if(typeof t.status=="string")t.then(lo,lo);else{if(e=Nt,e!==null&&100<e.shellSuspendCounter)throw Error(H(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=l}},function(l){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ig(e),e}throw Fa=t,pr}}function Ia(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Fa=n,pr):n}}var Fa=null;function ag(){if(Fa===null)throw Error(H(459));var e=Fa;return Fa=null,e}function ig(e){if(e===pr||e===sd)throw Error(H(483))}var Ki=null,Ts=0;function Wc(e){var t=Ts;return Ts+=1,Ki===null&&(Ki=[]),ip(Ki,e,t)}function Go(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Fc(e,t){throw t.$$typeof===Yv?Error(H(525)):(e=Object.prototype.toString.call(t),Error(H(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rp(e){function t(y,x){if(e){var g=y.deletions;g===null?(y.deletions=[x],y.flags|=16):g.push(x)}}function n(y,x){if(!e)return null;for(;x!==null;)t(y,x),x=x.sibling;return null}function l(y){for(var x=new Map;y!==null;)y.key===null?x.set(y.index,y):x.set(y.key,y),y=y.sibling;return x}function o(y,x){return y=To(y,x),y.index=0,y.sibling=null,y}function a(y,x,g){return y.index=g,e?(g=y.alternate,g!==null?(g=g.index,g<x?(y.flags|=2,x):g):(y.flags|=134217730,x)):(y.flags|=1048576,x)}function i(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function r(y,x,g,k){return x===null||x.tag!==6?(x=F_(g,y.mode,k),x.return=y,x):(x=o(x,g),x.return=y,x)}function s(y,x,g,k){var I=g.type;return I===Bi?(y=f(y,x,g.props.children,k,g.key),Go(y,g),y):x!==null&&(x.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Fo&&Ia(I)===x.type)?(x=o(x,g.props),Go(x,g),x.return=y,x):(x=uu(g.type,g.key,g.props,null,y.mode,k),Go(x,g),x.return=y,x)}function d(y,x,g,k){return x===null||x.tag!==4||x.stateNode.containerInfo!==g.containerInfo||x.stateNode.implementation!==g.implementation?(x=Z_(g,y.mode,k),x.return=y,x):(x=o(x,g.children||[]),x.return=y,x)}function f(y,x,g,k,I){return x===null||x.tag!==7?(x=Va(g,y.mode,k,I),x.return=y,x):(x=o(x,g),x.return=y,x)}function h(y,x,g){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=F_(""+x,y.mode,g),x.return=y,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Uc:return g=uu(x.type,x.key,x.props,null,y.mode,g),Go(g,x),g.return=y,g;case os:return x=Z_(x,y.mode,g),x.return=y,x;case Fo:return x=Ia(x),h(y,x,g)}if(as(x)||Jr(x))return x=Va(x,y.mode,g,null),x.return=y,x;if(typeof x.then=="function")return h(y,Wc(x),g);if(x.$$typeof===no)return h(y,Vc(y,x),g);Fc(y,x)}return null}function _(y,x,g,k){var I=x!==null?x.key:null;if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return I!==null?null:r(y,x,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Uc:return g.key===I?s(y,x,g,k):null;case os:return g.key===I?d(y,x,g,k):null;case Fo:return g=Ia(g),_(y,x,g,k)}if(as(g)||Jr(g))return I!==null?null:f(y,x,g,k,null);if(typeof g.then=="function")return _(y,x,Wc(g),k);if(g.$$typeof===no)return _(y,x,Vc(y,g),k);Fc(y,g)}return null}function p(y,x,g,k,I){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return y=y.get(g)||null,r(x,y,""+k,I);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Uc:return y=y.get(k.key===null?g:k.key)||null,s(x,y,k,I);case os:return y=y.get(k.key===null?g:k.key)||null,d(x,y,k,I);case Fo:return k=Ia(k),p(y,x,g,k,I)}if(as(k)||Jr(k))return y=y.get(g)||null,f(x,y,k,I,null);if(typeof k.then=="function")return p(y,x,g,Wc(k),I);if(k.$$typeof===no)return p(y,x,g,Vc(x,k),I);Fc(x,k)}return null}function w(y,x,g,k){for(var I=null,K=null,R=x,V=x=0,$=null;R!==null&&V<g.length;V++){R.index>V?($=R,R=null):$=R.sibling;var Z=_(y,R,g[V],k);if(Z===null){R===null&&(R=$);break}e&&R&&Z.alternate===null&&t(y,R),x=a(Z,x,V),K===null?I=Z:K.sibling=Z,K=Z,R=$}if(V===g.length)return n(y,R),Ye&&Mo(y,V),I;if(R===null){for(;V<g.length;V++)R=h(y,g[V],k),R!==null&&(x=a(R,x,V),K===null?I=R:K.sibling=R,K=R);return Ye&&Mo(y,V),I}for(R=l(R);V<g.length;V++)$=p(R,y,V,g[V],k),$!==null&&(e&&(Z=$.alternate,Z!==null&&R.delete(Z.key===null?V:Z.key)),x=a($,x,V),K===null?I=$:K.sibling=$,K=$);return e&&R.forEach(function(re){return t(y,re)}),Ye&&Mo(y,V),I}function T(y,x,g,k){if(g==null)throw Error(H(151));for(var I=null,K=null,R=x,V=x=0,$=null,Z=g.next();R!==null&&!Z.done;V++,Z=g.next()){R.index>V?($=R,R=null):$=R.sibling;var re=_(y,R,Z.value,k);if(re===null){R===null&&(R=$);break}e&&R&&re.alternate===null&&t(y,R),x=a(re,x,V),K===null?I=re:K.sibling=re,K=re,R=$}if(Z.done)return n(y,R),Ye&&Mo(y,V),I;if(R===null){for(;!Z.done;V++,Z=g.next())Z=h(y,Z.value,k),Z!==null&&(x=a(Z,x,V),K===null?I=Z:K.sibling=Z,K=Z);return Ye&&Mo(y,V),I}for(R=l(R);!Z.done;V++,Z=g.next())Z=p(R,y,V,Z.value,k),Z!==null&&(e&&($=Z.alternate,$!==null&&R.delete($.key===null?V:$.key)),x=a(Z,x,V),K===null?I=Z:K.sibling=Z,K=Z);return e&&R.forEach(function(J){return t(y,J)}),Ye&&Mo(y,V),I}function M(y,x,g,k){if(typeof g=="object"&&g!==null&&g.type===Bi&&g.key===null&&g.props.ref===void 0&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Uc:e:{for(var I=g.key;x!==null;){if(x.key===I){if(I=g.type,I===Bi){if(x.tag===7){n(y,x.sibling),k=o(x,g.props.children),Go(k,g),k.return=y,y=k;break e}}else if(x.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===Fo&&Ia(I)===x.type){n(y,x.sibling),k=o(x,g.props),Go(k,g),k.return=y,y=k;break e}n(y,x);break}else t(y,x);x=x.sibling}g.type===Bi?(k=Va(g.props.children,y.mode,k,g.key),Go(k,g),k.return=y,y=k):(k=uu(g.type,g.key,g.props,null,y.mode,k),Go(k,g),k.return=y,y=k)}return i(y);case os:e:{for(I=g.key;x!==null;){if(x.key===I)if(x.tag===4&&x.stateNode.containerInfo===g.containerInfo&&x.stateNode.implementation===g.implementation){n(y,x.sibling),k=o(x,g.children||[]),k.return=y,y=k;break e}else{n(y,x);break}else t(y,x);x=x.sibling}k=Z_(g,y.mode,k),k.return=y,y=k}return i(y);case Fo:return g=Ia(g),M(y,x,g,k)}if(as(g))return w(y,x,g,k);if(Jr(g)){if(I=Jr(g),typeof I!="function")throw Error(H(150));return g=I.call(g),T(y,x,g,k)}if(typeof g.then=="function")return M(y,x,Wc(g),k);if(g.$$typeof===no)return M(y,x,Vc(y,g),k);Fc(y,g)}return typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint"?(g=""+g,x!==null&&x.tag===6?(n(y,x.sibling),k=o(x,g),k.return=y,y=k):(n(y,x),k=F_(g,y.mode,k),k.return=y,y=k),i(y)):n(y,x)}return function(y,x,g,k){try{Ts=0;var I=M(y,x,g,k);return Ki=null,I}catch(R){if(R===pr||R===sd)throw R;var K=Qn(29,R,null,y.mode);return K.lanes=k,K.return=y,K}}}var ti=rp(!0),sp=rp(!1),Zo=!1;function q0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $f(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ia(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ra(e,t,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(ft&2)!==0){var o=l.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),l.pending=t,t=Au(e),Py(e,null,n),t}return id(e,l,t,n),Au(e)}function fs(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Cy(e,n)}}function J_(e,t){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?o=a=i:a=a.next=i,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Uf=!1;function hs(){if(Uf){var e=Zi;if(e!==null)throw e}}function ms(e,t,n,l){Uf=!1;var o=e.updateQueue;Zo=!1;var a=o.firstBaseUpdate,i=o.lastBaseUpdate,r=o.shared.pending;if(r!==null){o.shared.pending=null;var s=r,d=s.next;s.next=null,i===null?a=d:i.next=d,i=s;var f=e.alternate;f!==null&&(f=f.updateQueue,r=f.lastBaseUpdate,r!==i&&(r===null?f.firstBaseUpdate=d:r.next=d,f.lastBaseUpdate=s))}if(a!==null){var h=o.baseState;i=0,f=d=s=null,r=a;do{var _=r.lane&-536870913,p=_!==r.lane;if(p?(Fe&_)===_:(l&_)===_){_!==0&&_===ei&&(Uf=!0),f!==null&&(f=f.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});e:{var w=e,T=r;_=t;var M=n;switch(T.tag){case 1:if(w=T.payload,typeof w=="function"){h=w.call(M,h,_);break e}h=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=T.payload,_=typeof w=="function"?w.call(M,h,_):w,_==null)break e;h=Rt({},h,_);break e;case 2:Zo=!0}}_=r.callback,_!==null&&(e.flags|=64,p&&(e.flags|=8192),p=o.callbacks,p===null?o.callbacks=[_]:p.push(_))}else p={lane:_,tag:r.tag,payload:r.payload,callback:r.callback,next:null},f===null?(d=f=p,s=h):f=f.next=p,i|=_;if(r=r.next,r===null){if(r=o.shared.pending,r===null)break;p=r,r=p.next,p.next=null,o.lastBaseUpdate=p,o.shared.pending=null}}while(!0);f===null&&(s=h),o.baseState=s,o.firstBaseUpdate=d,o.lastBaseUpdate=f,a===null&&(o.shared.lanes=0),pa|=i,e.lanes=i,e.memoizedState=h}}function cp(e,t){if(typeof e!="function")throw Error(H(191,e));e.call(t)}function up(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)cp(n[e],t)}var ga=co(null),Bu=co(0);function rg(e,t){e=Lo,Ht(Bu,e),Ht(ga,t),Lo=e|t.baseLanes}function Yf(){Ht(Bu,Lo),Ht(ga,ga.current)}function Q0(){Lo=Bu.current,pn(ga),pn(Bu)}var xn=co(null),Rn=null;function sa(e){var t=e.alternate;Ht(bn,bn.current&1),Ht(xn,e),Rn===null&&(t===null||ga.current!==null||t.memoizedState!==null)&&(Rn=e)}function jf(e){Ht(bn,bn.current),Ht(xn,e),Rn===null&&(Rn=e)}function dp(e){e.tag===22?(Ht(bn,bn.current),Ht(xn,e),Rn===null&&(Rn=e)):ca()}function ca(){Ht(bn,bn.current),Ht(xn,xn.current)}function Pn(e){pn(xn),Rn===e&&(Rn=null),pn(bn)}var bn=co(0);function Ns(e,t){Ht(xn,xn.current),Ht(bn,t)}function G0(e){pn(bn),pn(xn),Rn===e&&(Rn=null)}function Hu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||x0(n)||bh(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Do=0,Be=null,Mt=null,Jt=null,$u=!1,Ji=!1,ni=!1,Uu=0,Rs=0,Pi=null,rw=0;function Gt(){throw Error(H(321))}function V0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!il(e[n],t[n]))return!1;return!0}function W0(e,t,n,l,o,a){return Do=a,Be=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ve.H=e===null||e.memoizedState===null?Ip:Xp,ni=!1,a=n(l,o),ni=!1,Ji&&(a=fp(t,n,l,o)),_p(e),a}function _p(e){ve.H=Yu;var t=Mt!==null&&Mt.next!==null;if(Do=0,Jt=Mt=Be=null,$u=!1,Rs=0,Pi=null,t)throw Error(H(300));e===null||en||(e=e.dependencies,e!==null&&Ou(e)&&(en=!0))}function fp(e,t,n,l){Be=e;var o=0;do{if(Ji&&(Pi=null),Rs=0,Ji=!1,25<=o)throw Error(H(301));if(o+=1,Jt=Mt=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}ve.H=mw,a=t(n,l)}while(Ji);return a}function sw(){var e=ve.H,t=e.useState()[0];return t=typeof t.then=="function"?Qs(t):t,e=e.useState()[0],(Mt!==null?Mt.memoizedState:null)!==e&&(Be.flags|=1024),t}function F0(){var e=Uu!==0;return Uu=0,e}function Z0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function K0(e){if($u){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}$u=!1}Do=0,Jt=Mt=Be=null,Ji=!1,Rs=Uu=0,Pi=null}function Bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jt===null?Be.memoizedState=Jt=e:Jt=Jt.next=e,Jt}function Zt(){if(Mt===null){var e=Be.alternate;e=e!==null?e.memoizedState:null}else e=Mt.next;var t=Jt===null?Be.memoizedState:Jt.next;if(t!==null)Jt=t,Mt=e;else{if(e===null)throw Be.alternate===null?Error(H(467)):Error(H(310));Mt=e,e={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},Jt===null?Be.memoizedState=Jt=e:Jt=Jt.next=e}return Jt}function cd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qs(e){var t=Rs;return Rs+=1,Pi===null&&(Pi=[]),e=ip(Pi,e,t),t=Be,(Jt===null?t.memoizedState:Jt.next)===null&&(t=t.alternate,ve.H=t===null||t.memoizedState===null?Ip:Xp),e}function ud(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Qs(e);if(e.$$typeof===Xv)return;if(e.$$typeof===no)return yn(e)}throw Error(H(438,String(e)))}function J0(e){var t=null,n=Be.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var l=Be.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=cd(),Be.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),l=0;l<e;l++)n[l]=Iv;return t.index++,n}function zo(e,t){return typeof t=="function"?t(e):t}function fu(e){var t=Zt();return P0(t,Mt,e)}function P0(e,t,n){var l=e.queue;if(l===null)throw Error(H(311));l.lastRenderedReducer=n;var o=e.baseQueue,a=l.pending;if(a!==null){if(o!==null){var i=o.next;o.next=a.next,a.next=i}t.baseQueue=o=a,l.pending=null}if(a=e.baseState,o===null)e.memoizedState=a;else{t=o.next;var r=i=null,s=null,d=t,f=!1;do{var h=d.lane&-536870913;if(h!==d.lane?(Fe&h)===h:(Do&h)===h){var _=d.revertLane;if(_===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),h===ei&&(f=!0);else if((Do&_)===_){d=d.next,_===ei&&(f=!0);continue}else h={lane:0,revertLane:d.revertLane,gesture:null,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(r=s=h,i=a):s=s.next=h,Be.lanes|=_,pa|=_;h=d.action,ni&&n(a,h),a=d.hasEagerState?d.eagerState:n(a,h)}else _={lane:h,revertLane:d.revertLane,gesture:d.gesture,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(r=s=_,i=a):s=s.next=_,Be.lanes|=h,pa|=h;d=d.next}while(d!==null&&d!==t);if(s===null?i=a:s.next=r,!il(a,e.memoizedState)&&(en=!0,f&&(n=Zi,n!==null)))throw n;e.memoizedState=a,e.baseState=i,e.baseQueue=s,l.lastRenderedState=a}return o===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function P_(e){var t=Zt(),n=t.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=e;var l=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do a=e(a,i.action),i=i.next;while(i!==o);il(a,t.memoizedState)||(en=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,l]}function hp(e,t,n){var l=Be,o=Zt(),a=Ye;if(a){if(n===void 0)throw Error(H(407));n=n()}else n=t();var i=!il((Mt||o).memoizedState,n);if(i&&(o.memoizedState=n,en=!0),o=o.queue,eh(yp.bind(null,l,o,e),[e]),e=o.getSnapshot!==t||i||Jt!==null&&(Jt.memoizedState.tag&1)!==0,ir(e?9:8,{destroy:void 0},gp.bind(null,l,o,n,t),null),e){if(l.flags|=2048,Nt===null)throw Error(H(349));a||(Do&127)!==0||mp(l,t,n)}return n}function mp(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Be.updateQueue,t===null?(t=cd(),Be.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gp(e,t,n,l){t.value=n,t.getSnapshot=l,pp(t)&&bp(e)}function yp(e,t,n){return n(function(){pp(t)&&bp(e)})}function pp(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!il(e,n)}catch{return!0}}function bp(e){var t=si(e,2);t!==null&&Gn(t,e,2)}function If(e){var t=Bn();if(typeof e=="function"){var n=e;if(e=n(),ni){Jo(!0);try{n()}finally{Jo(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:e},t}function vp(e,t,n,l){return e.baseState=n,P0(e,Mt,typeof l=="function"?l:zo)}function cw(e,t,n,l,o){if(_d(e))throw Error(H(485));if(e=t.action,e!==null){var a={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){a.listeners.push(i)}};ve.T!==null?n(!0):a.isTransition=!1,l(a),n=t.pending,n===null?(a.next=t.pending=a,xp(t,a)):(a.next=n.next,t.pending=n.next=a)}}function xp(e,t){var n=t.action,l=t.payload,o=e.state;if(t.isTransition){var a=ve.T,i={};i.types=a!==null?a.types:null,ve.T=i;try{var r=n(o,l),s=ve.S;s!==null&&s(i,r),sg(e,t,r)}catch(d){Xf(e,t,d)}finally{a!==null&&i.types!==null&&(a.types=i.types),ve.T=a}}else try{a=n(o,l),sg(e,t,a)}catch(d){Xf(e,t,d)}}function sg(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){cg(e,t,l)},function(l){return Xf(e,t,l)}):cg(e,t,n)}function cg(e,t,n){t.status="fulfilled",t.value=n,wp(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,xp(e,n)))}function Xf(e,t,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=n,wp(t),t=t.next;while(t!==l)}e.action=null}function wp(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Sp(e,t){return t}function ug(e,t){if(Ye){var n=Nt.formState;if(n!==null){e:{var l=Be;if(Ye){if(Bt){t:{for(var o=Bt,a=kl;o.nodeType!==8;){if(!a){o=null;break t}if(o=Cl(o.nextSibling),o===null){o=null;break t}}a=o.data,o=a==="F!"||a==="F"?o:null}if(o){Bt=Cl(o.nextSibling),l=o.data==="F!";break e}}ma(l)}l=!1}l&&(t=n[0])}}return n=Bn(),n.memoizedState=n.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sp,lastRenderedState:t},n.queue=l,n=Up.bind(null,Be,l),l.dispatch=n,l=If(!1),a=oh.bind(null,Be,!1,l.queue),l=Bn(),o={state:t,dispatch:null,action:e,pending:null},l.queue=o,n=cw.bind(null,Be,o,a,n),o.dispatch=n,l.memoizedState=e,[t,n,!1]}function dg(e){var t=Zt();return kp(t,Mt,e)}function kp(e,t,n){if(t=P0(e,t,Sp)[0],e=fu(zo)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Qs(t)}catch(i){throw i===pr?sd:i}else l=t;t=Zt();var o=t.queue,a=o.dispatch;return n!==t.memoizedState&&(Be.flags|=2048,ir(9,{destroy:void 0},uw.bind(null,o,n),null)),[l,a,e]}function uw(e,t){e.action=t}function _g(e){var t=Zt(),n=Mt;if(n!==null)return kp(t,n,e);Zt(),t=t.memoizedState,n=Zt();var l=n.queue.dispatch;return n.memoizedState=e,[t,l,!1]}function ir(e,t,n,l){return e={tag:e,create:n,deps:l,inst:t,next:null},t=Be.updateQueue,t===null&&(t=cd(),Be.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,t.lastEffect=e),e}function Cp(){return Zt().memoizedState}function hu(e,t,n,l){var o=Bn();Be.flags|=e,o.memoizedState=ir(1|t,{destroy:void 0},n,l===void 0?null:l)}function dd(e,t,n,l){var o=Zt();l=l===void 0?null:l;var a=o.memoizedState.inst;Mt!==null&&l!==null&&V0(l,Mt.memoizedState.deps)?o.memoizedState=ir(t,a,n,l):(Be.flags|=e,o.memoizedState=ir(1|t,a,n,l))}function fg(e,t){hu(8390656,8,e,t)}function eh(e,t){dd(2048,8,e,t)}function dw(e){Be.flags|=4;var t=Be.updateQueue;if(t===null)t=cd(),Be.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Mp(e){var t=Zt().memoizedState;return dw({ref:t,nextImpl:e}),function(){if((ft&2)!==0)throw Error(H(440));return t.impl.apply(void 0,arguments)}}function Ep(e,t){return dd(4,2,e,t)}function Tp(e,t){return dd(4,4,e,t)}function Np(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rp(e,t,n){n=n!=null?n.concat([e]):null,dd(4,4,Np.bind(null,t,e),n)}function th(){}function Ap(e,t){var n=Zt();t=t===void 0?null:t;var l=n.memoizedState;return t!==null&&V0(t,l[1])?l[0]:(n.memoizedState=[e,t],e)}function Dp(e,t){var n=Zt();t=t===void 0?null:t;var l=n.memoizedState;if(t!==null&&V0(t,l[1]))return l[0];if(l=e(),ni){Jo(!0);try{e()}finally{Jo(!1)}}return n.memoizedState=[l,t],l}function nh(e,t,n){return n===void 0||(Do&1073741824)!==0&&(Fe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=k5(),Be.lanes|=e,pa|=e,n)}function zp(e,t,n,l){return il(n,t)?n:ga.current!==null?(e=nh(e,n,l),il(e,t)||(en=!0),e):(Do&106)===0||(Do&1073741824)!==0&&(Fe&261930)===0?(en=!0,e.memoizedState=n):(e=k5(),Be.lanes|=e,pa|=e,t)}function Op(e,t,n,l,o){var a=ht.p;ht.p=a!==0&&8>a?a:8;var i=ve.T,r={};r.types=i!==null?i.types:null,ve.T=r,oh(e,!1,t,n);try{var s=o(),d=ve.S;if(d!==null&&d(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var f=iw(s,l);gs(e,t,f,al(e))}else gs(e,t,l,al(e))}catch(h){gs(e,t,{then:function(){},status:"rejected",reason:h},al())}finally{ht.p=a,i!==null&&r.types!==null&&(i.types=r.types),ve.T=i}}function _w(){}function qf(e,t,n,l){if(e.tag!==5)throw Error(H(476));var o=Lp(e).queue;Op(e,o,t,Ga,n===null?_w:function(){return Bp(e),n(l)})}function Lp(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ga,baseState:Ga,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:Ga},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Bp(e){var t=Lp(e);t.next===null&&(t=e.alternate.memoizedState),gs(e,t.next.queue,{},al())}function lh(){return yn(fr)}function Hp(){return Zt().memoizedState}function $p(){return Zt().memoizedState}function fw(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=al();e=ia(n);var l=ra(t,e,n);l!==null&&(Gn(l,t,n),fs(l,t,n)),t={cache:j0()},e.payload=t;return}t=t.return}}function hw(e,t,n){var l=al();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},_d(e)?Yp(t,n):(n=$0(e,t,n,l),n!==null&&(Gn(n,e,l),jp(n,t,l)))}function Up(e,t,n){var l=al();gs(e,t,n,l)}function gs(e,t,n,l){var o={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(_d(e))Yp(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var i=t.lastRenderedState,r=a(i,n);if(o.hasEagerState=!0,o.eagerState=r,il(r,i))return id(e,t,o,0),Nt===null&&ad(),!1}catch{}if(n=$0(e,t,o,l),n!==null)return Gn(n,e,l),jp(n,t,l),!0}return!1}function oh(e,t,n,l){if(l={lane:2,revertLane:mh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},_d(e)){if(t)throw Error(H(479))}else t=$0(e,n,l,2),t!==null&&Gn(t,e,2)}function _d(e){var t=e.alternate;return e===Be||t!==null&&t===Be}function Yp(e,t){Ji=$u=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function jp(e,t,n){if((n&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,n|=l,t.lanes=n,Cy(e,n)}}var Yu={readContext:yn,use:ud,useCallback:Gt,useContext:Gt,useEffect:Gt,useImperativeHandle:Gt,useLayoutEffect:Gt,useInsertionEffect:Gt,useMemo:Gt,useReducer:Gt,useRef:Gt,useState:Gt,useDebugValue:Gt,useDeferredValue:Gt,useTransition:Gt,useSyncExternalStore:Gt,useId:Gt,useHostTransitionStatus:Gt,useFormState:Gt,useActionState:Gt,useOptimistic:Gt,useMemoCache:Gt,useCacheRefresh:Gt,useEffectEvent:Gt},Ip={readContext:yn,use:ud,useCallback:function(e,t){return Bn().memoizedState=[e,t===void 0?null:t],e},useContext:yn,useEffect:fg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,hu(4194308,4,Np.bind(null,t,e),n)},useLayoutEffect:function(e,t){return hu(4194308,4,e,t)},useInsertionEffect:function(e,t){hu(4,2,e,t)},useMemo:function(e,t){var n=Bn();t=t===void 0?null:t;var l=e();if(ni){Jo(!0);try{e()}finally{Jo(!1)}}return n.memoizedState=[l,t],l},useReducer:function(e,t,n){var l=Bn();if(n!==void 0){var o=n(t);if(ni){Jo(!0);try{n(t)}finally{Jo(!1)}}}else o=t;return l.memoizedState=l.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},l.queue=e,e=e.dispatch=hw.bind(null,Be,e),[l.memoizedState,e]},useRef:function(e){var t=Bn();return e={current:e},t.memoizedState=e},useState:function(e){e=If(e);var t=e.queue,n=Up.bind(null,Be,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:th,useDeferredValue:function(e,t){var n=Bn();return nh(n,e,t)},useTransition:function(){var e=If(!1);return e=Op.bind(null,Be,e.queue,!0,!1),Bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var l=Be,o=Bn();if(Ye){if(n===void 0)throw Error(H(407));n=n()}else{if(n=t(),Nt===null)throw Error(H(349));(Fe&127)!==0||mp(l,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,fg(yp.bind(null,l,a,e),[e]),l.flags|=2048,ir(9,{destroy:void 0},gp.bind(null,l,a,n,t),null),n},useId:function(){var e=Bn(),t=Nt.identifierPrefix;if(Ye){var n=ao,l=oo;n=(l&~(1<<32-ol(l)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Uu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=rw++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:lh,useFormState:ug,useActionState:ug,useOptimistic:function(e){var t=Bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=oh.bind(null,Be,!0,n),n.dispatch=t,[e,t]},useMemoCache:J0,useCacheRefresh:function(){return Bn().memoizedState=fw.bind(null,Be)},useEffectEvent:function(e){var t=Bn(),n={impl:e};return t.memoizedState=n,function(){if((ft&2)!==0)throw Error(H(440));return n.impl.apply(void 0,arguments)}}},Xp={readContext:yn,use:ud,useCallback:Ap,useContext:yn,useEffect:eh,useImperativeHandle:Rp,useInsertionEffect:Ep,useLayoutEffect:Tp,useMemo:Dp,useReducer:fu,useRef:Cp,useState:function(){return fu(zo)},useDebugValue:th,useDeferredValue:function(e,t){var n=Zt();return zp(n,Mt.memoizedState,e,t)},useTransition:function(){var e=fu(zo)[0],t=Zt().memoizedState;return[typeof e=="boolean"?e:Qs(e),t]},useSyncExternalStore:hp,useId:Hp,useHostTransitionStatus:lh,useFormState:dg,useActionState:dg,useOptimistic:function(e,t){var n=Zt();return vp(n,Mt,e,t)},useMemoCache:J0,useCacheRefresh:$p,useEffectEvent:Mp},mw={readContext:yn,use:ud,useCallback:Ap,useContext:yn,useEffect:eh,useImperativeHandle:Rp,useInsertionEffect:Ep,useLayoutEffect:Tp,useMemo:Dp,useReducer:P_,useRef:Cp,useState:function(){return P_(zo)},useDebugValue:th,useDeferredValue:function(e,t){var n=Zt();return Mt===null?nh(n,e,t):zp(n,Mt.memoizedState,e,t)},useTransition:function(){var e=P_(zo)[0],t=Zt().memoizedState;return[typeof e=="boolean"?e:Qs(e),t]},useSyncExternalStore:hp,useId:Hp,useHostTransitionStatus:lh,useFormState:_g,useActionState:_g,useOptimistic:function(e,t){var n=Zt();return Mt!==null?vp(n,Mt,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:J0,useCacheRefresh:$p,useEffectEvent:Mp};function ef(e,t,n,l){t=e.memoizedState,n=n(l,t),n=n==null?t:Rt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Qf={enqueueSetState:function(e,t,n){e=e._reactInternals;var l=al(),o=ia(l);o.payload=t,n!=null&&(o.callback=n),t=ra(e,o,l),t!==null&&(Gn(t,e,l),fs(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var l=al(),o=ia(l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=ra(e,o,l),t!==null&&(Gn(t,e,l),fs(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=al(),l=ia(n);l.tag=2,t!=null&&(l.callback=t),t=ra(e,l,n),t!==null&&(Gn(t,e,n),fs(t,e,n))}};function hg(e,t,n,l,o,a,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,a,i):t.prototype&&t.prototype.isPureReactComponent?!Cs(n,l)||!Cs(o,a):!0}function mg(e,t,n,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,l),t.state!==e&&Qf.enqueueReplaceState(t,t.state,null)}function li(e,t){var n=t;if("ref"in t){n={};for(var l in t)l!=="ref"&&(n[l]=t[l])}if(e=e.defaultProps){n===t&&(n=Rt({},n));for(var o in e)n[o]===void 0&&(n[o]=e[o])}return n}function qp(e){Ru(e)}function Qp(e){console.error(e)}function Gp(e){Ru(e)}function ju(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function gg(e,t,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Gf(e,t,n){return n=ia(n),n.tag=3,n.payload={element:null},n.callback=function(){ju(e,t)},n}function Vp(e){return e=ia(e),e.tag=3,e}function Wp(e,t,n,l){var o=n.type.getDerivedStateFromError;if(typeof o=="function"){var a=l.value;e.payload=function(){return o(a)},e.callback=function(){gg(t,n,l)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){gg(t,n,l),typeof o!="function"&&(ua===null?ua=new Set([this]):ua.add(this));var r=l.stack;this.componentDidCatch(l.value,{componentStack:r!==null?r:""})})}function gw(e,t,n,l,o){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=n.alternate,t!==null&&Ja(t,n,o,!0),n=xn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Rn===null?Fu():n.alternate===null&&Vt===0&&(Vt=3),n.flags&=-257,n.flags|=65536,n.lanes=o,l===Lu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([l]):t.add(l),sf(e,l,o)),!1;case 22:return n.flags|=65536,l===Lu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([l]):n.add(l)),sf(e,l,o)),!1}throw Error(H(435,n.tag))}return sf(e,l,o),Fu(),!1}if(Ye)return t=xn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,l!==Of&&(e=Error(H(422),{cause:l}),Es(Sl(e,n)))):(l!==Of&&(t=Error(H(423),{cause:l}),Es(Sl(t,n))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,l=Sl(l,n),o=Gf(e.stateNode,l,o),J_(e,o),Vt!==4&&(Vt=2)),!1;var a=Error(H(520),{cause:l});if(a=Sl(a,n),vs===null?vs=[a]:vs.push(a),Vt!==4&&(Vt=2),t===null)return!0;l=Sl(l,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=o&-o,n.lanes|=e,e=Gf(n.stateNode,l,e),J_(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(ua===null||!ua.has(a))))return n.flags|=65536,o&=-o,n.lanes|=o,o=Vp(o),Wp(o,e,n,l),J_(n,o),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var ah=Error(H(461)),en=!1;function ln(e,t,n,l){t.child=e===null?sp(t,null,n,l):ti(t,e.child,n,l)}function yg(e,t,n,l,o){n=n.render;var a=t.ref;if("ref"in l){var i={};for(var r in l)r!=="ref"&&(i[r]=l[r])}else i=l;return Pa(t),l=W0(e,t,n,i,a,o),r=F0(),e!==null&&!en?(Z0(e,t,o),Oo(e,t,o)):(Ye&&r&&rd(t),t.flags|=1,ln(e,t,l,o),t.child)}function pg(e,t,n,l,o){if(e===null){var a=n.type;return typeof a=="function"&&!U0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Fp(e,t,a,l,o)):(e=uu(n.type,null,l,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!rh(e,o)){var i=a.memoizedProps;if(n=n.compare,n=n!==null?n:Cs,n(i,l)&&e.ref===t.ref)return Oo(e,t,o)}return t.flags|=1,e=To(a,l),e.ref=t.ref,e.return=t,t.child=e}function Fp(e,t,n,l,o){if(e!==null){var a=e.memoizedProps;if(Cs(a,l)&&e.ref===t.ref)if(en=!1,t.pendingProps=l=a,rh(e,o))(e.flags&131072)!==0&&(en=!0);else return t.lanes=e.lanes,Oo(e,t,o)}return Vf(e,t,n,l,o)}function Zp(e,t,n,l){var o=l.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(l=t.child=e.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~a}else l=0,t.child=null;return bg(e,t,a,n,l)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_u(t,a!==null?a.cachePool:null),a!==null?rg(t,a):Yf(),dp(t);else return l=t.lanes=536870912,bg(e,t,a!==null?a.baseLanes|n:n,n,l)}else a!==null?(_u(t,a.cachePool),rg(t,a),ca(),t.memoizedState=null):(e!==null&&_u(t,null),Yf(),ca());return ln(e,t,o,n),t.child}function ys(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function bg(e,t,n,l,o){var a=I0();return a=a===null?null:{parent:Pt._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_u(t,null),Yf(),dp(t),e!==null&&Ja(e,t,l,!0),t.childLanes=o,null}function mu(e,t){return t=fd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function vg(e,t,n){return ti(t,e.child,null,n),e=mu(t,t.pendingProps),e.flags|=2,Pn(t),t.memoizedState=null,e}function yw(e,t,n){var l=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ye){if(l.mode==="hidden")return e=mu(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ys(null,e);if(jf(t),(e=Bt)?(e=Z5(e,kl),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ha!==null?{id:oo,overflow:ao}:null,retryLane:536870912,hydrationErrors:null},n=tp(e),n.return=t,t.child=n,un=t,Bt=null)):e=null,e===null)throw ma(t);return t.lanes=536870912,null}return mu(t,l)}var a=e.memoizedState;if(a!==null){var i=a.dehydrated;if(jf(t),o)if(t.flags&256)t.flags&=-257,t=vg(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(H(558));else if(en||Ja(e,t,n,!1),o=(n&e.childLanes)!==0,en||o){if(ga.current===null){if(l=Nt,l!==null&&(i=My(l,n),i!==0&&i!==a.retryLane))throw a.retryLane=i,si(e,i),Gn(l,e,i),ah;Fu()}t=vg(e,t,n)}else e=a.treeContext,Bt=Cl(i.nextSibling),un=t,Ye=!0,aa=null,kl=!1,e!==null&&lp(t,e),t=mu(t,l),t.flags|=134221824;return t}return e=To(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Di(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(H(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Vf(e,t,n,l,o){return Pa(t),n=W0(e,t,n,l,void 0,o),l=F0(),e!==null&&!en?(Z0(e,t,o),Oo(e,t,o)):(Ye&&l&&rd(t),t.flags|=1,ln(e,t,n,o),t.child)}function xg(e,t,n,l,o,a){return Pa(t),t.updateQueue=null,n=fp(t,l,n,o),_p(e),l=F0(),e!==null&&!en?(Z0(e,t,a),Oo(e,t,a)):(Ye&&l&&rd(t),t.flags|=1,ln(e,t,n,a),t.child)}function wg(e,t,n,l,o){if(Pa(t),t.stateNode===null){var a=Xi,i=n.contextType;typeof i=="object"&&i!==null&&(a=yn(i)),a=new n(l,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Qf,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=l,a.state=t.memoizedState,a.refs={},q0(t),i=n.contextType,a.context=typeof i=="object"&&i!==null?yn(i):Xi,a.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ef(t,n,i,l),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(i=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),i!==a.state&&Qf.enqueueReplaceState(a,a.state,null),ms(t,l,a,o),hs(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){a=t.stateNode;var r=t.memoizedProps,s=li(n,r);a.props=s;var d=a.context,f=n.contextType;i=Xi,typeof f=="object"&&f!==null&&(i=yn(f));var h=n.getDerivedStateFromProps;f=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function",r=t.pendingProps!==r,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r||d!==i)&&mg(t,a,l,i),Zo=!1;var _=t.memoizedState;a.state=_,ms(t,l,a,o),hs(),d=t.memoizedState,r||_!==d||Zo?(typeof h=="function"&&(ef(t,n,h,l),d=t.memoizedState),(s=Zo||hg(t,n,s,l,_,d,i))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=d),a.props=l,a.state=d,a.context=i,l=s):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{a=t.stateNode,$f(e,t),i=t.memoizedProps,f=li(n,i),a.props=f,h=t.pendingProps,_=a.context,d=n.contextType,s=Xi,typeof d=="object"&&d!==null&&(s=yn(d)),r=n.getDerivedStateFromProps,(d=typeof r=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(i!==h||_!==s)&&mg(t,a,l,s),Zo=!1,_=t.memoizedState,a.state=_,ms(t,l,a,o),hs();var p=t.memoizedState;i!==h||_!==p||Zo||e!==null&&e.dependencies!==null&&Ou(e.dependencies)?(typeof r=="function"&&(ef(t,n,r,l),p=t.memoizedState),(f=Zo||hg(t,n,f,l,_,p,s)||e!==null&&e.dependencies!==null&&Ou(e.dependencies))?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(l,p,s),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(l,p,s)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||i===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=p),a.props=l,a.state=p,a.context=s,l=f):(typeof a.componentDidUpdate!="function"||i===e.memoizedProps&&_===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&_===e.memoizedState||(t.flags|=1024),l=!1)}return a=l,Di(e,t),l=(t.flags&128)!==0,a||l?(a=t.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&l?(t.child=ti(t,e.child,null,o),t.child=ti(t,null,n,o)):ln(e,t,n,o),t.memoizedState=a.state,e=t.child):e=Oo(e,t,o),e}function Sg(e,t,n,l){return Ka(),t.flags|=256,ln(e,t,n,l),t.child}var Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ff(e){return{baseLanes:e,cachePool:ap()}}function Zf(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=tl),e}function Kp(e,t,n){var l=t.pendingProps,o=!1,a=(t.flags&128)!==0,i;if((i=a)||(i=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),i&&(o=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ye){if(o?sa(t):ca(),(e=Bt)?(e=Z5(e,kl),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ha!==null?{id:oo,overflow:ao}:null,retryLane:536870912,hydrationErrors:null},n=tp(e),n.return=t,t.child=n,un=t,Bt=null)):e=null,e===null)throw ma(t);return bh(e)?t.lanes=32:t.lanes=536870912,null}return a=l.children,l=l.fallback,o?(ca(),o=t.mode,a=fd({mode:"hidden",children:a},o),l=Va(l,o,n,null),a.return=t,l.return=t,a.sibling=l,t.child=a,l=t.child,l.memoizedState=Ff(n),l.childLanes=Zf(e,i,n),t.memoizedState=Wf,ys(null,l)):(sa(t),ih(t,a))}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(s!==null)return pw(e,t,a,i,l,s,r,n)}return o?(ca(),o=l.fallback,a=t.mode,r=e.child,s=r.sibling,l=To(r,{mode:"hidden",children:l.children}),l.subtreeFlags=r.subtreeFlags&1206910976,s!==null?o=To(s,o):(o=Va(o,a,n,null),o.flags|=2),o.return=t,l.return=t,l.sibling=o,t.child=l,ys(null,l),l=t.child,o=e.child.memoizedState,o===null?o=Ff(n):(a=o.cachePool,a!==null?(r=Pt._currentValue,a=a.parent!==r?{parent:r,pool:r}:a):a=ap(),o={baseLanes:o.baseLanes|n,cachePool:a}),l.memoizedState=o,l.childLanes=Zf(e,i,n),t.memoizedState=Wf,ys(e.child,l)):(sa(t),n=e.child,e=n.sibling,n=To(n,{mode:"visible",children:l.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function ih(e,t){return t=fd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fd(e,t){return e=Qn(22,e,null,t),e.lanes=0,e}function Zc(e,t,n){return ti(t,e.child,null,n),e=ih(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pw(e,t,n,l,o,a,i,r){if(n)return t.flags&256?(sa(t),t.flags&=-257,Zc(e,t,r)):t.memoizedState!==null?(ca(),t.child=e.child,t.flags|=128,null):(ca(),a=o.fallback,i=t.mode,o=fd({mode:"visible",children:o.children},i),a=Va(a,i,r,null),a.flags|=2,o.return=t,a.return=t,o.sibling=a,t.child=o,ti(t,e.child,null,r),o=t.child,o.memoizedState=Ff(r),o.childLanes=Zf(e,l,r),t.memoizedState=Wf,ys(null,o));if(sa(t),bh(a)){if(l=a.nextSibling&&a.nextSibling.dataset,l)var s=l.dgst;return l=s,l!==""&&(o=Error(H(419)),o.stack="",o.digest=l,Es({value:o,source:null,stack:null})),Zc(e,t,r)}if(en||Ja(e,t,r,!1),l=(r&e.childLanes)!==0,en||l){if(ga.current!==null)return Zc(e,t,r);if(l=Nt,l!==null&&(o=My(l,r),o!==0&&o!==i.retryLane))throw i.retryLane=o,si(e,o),Gn(l,e,o),ah;return x0(a)||Fu(),Zc(e,t,r)}return x0(a)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,Bt=Cl(a.nextSibling),un=t,Ye=!0,aa=null,kl=!1,e!==null&&lp(t,e),t=ih(t,o.children),t.flags|=134221824,t)}function kg(e,t,n){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),du(e.return,t,n)}function Cg(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Hu(n)===null&&(t=e),e=e.sibling}return t}function Kc(e,t,n,l,o,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:o,treeForkCount:a}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=n,i.tailMode=o,i.treeForkCount=a)}function tf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Kf(e,t,n){var l=t.pendingProps,o=l.revealOrder,a=l.tail;l=l.children;var i=bn.current;if(t.flags&128)return Ns(t,i),null;var r=(i&2)!==0;if(r?(i=i&1|2,t.flags|=128):i&=1,Ns(t,i),o==="backwards"&&e!==null?(tf(e),ln(e,t,l,n),tf(e)):ln(e,t,l,n),l=Ye?Ms:0,!r&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kg(e,n,t);else if(e.tag===19)kg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"backwards":n=Cg(t.child),n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null,tf(t)),Kc(t,!0,o,null,a,l);break;case"unstable_legacy-backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Hu(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Kc(t,!0,n,null,a,l);break;case"together":Kc(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:n=Cg(t.child),n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Kc(t,!1,o,n,a,l)}return t.child}function Mg(e,t,n){var l=t.pendingProps;return ea(t,t.type,l.value),ln(e,t,l.children,n),t.child}function Oo(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),pa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ja(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(H(153));if(t.child!==null){for(e=t.child,n=To(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=To(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rh(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ou(e)))}function bw(e,t,n){switch(t.tag){case 3:Mu(t,t.stateNode.containerInfo),ea(t,Pt,e.memoizedState.cache),Ka();break;case 27:case 5:kf(t);break;case 4:Mu(t,t.stateNode.containerInfo);break;case 10:ea(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,jf(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return sa(t),t.flags|=128,null;l=Ja(e,t,n,!1);var o=t.child.childLanes;return l||(n&o)!==0?Kp(e,t,n):(sa(t),e=Oo(e,t,n),e!==null?e.sibling:null)}sa(t);break;case 19:if(t.flags&128)return Kf(e,t,n);if(o=(e.flags&128)!==0,l=(n&t.childLanes)!==0,l||(Ja(e,t,n,!1),l=(n&t.childLanes)!==0),o){if(l)return Kf(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Ns(t,bn.current),l)break;return null;case 22:return t.lanes=0,Zp(e,t,n,t.pendingProps);case 24:ea(t,Pt,e.memoizedState.cache)}return Oo(e,t,n)}function Jp(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)en=!0;else{if(!rh(e,n)&&(t.flags&128)===0)return en=!1,bw(e,t,n);en=(e.flags&131072)!==0}else en=!1,Ye&&(t.flags&1048576)!==0&&np(t,Ms,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Ia(t.elementType),t.type=e,typeof e=="function")U0(e)?(l=li(e,l),t.tag=1,t=wg(null,t,e,l,n)):(t.tag=0,t=Vf(null,t,e,l,n));else{if(e!=null){var o=e.$$typeof;if(o===M0){t.tag=11,t=yg(null,t,e,l,n);break e}else if(o===E0){t.tag=14,t=pg(null,t,e,l,n);break e}else if(o===no){t.tag=10,t.type=e,t=Mg(null,t,n);break e}}throw t=wf(e)||e,Error(H(306,t,""))}}return t;case 0:return Vf(e,t,t.type,t.pendingProps,n);case 1:return l=t.type,o=li(l,t.pendingProps),wg(e,t,l,o,n);case 3:e:{if(Mu(t,t.stateNode.containerInfo),e===null)throw Error(H(387));l=t.pendingProps;var a=t.memoizedState;o=a.element,$f(e,t),ms(t,l,null,n);var i=t.memoizedState;if(l=i.cache,ea(t,Pt,l),l!==a.cache&&Bf(t,[Pt],n,!0),hs(),l=i.element,a.isDehydrated)if(a={element:l,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Sg(e,t,l,n);break e}else if(l!==o){o=Sl(Error(H(424)),t),Es(o),t=Sg(e,t,l,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Bt=Cl(e.firstChild),un=t,Ye=!0,aa=null,kl=!0,n=sp(t,null,l,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Ka(),l===o){t=Oo(e,t,n);break e}ln(e,t,l,n)}t=t.child}return t;case 26:return Di(e,t),e===null?(n=Pg(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ye||(t.stateNode=j5(t.type,t.pendingProps,oa.current,t)):t.memoizedState=Pg(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return kf(t),e===null&&Ye&&(l=t.stateNode=K5(t.type,t.pendingProps,oa.current),un=t,kl=!0,o=Bt,va(t.type)?(w0=o,Bt=Cl(l.firstChild)):Bt=o),ln(e,t,t.pendingProps.children,n),Di(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ye&&((o=l=Bt)&&(l=d4(l,t.type,t.pendingProps,kl),l!==null?(t.stateNode=l,un=t,Bt=Cl(l.firstChild),kl=!1,o=!0):o=!1),o||ma(t)),kf(t),o=t.type,a=t.pendingProps,i=e!==null?e.memoizedProps:null,l=a.children,p0(o,a)?l=null:i!==null&&p0(o,i)&&(t.flags|=32),t.memoizedState!==null&&(o=W0(e,t,sw,null,null,n),fr._currentValue=o),Di(e,t),ln(e,t,l,n),t.child;case 6:return e===null&&Ye&&((e=n=Bt)&&(n=_4(n,t.pendingProps,kl),n!==null?(t.stateNode=n,un=t,Bt=null,e=!0):e=!1),e||ma(t)),null;case 13:return Kp(e,t,n);case 4:return Mu(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=ti(t,null,l,n):ln(e,t,l,n),t.child;case 11:return yg(e,t,t.type,t.pendingProps,n);case 7:return l=t.pendingProps,Di(e,t),ln(e,t,l,n),t.child;case 8:return ln(e,t,t.pendingProps.children,n),t.child;case 12:return ln(e,t,t.pendingProps.children,n),t.child;case 10:return Mg(e,t,n);case 9:return o=t.type._context,l=t.pendingProps.children,Pa(t),o=yn(o),l=l(o),t.flags|=1,ln(e,t,l,n),t.child;case 14:return pg(e,t,t.type,t.pendingProps,n);case 15:return Fp(e,t,t.type,t.pendingProps,n);case 19:return Kf(e,t,n);case 31:return yw(e,t,n);case 22:return Zp(e,t,n,t.pendingProps);case 24:return Pa(t),l=yn(Pt),e===null?(o=I0(),o===null&&(o=Nt,a=j0(),o.pooledCache=a,a.refCount++,a!==null&&(o.pooledCacheLanes|=n),o=a),t.memoizedState={parent:l,cache:o},q0(t),ea(t,Pt,o)):((e.lanes&n)!==0&&($f(e,t),ms(t,null,null,n),hs()),o=e.memoizedState,a=t.memoizedState,o.parent!==l?(o={parent:l,cache:l},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),ea(t,Pt,l)):(l=a.cache,ea(t,Pt,l),l!==o.cache&&Bf(t,[Pt],n,!0))),ln(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Ye&&rd(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Di(e,t),ln(e,t,l.children,n),t.child;case 29:throw t.pendingProps}throw Error(H(156,t.tag))}function Co(e){e.flags|=4}function nf(e,t,n,l,o){var a;if((a=(e.mode&32)!==0)&&(a=n===null?ny(t,l):ny(t,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(E5())e.flags|=8192;else throw Fa=Lu,X0}else e.flags&=-16777217}function Eg(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!t2(t))if(E5())e.flags|=8192;else throw Fa=Lu,X0}function Jc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Sy():536870912,e.lanes|=t,rr|=t)}function es(e,t){if(!Ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Lt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags&1206910976,l|=o.flags&1206910976,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=l,e.childLanes=n,t}function vw(e,t,n){var l=t.pendingProps;switch(Y0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Lt(t),null;case 1:return Lt(t),null;case 3:return n=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),No(Pt),lr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?Co(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,K_())),Lt(t),null;case 26:var o=t.type,a=t.memoizedState;return e===null?(Co(t),a!==null?(Lt(t),Eg(t,a)):(Lt(t),nf(t,o,null,l,n))):a?a!==e.memoizedState?(Co(t),Lt(t),Eg(t,a)):(Lt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Co(t),Lt(t),nf(t,o,e,l,n)),null;case 27:if(Eu(t),n=oa.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Co(t);else{if(!l){if(t.stateNode===null)throw Error(H(166));return Lt(t),t.subtreeFlags&=-33554433,null}e=io.current,Ri(t)?eg(t,e):(e=K5(o,l,n),t.stateNode=e,Co(t))}return Lt(t),t.subtreeFlags&=-33554433,null;case 5:if(Eu(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Co(t);else{if(!l){if(t.stateNode===null)throw Error(H(166));return Lt(t),t.subtreeFlags&=-33554433,null}if(a=io.current,Ri(t))eg(t,a);else{var i=zs(oa.current);switch(a){case 1:a=i.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:a=i.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":a=i.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":a=i.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":a=i.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof l.is=="string"?i.createElement("select",{is:l.is}):i.createElement("select"),l.multiple?a.multiple=!0:l.size&&(a.size=l.size);break;default:a=typeof l.is=="string"?i.createElement(o,{is:l.is}):i.createElement(o)}}a[gn]=t,a[Wn]=l;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)a.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=a;e:switch(vn(a,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Co(t)}}return Lt(t),t.subtreeFlags&=-33554433,nf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Co(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(H(166));if(e=oa.current,Ri(t)){if(e=t.stateNode,n=t.memoizedProps,l=null,o=un,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}e[gn]=t,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||U5(e.nodeValue,n)),e||ma(t,!0)}else e=zs(e).createTextNode(l),e[gn]=t,t.stateNode=e}return Lt(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(l=Ri(t),n!==null){if(e===null){if(!l)throw Error(H(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(H(557));e[gn]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Lt(t),e=!1}else n=K_(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Pn(t),t):(Pn(t),null);if((t.flags&128)!==0)throw Error(H(558))}return Lt(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=Ri(t),l!==null&&l.dehydrated!==null){if(e===null){if(!o)throw Error(H(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(H(317));o[gn]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Lt(t),o=!1}else o=K_(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Pn(t),t):(Pn(t),null)}return Pn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=t.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==o&&(l.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Jc(t,t.updateQueue),Lt(t),null);case 4:return lr(),e===null&&gh(t.stateNode.containerInfo),t.flags|=67108864,Lt(t),null;case 10:return No(t.type),Lt(t),null;case 19:if(G0(t),l=t.memoizedState,l===null)return Lt(t),null;if(o=(t.flags&128)!==0,a=l.rendering,a===null)if(o)es(l,!1);else{if(Vt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Hu(e),a!==null){for(t.flags|=128,es(l,!1),e=a.updateQueue,t.updateQueue=e,Jc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ep(n,e),n=n.sibling;return Ns(t,bn.current&1|2),Ye&&Mo(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&nl()>Vu&&(t.flags|=128,o=!0,es(l,!1),t.lanes=4194304)}else{if(!o)if(e=Hu(a),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,Jc(t,e),es(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!a.alternate&&!Ye)return Lt(t),null}else 2*nl()-l.renderingStartTime>Vu&&n!==536870912&&(t.flags|=128,o=!0,es(l,!1),t.lanes=4194304);l.isBackwards?(a.sibling=t.child,t.child=a):(e=l.last,e!==null?e.sibling=a:t.child=a,l.last=a)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=nl(),e.sibling=null,a=bn.current,a=o?a&1|2:a&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||Ye?Ns(t,a):(n=a,Ht(xn,t),Ht(bn,n),Rn===null&&(Rn=t)),Ye&&Mo(t,l.treeForkCount),e}return Lt(t),null;case 22:case 23:return Pn(t),Q0(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(n&536870912)!==0&&(t.flags&128)===0&&(Lt(t),t.subtreeFlags&6&&(t.flags|=8192)):Lt(t),n=t.updateQueue,n!==null&&Jc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==n&&(t.flags|=2048),e!==null&&pn(Wa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),No(Pt),Lt(t),null;case 25:return null;case 30:return t.flags|=33554432,Lt(t),null}throw Error(H(156,t.tag))}function xw(e,t){switch(Y0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return No(Pt),lr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Eu(t),null;case 31:if(t.memoizedState!==null){if(Pn(t),t.alternate===null)throw Error(H(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Pn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(H(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return G0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return lr(),null;case 10:return No(t.type),null;case 22:case 23:return Pn(t),Q0(),e!==null&&pn(Wa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return No(Pt),null;case 25:return null;default:return null}}function Pp(e,t){switch(Y0(t),t.tag){case 3:No(Pt),lr();break;case 26:case 27:case 5:Eu(t);break;case 4:lr();break;case 31:t.memoizedState!==null&&Pn(t);break;case 13:Pn(t);break;case 19:G0(t);break;case 10:No(t.type);break;case 22:case 23:Pn(t),Q0(),e!==null&&pn(Wa);break;case 24:No(Pt)}}function Gs(e,t){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var o=l.next;n=o;do{if((n.tag&e)===e){l=void 0;var a=n.create,i=n.inst;l=a(),i.destroy=l}n=n.next}while(n!==o)}}catch(r){wt(t,t.return,r)}}function ya(e,t,n){try{var l=t.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var a=o.next;l=a;do{if((l.tag&e)===e){var i=l.inst,r=i.destroy;if(r!==void 0){i.destroy=void 0,o=t;var s=n,d=r;try{d()}catch(f){wt(o,s,f)}}}l=l.next}while(l!==a)}}catch(f){wt(t,t.return,f)}}function e5(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{up(t,n)}catch(l){wt(e,e.return,l)}}}function t5(e,t,n){n.props=li(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){wt(e,t,l)}}function eo(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var o=e.stateNode,a=Ao(e.memoizedProps,o);(o.ref===null||o.ref.name!==a)&&(o.ref=Q5(a)),l=o.ref;break;case 7:if(e.stateNode===null){var i=new rl(e);Vn(e.child,!1,c4,i,void 0,void 0),e.stateNode=i}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(r){wt(e,t,r)}}function mn(e,t){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(o){wt(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(o){wt(e,t,o)}else n.current=null}function Iu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)F5(e.stateNode,t[n])}function Tg(e){for(var t=e.return;t!==null&&(ch(t)&&F5(e.stateNode,t.stateNode),!sh(t));)t=t.return}function ps(e){for(var t=e.return;t!==null&&(ch(t)&&u4(e.stateNode,t.stateNode),!sh(t));)t=t.return}function sh(e){return e.tag===5||e.tag===3||e.tag===27}function ch(e){return e&&e.tag===7&&e.stateNode!==null}function Jf(e){var t=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(o){wt(e,e.return,o)}}function lf(e,t,n){try{var l=e.stateNode;Qw(l,e.type,n,t),l[Wn]=t}catch(o){wt(e,e.return,o)}}function n5(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&va(e.type)||e.tag===4}function of(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||n5(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&va(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pf(e,t,n,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(o,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(o),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=lo)),Iu(e,l),st=!0;else if(o!==4&&(o===27&&(Iu(e,l),l=null,va(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Pf(e,t,n,l),e=e.sibling;e!==null;)Pf(e,t,n,l),e=e.sibling}function Xu(e,t,n,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,t?n.insertBefore(o,t):n.appendChild(o),Iu(e,l),st=!0;else if(o!==4&&(o===27&&(Iu(e,l),l=null,va(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Xu(e,t,n,l),e=e.sibling;e!==null;)Xu(e,t,n,l),e=e.sibling}function l5(e){var t=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);vn(t,l,n),t[gn]=e,t[Wn]=n}catch(a){wt(e,e.return,a)}}var qu=!1,el=null;function Ng(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(qu=!0)}var to=null;function Rg(){var e=to;return to=null,e}var qn=0;function br(e,t,n,l,o){return qn=0,o5(e.child,t,n,l,o)}function o5(e,t,n,l,o){for(var a=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(l!==null){var r=b0(i);l.push(r),r.view&&(a=!0)}else a||b0(i).view&&(a=!0);qu=!0,I5(i,qn===0?t:t+"_"+qn,n),qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o||o5(e.child,t,n,l,o)&&(a=!0));e=e.sibling}return a}function so(e,t){for(;e!==null;)e.tag===5?X5(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||so(e.child,t)),e=e.sibling}function gu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(gu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(H(544));var n=t.name;t=Ho(t.default,t.share),t!=="none"&&(br(e,n,t,null,!1)||so(e.child,!1))}e=e.sibling}}function e0(e,t){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,o=Ao(l,n),a=Ho(l.default,n.paired?l.share:l.enter);a!=="none"?br(e,o,a,null,!1)?(gu(e),n.paired||t||sr(e,l.onEnter)):so(e.child,!1):gu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)e0(e,t),e=e.sibling;else gu(e)}function t0(e){if(el!==null&&el.size!==0){var t=el;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var o=t.get(l);if(o!==void 0){var a=Ho(n.default,n.share);if(a!=="none"&&(br(e,l,a,null,!1)?(a=e.stateNode,o.paired=a,a.paired=o,sr(e,n.onShare)):so(e.child,!1)),t.delete(l),t.size===0)break}}}t0(e)}e=e.sibling}}}function n0(e){if(e.tag===30){var t=e.memoizedProps,n=Ao(t,e.stateNode),l=el!==null?el.get(n):void 0,o=Ho(t.default,l!==void 0?t.share:t.exit);o!=="none"&&(br(e,n,o,null,!1)?l!==void 0?(o=e.stateNode,l.paired=o,o.paired=l,el.delete(n),sr(e,t.onShare)):sr(e,t.onExit):so(e.child,!1)),el!==null&&t0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)n0(e),e=e.sibling;else el!==null&&t0(e)}function a5(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ao(t,e.stateNode);t=Ho(t.default,t.update),e.flags&=-5,t!=="none"&&br(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&a5(e);e=e.sibling}}function l0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,so(e.child,!1))}l0(e)}e=e.sibling}}function yu(e){if(e.tag===30)e.stateNode.paired=null,so(e.child,!1),l0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)yu(e),e=e.sibling;else l0(e)}function i5(e){for(e=e.child;e!==null;)e.tag===30?so(e.child,!1):(e.subtreeFlags&33554432)!==0&&i5(e),e=e.sibling}function uh(e,t,n,l,o,a,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(a!==null&&qn<a.length){var d=a[qn],f=b0(s);(d.view||f.view)&&(r=!0);var h;if(h=(e.flags&4)===0)if(f.clip)h=!0;else{h=d.rect;var _=f.rect;h=h.y!==_.y||h.x!==_.x||h.height!==_.height||h.width!==_.width}h&&(e.flags|=4),f.abs?f=!d.abs:(d=d.rect,f=f.rect,f=d.height!==f.height||d.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&I5(s,qn===0?n:n+"_"+qn,o),r&&(e.flags&4)!==0||(to===null&&(to=[]),to.push(s,qn===0?l:l+"_"+qn,t.memoizedProps)),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:uh(e,t.child,n,l,o,a,i)&&(r=!0));t=t.sibling}return r}function r5(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,o=Ao(n,l),a=Ho(n.default,n.update);if(t){l=l.clones;var i=l===null?null:l.map(Kw)}else i=e.memoizedState,e.memoizedState=null;l=e;var r=e.child;qn=0,o=uh(l,r,o,o,a,i,!1),(e.flags&4)!==0&&o&&(t||sr(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&r5(e,t);e=e.sibling}}var rn=!1,pt=!1,Kl=!1,af=!1,Ag=typeof WeakSet=="function"?WeakSet:Set,sn=null,Jl=!1,ss=!1,Qu=!1,o0=!1;function ww(e,t,n){if(e=e.containerInfo,g0=hr,e=Gy(e),B0(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var o=l.getSelection&&l.getSelection();if(o&&o.rangeCount!==0){l=o.anchorNode;var a=o.anchorOffset,i=o.focusNode;o=o.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var r=0,s=-1,d=-1,f=0,h=0,_=e,p=null;t:for(;;){for(var w;_!==l||a!==0&&_.nodeType!==3||(s=r+a),_!==i||o!==0&&_.nodeType!==3||(d=r+o),_.nodeType===3&&(r+=_.nodeValue.length),(w=_.firstChild)!==null;)p=_,_=w;for(;;){if(_===e)break t;if(p===l&&++f===a&&(s=r),p===i&&++h===o&&(d=r),(w=_.nextSibling)!==null)break;_=p,p=_.parentNode}_=w}l=s===-1||d===-1?null:{start:s,end:d}}else l=null}l=l||{start:0,end:0}}else l=null;for(y0={focusedElem:e,selectionRange:l},hr=!1,n=(n&335544064)===n,sn=t,t=n?9270:1024;sn!==null;){if(e=sn,n&&(l=e.deletions,l!==null))for(a=0;a<l.length;a++)n&&n0(l[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Ng(e),Pc(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&n0(l),Pc(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Ng(e),Pc(n);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,sn=l):(n&&a5(e),Pc(n))}}el=null}function Pc(e){for(;sn!==null;){var t=sn,n=e,l=t.alternate,o=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&l!==null){n=void 0,o=l.memoizedProps,l=l.memoizedState;var a=t.stateNode;try{var i=li(t.type,o);n=a.getSnapshotBeforeUpdate(i,l),a.__reactInternalSnapshotBeforeUpdate=n}catch(r){wt(t,t.return,r)}}break;case 3:if((o&1024)!==0){if(l=t.stateNode.containerInfo,n=l.nodeType,n===9)v0(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":v0(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=Ao(l.memoizedProps,l.stateNode),o=t.memoizedProps,o=Ho(o.default,o.update),o!=="none"&&br(l,n,o,l.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(H(163))}if(l=t.sibling,l!==null){l.return=t.return,sn=l;break}sn=t.return}}function s5(e,t,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Pl(e,n),l&4&&Gs(5,n);break;case 1:if(Pl(e,n),l&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){wt(n,n.return,i)}else{var o=li(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){wt(n,n.return,i)}}l&64&&e5(n),l&512&&eo(n,n.return);break;case 3:if(Pl(e,n),l&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{up(e,t)}catch(i){wt(n,n.return,i)}}break;case 27:t===null&&l&4&&l5(n);case 26:case 5:Pl(e,n),t===null&&l&4&&Jf(n),l&512&&eo(n,n.return);break;case 12:Pl(e,n);break;case 31:Pl(e,n),l&4&&_5(e,n);break;case 13:Pl(e,n),l&4&&f5(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ow.bind(null,n),f4(e,n))));break;case 22:if(l=n.memoizedState!==null||rn,!l){var a=t!==null&&t.memoizedState!==null||pt;t=rn,o=pt,rn=l,(pt=a)&&!o?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),Bl(e,n,l)):Pl(e,n),rn=t,pt=o}break;case 30:Pl(e,n),l&512&&eo(n,n.return);break;case 7:l&512&&eo(n,n.return);default:Pl(e,n)}}function a0(e,t){for(e=e.child;e!==null;)c5(e,t),e=e.sibling}function c5(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var o=e.stateNode,a=e.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null;o.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){wt(e,e.return,s)}i0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,st=!0}catch(s){wt(e,e.return,s)}break;case 18:try{var r=e.stateNode;t?Vg(r,!0):Vg(e.stateNode,!1)}catch(s){wt(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&a0(e,t);break;default:a0(e,t)}}function i0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=t;switch(n.tag){case 4:c5(n,l);break e;case 22:n.memoizedState===null&&i0(n,l);break e;default:i0(n,l)}}e=e.sibling}}function u5(e){var t=e.alternate;t!==null&&(e.alternate=null,u5(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&td(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var It=null,In=!1;function Ll(e,t,n){for(n=n.child;n!==null;)d5(e,t,n),n=n.sibling}function d5(e,t,n){if(ll&&typeof ll.onCommitFiberUnmount=="function")try{ll.onCommitFiberUnmount(Us,n)}catch{}switch(n.tag){case 26:pt||mn(n,t),Ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!pt&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pt||mn(n,t),ps(n);var l=It,o=In;va(n.type)&&(It=n.stateNode,In=!1),Ll(e,t,n),J5(n.stateNode,n.type,n.memoizedProps),It=l,In=o;break;case 5:pt||mn(n,t),ps(n);case 6:if(n.tag===6&&ps(n),l=It,o=In,It=null,Ll(e,t,n),It=l,In=o,It!==null)if(In)try{(It.nodeType===9?It.body:It.nodeName==="HTML"?It.ownerDocument.body:It).removeChild(n.stateNode),st=!0}catch(a){wt(n,t,a)}else try{It.removeChild(n.stateNode),st=!0}catch(a){wt(n,t,a)}break;case 18:It!==null&&(In?(e=It,Gg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),mr(e)):Gg(It,n.stateNode));break;case 4:l=It,o=In,It=n.stateNode.containerInfo,In=!0,Ll(e,t,n),It=l,In=o;break;case 0:case 11:case 14:case 15:ya(2,n,t),pt||ya(4,n,t),Ll(e,t,n);break;case 1:pt||(mn(n,t),l=n.stateNode,typeof l.componentWillUnmount=="function"&&t5(n,t,l)),Ll(e,t,n);break;case 21:Ll(e,t,n);break;case 22:pt=(l=pt)||n.memoizedState!==null,Ll(e,t,n),pt=l;break;case 30:mn(n,t),Ll(e,t,n);break;case 7:pt||mn(n,t),Ll(e,t,n);break;default:Ll(e,t,n)}}function _5(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{mr(e)}catch(n){wt(t,t.return,n)}}}function f5(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{mr(e)}catch(n){wt(t,t.return,n)}}function Sw(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ag),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ag),t;default:throw Error(H(435,e.tag))}}function eu(e,t){var n=Sw(e);t.forEach(function(l){if(!n.has(l)){n.add(l);var o=Lw.bind(null,e,l);l.then(o,o)}})}function On(e,t,n){var l=t.deletions;if(l!==null)for(var o=0;o<l.length;o++){var a=l[o],i=e,r=t,s=r;e:for(;s!==null;){switch(s.tag){case 27:if(va(s.type)){It=s.stateNode,In=!1;break e}break;case 5:It=s.stateNode,In=!1;break e;case 3:case 4:It=s.stateNode.containerInfo,In=!0;break e}s=s.return}if(It===null)throw Error(H(160));d5(i,r,a),It=null,In=!1,i=a.alternate,i!==null&&(i.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)h5(t,e,n),t=t.sibling}var Hl=null;function h5(e,t,n){var l=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(o&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var a=0;a<l.length;a++){var i=l[a];i.ref.impl=i.nextImpl}On(t,e,n),Ln(e),o&4&&(ya(3,e,e.return),Gs(3,e),ya(5,e,e.return));break;case 1:On(t,e,n),Ln(e),o&512&&(pt||l===null||mn(l,l.return)),o&64&&rn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Hl,On(t,e,n),Ln(e),o&512&&(pt||l===null||mn(l,l.return)),o&4)if(o=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(rn)e.stateNode=j5(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,o=a.ownerDocument||a;t:switch(t){case"title":l=o.getElementsByTagName("title")[0],(!l||l[Is]||l[gn]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(t),o.head.insertBefore(l,o.querySelector("head > title"))),vn(l,t,n),l[gn]=e,cn(l),t=l;break e;case"link":if(a=ty("link","href",o).get(t+(n.href||""))){for(i=0;i<a.length;i++)if(l=a[i],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(i,1);break t}}l=o.createElement(t),vn(l,t,n),o.head.appendChild(l);break;case"meta":if(a=ty("meta","content",o).get(t+(n.content||""))){for(i=0;i<a.length;i++)if(l=a[i],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(i,1);break t}}l=o.createElement(t),vn(l,t,n),o.head.appendChild(l);break;default:throw Error(H(468,t))}l[gn]=e,cn(l),t=l}e.stateNode=t}else rn||S0(a,e.type,e.stateNode);else e.stateNode=ey(a,n,e.memoizedProps);else o!==n?(o===null?(t=l.stateNode,t===null||pt||t.parentNode.removeChild(t)):o.count--,n===null?rn||S0(a,e.type,e.stateNode):ey(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&lf(e,e.memoizedProps,l.memoizedProps);break;case 27:On(t,e,n),Ln(e),o&512&&(pt||l===null||mn(l,l.return)),l!==null&&o&4&&lf(e,e.memoizedProps,l.memoizedProps);break;case 5:if(a=Kl,Kl=!1,On(t,e,n),Kl=a,Ln(e),o&512&&(pt||l===null||mn(l,l.return)),e.flags&32){t=e.stateNode;try{ar(t,""),st=!0}catch(f){wt(e,e.return,f)}}o&4&&e.stateNode!=null&&(t=e.memoizedProps,lf(e,t,l!==null?l.memoizedProps:t)),o&1024&&(af=!0);break;case 6:if(On(t,e,n),Ln(e),o&4){if(e.stateNode===null)throw Error(H(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,st=!0}catch(f){wt(e,e.return,f)}}break;case 3:if(st=!1,xu=null,a=Hl,Hl=Os(t.containerInfo),On(t,e,n),Hl=a,Ln(e),o&4&&l!==null&&l.memoizedState.isDehydrated)try{mr(t.containerInfo)}catch(f){wt(e,e.return,f)}af&&(af=!1,m5(e)),st=!1;break;case 4:o=Kl,Kl=rn,l=H1(),a=Hl,Hl=Os(e.stateNode.containerInfo),On(t,e,n),Ln(e),Hl=a,st&&ss&&(Qu=!0),st=l,Kl=o;break;case 12:On(t,e,n),Ln(e);break;case 31:On(t,e,n),Ln(e),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eu(e,t)));break;case 13:On(t,e,n),Ln(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(hd=nl()),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eu(e,t)));break;case 22:a=e.memoizedState!==null,i=l!==null&&l.memoizedState!==null;var r=rn,s=pt,d=Kl;rn=r||a,Kl=d||a,pt=s||i,On(t,e,n),pt=s,Kl=d,rn=r,Ln(e),o&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||l===null||i||rn||pt||(t=i||pt,n=rn,l=pt,rn=a||rn,pt=t,Wo(e,2),rn=n,pt=l),!a&&Kl||a0(e,a)),o&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,eu(e,n))));break;case 19:On(t,e,n),Ln(e),o&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,eu(e,t)));break;case 30:o&512&&(pt||l===null||mn(l,l.return)),o=H1(),a=ss,i=(n&335544064)===n,r=e.memoizedProps,ss=i&&Ho(r.default,r.update)!=="none",On(t,e,n),Ln(e),i&&l!==null&&st&&(e.flags|=4),ss=a,st=o;break;case 21:break;case 7:o&512&&(pt||l===null||mn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:On(t,e,n),Ln(e)}}function Ln(e){var t=e.flags;if(t&2){try{for(var n,l=e.return;l!==null;){if(n5(l)){n=l;break}l=l.return}l=null;for(var o=e.return;o!==null;){if(ch(o)){var a=o.stateNode;l===null?l=[a]:l.push(a)}if(sh(o))break;o=o.return}var i=l;if(n==null)throw Error(H(160));switch(n.tag){case 27:var r=n.stateNode,s=of(e);Xu(e,s,r,i);break;case 5:var d=n.stateNode;n.flags&32&&(ar(d,""),n.flags&=-33);var f=of(e);Xu(e,f,d,i);break;case 3:case 4:var h=n.stateNode.containerInfo,_=of(e);Pf(e,_,h,i);break;default:throw Error(H(161))}}catch(p){wt(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function m5(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;m5(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,hr=!0,t.reset(),hr=!1),e=e.sibling}}function Ai(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)g5(t,e),t=t.sibling;else r5(t,!1)}function g5(e,t){var n=e.alternate;if(n===null)e0(e,!1);else switch(e.tag){case 3:if(o0=Jl=!1,Rg(),Ai(t,e),!Jl&&!Qu){if(e=to,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var o=e[l+1];X5(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),o0=!0}to=null;break;case 5:Ai(t,e);break;case 4:l=Jl,Jl=!1,Ai(t,e),Jl&&(Qu=!0),Jl=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?e0(e,!1):Ai(t,e));break;case 30:l=Jl,o=Rg(),Jl=!1,Ai(t,e),Jl&&(e.flags|=4);var a=e.memoizedProps,i=e.stateNode;t=Ao(a,i),i=Ao(n.memoizedProps,i);var r=Ho(a.default,a.update);r==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,qn=0,t=uh(e,n,t,i,r,a,!0),qn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(sr(e,e.memoizedProps.onUpdate),to=o):o!==null&&(o.push.apply(o,to),to=o),Jl=(e.flags&32)!==0?!0:l;break;default:Ai(t,e)}}function Pl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)s5(e,t.alternate,t),t=t.sibling}function Wo(e,t){for(e=e.child;e!==null;){var n=e,l=t;switch(n.tag){case 0:case 11:case 14:case 15:ya(4,n,n.return),Wo(n,l);break;case 1:mn(n,n.return);var o=n.stateNode;typeof o.componentWillUnmount=="function"&&t5(n,n.return,o),Wo(n,l);break;case 27:(l&2)!==0&&J5(n.stateNode,n.type,n.memoizedProps);case 5:mn(n,n.return),n.tag!==5&&n.tag!==27||ps(n),Wo(n,l);break;case 6:ps(n);break;case 26:mn(n,n.return),o=n.stateNode,n.memoizedState!==null||o===null||pt||o.parentNode.removeChild(o),Wo(n,l);break;case 22:n.memoizedState===null&&Wo(n,l);break;case 30:mn(n,n.return),Wo(n,l);break;case 7:mn(n,n.return);default:Wo(n,l)}e=e.sibling}}function Bl(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var l=t.alternate,o=e,a=t,i=a.flags,r=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Bl(o,a,n),Gs(4,a);break;case 1:if(Bl(o,a,n),l=a,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(f){wt(l,l.return,f)}if(l=a,o=l.updateQueue,o!==null){var s=l.stateNode;try{var d=o.shared.hiddenCallbacks;if(d!==null)for(o.shared.hiddenCallbacks=null,o=0;o<d.length;o++)cp(d[o],s)}catch(f){wt(l,l.return,f)}}r&&i&64&&e5(a),eo(a,a.return);break;case 27:(n&2)!==0&&l5(a);case 5:a.tag!==5&&a.tag!==27||Tg(a),Bl(o,a,n),r&&l===null&&i&4&&Jf(a),eo(a,a.return);break;case 6:Tg(a);break;case 26:s=a.stateNode,a.memoizedState!==null||s===null||rn||S0(Os(s.ownerDocument),a.type,s),Bl(o,a,n),r&&l===null&&i&4&&Jf(a),eo(a,a.return);break;case 12:Bl(o,a,n);break;case 31:Bl(o,a,n),r&&i&4&&_5(o,a);break;case 13:Bl(o,a,n),r&&i&4&&f5(o,a);break;case 22:a.memoizedState===null&&Bl(o,a,n),eo(a,a.return);break;case 30:Bl(o,a,n),eo(a,a.return);break;case 7:eo(a,a.return);default:Bl(o,a,n)}t=t.sibling}}function dh(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&qs(n))}function _h(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&qs(e))}function pl(e,t,n,l){var o=(n&335544064)===n;if(t.subtreeFlags&(o?10262:10256))for(t=t.child;t!==null;)y5(e,t,n,l),t=t.sibling;else o&&i5(t)}function y5(e,t,n,l){var o=(n&335544064)===n;o&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&yu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:pl(e,t,n,l),a&2048&&Gs(9,t);break;case 1:pl(e,t,n,l);break;case 3:pl(e,t,n,l),o&&o0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&qs(a)));break;case 12:if(a&2048){pl(e,t,n,l),a=t.stateNode;try{var i=t.memoizedProps,r=i.id,s=i.onPostCommit;typeof s=="function"&&s(r,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(d){wt(t,t.return,d)}}else pl(e,t,n,l);break;case 31:pl(e,t,n,l);break;case 13:pl(e,t,n,l);break;case 23:break;case 22:i=t.stateNode,r=t.alternate,t.memoizedState!==null?(o&&r!==null&&r.memoizedState===null&&yu(r),i._visibility&2?pl(e,t,n,l):bs(e,t)):(o&&r!==null&&r.memoizedState!==null&&yu(t),i._visibility&2?pl(e,t,n,l):(i._visibility|=2,zi(e,t,n,l,(t.subtreeFlags&10256)!==0||!1))),a&2048&&dh(r,t);break;case 24:pl(e,t,n,l),a&2048&&_h(t.alternate,t);break;case 30:o&&(a=t.alternate,a!==null&&(so(a.child,!0),so(t.child,!0))),pl(e,t,n,l);break;default:pl(e,t,n,l)}}function zi(e,t,n,l,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,i=t,r=n,s=l,d=i.flags;switch(i.tag){case 0:case 11:case 15:zi(a,i,r,s,o),Gs(8,i);break;case 23:break;case 22:var f=i.stateNode;i.memoizedState!==null?f._visibility&2?zi(a,i,r,s,o):bs(a,i):(f._visibility|=2,zi(a,i,r,s,o)),o&&d&2048&&dh(i.alternate,i);break;case 24:zi(a,i,r,s,o),o&&d&2048&&_h(i.alternate,i);break;default:zi(a,i,r,s,o)}t=t.sibling}}function bs(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,l=t,o=l.flags;switch(l.tag){case 22:bs(n,l),o&2048&&dh(l.alternate,l);break;case 24:bs(n,l),o&2048&&_h(l.alternate,l);break;default:bs(n,l)}t=t.sibling}}var Xa=8192;function Ya(e,t,n){if(e.subtreeFlags&Xa)for(e=e.child;e!==null;)p5(e,t,n),e=e.sibling}function p5(e,t,n){switch(e.tag){case 26:Ya(e,t,n),e.flags&Xa&&(e.memoizedState!==null?E4(n,Hl,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ly(n,e)));break;case 5:Ya(e,t,n),e.flags&Xa&&(e=e.stateNode,(t&335544128)===t&&ly(n,e));break;case 3:case 4:var l=Hl;Hl=Os(e.stateNode.containerInfo),Ya(e,t,n),Hl=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Xa,Xa=16777216,Ya(e,t,n),Xa=l):Ya(e,t,n));break;case 30:if((e.flags&Xa)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var o=e.stateNode;o.paired=null,el===null&&(el=new Map),el.set(l,o)}Ya(e,t,n);break;default:Ya(e,t,n)}}function b5(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ts(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];sn=l,x5(l,e)}b5(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)v5(e),e=e.sibling}function v5(e){switch(e.tag){case 0:case 11:case 15:ts(e),e.flags&2048&&ya(9,e,e.return);break;case 3:ts(e);break;case 12:ts(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,pu(e)):ts(e);break;default:ts(e)}}function pu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var l=t[n];sn=l,x5(l,e)}b5(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ya(8,t,t.return),pu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,pu(t));break;default:pu(t)}e=e.sibling}}function x5(e,t){for(;sn!==null;){var n=sn;switch(n.tag){case 0:case 11:case 15:ya(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:qs(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,sn=l;else e:for(n=e;sn!==null;){l=sn;var o=l.sibling,a=l.return;if(u5(l),l===n){sn=null;break e}if(o!==null){o.return=a,sn=o;break e}sn=a}}}var kw={getCacheForType:function(e){var t=yn(Pt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return yn(Pt).controller.signal}},Cw=typeof WeakMap=="function"?WeakMap:Map,ft=0,Nt=null,Ve=null,Fe=0,vt=0,Kn=null,ta=!1,vr=!1,fh=!1,Lo=0,Vt=0,pa=0,Za=0,Gu=0,tl=0,rr=0,vs=null,Xn=null,r0=!1,hd=0,w5=0,Vu=1/0,Wu=null,ua=null,Xt=0,Ul=null,oi=null,ro=0,s0=0,c0=null,S5=null,er=null,tr=null,nr=null,xs=0,bu=null;function al(){return(ft&2)!==0&&Fe!==0?Fe&-Fe:ve.T!==null?mh():Ey()}function k5(){if(tl===0)if((Fe&536870912)===0||Ye){var e=jc;jc<<=1,(jc&3932160)===0&&(jc=262144),tl=e}else tl=536870912;return e=xn.current,e!==null&&(e.flags|=32),tl}function sr(e,t){if(t!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Q5(Ao(e.memoizedProps,n))),tr===null&&(tr=[]),tr.push(t.bind(null,l))}}function Gn(e,t,n){(e===Nt&&(vt===2||vt===9)||e.cancelPendingCommit!==null)&&(cr(e,0),na(e,Fe,tl,!1)),js(e,n),((ft&2)===0||e!==Nt)&&(e===Nt&&((ft&2)===0&&(Za|=n),Vt===4&&na(e,Fe,tl,!1)),uo(e))}function C5(e,t,n){if((ft&6)!==0)throw Error(H(327));var l=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ys(e,t),o=l?Tw(e,t):rf(e,t,!0),a=l;do{if(o===0){vr&&!l&&na(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Mw(n)){o=rf(e,t,!1),a=!1;continue}if(o===2){if(a=t,e.errorRecoveryDisabledLanes&a)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var r=e;o=vs;var s=r.current.memoizedState.isDehydrated;if(s&&(cr(r,i).flags|=256),i=rf(r,i,!1),i!==2&&i!==6){if(fh&&!s){r.errorRecoveryDisabledLanes|=a,Za|=a,o=4;break e}a=Xn,Xn=o,a!==null&&(Xn===null?Xn=a:Xn.push.apply(Xn,a))}o=i}if(a=!1,o!==2)continue}}if(o===1){cr(e,0),na(e,t,0,!0);break}e:{switch(l=e,a=o,a){case 0:case 1:throw Error(H(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:na(l,t,tl,!ta);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(H(329))}if((t&62914560)===t&&(o=hd+300-nl(),10<o)){if(na(l,t,tl,!ta),ed(l,0,!0)!==0)break e;ro=t,l.timeoutHandle=yh(Dg.bind(null,l,n,Xn,Wu,r0,t,tl,Za,rr,ta,a,"Throttled",-0,0),o);break e}Dg(l,n,Xn,Wu,r0,t,tl,Za,rr,ta,a,null,-0,0)}}break}while(!0);uo(e)}function Dg(e,t,n,l,o,a,i,r,s,d,f,h,_,p){e.timeoutHandle=-1;var w=t.subtreeFlags,T=(a&335544064)===a;if(h=null,(T||w&8192||(w&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:lo},el=null,p5(t,a,h),T&&(w=h,T=e.containerInfo,T=(T.nodeType===9?T:T.ownerDocument).__reactViewTransition,T!=null&&(w.count++,w.waitingForViewTransition=!0,w=Ls.bind(w),T.finished.then(w,w))),w=(a&62914560)===a?hd-nl():(a&4194048)===a?w5-nl():0,w=T4(h,w),w!==null)){ro=a,e.cancelPendingCommit=w(Og.bind(null,e,t,a,n,l,o,i,r,s,d,f,h,null,_,p)),na(e,a,i,!d);return}Og(e,t,a,n,l,o,i,r,s,d,f,h)}function Mw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var o=n[l],a=o.getSnapshot;o=o.value;try{if(!il(a(),o))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function na(e,t,n,l){t=wy(e,t),t&=~Gu,t&=~Za,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var o=t;0<o;){var a=31-ol(o),i=1<<a;l[a]=-1,o&=~i}n!==0&&ky(e,n,t)}function md(){return(ft&6)===0?(Vs(0,!1),!1):!0}function hh(){if(Ve!==null){if(vt===0)var e=Ve.return;else e=Ve,Eo=ci=null,K0(e),Ki=null,Ts=0,e=Ve;for(;e!==null;)Pp(e.alternate,e),e=e.return;Ve=null}}function cr(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,Ww(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ro=0,hh(),Nt=e,Ve=n=To(e.current,null),Fe=t,vt=0,Kn=null,ta=!1,vr=Ys(e,t),fh=!1,rr=tl=Gu=Za=pa=Vt=0,Xn=vs=null,r0=!1,Lo=wy(e,t),ad(),n}function M5(e,t){Be=null,ve.H=Yu,t===pr||t===sd?(t=ag(),vt=3):t===X0?(t=ag(),vt=4):vt=t===ah?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Kn=t,Ve===null&&(Vt=1,ju(e,Sl(t,e.current)))}function E5(){var e=xn.current;return e===null?!0:(Fe&4194048)===Fe?Rn===null:(Fe&62914560)===Fe||(Fe&536870912)!==0?e===Rn:!1}function T5(){var e=ve.H;return ve.H=Yu,e===null?Yu:e}function N5(){var e=ve.A;return ve.A=kw,e}function Fu(){Vt=4,ta||(Fe&4194048)!==Fe&&xn.current!==null||(vr=!0),(pa&134217727)===0&&(Za&134217727)===0||Nt===null||na(Nt,Fe,tl,!1)}function rf(e,t,n){var l=ft;ft|=2;var o=T5(),a=N5();(Nt!==e||Fe!==t)&&(Wu=null,cr(e,t)),t=!1;var i=Vt;e:do try{if(vt!==0&&Ve!==null){var r=Ve,s=Kn;switch(vt){case 8:hh(),i=6;break e;case 3:case 2:case 9:case 6:xn.current===null&&(t=!0);var d=vt;if(vt=0,Kn=null,Gi(e,r,s,d),n&&vr){i=0;break e}break;default:d=vt,vt=0,Kn=null,Gi(e,r,s,d)}}Ew(),i=Vt;break}catch(f){M5(e,f)}while(!0);return t&&e.shellSuspendCounter++,Eo=ci=null,ft=l,ve.H=o,ve.A=a,Ve===null&&(Nt=null,Fe=0,ad()),i}function Ew(){for(;Ve!==null;)R5(Ve)}function Tw(e,t){var n=ft;ft|=2;var l=T5(),o=N5();Nt!==e||Fe!==t?(Wu=null,Vu=nl()+500,cr(e,t)):vr=Ys(e,t);e:do try{if(vt!==0&&Ve!==null){t=Ve;var a=Kn;t:switch(vt){case 1:vt=0,Kn=null,Gi(e,t,a,1);break;case 2:case 9:if(og(a)){vt=0,Kn=null,zg(t);break}t=function(){vt!==2&&vt!==9||Nt!==e||(vt=7),uo(e)},a.then(t,t);break e;case 3:vt=7;break e;case 4:vt=5;break e;case 7:og(a)?(vt=0,Kn=null,zg(t)):(vt=0,Kn=null,Gi(e,t,a,7));break;case 5:var i=null;switch(Ve.tag){case 26:i=Ve.memoizedState;case 5:case 27:var r=Ve;if(i?t2(i):r.stateNode.complete){vt=0,Kn=null;var s=r.sibling;if(s!==null)Ve=s;else{var d=r.return;d!==null?(Ve=d,gd(d)):Ve=null}break t}}vt=0,Kn=null,Gi(e,t,a,5);break;case 6:vt=0,Kn=null,Gi(e,t,a,6);break;case 8:hh(),Vt=6;break e;default:throw Error(H(462))}}Nw();break}catch(f){M5(e,f)}while(!0);return Eo=ci=null,ve.H=l,ve.A=o,ft=n,Ve!==null?0:(Nt=null,Fe=0,ad(),Vt)}function Nw(){for(;Ve!==null&&!Gv();)R5(Ve)}function R5(e){var t=Jp(e.alternate,e,Lo);e.memoizedProps=e.pendingProps,t===null?gd(e):Ve=t}function zg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=xg(n,t,t.pendingProps,t.type,void 0,Fe);break;case 11:t=xg(n,t,t.pendingProps,t.type.render,t.ref,Fe);break;case 5:K0(t);var l=t;l===un&&(Ye?(zu(l),l.tag===5&&l.stateNode!=null&&(Bt=l.stateNode)):(zu(l),Ye=!0));default:Pp(n,t),t=Ve=ep(t,Lo),t=Jp(n,t,Lo)}e.memoizedProps=e.pendingProps,t===null?gd(e):Ve=t}function Gi(e,t,n,l){Eo=ci=null,K0(t),Ki=null,Ts=0;var o=t.return;try{if(gw(e,o,t,n,Fe)){Vt=1,ju(e,Sl(n,e.current)),Ve=null;return}}catch(a){if(o!==null)throw Ve=o,a;Vt=1,ju(e,Sl(n,e.current)),Ve=null;return}t.flags&32768?(Ye||l===1?e=!0:vr||(Fe&536870912)!==0?e=!1:(ta=e=!0,(l===2||l===9||l===3||l===6)&&(l=xn.current,l!==null&&l.tag===13&&(l.flags|=16384))),A5(t,e)):gd(t)}function gd(e){var t=e;do{if((t.flags&32768)!==0){A5(t,ta);return}e=t.return;var n=vw(t.alternate,t,Lo);if(n!==null){Ve=n;return}if(t=t.sibling,t!==null){Ve=t;return}Ve=t=e}while(t!==null);Vt===0&&(Vt=5)}function A5(e,t){do{var n=xw(e.alternate,e);if(n!==null){n.flags&=32767,Ve=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Ve=e;return}Ve=e=n}while(e!==null);Vt=6,Ve=null}function Og(e,t,n,l,o,a,i,r,s,d,f,h){e.cancelPendingCommit=null;do yd();while(Xt!==0);if((ft&6)!==0)throw Error(H(327));if(t!==null){if(t===e.current)throw Error(H(177));e===Nt&&(Ve=Nt=null,Fe=0),oi=t,Ul=e,ro=n,c0=o,S5=l,Rw(e,t,n,i,r,s,h)}}function Rw(e,t,n,l,o,a,i){var r=t.lanes|t.childLanes;if(s0=r,r|=H0,nx(e,n,r,l,o,a),tr=null,(n&335544064)===n?(nr=ow(e),l=10262):(nr=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Bw(Tu,function(){return f0(),null})):(e.callbackNode=null,e.callbackPriority=0),qu=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=ve.T,ve.T=null,o=ht.p,ht.p=2,a=ft,ft|=4;try{ww(e,t,n)}finally{ft=a,ht.p=o,ve.T=l}}Xt=1,qu?er=e4(i,e.containerInfo,nr,u0,d0,Dw,_0,f0,Aw,null,null):(u0(),d0(),_0())}function Aw(e){if(Xt!==0){var t=Ul.onRecoverableError;t(e,{componentStack:null})}}function Dw(){Xt===3&&(Xt=0,g5(oi,Ul),Xt=4)}function u0(){if(Xt===1){Xt=0;var e=Ul,t=oi,n=ro,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=ve.T,ve.T=null;var o=ht.p;ht.p=2;var a=ft;ft|=4;try{ss=Qu=!1,h5(t,e,n),n=y0;var i=Gy(e.containerInfo),r=n.focusedElem,s=n.selectionRange;if(i!==r&&r&&r.ownerDocument&&Qy(r.ownerDocument.documentElement,r)){if(s!==null&&B0(r)){var d=s.start,f=s.end;if(f===void 0&&(f=d),"selectionStart"in r)r.selectionStart=d,r.selectionEnd=Math.min(f,r.value.length);else{var h=r.ownerDocument||document,_=h&&h.defaultView||window;if(_.getSelection){var p=_.getSelection(),w=r.textContent.length,T=Math.min(s.start,w),M=s.end===void 0?T:Math.min(s.end,w);!p.extend&&T>M&&(i=M,M=T,T=i);var y=Z1(r,T),x=Z1(r,M);if(y&&x&&(p.rangeCount!==1||p.anchorNode!==y.node||p.anchorOffset!==y.offset||p.focusNode!==x.node||p.focusOffset!==x.offset)){var g=h.createRange();g.setStart(y.node,y.offset),p.removeAllRanges(),T>M?(p.addRange(g),p.extend(x.node,x.offset)):(g.setEnd(x.node,x.offset),p.addRange(g))}}}}for(h=[],p=r;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<h.length;r++){var k=h[r];k.element.scrollLeft=k.left,k.element.scrollTop=k.top}}hr=!!g0,y0=g0=null}finally{ft=a,ht.p=o,ve.T=l}}e.current=t,Xt=2}}function d0(){if(Xt===2){Xt=0;var e=Ul,t=oi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=ve.T,ve.T=null;var l=ht.p;ht.p=2;var o=ft;ft|=4;try{s5(e,t.alternate,t)}finally{ft=o,ht.p=l,ve.T=n}}Xt=3}}function _0(){if(Xt===4||Xt===3){Xt=0;var e=er;er=null,Vv();var t=Ul,n=oi,l=ro,o=S5,a=(l&335544064)===l?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Xt=5:(Xt=0,oi=Ul=null,D5(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(ua=null),R0(l),n=n.stateNode,ll&&typeof ll.onCommitFiberRoot=="function")try{ll.onCommitFiberRoot(Us,n,void 0,(n.current.flags&128)===128)}catch{}if(o!==null){n=ve.T,a=ht.p,ht.p=2,ve.T=null;try{for(var i=t.onRecoverableError,r=0;r<o.length;r++){var s=o[r];i(s.value,{componentStack:s.stack})}}finally{ve.T=n,ht.p=a}}if(o=tr,i=nr,nr=null,o!==null&&(tr=null,i===null&&(i=[]),e!==null))for(s=0;s<o.length;s++)n=(0,o[s])(i),n!==void 0&&e.finished.finally(n);(ro&3)!==0&&yd(),uo(t),a=t.pendingLanes,(l&261930)!==0&&(a&42)!==0?t===bu?xs++:(xs=0,bu=t):(xs=0,bu=null),Vs(0,!1)}}function D5(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,qs(t)))}function yd(){return er!==null&&(er.skipTransition(),er=null),u0(),d0(),_0(),f0()}function f0(){if(Xt!==5)return!1;var e=Ul,t=s0;s0=0;var n=R0(ro),l=ve.T,o=ht.p;try{ht.p=32>n?32:n,ve.T=null,n=c0,c0=null;var a=Ul,i=ro;if(Xt=0,oi=Ul=null,ro=0,(ft&6)!==0)throw Error(H(331));var r=ft;if(ft|=4,v5(a.current),y5(a,a.current,i,n),ft=r,Vs(0,!1),ll&&typeof ll.onPostCommitFiberRoot=="function")try{ll.onPostCommitFiberRoot(Us,a)}catch{}return!0}finally{ht.p=o,ve.T=l,D5(e,t)}}function Lg(e,t,n){t=Sl(n,t),t=Gf(e.stateNode,t,2),e=ra(e,t,2),e!==null&&(js(e,2),uo(e))}function wt(e,t,n){if(e.tag===3)Lg(e,e,n);else for(;t!==null;){if(t.tag===3){Lg(t,e,n);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ua===null||!ua.has(l))){e=Sl(n,e),n=Vp(2),l=ra(t,n,2),l!==null&&(Wp(n,l,t,e),js(l,2),uo(l));break}}t=t.return}}function sf(e,t,n){var l=e.pingCache;if(l===null){l=e.pingCache=new Cw;var o=new Set;l.set(t,o)}else o=l.get(t),o===void 0&&(o=new Set,l.set(t,o));o.has(n)||(fh=!0,o.add(n),e=zw.bind(null,e,t,n),t.then(e,e))}function zw(e,t,n){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Nt===e&&(Fe&n)===n&&((Vt===4||Vt===3&&(Fe&62914560)===Fe&&300>nl()-hd)&&(ft&2)===0?cr(e,0):Gu|=n,rr===Fe&&(rr=0)),uo(e)}function z5(e,t){t===0&&(t=Sy()),e=si(e,t),e!==null&&(js(e,t),uo(e))}function Ow(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),z5(e,n)}function Lw(e,t){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(H(314))}l!==null&&l.delete(t),z5(e,n)}function Bw(e,t){return T0(e,t)}var ur=null,Oi=null,h0=!1,Zu=!1,cf=!1,la=0;function uo(e){e!==Oi&&e.next===null&&(Oi===null?ur=Oi=e:Oi=Oi.next=e),Zu=!0,h0||(h0=!0,$w())}function Vs(e,t){if(!cf&&Zu){cf=!0;do for(var n=!1,l=ur;l!==null;){if(!t)if(e!==0){var o=l.pendingLanes;if(o===0)var a=0;else{var i=l.suspendedLanes,r=l.pingedLanes;a=(1<<31-ol(42|e)+1)-1,a&=o&~(i&~r),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Bg(l,a))}else a=Fe,a=ed(l,l===Nt?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(a&3)===0||Ys(l,a)||(n=!0,Bg(l,a));l=l.next}while(n);cf=!1}}function Hw(){O5()}function O5(){Zu=h0=!1;var e=0;la!==0&&Vw()&&(e=la);for(var t=nl(),n=null,l=ur;l!==null;){var o=l.next,a=L5(l,t);a===0?(l.next=null,n===null?ur=o:n.next=o,o===null&&(Oi=n)):(n=l,(e!==0||(a&3)!==0)&&(Zu=!0)),l=o}Xt!==0&&Xt!==5||Vs(e,!1),la!==0&&(la=0)}function L5(e,t){for(var n=e.suspendedLanes,l=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var i=31-ol(a),r=1<<i,s=o[i];s===-1?((r&n)===0||(r&l)!==0)&&(o[i]=tx(r,t)):s<=t&&(e.expiredLanes|=r),a&=~r}if(t=Nt,n=Fe,n=ed(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===t&&(vt===2||vt===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Y_(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Ys(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(l!==null&&Y_(l),R0(n)){case 2:case 8:n=vy;break;case 32:n=Tu;break;case 268435456:n=xy;break;default:n=Tu}return l=B5.bind(null,e),n=T0(n,l),e.callbackPriority=t,e.callbackNode=n,t}return l!==null&&l!==null&&Y_(l),e.callbackPriority=2,e.callbackNode=null,2}function B5(e,t){if(Xt!==0&&Xt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(yd()&&e.callbackNode!==n)return null;var l=Fe;return l=ed(e,e===Nt?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(C5(e,l,t),L5(e,nl()),e.callbackNode!=null&&e.callbackNode===n?B5.bind(null,e):null)}function Bg(e,t){if(yd())return null;C5(e,t,!0)}function $w(){Fw(function(){(ft&6)!==0?T0(by,Hw):O5()})}function mh(){if(la===0){var e=ei;e===0&&(e=Yc,Yc<<=1,(Yc&261888)===0&&(Yc=256)),la=e}return la}function Hg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ru(e)}function Uw(e,t,n,l,o){if(t==="submit"&&n&&n.stateNode===o){var a=Hg((o[Wn]||null).action),i=l.submitter;i&&(t=(t=i[Wn]||null)?Hg(t.formAction):i.getAttribute("formAction"),t!==null&&(a=t,i=null));var r=new nd("action","action",null,l,o);e.push({event:r,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(la!==0){var s=new FormData(o,i);qf(n,{pending:!0,data:s,method:o.method,action:a},null,s)}}else typeof a=="function"&&(r.preventDefault(),s=new FormData(o,i),qf(n,{pending:!0,data:s,method:o.method,action:a},a,s))},currentTarget:o}]})}}for(tu=0;tu<zf.length;tu++)nu=zf[tu],$g=nu.toLowerCase(),Ug=nu[0].toUpperCase()+nu.slice(1),Yl($g,"on"+Ug);var nu,$g,Ug,tu;Yl(Wy,"onAnimationEnd");Yl(Fy,"onAnimationIteration");Yl(Zy,"onAnimationStart");Yl("dblclick","onDoubleClick");Yl("focusin","onFocus");Yl("focusout","onBlur");Yl(Zx,"onTransitionRun");Yl(Kx,"onTransitionStart");Yl(Jx,"onTransitionCancel");Yl(Ky,"onTransitionEnd");or("onMouseEnter",["mouseout","mouseover"]);or("onMouseLeave",["mouseout","mouseover"]);or("onPointerEnter",["pointerout","pointerover"]);or("onPointerLeave",["pointerout","pointerover"]);ii("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ii("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ii("onBeforeInput",["compositionend","keypress","textInput","paste"]);ii("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ii("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ii("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var As="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(As));function H5(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],o=l.event;l=l.listeners;e:{var a=void 0;if(t)for(var i=l.length-1;0<=i;i--){var r=l[i],s=r.instance,d=r.currentTarget;if(r=r.listener,s!==a&&o.isPropagationStopped())break e;a=r,o.currentTarget=d;try{a(o)}catch(f){Ru(f)}o.currentTarget=null,a=s}else for(i=0;i<l.length;i++){if(r=l[i],s=r.instance,d=r.currentTarget,r=r.listener,s!==a&&o.isPropagationStopped())break e;a=r,o.currentTarget=d;try{a(o)}catch(f){Ru(f)}o.currentTarget=null,a=s}}}}function Ge(e,t){var n=t[z1];n===void 0&&(n=t[z1]=new Set);var l=e+"__bubble";n.has(l)||($5(t,e,2,!1),n.add(l))}function uf(e,t,n){var l=0;t&&(l|=4),$5(n,e,l,t)}var lu="_reactListening"+Math.random().toString(36).slice(2);function gh(e){if(!e[lu]){e[lu]=!0,Ny.forEach(function(n){n!=="selectionchange"&&(Yw.has(n)||uf(n,!1,e),uf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[lu]||(t[lu]=!0,uf("selectionchange",!1,t))}}function $5(e,t,n,l){switch(s2(t)){case 2:var o=D4;break;case 8:o=z4;break;default:o=Sh}n=o.bind(null,t,n,e),o=void 0,!Nf||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),l?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function df(e,t,n,l,o){var a=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var r=l.stateNode.containerInfo;if(r===o)break;if(i===4)for(i=l.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===o)return;i=i.return}for(;r!==null;){if(i=qa(r),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){l=a=i;continue e}r=r.parentNode}}l=l.return}Hy(function(){var d=a,f=D0(n),h=[];e:{var _=Jy.get(e);if(_!==void 0){var p=nd,w=e;switch(e){case"keypress":if(cu(n)===0)break e;case"keydown":case"keyup":p=Mx;break;case"focusin":w="focus",p=G_;break;case"focusout":w="blur",p=G_;break;case"beforeblur":case"afterblur":p=G_;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=j1;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=hx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Ax;break;case Wy:case Fy:case Zy:p=yx;break;case Ky:p=zx;break;case"scroll":case"scrollend":p=_x;break;case"wheel":p=Lx;break;case"copy":case"cut":case"paste":p=bx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=X1;break;case"submit":p=Nx;break;case"toggle":case"beforetoggle":p=Hx}var T=(t&4)!==0,M=!T&&(e==="scroll"||e==="scrollend"),y=T?_!==null?_+"Capture":null:_;T=[];for(var x=d,g;x!==null;){var k=x;if(g=k.stateNode,k=k.tag,k!==5&&k!==26&&k!==27||g===null||y===null||(k=Ss(x,y),k!=null&&T.push(Ds(x,k,g))),M)break;x=x.return}0<T.length&&(_=new p(_,w,null,n,f),h.push({event:_,listeners:T}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",_=e==="mouseout"||e==="pointerout",p&&n!==Tf&&(w=n.relatedTarget||n.fromElement)&&(qa(w)||w[gr]))break e;(_||p)&&(w=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,_?(p=n.relatedTarget||n.toElement,_=d,p=p?qa(p):null,p!==null&&(M=$s(p),T=p.tag,p!==M||T!==5&&T!==27&&T!==6)&&(p=null)):(_=null,p=d),_!==p&&(T=j1,k="onMouseLeave",y="onMouseEnter",x="mouse",(e==="pointerout"||e==="pointerover")&&(T=X1,k="onPointerLeave",y="onPointerEnter",x="pointer"),M=_==null?w:is(_),g=p==null?w:is(p),w=new T(k,x+"leave",_,n,f),w.target=M,w.relatedTarget=g,k=null,qa(f)===d&&(T=new T(y,x+"enter",p,n,f),T.target=g,T.relatedTarget=M,k=T),M=k,T=_&&p?gf(_,p,jw):null,_!==null&&Yg(h,w,_,T,!1),p!==null&&M!==null&&Yg(h,M,p,T,!0)))}e:{if(_=d?is(d):window,p=_.nodeName&&_.nodeName.toLowerCase(),p==="select"||p==="input"&&_.type==="file")var I=V1;else if(G1(_))if(Xy)I=Vx;else{I=Qx;var K=qx}else p=_.nodeName,!p||p.toLowerCase()!=="input"||_.type!=="checkbox"&&_.type!=="radio"?d&&A0(d.elementType)&&(I=V1):I=Gx;if(I&&(I=I(e,d))){Iy(h,I,n,f);break e}K&&K(e,_,d)}switch(K=d?is(d):window,e){case"focusin":(G1(K)||K.contentEditable==="true")&&(Yi=K,Af=d,ds=null);break;case"focusout":ds=Af=Yi=null;break;case"mousedown":Df=!0;break;case"contextmenu":case"mouseup":case"dragend":Df=!1,K1(h,n,f);break;case"selectionchange":if(Fx)break;case"keydown":case"keyup":K1(h,n,f)}var R;if(L0)e:{switch(e){case"compositionstart":var V="onCompositionStart";break e;case"compositionend":V="onCompositionEnd";break e;case"compositionupdate":V="onCompositionUpdate";break e}V=void 0}else Ui?Yy(e,n)&&(V="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(V="onCompositionStart");V&&(Uy&&n.locale!=="ko"&&(Ui||V!=="onCompositionStart"?V==="onCompositionEnd"&&Ui&&(R=$y()):(Po=f,z0="value"in Po?Po.value:Po.textContent,Ui=!0)),K=Ku(d,V),0<K.length&&(V=new I1(V,e,null,n,f),h.push({event:V,listeners:K}),R?V.data=R:(R=jy(n),R!==null&&(V.data=R)))),(R=Ux?Yx(e,n):jx(e,n))&&(V=Ku(d,"onBeforeInput"),0<V.length&&(K=new I1("onBeforeInput","beforeinput",null,n,f),h.push({event:K,listeners:V}),K.data=R)),Uw(h,e,d,n,f)}H5(h,t)})}function Ds(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ku(e,t){for(var n=t+"Capture",l=[];e!==null;){var o=e,a=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||a===null||(o=Ss(e,n),o!=null&&l.unshift(Ds(e,o,a)),o=Ss(e,t),o!=null&&l.push(Ds(e,o,a))),e.tag===3)return l;e=e.return}return[]}function jw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yg(e,t,n,l,o){for(var a=t._reactName,i=[];n!==null&&n!==l;){var r=n,s=r.alternate,d=r.stateNode;if(r=r.tag,s!==null&&s===l)break;r!==5&&r!==26&&r!==27||d===null||(s=d,o?(d=Ss(n,a),d!=null&&i.unshift(Ds(n,d,s))):o||(d=Ss(n,a),d!=null&&i.push(Ds(n,d,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Iw=/\r\n?/g,Xw=/\u0000|\uFFFD/g;function jg(e){return(typeof e=="string"?e:""+e).replace(Iw,`
`).replace(Xw,"")}function U5(e,t){return t=jg(t),jg(e)===t}function xt(e,t,n,l,o,a){switch(n){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||ar(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&ar(e,""+l);else return;break;case"className":Xc(e,"class",l);break;case"tabIndex":Xc(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Xc(e,n,l);break;case"style":By(e,l,a);return;case"data":if(t!=="object"){Xc(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=ru(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&xt(e,t,"name",o.name,o,null),xt(e,t,"formEncType",o.formEncType,o,null),xt(e,t,"formMethod",o.formMethod,o,null),xt(e,t,"formTarget",o.formTarget,o,null)):(xt(e,t,"encType",o.encType,o,null),xt(e,t,"method",o.method,o,null),xt(e,t,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=ru(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=lo);return;case"onScroll":l!=null&&Ge("scroll",e);return;case"onScrollEnd":l!=null&&Ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(H(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(H(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=ru(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":Ge("beforetoggle",e),Ge("toggle",e),iu(e,"popover",l);break;case"xlinkActuate":ko(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ko(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ko(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ko(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ko(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ko(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ko(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ko(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ko(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":iu(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=ux.get(n)||n,iu(e,n,l);else return}st=!0}function m0(e,t,n,l,o,a){switch(n){case"style":By(e,l,a);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(H(61));if(n=l.__html,n!=null){if(o.children!=null)throw Error(H(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")ar(e,l);else if(typeof l=="number"||typeof l=="bigint")ar(e,""+l);else return;break;case"onScroll":l!=null&&Ge("scroll",e);return;case"onScrollEnd":l!=null&&Ge("scrollend",e);return;case"onClick":l!=null&&(e.onclick=lo);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ry.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(o=n.endsWith("Capture"),a=n.slice(2,o?n.length-7:void 0),t=e[Wn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,o),typeof l=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,l,o);break e}st=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):iu(e,n,l)}return}st=!0}function vn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ge("error",e),Ge("load",e);var l=!1,o=!1,a;for(a in n)if(n.hasOwnProperty(a)){var i=n[a];if(i!=null)switch(a){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(H(137,t));default:xt(e,t,a,i,n,null)}}o&&xt(e,t,"srcSet",n.srcSet,n,null),l&&xt(e,t,"src",n.src,n,null);return;case"input":Ge("invalid",e);var r=a=i=o=null,s=null,d=null;for(l in n)if(n.hasOwnProperty(l)){var f=n[l];if(f!=null)switch(l){case"name":o=f;break;case"type":i=f;break;case"checked":s=f;break;case"defaultChecked":d=f;break;case"value":a=f;break;case"defaultValue":r=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(H(137,t));break;default:xt(e,t,l,f,n,null)}}zy(e,a,r,s,d,i,o,!1);return;case"select":Ge("invalid",e),l=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(r=n[o],r!=null))switch(o){case"value":a=r;break;case"defaultValue":i=r;break;case"multiple":l=r;default:xt(e,t,o,r,n,null)}t=a,n=i,e.multiple=!!l,t!=null?Wi(e,!!l,t,!1):n!=null&&Wi(e,!!l,n,!0);return;case"textarea":Ge("invalid",e),a=o=l=null;for(i in n)if(n.hasOwnProperty(i)&&(r=n[i],r!=null))switch(i){case"value":l=r;break;case"defaultValue":o=r;break;case"children":a=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(H(91));break;default:xt(e,t,i,r,n,null)}Ly(e,l,o,a);return;case"option":for(s in n)n.hasOwnProperty(s)&&(l=n[s],l!=null)&&(s==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":xt(e,t,s,l,n,null));return;case"dialog":Ge("beforetoggle",e),Ge("toggle",e),Ge("cancel",e),Ge("close",e);break;case"iframe":case"object":Ge("load",e);break;case"video":case"audio":for(l=0;l<As.length;l++)Ge(As[l],e);break;case"image":Ge("error",e),Ge("load",e);break;case"details":Ge("toggle",e);break;case"embed":case"source":case"link":Ge("error",e),Ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in n)if(n.hasOwnProperty(d)&&(l=n[d],l!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(H(137,t));default:xt(e,t,d,l,n,null)}return;default:if(A0(t)){for(f in n)n.hasOwnProperty(f)&&(l=n[f],l!==void 0&&m0(e,t,f,l,n,void 0));return}}for(r in n)n.hasOwnProperty(r)&&(l=n[r],l!=null&&xt(e,t,r,l,n,null))}var qw={};function Qw(e,t,n,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,a=null,i=null,r=null,s=null,d=null,f=null;for(p in n){var h=n[p];if(n.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=h;default:l.hasOwnProperty(p)||xt(e,t,p,null,l,h)}}for(var _ in l){var p=l[_];if(h=n[_],l.hasOwnProperty(_)&&(p!=null||h!=null))switch(_){case"type":p!==h&&(st=!0),a=p;break;case"name":p!==h&&(st=!0),o=p;break;case"checked":p!==h&&(st=!0),d=p;break;case"defaultChecked":p!==h&&(st=!0),f=p;break;case"value":p!==h&&(st=!0),i=p;break;case"defaultValue":p!==h&&(st=!0),r=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(H(137,t));break;default:p!==h&&xt(e,t,_,p,l,h)}}Ef(e,i,r,s,d,f,a,o);return;case"select":p=i=r=_=null;for(a in n)if(s=n[a],n.hasOwnProperty(a)&&s!=null)switch(a){case"value":break;case"multiple":p=s;default:l.hasOwnProperty(a)||xt(e,t,a,null,l,s)}for(o in l)if(a=l[o],s=n[o],l.hasOwnProperty(o)&&(a!=null||s!=null))switch(o){case"value":a!==s&&(st=!0),_=a;break;case"defaultValue":a!==s&&(st=!0),r=a;break;case"multiple":a!==s&&(st=!0),i=a;default:a!==s&&xt(e,t,o,a,l,s)}t=r,n=i,l=p,_!=null?Wi(e,!!n,_,!1):!!l!=!!n&&(t!=null?Wi(e,!!n,t,!0):Wi(e,!!n,n?[]:"",!1));return;case"textarea":p=_=null;for(r in n)if(o=n[r],n.hasOwnProperty(r)&&o!=null&&!l.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:xt(e,t,r,null,l,o)}for(i in l)if(o=l[i],a=n[i],l.hasOwnProperty(i)&&(o!=null||a!=null))switch(i){case"value":o!==a&&(st=!0),_=o;break;case"defaultValue":o!==a&&(st=!0),p=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(H(91));break;default:o!==a&&xt(e,t,i,o,l,a)}Oy(e,_,p);return;case"option":for(var w in n)_=n[w],n.hasOwnProperty(w)&&_!=null&&!l.hasOwnProperty(w)&&(w==="selected"?e.selected=!1:xt(e,t,w,null,l,_));for(s in l)_=l[s],p=n[s],l.hasOwnProperty(s)&&_!==p&&(_!=null||p!=null)&&(s==="selected"?(_!==p&&(st=!0),e.selected=_&&typeof _!="function"&&typeof _!="symbol"):xt(e,t,s,_,l,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)_=n[T],n.hasOwnProperty(T)&&_!=null&&!l.hasOwnProperty(T)&&xt(e,t,T,null,l,_);for(d in l)if(_=l[d],p=n[d],l.hasOwnProperty(d)&&_!==p&&(_!=null||p!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(H(137,t));break;default:xt(e,t,d,_,l,p)}return;default:if(A0(t)){for(var M in n)_=n[M],n.hasOwnProperty(M)&&_!==void 0&&!l.hasOwnProperty(M)&&m0(e,t,M,void 0,l,_);for(f in l)_=l[f],p=n[f],!l.hasOwnProperty(f)||_===p||_===void 0&&p===void 0||m0(e,t,f,_,l,p);return}}for(var y in n)_=n[y],n.hasOwnProperty(y)&&_!=null&&!l.hasOwnProperty(y)&&xt(e,t,y,null,l,_);for(h in l)_=l[h],p=n[h],!l.hasOwnProperty(h)||_===p||_==null&&p==null||xt(e,t,h,_,l,p)}function Ig(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Gw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var o=n[l],a=o.transferSize,i=o.initiatorType,r=o.duration;if(a&&r&&Ig(i)){for(i=0,r=o.responseEnd,l+=1;l<n.length;l++){var s=n[l],d=s.startTime;if(d>r)break;var f=s.transferSize,h=s.initiatorType;f&&Ig(h)&&(s=s.responseEnd,i+=f*(s<r?1:(r-d)/(s-d)))}if(--l,t+=8*(a+i)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var g0=null,y0=null;function zs(e){return e.nodeType===9?e:e.ownerDocument}function Xg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y5(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function j5(e,t,n,l){return n=zs(n).createElement(e),n[gn]=l,n[Wn]=t,vn(n,e,t),cn(n),n}function p0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _f=null;function Vw(){var e=window.event;return e&&e.type==="popstate"?e===_f?!1:(_f=e,!0):(_f=null,!1)}var yh=typeof setTimeout=="function"?setTimeout:void 0,Ww=typeof clearTimeout=="function"?clearTimeout:void 0,qg=typeof Promise=="function"?Promise:void 0,Qg=typeof requestAnimationFrame=="function"?requestAnimationFrame:yh,Fw=typeof queueMicrotask=="function"?queueMicrotask:typeof qg<"u"?function(e){return qg.resolve(null).then(e).catch(Zw)}:yh;function Zw(e){setTimeout(function(){throw e})}function va(e){return e==="head"}function Gg(e,t){var n=t,l=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(o),mr(t);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")hf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,hf(n);for(var a=n.firstChild;a;){var i=a.nextSibling,r=a.nodeName;a[Is]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=i}}else n==="body"&&hf(e.ownerDocument.body);n=o}while(n);mr(t)}function Vg(e,t){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function I5(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var o=l=0;o<t.length;o++){var a=t[o];0<a.width&&0<a.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function X5(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function q5(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function b0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return q5(t,n,e)}function Kw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return q5(t,n,e)}function Jw(e){return e.documentElement.clientHeight}function Pw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function e4(e,t,n,l,o,a,i,r,s){var d=t.nodeType===9?t:t.ownerDocument;try{var f=d.startViewTransition({update:function(){var _=d.defaultView,p=_.navigation&&_.navigation.transition,w=d.fonts.status;l();var T=[];if(w==="loaded"&&(Jw(d),d.fonts.status==="loading"&&T.push(d.fonts.ready)),w=T.length,e!==null)for(var M=e.suspenseyImages,y=0,x=0;x<M.length;x++){var g=M[x];if(!g.complete){var k=g.getBoundingClientRect();if(0<k.bottom&&0<k.right&&k.top<_.innerHeight&&k.left<_.innerWidth){if(y+=n2(g),y>wu){T.length=w;break}g=new Promise(Pw.bind(g)),T.push(g)}}}if(0<T.length)return _=Promise.race([Promise.all(T),new Promise(function(I){return setTimeout(I,500)})]).then(o,o),(p?Promise.allSettled([p.finished,_]):_).then(a,a);if(o(),p)return p.finished.then(a,a);a()},types:n});d.__reactViewTransition=f;var h=[];return f.ready.then(function(){for(var _=d.documentElement.getAnimations({subtree:!0}),p=0;p<_.length;p++){var w=_[p],T=w.effect,M=T.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){h.push(w),w=T.getKeyframes();for(var y=M=void 0,x=!0,g=0;g<w.length;g++){var k=w[g],I=k.width;if(M===void 0)M=I;else if(M!==I){x=!1;break}if(I=k.height,y===void 0)y=I;else if(y!==I){x=!1;break}delete k.width,delete k.height,k.transform==="none"&&delete k.transform}x&&M!==void 0&&y!==void 0&&(T.setKeyframes(w),x=getComputedStyle(T.target,T.pseudoElement),x.width!==M||x.height!==y)&&(x=w[0],x.width=M,x.height=y,x=w[w.length-1],x.width=M,x.height=y,T.setKeyframes(w))}}i()},function(_){d.__reactViewTransition===f&&(d.__reactViewTransition=null);try{typeof _=="object"&&_!==null&&_.name==="InvalidStateError"&&(_.message==="View transition was skipped because document visibility state is hidden."||_.message==="Skipping view transition because document visibility state has become hidden."||_.message==="Skipping view transition because viewport size changed."||_.message==="Transition was aborted because of invalid state")&&(_=null),_!==null&&s(_)}finally{l(),o(),i()}}),f.finished.finally(function(){for(var _=0;_<h.length;_++)h[_].cancel();d.__reactViewTransition===f&&(d.__reactViewTransition=null),r()}),f}catch{return l(),o(),i(),null}}function Qa(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Qa.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Rt({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Qa.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),l=[],o=0;o<n.length;o++){var a=n[o].effect;a!==null&&a.target===e&&a.pseudoElement===t&&l.push(n[o])}return l};Qa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Q5(e){return{name:e,group:new Qa("group",e),imagePair:new Qa("image-pair",e),old:new Qa("old",e),new:new Qa("new",e)}}function rl(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}rl.prototype.addEventListener=function(e,t,n){var l=null,o=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(G5(a,e,t,n)===-1){var i=this,r=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(r=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),l!==null&&(o=i.removeEventListener.bind(i,e,t,n),l.addEventListener("abort",o,{once:!0}),o=l.removeEventListener.bind(l,"abort",o)),l=dr(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:r,cleanup:o}),Vn(this._fragmentFiber.child,!1,t4,e,r,l)}this._eventListeners=a}};function t4(e,t,n,l){return on(e).addEventListener(t,n,l),!1}rl.prototype.removeEventListener=function(e,t,n){var l=this._eventListeners;if(l!==null&&(t=G5(l,e,t,n),t!==-1)){var o=l[t];n=o.attachedListener;var a=o.cleanup;o=dr(o.optionsOrUseCapture),Vn(this._fragmentFiber.child,!1,n4,e,n,o),l.splice(t,1),a!==null&&a()}};function n4(e,t,n,l){return on(e).removeEventListener(t,n,l),!1}function dr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Wg(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function G5(e,t,n,l){if(e.length===0)return-1;l=Wg(l);for(var o=0;o<e.length;o++){var a=e[o];if(a.type===t&&a.listener===n&&Wg(a.optionsOrUseCapture)===l)return o}return-1}rl.prototype.dispatchEvent=function(e){var t=ai(this._fragmentFiber);if(t===null)return!0;t=on(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var o=0;o<n.length;o++){var a=n[o];l.addEventListener(a.type,a.attachedListener,dr(a.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),n)for(o=0;o<n.length;o++)a=n[o],l.removeEventListener(a.type,a.attachedListener,dr(a.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)};rl.prototype.focus=function(e){Vn(this._fragmentFiber.child,!0,V5,e,void 0,void 0)};function V5(e,t){return e.tag===6?!1:(e=on(e),h4(e,t))}rl.prototype.focusLast=function(e){var t=[];Vn(this._fragmentFiber.child,!0,ph,t,void 0,void 0);for(var n=t.length-1;0<=n&&!V5(t[n],e);n--);};function ph(e,t){return t.push(e),!1}rl.prototype.blur=function(){var e=ai(this._fragmentFiber);e!==null&&(e=on(e),e=zs(e).activeElement,e!==null&&Vn(this._fragmentFiber.child,!1,l4,e,void 0,void 0))};function l4(e,t){return e.tag===6?!1:(e=on(e),e===t||e.contains(t)?(t.blur(),!0):!1)}rl.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Vn(this._fragmentFiber.child,!1,o4,e,void 0,void 0)};function o4(e,t){return e.tag===6||(e=on(e),t.observe(e)),!1}rl.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Vn(this._fragmentFiber.child,!1,a4,e,void 0,void 0);for(var n=t=0;n<$l.length;n++){var l=$l[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):$l[t++]=l}$l.length=t}};function a4(e,t){return e.tag===6||(e=on(e),t.unobserve(e)),!1}var $l=[],ff=!1;function i4(e,t,n){$l.push({fragmentInstance:e,observer:t,instance:n}),ff||(ff=!0,m4(function(){ff=!1;var l=$l;$l=[];for(var o=0;o<l.length;o++){var a=l[o];a.observer.unobserve(a.instance)}}))}rl.prototype.getClientRects=function(){var e=[];return Vn(this._fragmentFiber.child,!1,r4,e,void 0,void 0),e};function r4(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=on(e),t.push.apply(t,e.getClientRects());return!1}rl.prototype.getRootNode=function(e){var t=ai(this._fragmentFiber);return t===null?this:on(t).getRootNode(e)};rl.prototype.compareDocumentPosition=function(e){var t=ai(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Vn(this._fragmentFiber.child,!1,ph,n,void 0,void 0);var l=on(t);if(n.length===0){if(n=l,E1(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var o=l=n.compareDocumentPosition(e);return n===e?o=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=my(t)[1],n===null?o=Node.DOCUMENT_POSITION_PRECEDING:(e=on(n).compareDocumentPosition(e),o=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=on(n[0]),o=on(n[n.length-1]);var a=E1(this._fragmentFiber)?t.parentElement:l;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),r=o.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||r&Node.DOCUMENT_POSITION_CONTAINED_BY;return r=l&&a&&i&Node.DOCUMENT_POSITION_FOLLOWING&&r&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||a&&o===e||s||r?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!a&&o===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||s4(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function s4(e,t,n,l,o){var a=qa(o);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=o.ownerDocument,o===a||o===a.documentElement||o===a.body;e:{for(a=t,t=ai(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=gf(n,a,T1),t===null?t=!1:(Vn(t,!0,$v,a,n),a=Li,Li=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===l)&&(t=gf(l,a,T1),t===null?t=!1:(Vn(t,!0,Uv,a,l),a=Li,mf=Li=null,t=a!==null)),t):!1}function Fg(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}rl.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(H(566));var t=[];Vn(this._fragmentFiber.child,!1,ph,t,void 0,void 0);var n=e!==!1;if(t.length===0){var l=my(this._fragmentFiber);if(l=n?l[1]||l[0]||ai(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=on(l),Fg(e,n);return}if(l=on(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?t.length-1:0;l!==(n?-1:t.length);){var o=t[l];o.tag===6?(o=on(o),Fg(o,n)):on(o).scrollIntoView(e),l+=n?-1:1}};function c4(e,t){return e=on(e),W5(e,t),!1}function W5(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function F5(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var o=n[l];e.addEventListener(o.type,o.attachedListener,dr(o.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var i=0,r=0;r<$l.length;r++){var s=$l[r];(s.fragmentInstance!==t||s.observer!==a||s.instance!==e)&&($l[i++]=s)}$l.length=i,a.observe(e)}),W5(e,t))}function u4(e,t){var n=t._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var o=n[l];e.removeEventListener(o.type,o.attachedListener,dr(o.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?i4(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function v0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":v0(n),td(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function d4(e,t,n,l){for(;e.nodeType===1;){var o=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Is])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Cl(e.nextSibling),e===null)break}return null}function _4(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Cl(e.nextSibling),e===null))return null;return e}function Z5(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Cl(e.nextSibling),e===null))return null;return e}function x0(e){return e.data==="$?"||e.data==="$~"}function bh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function f4(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var l=function(){t(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Cl(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var w0=null;function Zg(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Cl(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Kg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function h4(e,t){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function m4(e){Qg(function(){Qg(function(t){return e(t)})})}function K5(e,t,n){switch(t=zs(n),e){case"html":if(e=t.documentElement,!e)throw Error(H(452));return e;case"head":if(e=t.head,!e)throw Error(H(453));return e;case"body":if(e=t.body,!e)throw Error(H(454));return e;default:throw Error(H(451))}}function J5(e,t,n){for(var l in n){var o=n[l];n.hasOwnProperty(l)&&o!=null&&xt(e,t,l,null,qw,o)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===lo&&(e.onclick=null),td(e)}function hf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);td(e)}var Ml=new Map,Jg=new Set;function Os(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var $o=ht.d;ht.d={f:g4,r:y4,D:p4,C:b4,L:v4,m:x4,X:S4,S:w4,M:k4};function g4(){var e=$o.f(),t=md();return e||t}function y4(e){var t=yr(e);t!==null&&t.tag===5&&t.type==="form"?Bp(t):$o.r(e)}var xr=typeof document>"u"?null:document;function P5(e,t,n){var l=xr;if(l&&typeof t=="string"&&t){var o=wl(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof n=="string"&&(o+='[crossorigin="'+n+'"]'),Jg.has(o)||(Jg.add(o),e={rel:e,crossOrigin:n,href:t},l.querySelector(o)===null&&(t=l.createElement("link"),vn(t,"link",e),cn(t),l.head.appendChild(t)))}}function p4(e){$o.D(e),P5("dns-prefetch",e,null)}function b4(e,t){$o.C(e,t),P5("preconnect",e,t)}function v4(e,t,n){$o.L(e,t,n);var l=xr;if(l&&e&&t){var o='link[rel="preload"][as="'+wl(t)+'"]';t==="image"&&n&&n.imageSrcSet?(o+='[imagesrcset="'+wl(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(o+='[imagesizes="'+wl(n.imageSizes)+'"]')):o+='[href="'+wl(e)+'"]';var a=o;switch(t){case"style":a=_r(e);break;case"script":a=wr(e)}if(!(Ml.has(a)||(e=Rt({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ml.set(a,e),l.querySelector(o)!==null||t==="style"&&l.querySelector(Ws(a))||t==="script"&&l.querySelector(Fs(a))))){var i=l.createElement("link");vn(i,"link",e),t==="style"&&(i[Nu]=!0,i.onload=i.onerror=function(){Ty(i)}),cn(i),l.head.appendChild(i)}}}function x4(e,t){$o.m(e,t);var n=xr;if(n&&e){var l=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+wl(l)+'"][href="'+wl(e)+'"]',a=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=wr(e)}if(!Ml.has(a)&&(e=Rt({rel:"modulepreload",href:e},t),Ml.set(a,e),n.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Fs(a)))return}l=n.createElement("link"),vn(l,"link",e),cn(l),n.head.appendChild(l)}}}function w4(e,t,n){$o.S(e,t,n);var l=xr;if(l&&e){var o=Vi(l).hoistableStyles,a=_r(e);t=t||"default";var i=o.get(a);if(!i){var r={loading:0,preload:null};if(i=l.querySelector(Ws(a)))r.loading=5;else{e=Rt({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ml.get(a))&&vh(e,n);var s=i=l.createElement("link");cn(s),vn(s,"link",e),s._p=new Promise(function(d,f){s.onload=d,s.onerror=f}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,vu(i,t,l)}i={type:"stylesheet",instance:i,count:1,state:r},o.set(a,i)}}}function S4(e,t){$o.X(e,t);var n=xr;if(n&&e){var l=Vi(n).hoistableScripts,o=wr(e),a=l.get(o);a||(a=n.querySelector(Fs(o)),a||(e=Rt({src:e,async:!0},t),(t=Ml.get(o))&&xh(e,t),a=n.createElement("script"),cn(a),vn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},l.set(o,a))}}function k4(e,t){$o.M(e,t);var n=xr;if(n&&e){var l=Vi(n).hoistableScripts,o=wr(e),a=l.get(o);a||(a=n.querySelector(Fs(o)),a||(e=Rt({src:e,async:!0,type:"module"},t),(t=Ml.get(o))&&xh(e,t),a=n.createElement("script"),cn(a),vn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},l.set(o,a))}}function Pg(e,t,n,l){var o=(o=oa.current)?Os(o):null;if(!o)throw Error(H(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=_r(n.href),t=Vi(o).hoistableStyles,l=t.get(n),l||(l={type:"style",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=_r(n.href);var a=Vi(o).hoistableStyles,i=a.get(e);if(i||(o=o.ownerDocument||o,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,i),(a=o.querySelector(Ws(e)))?a._p||(i.instance=a,i.state.loading=5):(a=Ml.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ml.set(e,a)),C4(o,e,a,i.state))),t&&l===null)throw Error(H(528,""));return i}if(t&&l!==null)throw Error(H(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=wr(n),t=Vi(o).hoistableScripts,l=t.get(n),l||(l={type:"script",instance:null,count:0,state:null},t.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(H(444,e))}}function _r(e){return'href="'+wl(e)+'"'}function Ws(e){return'link[rel="stylesheet"]['+e+"]"}function e2(e){return Rt({},e,{"data-precedence":e.precedence,precedence:null})}function C4(e,t,n,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Nu]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[Nu]=!0,t.onload=t.onerror=Ty.bind(null,t),vn(t,"link",n),cn(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function wr(e){return'[src="'+wl(e)+'"]'}function Fs(e){return"script[async]"+e}function ey(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+wl(n.href)+'"]');if(l)return t.instance=l,cn(l),l;var o=Rt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),cn(l),vn(l,"style",o),vu(l,n.precedence,e),t.instance=l;case"stylesheet":o=_r(n.href);var a=e.querySelector(Ws(o));if(a)return t.state.loading|=4,t.instance=a,cn(a),a;l=e2(n),(o=Ml.get(o))&&vh(l,o),a=(e.ownerDocument||e).createElement("link"),cn(a);var i=a;return i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),vn(a,"link",l),t.state.loading|=4,vu(a,n.precedence,e),t.instance=a;case"script":return a=wr(n.src),(o=e.querySelector(Fs(a)))?(t.instance=o,cn(o),o):(l=n,(o=Ml.get(a))&&(l=Rt({},n),xh(l,o)),e=e.ownerDocument||e,o=e.createElement("script"),cn(o),vn(o,"link",l),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(H(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,vu(l,n.precedence,e));return t.instance}function vu(e,t,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,a=o,i=0;i<l.length;i++){var r=l[i];if(r.dataset.precedence===t)a=r;else if(a!==o)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function vh(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function xh(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var xu=null;function ty(e,t,n){if(xu===null){var l=new Map,o=xu=new Map;o.set(n,l)}else o=xu,l=o.get(n),l||(l=new Map,o.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),o=0;o<n.length;o++){var a=n[o];if(!(a[Is]||a[gn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var i=a.getAttribute(t)||"";i=e+i;var r=l.get(i);r?r.push(a):l.set(i,[a])}}return l}function S0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function M4(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ny(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function t2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function n2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ly(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=n2(t),e.suspenseyImages.push(t)),e=N4.bind(e),t.decode().then(e,e))}function E4(e,t,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var o=_r(l.href),a=t.querySelector(Ws(o));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ls.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,cn(a);return}a=t.ownerDocument||t,l=e2(l),(o=Ml.get(o))&&vh(l,o),a=a.createElement("link"),cn(a);var i=a;i._p=new Promise(function(r,s){i.onload=r,i.onerror=s}),vn(a,"link",l),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ls.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var wu=0;function T4(e,t){return e.stylesheets&&e.count===0&&Su(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&Su(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&wu===0&&(wu=62500*Gw());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Su(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>wu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function l2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Su(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ls(){this.count--,l2(this)}function N4(){this.imgCount--,l2(this)}var Ju=null;function Su(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ju=new Map,t.forEach(R4,e),Ju=null,Ls.call(e))}function R4(e,t){if(!(t.state.loading&4)){var n=Ju.get(e);if(n)var l=n.get(null);else{n=new Map,Ju.set(e,n);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<o.length;a++){var i=o[a];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),l=i)}l&&n.set(null,l)}o=t.instance,i=o.getAttribute("data-precedence"),a=n.get(i)||l,a===l&&n.set(null,o),n.set(i,o),this.count++,l=Ls.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),a?a.parentNode.insertBefore(o,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var fr={$$typeof:no,Provider:null,Consumer:null,_currentValue:Ga,_currentValue2:Ga,_threadCount:0};function A4(e,t,n,l,o,a,i,r,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=j_(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=j_(0),this.hiddenUpdates=j_(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=a,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function o2(e,t,n,l,o,a,i,r,s,d,f,h){return e=new A4(e,t,n,i,s,d,f,h,r),t=1,a===!0&&(t|=24),a=Qn(3,null,null,t),e.current=a,a.stateNode=e,t=j0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:l,isDehydrated:n,cache:t},q0(a),e}function a2(e){return e?(e=Xi,e):Xi}function i2(e,t,n,l,o,a){o=a2(o),l.context===null?l.context=o:l.pendingContext=o,l=ia(t),l.payload={element:n},a=a===void 0?null:a,a!==null&&(l.callback=a),n=ra(e,l,t),n!==null&&(Gn(n,e,t),fs(n,e,t))}function oy(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function wh(e,t){oy(e,t),(e=e.alternate)&&oy(e,t)}function r2(e){if(e.tag===13||e.tag===31){var t=si(e,67108864);t!==null&&Gn(t,e,67108864),wh(e,67108864)}}function ay(e){if(e.tag===13||e.tag===31){var t=al();t=N0(t);var n=si(e,t);n!==null&&Gn(n,e,t),wh(e,t)}}var hr=!0;function D4(e,t,n,l){var o=ve.T;ve.T=null;var a=ht.p;try{ht.p=2,Sh(e,t,n,l)}finally{ht.p=a,ve.T=o}}function z4(e,t,n,l){var o=ve.T;ve.T=null;var a=ht.p;try{ht.p=8,Sh(e,t,n,l)}finally{ht.p=a,ve.T=o}}function Sh(e,t,n,l){if(hr){var o=k0(l);if(o===null)df(e,t,l,Pu,n),iy(e,l);else if(L4(o,e,t,n,l))l.stopPropagation();else if(iy(e,l),t&4&&-1<O4.indexOf(e)){for(;o!==null;){var a=yr(o);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var i=ja(a.pendingLanes);if(i!==0){var r=a;for(r.pendingLanes|=2,r.entangledLanes|=2;i;){var s=1<<31-ol(i);r.entanglements[1]|=s,i&=~s}uo(a),(ft&6)===0&&(Vu=nl()+500,Vs(0,!1))}}break;case 31:case 13:r=si(a,2),r!==null&&Gn(r,a,2),md(),wh(a,2)}if(a=k0(l),a===null&&df(e,t,l,Pu,n),a===o)break;o=a}o!==null&&l.stopPropagation()}else df(e,t,l,null,n)}}function k0(e){return e=D0(e),kh(e)}var Pu=null;function kh(e){if(Pu=null,e=qa(e),e!==null){var t=$s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=_y(t),e!==null)return e;e=null}else if(n===31){if(e=fy(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Pu=e,null}function s2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Wv()){case by:return 2;case vy:return 8;case Tu:case Fv:return 32;case xy:return 268435456;default:return 32}default:return 32}}var C0=!1,da=null,_a=null,fa=null,Bs=new Map,Hs=new Map,Ko=[],O4="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function iy(e,t){switch(e){case"focusin":case"focusout":da=null;break;case"dragenter":case"dragleave":_a=null;break;case"mouseover":case"mouseout":fa=null;break;case"pointerover":case"pointerout":Bs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hs.delete(t.pointerId)}}function ns(e,t,n,l,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:l,nativeEvent:a,targetContainers:[o]},t!==null&&(t=yr(t),t!==null&&r2(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function L4(e,t,n,l,o){switch(t){case"focusin":return da=ns(da,e,t,n,l,o),!0;case"dragenter":return _a=ns(_a,e,t,n,l,o),!0;case"mouseover":return fa=ns(fa,e,t,n,l,o),!0;case"pointerover":var a=o.pointerId;return Bs.set(a,ns(Bs.get(a)||null,e,t,n,l,o)),!0;case"gotpointercapture":return a=o.pointerId,Hs.set(a,ns(Hs.get(a)||null,e,t,n,l,o)),!0}return!1}function c2(e){var t=qa(e.target);if(t!==null){var n=$s(t);if(n!==null){if(t=n.tag,t===13){if(t=_y(n),t!==null){e.blockedOn=t,D1(e.priority,function(){ay(n)});return}}else if(t===31){if(t=fy(n),t!==null){e.blockedOn=t,D1(e.priority,function(){ay(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ku(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=k0(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);Tf=l,n.target.dispatchEvent(l),Tf=null}else return t=yr(n),t!==null&&r2(t),e.blockedOn=n,!1;t.shift()}return!0}function ry(e,t,n){ku(e)&&n.delete(t)}function B4(){C0=!1,da!==null&&ku(da)&&(da=null),_a!==null&&ku(_a)&&(_a=null),fa!==null&&ku(fa)&&(fa=null),Bs.forEach(ry),Hs.forEach(ry)}function ou(e,t){e.blockedOn===t&&(e.blockedOn=null,C0||(C0=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,B4)))}var au=null;function sy(e){au!==e&&(au=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){au===e&&(au=null);for(var t=0;t<e.length;t+=3){var n=e[t],l=e[t+1],o=e[t+2];if(typeof l!="function"){if(kh(l||n)===null)continue;break}var a=yr(n);a!==null&&(e.splice(t,3),t-=3,qf(a,{pending:!0,data:o,method:n.method,action:l},l,o))}}))}function mr(e){function t(s){return ou(s,e)}da!==null&&ou(da,e),_a!==null&&ou(_a,e),fa!==null&&ou(fa,e),Bs.forEach(t),Hs.forEach(t);for(var n=0;n<Ko.length;n++){var l=Ko[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Ko.length&&(n=Ko[0],n.blockedOn===null);)c2(n),n.blockedOn===null&&Ko.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var o=n[l],a=n[l+1],i=o[Wn]||null;if(typeof a=="function")i||sy(n);else if(i){var r=null;if(a&&a.hasAttribute("formAction")){if(o=a,i=a[Wn]||null)r=i.formAction;else if(kh(o)!==null)continue}else r=i.action;typeof r=="function"?n[l+1]=r:(n.splice(l,3),l-=3),sy(n)}}}function u2(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(i){return o=i})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function Ch(e){this._internalRoot=e}pd.prototype.render=Ch.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(H(409));var n=t.current,l=al();i2(n,l,e,t,null,null)};pd.prototype.unmount=Ch.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;i2(e.current,2,null,e,null,null),md(),t[gr]=null}};function pd(e){this._internalRoot=e}pd.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ey();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ko.length&&t!==0&&t<Ko[n].priority;n++);Ko.splice(n,0,e),n===0&&c2(e)}};var cy=uy.version;if(cy!=="19.3.1")throw Error(H(527,cy,"19.3.1"));ht.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(H(188)):(e=Object.keys(e).join(","),Error(H(268,e)));return e=Hv(t),e=e!==null?hy(e):null,e=e===null?null:e.stateNode,e};var H4={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ve,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ls=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ls.isDisabled&&ls.supportsFiber))try{Us=ls.inject(H4),ll=ls}catch{}var ls;bd.createRoot=function(e,t){if(!dy(e))throw Error(H(299));var n=!1,l="",o=qp,a=Qp,i=Gp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=o2(e,1,!1,null,null,n,l,null,o,a,i,u2),e[gr]=t.current,gh(e),new Ch(t)};bd.hydrateRoot=function(e,t,n){if(!dy(e))throw Error(H(299));var l=!1,o="",a=qp,i=Qp,r=Gp,s=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=o2(e,1,!0,t,n??null,l,o,s,a,i,r,u2),t.context=a2(null),n=t.current,l=al(),l=N0(l),o=ia(l),o.callback=null,ra(n,o,l),n=l,t.current.lanes=n,js(t,n),uo(t),e[gr]=t.current,gh(e),new pd(t)};bd.version="19.3.1"});var h2=Fl((B7,f2)=>{"use strict";function _2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_2)}catch(e){console.error(e)}}_2(),f2.exports=d2()});var g2=Fl(vd=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $4=Symbol.for("react.transitional.element"),U4=Symbol.for("react.fragment");function m2(e,t,n){var l=null;if(n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),"key"in t){n={};for(var o in t)o!=="key"&&(n[o]=t[o])}else n=t;return t=n.ref,{$$typeof:$4,type:e,key:l,ref:t!==void 0?t:null,props:n}}vd.Fragment=U4;vd.jsx=m2;vd.jsxs=m2});var Wt=Fl(($7,y2)=>{"use strict";y2.exports=g2()});var cl=ke(Yt()),Bb=ke(h2());var Yd=ke(Yt(),1),C=ke(Yt(),1),Id=ke(Yt(),1),ab=ke(Kr(),1),Rr=ke(Yt(),1),Ar=ke(Yt(),1),ib=ke(Kr(),1),rb=ke(Wt(),1),dn=ke(Yt(),1),ac=ke(Yt(),1),cb=ke(Yt(),1),An=ke(Yt(),1),tt=ke(Wt(),1),Uh=ke(Wt(),1),te=ke(Wt(),1),fo=ke(Yt(),1),_b=ke(Kr(),1),fi=ke(Wt(),1),Yh=ke(Wt(),1),_i=ke(Wt(),1),ut=ke(Yt(),1),u=ke(Wt(),1),At=ke(Wt(),1),_n=ke(Yt(),1),ka=ke(Yt(),1),c=ke(Wt(),1),Ce=ke(Yt(),1),Ke=ke(Wt(),1),H8=ke(Yt(),1),Fn=ke(Yt(),1),Vh=ke(Wt(),1),El=ke(Yt(),1),_o=ke(Wt(),1),Sa=ke(Yt(),1),rc=ke(Wt(),1),Mb=ke(Yt(),1),Mr=ke(Wt(),1),Er=ke(Wt(),1),le=ke(Wt(),1),qd=ke(Yt(),1),sc=ke(Wt(),1),Q=ke(Wt(),1),Eb=ke(Yt(),1),K2=["data-feedback-toolbar","data-annotation-popup","data-annotation-marker"],Mh=K2.flatMap(e=>[`:not([${e}])`,`:not([${e}] *)`]).join(""),Hh="feedback-freeze-styles",$h="__agentation_freeze";function Y4(){return typeof window>"u"?{frozen:!1,installed:!0,origSetTimeout:setTimeout,origSetInterval:setInterval,origRAF:t=>0,pausedAnimations:[],frozenTimeoutQueue:[],frozenRAFQueue:[]}:window[$h]??{frozen:!1,installed:!1,origSetTimeout:window.setTimeout.bind(window),origSetInterval:window.setInterval.bind(window),origRAF:window.requestAnimationFrame.bind(window),pausedAnimations:[],frozenTimeoutQueue:[],frozenRAFQueue:[]}}var We=Y4();function J2(){if(typeof window>"u")return;let e=window;We=e[$h]??(e[$h]=We),!We.installed&&(window.setTimeout=(t,n,...l)=>typeof t=="string"?We.origSetTimeout(t,n):We.origSetTimeout((...o)=>{We.frozen?We.frozenTimeoutQueue.push(()=>t(...o)):t(...o)},n,...l),window.setInterval=(t,n,...l)=>typeof t=="string"?We.origSetInterval(t,n):We.origSetInterval((...o)=>{We.frozen||t(...o)},n,...l),window.requestAnimationFrame=t=>We.origRAF(n=>{We.frozen?We.frozenRAFQueue.push(t):t(n)}),We.installed=!0)}var ct=We.origSetTimeout,P2=We.origSetInterval,$d=We.origRAF;function j4(e){return e?K2.some(t=>!!e.closest?.(`[${t}]`)):!1}function I4(){if(typeof document>"u"||(J2(),We.frozen))return;We.frozen=!0,We.frozenTimeoutQueue=[],We.frozenRAFQueue=[];let e=document.getElementById(Hh);e||(e=document.createElement("style"),e.id=Hh),e.textContent=`
    *${Mh},
    *${Mh}::before,
    *${Mh}::after {
      animation-play-state: paused !important;
      transition: none !important;
    }
  `,document.head.appendChild(e),We.pausedAnimations=[];try{document.getAnimations().forEach(t=>{if(t.playState!=="running")return;let n=t.effect?.target;j4(n)||(t.pause(),We.pausedAnimations.push(t))})}catch{}document.querySelectorAll("video").forEach(t=>{t.paused||(t.dataset.wasPaused="false",t.pause())})}function p2(){if(typeof document>"u"||!We.frozen)return;We.frozen=!1;let e=We.frozenTimeoutQueue;We.frozenTimeoutQueue=[];for(let n of e)We.origSetTimeout(()=>{if(We.frozen){We.frozenTimeoutQueue.push(n);return}try{n()}catch(l){console.warn("[agentation] Error replaying queued timeout:",l)}},0);let t=We.frozenRAFQueue;We.frozenRAFQueue=[];for(let n of t)We.origRAF(l=>{if(We.frozen){We.frozenRAFQueue.push(n);return}n(l)});for(let n of We.pausedAnimations)try{n.play()}catch(l){console.warn("[agentation] Error resuming animation:",l)}We.pausedAnimations=[],document.getElementById(Hh)?.remove(),document.querySelectorAll("video").forEach(n=>{n.dataset.wasPaused==="false"&&(n.play().catch(()=>{}),delete n.dataset.wasPaused)})}function b2(){let e=(0,Yd.useMemo)(()=>{let t=0,n=new Set,l=()=>(n.forEach(clearTimeout),n.clear(),++t),o=i=>i===t;return{start:l,isCurrent:o,schedule:(i,r,s)=>{if(!o(i))return;let d=ct(()=>{n.delete(d),o(i)&&r()},s);n.add(d)}}},[]);return(0,Yd.useEffect)(()=>()=>{e.start()},[e]),e}function X4(e,t,n,l){let o=d=>l.get(d.id)??d.id,a=new Map(e.map(d=>[o(d),d])),i=new Map(t.map(d=>[o(d),d])),r=new Set(n.map(d=>d.id)),s=[];for(let d of n){let f=a.get(d.id),h=i.get(d.id);if(f&&!h)continue;let _=h&&f&&h.comment!==f.comment;s.push(_?{...d,comment:h.comment}:d)}for(let[d,f]of i)!a.has(d)&&!r.has(d)&&s.push(f);return s}function cc(e){if(e.tagName!=="IFRAME")return null;try{return e.contentDocument}catch{return null}}function sl(e,t=document){if(e===t)return null;try{return e.defaultView?.frameElement}catch{return null}}function Wh(e){return e.nodeType===11&&"host"in e}function Nr(e){let t=e.getBoundingClientRect(),n=e.offsetWidth?t.width/e.offsetWidth:1,l=e.offsetHeight?t.height/e.offsetHeight:1,o=e.ownerDocument.defaultView?.getComputedStyle(e),a=f=>parseFloat(f||"0")||0,i=a(o?.paddingLeft),r=a(o?.paddingTop),s=e.clientWidth-i-a(o?.paddingRight),d=e.clientHeight-r-a(o?.paddingBottom);return{x:t.left+(e.clientLeft+i)*n,y:t.top+(e.clientTop+r)*l,sx:n,sy:l,width:s*n,height:d*l}}function v2(e){try{let t=new URL(e);return t.origin+t.pathname}catch{return e}}function q4(e,t,n,l=document){let o=sl(e,l);for(;o;){let a=Nr(o);t=a.x+t*a.sx,n=a.y+n*a.sy,o=sl(o.ownerDocument,l)}return{x:t,y:n}}function tn(e,t=document){let n=e.getBoundingClientRect();return eb(e.ownerDocument,n,t)}function eb(e,t,n){if(!sl(e,n))return t;let l=t.left,o=t.top,a=t.right,i=t.bottom,r=sl(e,n);for(;r;){let s=Nr(r);l=Math.max(s.x,s.x+l*s.sx),o=Math.max(s.y,s.y+o*s.sy),a=Math.min(s.x+s.width,s.x+a*s.sx),i=Math.min(s.y+s.height,s.y+i*s.sy),r=sl(r.ownerDocument,n)}return new DOMRect(l,o,Math.max(0,a-l),Math.max(0,i-o))}function jd(e){let t=[];for(let n of e.querySelectorAll("*"))n.tagName==="IFRAME"&&t.push(n),n.shadowRoot&&n.tagName!=="AGENTATION-TOOLBAR"&&t.push(...jd(n.shadowRoot));return t}function Q4(e,t,n,l=document){let o=[];for(let h=sl(e.ownerDocument,l);h;h=sl(h.ownerDocument,l))o.unshift(h);if(!o.length)return;let a=o.map(h=>{let _=Nr(h);return t=(t-_.x)/_.sx,n=(n-_.y)/_.sy,{index:jd(h.ownerDocument).indexOf(h),id:h.id||void 0,url:cc(h)?.URL??""}}),i=e.ownerDocument.defaultView,r=!1;for(let h=e;h;h=h.parentElement)if(["fixed","sticky"].includes(i.getComputedStyle(h).position)){r=!0;break}let s=r?0:i.scrollX,d=r?0:i.scrollY,f=e.getBoundingClientRect();return{path:a,x:t+s,y:n+d,fixed:r,boundingBox:{x:f.left+s,y:f.top+d,width:f.width,height:f.height}}}function G4(e=document){let t=new Map,n=l=>{let o=t.get(l);return o||(o=jd(l),t.set(l,o)),o};return l=>V4(l,e,n)}function V4(e,t=document,n=jd){let l=e.frame;if(!l)return e;let o=t;for(let p of l.path){let w=n(o),T=p.id?w.find(y=>y.id===p.id):w[p.index],M=T&&cc(T);if(!M||v2(M.URL)!==v2(p.url))return null;o=M}let a=o.defaultView,i=l.fixed?0:a.scrollX,r=l.fixed?0:a.scrollY,s=l.x-i,d=l.y-r;for(let p=o,w=sl(o,t);w;w=sl(p,t)){let T=p.defaultView;if(s<0||d<0||s>T.innerWidth||d>T.innerHeight)return null;let M=Nr(w);if(M.width<=0||M.height<=0)return null;s=M.x+s*M.sx,d=M.y+d*M.sy,p=w.ownerDocument}let f=l.boundingBox,h=eb(o,new DOMRect(f.x-i,f.y-r,f.width,f.height),t),_=t.defaultView;return{...e,x:s/_.innerWidth*100,y:d+(e.isFixed?0:_.scrollY),boundingBox:{x:h.x,y:h.y+(e.isFixed?0:_.scrollY),width:h.width,height:h.height}}}function W4(e,t,n){if(!("clientX"in e)||t===n)return e;let l=q4(t,e.clientX,e.clientY,n);return new Proxy(e,{get(o,a){if(a==="clientX")return l.x;if(a==="clientY")return l.y;let i=Reflect.get(o,a,o);return typeof i=="function"?i.bind(o):i}})}function F4(e,t){let n=new Set([e]),l=new Set,o=[],a=new Set,i=!1,r=!1,s,d=(h,_)=>{let p=w=>h.listener(W4(w,_,e));h.handlers.set(_,p),_.addEventListener(h.type,p,h.options)},f=()=>{if(i=!1,!r)return;let h=new Set,_=new Set,p=[],w=T=>{p.push(T);for(let M of T.querySelectorAll("*"))if(!M.matches("agentation-toolbar, [data-agentation-portal]")&&(M.shadowRoot&&w(M.shadowRoot),M.tagName==="IFRAME")){_.add(M);let y=cc(M);y&&!h.has(y)&&(h.add(y),w(y))}};h.add(e),w(e);for(let T of n)if(!h.has(T)){for(let M of l){let y=M.handlers.get(T);y&&T.removeEventListener(M.type,y,M.options),M.handlers.delete(T)}n.delete(T)}for(let T of h)if(!n.has(T)){n.add(T);for(let M of l)d(M,T)}for(let T of a)_.has(T)||T.removeEventListener("load",f);for(let T of _)a.has(T)||T.addEventListener("load",f);a=_,s?.disconnect(),a.forEach(T=>s?.observe(T)),o.forEach(T=>T.disconnect()),o=p.map(T=>{let M=new MutationObserver(y=>{y.some(g=>[...g.addedNodes,...g.removedNodes].some(k=>k.nodeType===1&&!k.closest("agentation-toolbar, [data-agentation-portal]")&&(k.tagName==="IFRAME"||!!k.shadowRoot||!!k.querySelector("iframe"))))&&!i&&(i=!0,queueMicrotask(f))});return M.observe(T,{childList:!0,subtree:!0}),M}),t?.()};return{start(){r||(r=!0,typeof ResizeObserver=="function"&&(s=new ResizeObserver(()=>t?.())),f())},stop(){r=!1,s?.disconnect(),s=void 0,o.forEach(h=>h.disconnect()),o=[];for(let h of a)h.removeEventListener("load",f);a.clear();for(let h of l)for(let[_,p]of h.handlers)_.removeEventListener(h.type,p,h.options);l.clear(),n.clear(),n.add(e)},addEventListener(h,_,p){let w={type:h,listener:_,options:p,handlers:new Map};l.add(w);for(let T of n)d(w,T)},removeEventListener(h,_,p){for(let w of l)if(w.type===h&&w.listener===_){for(let[T,M]of w.handlers)T.removeEventListener(h,M,w.options);l.delete(w)}},querySelectorAll(h){return[...n].flatMap(_=>[..._.querySelectorAll(h)])}}}var Fh=["data-testid","data-test","data-qa","data-cy","data-component"];function nc(e,t=Fh){let n={};for(let l of[...new Set(t)].slice(0,16)){if(!/^[a-zA-Z_][\w:.-]*$/.test(l))continue;let o=e.getAttribute(l);o!=null&&o.length<=500&&Object.defineProperty(n,l,{value:o,enumerable:!0})}return n}function Z4(e,t=Fh){return Object.entries(nc(e,t)).filter(([n,l])=>/^data-[a-z0-9_-]+$/.test(n)&&l.length<=120).slice(0,2).map(([n,l])=>`[${n}="${l.replace(/[\\"\n\r\f\0]/g,o=>o==="\\"||o==='"'?`\\${o}`:`\\${o.charCodeAt(0).toString(16)} `)}"]`).join("")}function Tr(e){if(e.parentElement)return e.parentElement;let t=e.getRootNode();return Wh(t)?t.host:null}function Sn(e,t){let n=e;for(;n;){if(n.matches(t))return n;n=Tr(n)}return null}function tb(e,t=4,n){let l=[],o=e,a=0;for(;o&&a<t;){let r=o.tagName.toLowerCase();if(r==="html"||r==="body"){l.length===0&&l.push(r);break}let s=r;if(o.id)s=`#${o.id}`;else if(o.className&&typeof o.className=="string"){let f=o.className.split(/\s+/).find(h=>h.length>2&&!h.match(/^[a-z]{1,2}$/)&&!h.match(/[A-Z0-9]{5,}/));f&&(s=`.${f.split("_")[0]}`)}s+=Z4(o,n);let d=Tr(o);!o.parentElement&&d&&(s=`\u27E8shadow\u27E9 ${s}`),l.unshift(s),o=d,a++}let i=sl(e.ownerDocument);return(i?tb(i,2)+" > \u27E8iframe\u27E9 ":"")+l.join(" > ")}function K4(e){let t="";for(let n of e.childNodes)if(n.nodeType===Node.TEXT_NODE){let l=n.textContent?.trim();l&&(t+=(t?" ":"")+l)}return t}function Cr(e,t){let n=tb(e,4,t);if(e.dataset.element)return{name:e.dataset.element,path:n};let l=e.tagName.toLowerCase();if(["path","circle","rect","line","g"].includes(l)){let o=Sn(e,"svg");if(o){let a=Tr(o);if(a?.namespaceURI==="http://www.w3.org/1999/xhtml")return{name:`graphic in ${Cr(a).name}`,path:n}}return{name:"graphic element",path:n}}if(l==="svg"){let o=Tr(e);if(o?.tagName.toLowerCase()==="button"){let a=o.textContent?.trim();return{name:a?`icon in "${a}" button`:"button icon",path:n}}return{name:"icon",path:n}}if(l==="button"){let o=e.textContent?.trim(),a=e.getAttribute("aria-label");return a?{name:`button [${a}]`,path:n}:{name:o?`button "${o.slice(0,25)}"`:"button",path:n}}if(l==="a"){let o=e.textContent?.trim(),a=e.getAttribute("href");return o?{name:`link "${o.slice(0,25)}"`,path:n}:a?{name:`link to ${a.slice(0,30)}`,path:n}:{name:"link",path:n}}if(l==="input"){let o=e.getAttribute("type")||"text",a=e.getAttribute("placeholder"),i=e.getAttribute("name");return a?{name:`input "${a}"`,path:n}:i?{name:`input [${i}]`,path:n}:{name:`${o} input`,path:n}}if(["h1","h2","h3","h4","h5","h6"].includes(l)){let o=e.textContent?.trim();return{name:o?`${l} "${o.slice(0,35)}"`:l,path:n}}if(l==="p"){let o=e.textContent?.trim();return o?{name:`paragraph: "${o.slice(0,40)}${o.length>40?"...":""}"`,path:n}:{name:"paragraph",path:n}}if(l==="span"||l==="label"){let o=e.textContent?.trim();return o&&o.length<40?{name:`"${o}"`,path:n}:{name:l,path:n}}if(l==="li"){let o=e.textContent?.trim();return o&&o.length<40?{name:`list item: "${o.slice(0,35)}"`,path:n}:{name:"list item",path:n}}if(l==="blockquote")return{name:"blockquote",path:n};if(l==="code"){let o=e.textContent?.trim();return o&&o.length<30?{name:`code: \`${o}\``,path:n}:{name:"code",path:n}}if(l==="pre")return{name:"code block",path:n};if(l==="img"){let o=e.getAttribute("alt");return{name:o?`image "${o.slice(0,30)}"`:"image",path:n}}if(l==="video")return{name:"video",path:n};if(["div","section","article","nav","header","footer","aside","main"].includes(l)){let o=e.className,a=e.getAttribute("role"),i=e.getAttribute("aria-label");if(i)return{name:`${l} [${i}]`,path:n};if(a)return{name:`${a}`,path:n};let r=K4(e);if(r&&r.length<50)return{name:`"${r}"`,path:n};if(typeof o=="string"&&o){let s=o.split(/[\s_-]+/).map(d=>d.replace(/[A-Z0-9]{5,}.*$/,"")).filter(d=>d.length>2&&!/^[a-z]{1,2}$/.test(d)).slice(0,2);if(s.length>0)return{name:s.join(" "),path:n}}return{name:l==="div"?"container":l,path:n}}return{name:l,path:n}}function Zs(e){let t=[],n=e.textContent?.trim();n&&n.length<100&&t.push(n);let l=e.previousElementSibling;if(l){let a=l.textContent?.trim();a&&a.length<50&&t.unshift(`[before: "${a.slice(0,40)}"]`)}let o=e.nextElementSibling;if(o){let a=o.textContent?.trim();a&&a.length<50&&t.push(`[after: "${a.slice(0,40)}"]`)}return t.join(" ")}function xd(e){let t=Tr(e);if(!t)return"";let n=e.getRootNode(),o=(Wh(n)&&e.parentElement?Array.from(e.parentElement.children):Array.from(t.children)).filter(f=>f!==e&&f.namespaceURI==="http://www.w3.org/1999/xhtml");if(o.length===0)return"";let a=o.slice(0,4).map(f=>{let h=f.tagName.toLowerCase(),_=f.className,p="";if(typeof _=="string"&&_){let w=_.split(/\s+/).map(T=>T.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(T=>T.length>2&&!/^[a-z]{1,2}$/.test(T));w&&(p=`.${w}`)}if(h==="button"||h==="a"){let w=f.textContent?.trim().slice(0,15);if(w)return`${h}${p} "${w}"`}return`${h}${p}`}),r=t.tagName.toLowerCase();if(typeof t.className=="string"&&t.className){let f=t.className.split(/\s+/).map(h=>h.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(h=>h.length>2&&!/^[a-z]{1,2}$/.test(h));f&&(r=`.${f}`)}let s=t.children.length,d=s>a.length+1?` (${s} total in ${r})`:"";return a.join(", ")+d}function Ks(e){let t=e.className;return typeof t!="string"||!t?"":t.split(/\s+/).filter(l=>l.length>0).map(l=>{let o=l.match(/^([a-zA-Z][a-zA-Z0-9_-]*?)(?:_[a-zA-Z0-9]{5,})?$/);return o?o[1]:l}).filter((l,o,a)=>a.indexOf(l)===o).join(", ")}var nb=new Set(["none","normal","auto","0px","rgba(0, 0, 0, 0)","transparent","static","visible"]),J4=new Set(["p","span","h1","h2","h3","h4","h5","h6","label","li","td","th","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","a","time","cite","q"]),P4=new Set(["input","textarea","select"]),e3=new Set(["img","video","canvas","svg"]),t3=new Set(["div","section","article","nav","header","footer","aside","main","ul","ol","form","fieldset"]);function wd(e){if(typeof window>"u")return{};let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n={},l=e.tagName.toLowerCase(),o;J4.has(l)?o=["color","fontSize","fontWeight","fontFamily","lineHeight"]:l==="button"||l==="a"&&e.getAttribute("role")==="button"?o=["backgroundColor","color","padding","borderRadius","fontSize"]:P4.has(l)?o=["backgroundColor","color","padding","borderRadius","fontSize"]:e3.has(l)?o=["width","height","objectFit","borderRadius"]:t3.has(l)?o=["display","padding","margin","gap","backgroundColor"]:o=["color","fontSize","margin","padding","backgroundColor"];for(let a of o){let i=a.replace(/([A-Z])/g,"-$1").toLowerCase(),r=t.getPropertyValue(i);r&&!nb.has(r)&&(n[a]=r)}return n}var n3=["color","backgroundColor","borderColor","fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","textAlign","width","height","padding","margin","border","borderRadius","display","position","top","right","bottom","left","zIndex","flexDirection","justifyContent","alignItems","gap","opacity","visibility","overflow","boxShadow","transform"];function Sd(e){if(typeof window>"u")return"";let t=(e.ownerDocument.defaultView??window).getComputedStyle(e),n=[];for(let l of n3){let o=l.replace(/([A-Z])/g,"-$1").toLowerCase(),a=t.getPropertyValue(o);a&&!nb.has(a)&&n.push(`${o}: ${a}`)}return n.join("; ")}function l3(e){if(!e)return;let t={},n=e.split(";").map(l=>l.trim()).filter(Boolean);for(let l of n){let o=l.indexOf(":");if(o>0){let a=l.slice(0,o).trim(),i=l.slice(o+1).trim();a&&i&&(t[a]=i)}}return Object.keys(t).length>0?t:void 0}function kd(e){let t=[],n=e.getAttribute("role"),l=e.getAttribute("aria-label"),o=e.getAttribute("aria-describedby"),a=e.getAttribute("tabindex"),i=e.getAttribute("aria-hidden");return n&&t.push(`role="${n}"`),l&&t.push(`aria-label="${l}"`),o&&t.push(`aria-describedby="${o}"`),a&&t.push(`tabindex=${a}`),i==="true"&&t.push("aria-hidden"),e.matches("a, button, input, select, textarea, [tabindex]")&&t.push("focusable"),t.join(", ")}function lc(e){let t=[],n=e;for(;n&&n.tagName.toLowerCase()!=="html";){let o=n.tagName.toLowerCase(),a=o;if(n.id)a=`${o}#${n.id}`;else if(n.className&&typeof n.className=="string"){let r=n.className.split(/\s+/).map(s=>s.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(s=>s.length>2);r&&(a=`${o}.${r}`)}let i=Tr(n);!n.parentElement&&i&&(a=`\u27E8shadow\u27E9 ${a}`),t.unshift(a),n=i}let l=sl(e.ownerDocument);return(l?lc(l)+" > \u27E8iframe\u27E9 ":"")+t.join(" > ")}var lb="agentation-toolbar, [data-agentation-root], [data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]",o3=new Set(["DIV","SPAN","SECTION","ARTICLE","MAIN","ASIDE","HEADER","FOOTER","NAV"]);function Bd(e,t){let n=document.elementFromPoint(e,t),l=new Set;for(;n&&!l.has(n);){l.add(n);let o=cc(n),a;if(o){let i=Nr(n);e=(e-i.x)/i.sx,t=(t-i.y)/i.sy,a=o.elementFromPoint?.(e,t)}else a=n.shadowRoot?.elementFromPoint?.(e,t);if(!a||a===n)break;n=a}return n}function a3(e){if(typeof e.checkVisibility=="function")return e.checkVisibility({checkOpacity:!0,checkVisibilityCSS:!0});let t=getComputedStyle(e);if(t.visibility==="hidden"||t.visibility==="collapse")return!1;let n=e;for(;n;){let l=getComputedStyle(n);if(l.opacity==="0"||l.display==="none"||l.contentVisibility==="hidden")return!1;let o=n.getRootNode();n=n.parentElement||(Wh(o)?o.host:null)}return!0}function ob(e,t){let n=[],l=new Set,o=(a,i,r)=>{for(let s of a){if(l.has(s))continue;if(l.add(s),s.shadowRoot){let f=s.shadowRoot,h=f.elementsFromPoint?.(i,r)??[];o(h.length?h:[f.elementFromPoint?.(i,r)].filter(Boolean),i,r)}let d=cc(s);if(d){let f=Nr(s),h=(i-f.x)/f.sx,_=(r-f.y)/f.sy;o(d.elementsFromPoint?.(h,_)??[d.elementFromPoint?.(h,_)].filter(Boolean),h,_)}s!==s.ownerDocument.body&&s!==s.ownerDocument.documentElement&&!Sn(s,lb)&&a3(s)&&n.push(s)}};return o(document.elementsFromPoint?.(e,t)??[document.elementFromPoint(e,t)].filter(Boolean),e,t),n}function Cd(e,t,n){if(n.width<=0||n.height<=0)return null;let l=null,o=1/0;for(let a of ob(e,t)){let i=tn(a),r=i.width/n.width,s=i.height/n.height;if(r<.5||r>2||s<.5||s>2)continue;let d=Math.abs(Math.log(r))+Math.abs(Math.log(s));d<o&&(l=a,o=d)}return l}function x2(e,t){let n=Bd(e,t);if(!n||Sn(n,lb))return null;let l=ob(e,t);for(let i of l)if(!o3.has(i.tagName)&&!i.shadowRoot||Array.from(i.childNodes).some(r=>r.nodeType===Node.TEXT_NODE&&r.textContent?.trim()))return i;let o=null,a=1/0;for(let i of l){let r=tn(i),s=r.width*r.height;s>0&&s<a&&(o=i,a=s)}return o}function i3(e){let t=(0,Id.useCallback)(n=>e?(window.addEventListener("hashchange",n),window.addEventListener("popstate",n),()=>{window.removeEventListener("hashchange",n),window.removeEventListener("popstate",n)}):()=>{},[e]);return(0,Id.useSyncExternalStore)(t,()=>window.location.pathname+(e?window.location.hash:""),()=>"/")}var Md=new Map;function r3(e,t){let n=(Md.get(e)??Promise.resolve()).then(t),l=n.then(()=>{},()=>{});return Md.set(e,l),l.then(()=>{Md.get(e)===l&&Md.delete(e)}),n}function s3(e,t,n){try{let l=new URL(e,n);return l.origin===n&&l.pathname+l.hash===t}catch{return!1}}var w2=typeof window>"u"?Rr.useEffect:Rr.useLayoutEffect;function c3(e){let[t,n]=(0,Rr.useState)(null);return w2(()=>{let l=document.createElement("div");return l.setAttribute("data-agentation-portal",""),l.style.display="contents",n(l),()=>l.remove()},[]),w2(()=>{if(!t)return;let l=e??document.body;if(l.ownerDocument!==document){console.warn("[Agentation] portalContainer belongs to another document; the toolbar will not render.");return}let o=document.activeElement;for(;o?.shadowRoot?.activeElement;)o=o.shadowRoot.activeElement;let a=o&&t.contains(document.activeElement)?o:null;typeof t.hidePopover=="function"&&t.matches(":popover-open")&&t.hidePopover(),l.appendChild(t),e&&typeof t.showPopover=="function"?(t.setAttribute("popover","manual"),t.style.cssText="position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:transparent;width:0;height:0;overflow:visible;pointer-events:none",t.showPopover()):(t.removeAttribute("popover"),t.style.cssText="display:contents"),a?.focus({preventScroll:!0})},[t,e]),t}var u3=({mode:e="open",delegatesFocus:t,slotAssignment:n,host:l="div",children:o,className:a,...i})=>{let r=(0,Ar.useRef)(null),[s,d]=(0,Ar.useState)(null);return(0,Ar.useLayoutEffect)(()=>{let h=r.current;if(!h||h.shadowRoot)return;let _=h.attachShadow({mode:e,delegatesFocus:t,slotAssignment:n});d(_)},[]),(0,rb.jsx)(l,{ref:r,...i,...l.includes("-")?{class:a}:{className:a},children:s&&(0,ib.createPortal)(o,s)})};function Zh(e,t,n){let l=(0,ac.useRef)(n);(0,ac.useLayoutEffect)(()=>{l.current=n},[n]),(0,ac.useLayoutEffect)(()=>{let o=e.current;if(!t||!o)return;let a=!1,i=o.getAnimations?.()??[];return Promise.allSettled(i.map(r=>r.finished)).then(()=>{a||l.current()}),()=>{a=!0}},[e,t])}var sb=`@charset "UTF-8";
.styles-module__popup___IhzrD svg[fill=none] {
  fill: none !important;
}
.styles-module__popup___IhzrD svg[fill=none] :not([fill]) {
  fill: none !important;
}

@keyframes styles-module__popupEnter___AuQDN {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
}
@keyframes styles-module__popupExit___JJKQX {
  from {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
}
@keyframes styles-module__shake___jdbWe {
  0%, 100% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(0);
  }
  20% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-3px);
  }
  40% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(3px);
  }
  60% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-2px);
  }
  80% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(2px);
  }
}
.styles-module__popup___IhzrD {
  position: fixed;
  transform: translateX(-50%);
  width: 280px;
  padding: 0.75rem 1rem;
  background: #1a1a1a;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  z-index: 100001;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  will-change: transform, opacity;
  opacity: 0;
}
.styles-module__popup___IhzrD.styles-module__enter___L7U7N {
  animation: styles-module__popupEnter___AuQDN 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w {
  opacity: 1;
  transform: translateX(-50%) scale(1) translateY(0);
}
.styles-module__popup___IhzrD.styles-module__exit___5eGjE {
  pointer-events: none;
  animation: styles-module__popupExit___JJKQX 0.15s ease-in forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w.styles-module__shake___jdbWe {
  animation: styles-module__shake___jdbWe 0.25s ease-out;
}

.styles-module__header___wWsSi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5625rem;
}

.styles-module__element___fTV2z {
  font-size: 0.75rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.styles-module__headerToggle___WpW0b {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  text-align: left;
}
.styles-module__headerToggle___WpW0b .styles-module__element___fTV2z {
  flex: 1;
}

.styles-module__chevron___ZZJlR {
  color: rgba(255, 255, 255, 0.5);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  flex-shrink: 0;
}
.styles-module__chevron___ZZJlR.styles-module__expanded___2Hxgv {
  transform: rotate(90deg);
}

.styles-module__stylesWrapper___pnHgy {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.styles-module__stylesWrapper___pnHgy.styles-module__expanded___2Hxgv {
  grid-template-rows: 1fr;
}

.styles-module__stylesInner___YYZe2 {
  overflow: hidden;
}

.styles-module__stylesBlock___VfQKn {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.375rem;
  padding: 0.5rem 0.625rem;
  margin-bottom: 0.5rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.6875rem;
  line-height: 1.5;
}

.styles-module__styleLine___1YQiD {
  color: rgba(255, 255, 255, 0.85);
  word-break: break-word;
}

.styles-module__styleProperty___84L1i {
  color: #c792ea;
}

.styles-module__styleValue___q51-h {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__timestamp___Dtpsv {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.35);
  font-variant-numeric: tabular-nums;
  margin-left: 0.5rem;
  flex-shrink: 0;
}

.styles-module__quote___mcMmQ {
  font-size: 12px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.5rem;
  padding: 0.4rem 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.25rem;
  line-height: 1.45;
}

.styles-module__textarea___jrSae {
  box-sizing: border-box;
  width: 100%;
  padding: 0.5rem 0.625rem;
  font-size: 0.8125rem;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  resize: none;
  outline: none;
  transition: border-color 0.15s ease;
}
.styles-module__textarea___jrSae:focus {
  border-color: var(--agentation-color-blue);
}
.styles-module__textarea___jrSae.styles-module__green___99l3h:focus {
  border-color: var(--agentation-color-green);
}
.styles-module__textarea___jrSae::placeholder {
  color: rgba(255, 255, 255, 0.35);
}
.styles-module__textarea___jrSae::-webkit-scrollbar {
  width: 6px;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-track {
  background: transparent;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.styles-module__actions___D6x3f {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.375rem;
  margin-top: 0.75rem;
}

.styles-module__sourceAction___EabJb {
  display: block;
  max-width: 100%;
  margin: -2px 0 8px;
  padding: 2px 0;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 11px;
  border: 0;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.15s ease;
}
.styles-module__sourceAction___EabJb:hover, .styles-module__sourceAction___EabJb:focus-visible {
  opacity: 1;
}
.styles-module__sourceAction___EabJb:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.styles-module__light___6AaSQ .styles-module__sourceAction___EabJb {
  color: #111;
}

.styles-module__cancel___hRjnL,
.styles-module__submit___K-mIR,
.styles-module__deleteButton___4VuAE {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 1.875rem;
  padding: 0.375rem 0.875rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.styles-module__cancel___hRjnL {
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
}
.styles-module__cancel___hRjnL:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.styles-module__submit___K-mIR {
  color: white;
}
.styles-module__submit___K-mIR:hover:not(:disabled) {
  filter: brightness(0.9);
}
.styles-module__submit___K-mIR:disabled {
  cursor: not-allowed;
}

.styles-module__deleteWrapper___oSjdo {
  display: flex;
  margin-right: auto;
}

.styles-module__deleteButton___4VuAE {
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
}
.styles-module__deleteButton___4VuAE:hover {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}
.styles-module__deleteButton___4VuAE:active {
  transform: scale(0.92);
}

.styles-module__light___6AaSQ.styles-module__popup___IhzrD {
  background: #fff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}
.styles-module__light___6AaSQ .styles-module__element___fTV2z {
  color: rgba(0, 0, 0, 0.6);
}
.styles-module__light___6AaSQ .styles-module__timestamp___Dtpsv {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__chevron___ZZJlR {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__stylesBlock___VfQKn {
  background: rgba(0, 0, 0, 0.03);
}
.styles-module__light___6AaSQ .styles-module__styleLine___1YQiD {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__styleProperty___84L1i {
  color: #7c3aed;
}
.styles-module__light___6AaSQ .styles-module__styleValue___q51-h {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__quote___mcMmQ {
  color: rgba(0, 0, 0, 0.55);
  background: rgba(0, 0, 0, 0.04);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae {
  background: rgba(0, 0, 0, 0.03);
  color: #1a1a1a;
  border-color: rgba(0, 0, 0, 0.12);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::placeholder {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__deleteButton___4VuAE:hover {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__popup___IhzrD.styles-module__enter___L7U7N, .styles-module__popup___IhzrD.styles-module__exit___5eGjE {
    animation-duration: 1ms;
    animation-delay: 0ms !important;
  }
}
.styles-module__sharedForm___8GvQl {
  --card-motion: 200ms cubic-bezier(0.2, 0.8, 0.2, 1);
  padding: 0.75rem 1rem;
  transition: padding var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__header___wWsSi {
  transition: margin-bottom var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
}
.styles-module__sharedForm___8GvQl .styles-module__previewExcerpt___DCOIL {
  display: none;
}
.styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {
  opacity: 1;
  margin-left: 0;
  transition: margin-left var(--card-motion), opacity 100ms ease-out, transform var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5 {
  position: relative;
  height: var(--editor-field-height, 57px);
  border-radius: 8px;
  overflow: clip;
  transition: height var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--field-border, rgba(255, 255, 255, 0.15));
  border-radius: inherit;
  background: rgba(255, 255, 255, 0.05);
  pointer-events: none;
  transition: opacity var(--card-motion), border-color var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNoteContent___6q3KD {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: clip;
  transition: width var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5[data-truncated]::after {
  content: "\u2026";
  position: absolute;
  right: 0;
  top: 0;
  color: #fff;
  font-size: 13px;
  line-height: 1.4;
  opacity: 0;
  pointer-events: none;
  transition: opacity 80ms ease-out;
}
.styles-module__sharedForm___8GvQl .styles-module__textarea___jrSae {
  display: block;
  width: calc(280px - 2rem);
  max-width: calc(100vw - 24px - 2rem);
  margin: 0;
  background: transparent !important;
  border-color: transparent !important;
  transform: translate(0, 0);
  transition: transform var(--card-motion), color var(--card-motion);
}
.styles-module__sharedForm___8GvQl .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows var(--card-motion), opacity 80ms ease-out;
}
.styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl {
  transition-delay: 0ms, 120ms;
}
.styles-module__sharedForm___8GvQl .styles-module__sharedExtraInner___EuUh4 {
  min-height: 0;
  overflow: hidden;
}
.styles-module__sharedForm___8GvQl .styles-module__actions___D6x3f {
  min-height: 0;
  overflow: hidden;
  transition: margin-top var(--card-motion);
}
.styles-module__sharedForm___8GvQl[data-preview] {
  padding: 8px 12px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__header___wWsSi {
  margin-bottom: 5px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__previewExcerpt___DCOIL {
  display: inline;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__element___fTV2z {
  line-height: 1.4;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__chevron___ZZJlR {
  opacity: 0;
  margin-left: -18px;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5 {
  height: 20.2px;
  border-radius: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::before {
  opacity: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae {
  transform: translate(-11px, calc(-9px + (1.4em - 1lh) / 2));
  color: #fff;
  overflow: hidden;
  cursor: default;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedExtra___RUBKC, .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedActions___6Glpl {
  grid-template-rows: 0fr;
  opacity: 0;
  transition-delay: 0ms;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__actions___D6x3f {
  margin-top: 0;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__stylesWrapper___pnHgy {
  grid-template-rows: 0fr;
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated] .styles-module__sharedNoteContent___6q3KD {
  width: calc(100% - 12px);
}
.styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5[data-truncated]::after {
  opacity: 1;
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__sharedNote___OYVi5::before {
  border-color: var(--field-border, rgba(0, 0, 0, 0.12));
  background: rgba(0, 0, 0, 0.03);
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl .styles-module__element___fTV2z {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__textarea___jrSae, .styles-module__light___6AaSQ .styles-module__sharedForm___8GvQl[data-preview] .styles-module__sharedNote___OYVi5::after {
  color: rgba(0, 0, 0, 0.85);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__sharedForm___8GvQl {
    --card-motion: 1ms linear;
  }
  .styles-module__sharedForm___8GvQl .styles-module__sharedActions___6Glpl, .styles-module__sharedForm___8GvQl .styles-module__headerToggle___WpW0b .styles-module__chevron___ZZJlR {
    transition: opacity 100ms ease-out;
    transition-delay: 0ms;
  }
}`,$e={popup:"styles-module__popup___IhzrD",enter:"styles-module__enter___L7U7N",popupEnter:"styles-module__popupEnter___AuQDN",entered:"styles-module__entered___COX-w",exit:"styles-module__exit___5eGjE",popupExit:"styles-module__popupExit___JJKQX",shake:"styles-module__shake___jdbWe",header:"styles-module__header___wWsSi",element:"styles-module__element___fTV2z",headerToggle:"styles-module__headerToggle___WpW0b",chevron:"styles-module__chevron___ZZJlR",expanded:"styles-module__expanded___2Hxgv",stylesWrapper:"styles-module__stylesWrapper___pnHgy",stylesInner:"styles-module__stylesInner___YYZe2",stylesBlock:"styles-module__stylesBlock___VfQKn",styleLine:"styles-module__styleLine___1YQiD",styleProperty:"styles-module__styleProperty___84L1i",styleValue:"styles-module__styleValue___q51-h",timestamp:"styles-module__timestamp___Dtpsv",quote:"styles-module__quote___mcMmQ",textarea:"styles-module__textarea___jrSae",green:"styles-module__green___99l3h",actions:"styles-module__actions___D6x3f",sourceAction:"styles-module__sourceAction___EabJb",light:"styles-module__light___6AaSQ",cancel:"styles-module__cancel___hRjnL",submit:"styles-module__submit___K-mIR",deleteButton:"styles-module__deleteButton___4VuAE",deleteWrapper:"styles-module__deleteWrapper___oSjdo",sharedForm:"styles-module__sharedForm___8GvQl",previewExcerpt:"styles-module__previewExcerpt___DCOIL",sharedNote:"styles-module__sharedNote___OYVi5",sharedNoteContent:"styles-module__sharedNoteContent___6q3KD",sharedExtra:"styles-module__sharedExtra___RUBKC",sharedActions:"styles-module__sharedActions___6Glpl",sharedExtraInner:"styles-module__sharedExtraInner___EuUh4"},Eh="data-agentation-styles";function ub(e,t,n){if(!n||!e)return;let l=e.nodeType===9?e.head:e.nodeType===11?e:null;if(!l||typeof l.querySelector!="function"||l.querySelector(`style[${Eh}~="toolbar"], style[${Eh}~="${t}"]`))return;let a=(e.nodeType===9?e:e.ownerDocument).createElement("style");a.setAttribute(Eh,t),a.textContent=n,l.appendChild(a)}function Kh(e,t){return(0,cb.useCallback)(n=>{n&&ub(n.getRootNode(),e,t)},[e,t])}function S2(e){if(!e)return;let t=n=>n.stopImmediatePropagation();document.addEventListener("focusin",t,!0),document.addEventListener("focusout",t,!0);try{e.focus({preventScroll:!0})}finally{document.removeEventListener("focusin",t,!0),document.removeEventListener("focusout",t,!0)}}var db=(0,An.forwardRef)(function({element:t,timestamp:n,selectedText:l,placeholder:o="What should change?",initialValue:a="",submitLabel:i="Add",onSubmit:r,onCancel:s,onDelete:d,onOpenSource:f,allowEmpty:h=!1,accentColor:_="#3c82f7",computedStyles:p,disabled:w=!1,preview:T=!1,resetOnPreview:M=!0,variant:y="popup"},x){let g=y==="card",[k,I]=(0,An.useState)(a),[K,R]=(0,An.useState)(!1),[V,$]=(0,An.useState)(!1),Z=(0,An.useRef)(null),re=(0,An.useRef)(null),J=l?` "${l.slice(0,30)}${l.length>30?"...":""}"`:"";(0,An.useLayoutEffect)(()=>{let se=re.current,he=Z.current;if(!g||!se||!he)return;let $t=()=>{se.style.setProperty("--editor-field-height",`${he.offsetHeight}px`)};if($t(),"CanvasRenderingContext2D"in window){let nt=document.createElement("canvas").getContext("2d");if(nt){let Ie=getComputedStyle(he).fontFamily;nt.font=`13px ${Ie}`;let kt=nt.measureText(a.replace(/\s+/g," ")).width;nt.font=`italic 12px ${Ie}`;let fn=nt.measureText(t+J).width,Un=Math.min(200,Math.max(120,Math.ceil(Math.max(kt,fn))+24));se.closest("[data-annotation-card]")?.style.setProperty("--preview-width",`${Un}px`);let ze=se.querySelector("[data-shared-note]");ze&&ze.toggleAttribute("data-truncated",kt>Un-24)}}let je=typeof ResizeObserver<"u"?new ResizeObserver($t):null;return je?.observe(he),()=>je?.disconnect()},[g,t,a,J]),(0,An.useLayoutEffect)(()=>{T&&M&&(I(a),$(!1),Z.current&&(Z.current.scrollTop=0,Z.current.scrollLeft=0))},[T,M,a]),(0,An.useImperativeHandle)(x,()=>({focus(){let se=Z.current;S2(se),se&&(se.selectionStart=se.selectionEnd=se.value.length,se.scrollTop=g?0:se.scrollHeight)}}),[g]);let _e=(0,An.useCallback)(()=>{w||!k.trim()&&!h||r(k.trim())},[w,k,h,r]),oe=se=>{se.stopPropagation(),!se.nativeEvent.isComposing&&(se.key==="Enter"&&!se.shiftKey&&(se.preventDefault(),_e()),se.key==="Escape"&&s())};return(0,tt.jsxs)("div",{ref:re,className:g?$e.sharedForm:void 0,style:g?void 0:{display:"contents"},"data-annotation-editor":!0,"data-preview":T||void 0,children:[(0,tt.jsxs)("div",{className:$e.header,"data-editor-heading":!0,children:[p&&Object.keys(p).length>0?(0,tt.jsxs)("button",{className:$e.headerToggle,onClick:()=>{let se=V;$(!V),se&&ct(()=>S2(Z.current),0)},type:"button",children:[(0,tt.jsx)("svg",{className:`${$e.chevron} ${V?$e.expanded:""}`,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,tt.jsx)("path",{d:"M5.5 10.25L9 7.25L5.75 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,tt.jsxs)("span",{className:$e.element,children:[t,g&&J&&(0,tt.jsx)("span",{className:$e.previewExcerpt,children:J})]})]}):(0,tt.jsxs)("span",{className:$e.element,children:[t,g&&J&&(0,tt.jsx)("span",{className:$e.previewExcerpt,children:J})]}),n&&(0,tt.jsx)("span",{className:$e.timestamp,children:n})]}),f&&(0,tt.jsx)("div",{className:g?$e.sharedExtra:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsx)("div",{className:g?$e.sharedExtraInner:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsx)("button",{type:"button",className:$e.sourceAction,onClick:f,children:"Open in editor"})})}),p&&Object.keys(p).length>0&&(0,tt.jsx)("div",{className:`${$e.stylesWrapper} ${V?$e.expanded:""}`,children:(0,tt.jsx)("div",{className:$e.stylesInner,children:(0,tt.jsx)("div",{className:$e.stylesBlock,children:Object.entries(p).map(([se,he])=>(0,tt.jsxs)("div",{className:$e.styleLine,children:[(0,tt.jsx)("span",{className:$e.styleProperty,children:se.replace(/([A-Z])/g,"-$1").toLowerCase()}),": ",(0,tt.jsx)("span",{className:$e.styleValue,children:he}),";"]},se))})})}),l&&(0,tt.jsx)("div",{className:g?$e.sharedExtra:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsx)("div",{className:g?$e.sharedExtraInner:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsxs)("div",{className:$e.quote,children:["\u201C",l.slice(0,80),l.length>80?"...":"","\u201D"]})})}),(0,tt.jsx)("div",{"data-shared-note":!0,className:g?$e.sharedNote:void 0,style:g?{"--field-border":K?_:void 0}:{display:"contents"},children:(0,tt.jsx)("div",{className:g?$e.sharedNoteContent:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsx)("textarea",{ref:Z,className:$e.textarea,readOnly:T,"aria-hidden":T,style:g?void 0:{borderColor:K?_:void 0},placeholder:o,value:T?k.replace(/\s+/g," "):k,onChange:se=>I(se.target.value),onFocus:()=>R(!0),onBlur:()=>R(!1),rows:2,onKeyDown:oe})})}),(0,tt.jsx)("div",{"data-editor-actions":!0,className:g?$e.sharedActions:void 0,style:g?void 0:{display:"contents"},children:(0,tt.jsxs)("div",{className:$e.actions,children:[d&&(0,tt.jsx)("div",{className:$e.deleteWrapper,children:(0,tt.jsx)("button",{className:$e.deleteButton,onClick:d,type:"button","aria-label":"Delete annotation",children:"Delete"})}),(0,tt.jsx)("button",{className:$e.cancel,onClick:s,children:"Cancel"}),(0,tt.jsx)("button",{className:$e.submit,style:{backgroundColor:_,opacity:k.trim()||h?1:.4},onClick:_e,disabled:w||!k.trim()&&!h,children:i})]})})]})}),Jh=(0,dn.forwardRef)(function({element:t,timestamp:n,selectedText:l,placeholder:o="What should change?",initialValue:a="",submitLabel:i="Add",onSubmit:r,onCancel:s,onDelete:d,onOpenSource:f,allowEmpty:h=!1,style:_,accentColor:p="#3c82f7",isExiting:w=!1,onExitComplete:T,lightMode:M=!1,computedStyles:y},x){let[g,k]=(0,dn.useState)(!1),[I,K]=(0,dn.useState)("initial"),R=(0,dn.useRef)(null),V=(0,dn.useRef)(null);(0,dn.useEffect)(()=>{ub(V.current?.getRootNode(),"annotation-popup",sb)},[]);let $=(0,dn.useRef)(null);(0,dn.useEffect)(()=>{let oe=ct(()=>{K(se=>se==="initial"?"enter":se)},0);return()=>{clearTimeout(oe),$.current&&clearTimeout($.current)}},[]),(0,dn.useEffect)(()=>{if(w)return;let oe=ct(()=>R.current?.focus(),50);return()=>clearTimeout(oe)},[w]);let Z=(0,dn.useCallback)(()=>{$.current&&clearTimeout($.current),k(!0),$.current=ct(()=>{k(!1),R.current?.focus()},250)},[]);(0,dn.useImperativeHandle)(x,()=>({shake:Z}),[Z]);let re=(0,dn.useCallback)(()=>{if(T){s();return}K("exit")},[s,T]),J=w?"exit":I;Zh(V,J==="exit",()=>{w?T?.():s()});let _e=[$e.popup,M?$e.light:"",J==="enter"?$e.enter:"",J==="entered"?$e.entered:"",J==="exit"?$e.exit:"",g&&J!=="exit"?$e.shake:""].filter(Boolean).join(" ");return(0,Uh.jsx)("div",{ref:V,className:_e,"data-annotation-popup":!0,style:_,onAnimationEnd:oe=>{oe.target===oe.currentTarget&&oe.animationName.includes("popupEnter")&&!w&&K("entered")},onKeyDownCapture:oe=>{oe.key!=="Escape"||oe.nativeEvent.isComposing||(oe.preventDefault(),oe.stopPropagation(),re())},onClick:oe=>oe.stopPropagation(),children:(0,Uh.jsx)(db,{ref:R,element:t,timestamp:n,selectedText:l,placeholder:o,initialValue:a,submitLabel:i,onSubmit:r,onCancel:re,onDelete:d,onOpenSource:f,allowEmpty:h,accentColor:p,computedStyles:y,disabled:J==="exit"})})}),Xd=`.icon-transitions-module__iconState___uqK9J {
  transition: opacity 0.2s ease, transform 0.2s ease;
  transform-origin: center;
}

.icon-transitions-module__iconStateFast___HxlMm {
  transition: opacity 0.15s ease, transform 0.15s ease;
  transform-origin: center;
}

.icon-transitions-module__iconFade___nPwXg {
  transition: opacity 0.2s ease;
}

.icon-transitions-module__iconFadeFast___Ofb2t {
  transition: opacity 0.15s ease;
}

.icon-transitions-module__visible___PlHsU {
  opacity: 1 !important;
}

.icon-transitions-module__visibleScaled___8Qog- {
  opacity: 1 !important;
  transform: scale(1);
}

.icon-transitions-module__hidden___ETykt {
  opacity: 0 !important;
}

.icon-transitions-module__hiddenScaled___JXn-m {
  opacity: 0 !important;
  transform: scale(0.8);
}

.icon-transitions-module__sending___uaLN- {
  opacity: 0.5 !important;
  transform: scale(0.8);
}`,Et={iconState:"icon-transitions-module__iconState___uqK9J",iconStateFast:"icon-transitions-module__iconStateFast___HxlMm",iconFade:"icon-transitions-module__iconFade___nPwXg",iconFadeFast:"icon-transitions-module__iconFadeFast___Ofb2t",visible:"icon-transitions-module__visible___PlHsU",visibleScaled:"icon-transitions-module__visibleScaled___8Qog-",hidden:"icon-transitions-module__hidden___ETykt",hiddenScaled:"icon-transitions-module__hiddenScaled___JXn-m",sending:"icon-transitions-module__sending___uaLN-"};var d3=({size:e=16})=>(0,te.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",children:(0,te.jsx)("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})});var _3=({size:e=20,...t})=>(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",...t,children:[(0,te.jsx)("circle",{cx:"10",cy:"10",r:"5.375",stroke:"currentColor",strokeWidth:"1.25"}),(0,te.jsx)("path",{d:"M8.5 8.5C8.73 7.85 9.31 7.49 10 7.5C10.86 7.51 11.5 8.13 11.5 9C11.5 10.08 10 10.5 10 10.5V10.75",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("circle",{cx:"10",cy:"12.625",r:"0.625",fill:"currentColor"})]});var f3=({size:e=24,copied:t=!1,tint:n})=>(0,te.jsxs)("svg",{ref:Kh("icon-transitions",Xd),width:e,height:e,viewBox:"0 0 24 24",fill:"none",style:n?{color:n,transition:"color 0.3s ease"}:void 0,children:[(0,te.jsxs)("g",{className:`${Et.iconState} ${t?Et.hiddenScaled:Et.visibleScaled}`,children:[(0,te.jsx)("path",{d:"M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",stroke:"currentColor",strokeWidth:"1.5"}),(0,te.jsx)("path",{d:"M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),(0,te.jsxs)("g",{className:`${Et.iconState} ${t?Et.visibleScaled:Et.hiddenScaled}`,children:[(0,te.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),h3=({size:e=24,state:t="idle"})=>{let n=t==="idle",l=t==="sent",o=t==="failed",a=t==="sending";return(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsx)("g",{className:`${Et.iconStateFast} ${n?Et.visibleScaled:a?Et.sending:Et.hiddenScaled}`,children:(0,te.jsx)("path",{d:"M9.875 14.125L12.3506 19.6951C12.7184 20.5227 13.9091 20.4741 14.2083 19.6193L18.8139 6.46032C19.0907 5.6695 18.3305 4.90933 17.5397 5.18611L4.38072 9.79174C3.52589 10.0909 3.47731 11.2816 4.30494 11.6494L9.875 14.125ZM9.875 14.125L13.375 10.625",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,te.jsxs)("g",{className:`${Et.iconStateFast} ${l?Et.visibleScaled:Et.hiddenScaled}`,children:[(0,te.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"var(--agentation-color-green)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,te.jsxs)("g",{className:`${Et.iconStateFast} ${o?Et.visibleScaled:Et.hiddenScaled}`,children:[(0,te.jsx)("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"var(--agentation-color-red)",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M12 8V12",stroke:"var(--agentation-color-red)",strokeWidth:"1.5",strokeLinecap:"round"}),(0,te.jsx)("circle",{cx:"12",cy:"15",r:"0.5",fill:"var(--agentation-color-red)",stroke:"var(--agentation-color-red)",strokeWidth:"1"})]})]})};var m3=({size:e=24,isOpen:t=!0})=>(0,te.jsxs)("svg",{ref:Kh("icon-transitions",Xd),width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsxs)("g",{className:`${Et.iconFade} ${t?Et.visible:Et.hidden}`,children:[(0,te.jsx)("path",{d:"M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,te.jsxs)("g",{className:`${Et.iconFade} ${t?Et.hidden:Et.visible}`,children:[(0,te.jsx)("path",{d:"M18.6025 9.28503C18.9174 8.9701 19.4364 8.99481 19.7015 9.35271C20.1484 9.95606 20.4943 10.507 20.7342 10.9199C21.134 11.6086 21.1329 12.4454 20.7303 13.1328C20.2144 14.013 19.2151 15.5225 17.7723 16.8193C16.3293 18.1162 14.3852 19.2497 12.0008 19.25C11.4192 19.25 10.8638 19.1823 10.3355 19.0613C9.77966 18.934 9.63498 18.2525 10.0382 17.8493C10.2412 17.6463 10.5374 17.573 10.8188 17.6302C11.1993 17.7076 11.5935 17.75 12.0008 17.75C13.8848 17.7497 15.4867 16.8568 16.7693 15.7041C18.0522 14.5511 18.9606 13.1867 19.4363 12.375C19.5656 12.1543 19.5659 11.8943 19.4373 11.6729C19.2235 11.3049 18.921 10.8242 18.5364 10.3003C18.3085 9.98991 18.3302 9.5573 18.6025 9.28503ZM12.0008 4.75C12.5814 4.75006 13.1358 4.81803 13.6632 4.93953C14.2182 5.06741 14.362 5.74812 13.9593 6.15091C13.7558 6.35435 13.4589 6.42748 13.1771 6.36984C12.7983 6.29239 12.4061 6.25006 12.0008 6.25C10.1167 6.25 8.51415 7.15145 7.23028 8.31543C5.94678 9.47919 5.03918 10.8555 4.56426 11.6729C4.43551 11.8945 4.43582 12.1542 4.56524 12.375C4.77587 12.7343 5.07189 13.2012 5.44718 13.7105C5.67623 14.0213 5.65493 14.4552 5.38193 14.7282C5.0671 15.0431 4.54833 15.0189 4.28292 14.6614C3.84652 14.0736 3.50813 13.5369 3.27129 13.1328C2.86831 12.4451 2.86717 11.6088 3.26739 10.9199C3.78185 10.0345 4.77959 8.51239 6.22247 7.2041C7.66547 5.89584 9.61202 4.75 12.0008 4.75Z",fill:"currentColor"}),(0,te.jsx)("path",{d:"M5 19L19 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})]}),g3=({size:e=24,isPaused:t=!1})=>(0,te.jsxs)("svg",{ref:Kh("icon-transitions",Xd),width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsxs)("g",{className:`${Et.iconFadeFast} ${t?Et.hidden:Et.visible}`,children:[(0,te.jsx)("path",{d:"M8 6L8 18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),(0,te.jsx)("path",{d:"M16 18L16 6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),(0,te.jsx)("path",{className:`${Et.iconFadeFast} ${t?Et.visible:Et.hidden}`,d:"M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",stroke:"currentColor",strokeWidth:"1.5"})]});var y3=({size:e=16})=>(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsx)("path",{d:"M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("circle",{cx:"12",cy:"12",r:"2.5",stroke:"currentColor",strokeWidth:"1.5"})]});var p3=({size:e=16})=>(0,te.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:(0,te.jsx)("path",{d:"M13.5 4C14.7426 4 15.75 5.00736 15.75 6.25V7H18.5C18.9142 7 19.25 7.33579 19.25 7.75C19.25 8.16421 18.9142 8.5 18.5 8.5H17.9678L17.6328 16.2217C17.61 16.7475 17.5912 17.1861 17.5469 17.543C17.5015 17.9087 17.4225 18.2506 17.2461 18.5723C16.9747 19.0671 16.5579 19.4671 16.0518 19.7168C15.7227 19.8791 15.3772 19.9422 15.0098 19.9717C14.6514 20.0004 14.2126 20 13.6865 20H10.3135C9.78735 20 9.34856 20.0004 8.99023 19.9717C8.62278 19.9422 8.27729 19.8791 7.94824 19.7168C7.44205 19.4671 7.02532 19.0671 6.75391 18.5723C6.57751 18.2506 6.49853 17.9087 6.45312 17.543C6.40883 17.1861 6.39005 16.7475 6.36719 16.2217L6.03223 8.5H5.5C5.08579 8.5 4.75 8.16421 4.75 7.75C4.75 7.33579 5.08579 7 5.5 7H8.25V6.25C8.25 5.00736 9.25736 4 10.5 4H13.5ZM7.86621 16.1562C7.89013 16.7063 7.90624 17.0751 7.94141 17.3584C7.97545 17.6326 8.02151 17.7644 8.06934 17.8516C8.19271 18.0763 8.38239 18.2577 8.6123 18.3711C8.70153 18.4151 8.83504 18.4545 9.11035 18.4766C9.39482 18.4994 9.76335 18.5 10.3135 18.5H13.6865C14.2367 18.5 14.6052 18.4994 14.8896 18.4766C15.165 18.4545 15.2985 18.4151 15.3877 18.3711C15.6176 18.2577 15.8073 18.0763 15.9307 17.8516C15.9785 17.7644 16.0245 17.6326 16.0586 17.3584C16.0938 17.0751 16.1099 16.7063 16.1338 16.1562L16.4668 8.5H7.5332L7.86621 16.1562ZM9.97656 10.75C10.3906 10.7371 10.7371 11.0626 10.75 11.4766L10.875 15.4766C10.8879 15.8906 10.5624 16.2371 10.1484 16.25C9.73443 16.2629 9.38794 15.9374 9.375 15.5234L9.25 11.5234C9.23706 11.1094 9.56255 10.7629 9.97656 10.75ZM14.0244 10.75C14.4384 10.7635 14.7635 11.1105 14.75 11.5244L14.6201 15.5244C14.6066 15.9384 14.2596 16.2634 13.8457 16.25C13.4317 16.2365 13.1067 15.8896 13.1201 15.4756L13.251 11.4756C13.2645 11.0617 13.6105 10.7366 14.0244 10.75ZM10.5 5.5C10.0858 5.5 9.75 5.83579 9.75 6.25V7H14.25V6.25C14.25 5.83579 13.9142 5.5 13.5 5.5H10.5Z",fill:"currentColor"})});var b3=({size:e=16})=>(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsxs)("g",{clipPath:"url(#clip0_2_53)",children:[(0,te.jsx)("path",{d:"M16.25 16.25L7.75 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M7.75 16.25L16.25 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),(0,te.jsx)("defs",{children:(0,te.jsx)("clipPath",{id:"clip0_2_53",children:(0,te.jsx)("rect",{width:"24",height:"24",fill:"white"})})})]});var v3=({size:e=16})=>(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",children:[(0,te.jsx)("path",{d:"M9.99999 12.7082C11.4958 12.7082 12.7083 11.4956 12.7083 9.99984C12.7083 8.50407 11.4958 7.2915 9.99999 7.2915C8.50422 7.2915 7.29166 8.50407 7.29166 9.99984C7.29166 11.4956 8.50422 12.7082 9.99999 12.7082Z",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M10 3.9585V5.05698",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M10 14.9429V16.0414",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M5.7269 5.72656L6.50682 6.50649",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M13.4932 13.4932L14.2731 14.2731",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M3.95834 10H5.05683",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M14.9432 10H16.0417",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M5.7269 14.2731L6.50682 13.4932",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"}),(0,te.jsx)("path",{d:"M13.4932 6.50649L14.2731 5.72656",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round"})]}),x3=({size:e=16})=>(0,te.jsx)("svg",{width:e,height:e,viewBox:"0 0 20 20",fill:"none",children:(0,te.jsx)("path",{d:"M15.5 10.4955C15.4037 11.5379 15.0124 12.5314 14.3721 13.3596C13.7317 14.1878 12.8688 14.8165 11.8841 15.1722C10.8995 15.5278 9.83397 15.5957 8.81217 15.3679C7.79038 15.1401 6.8546 14.6259 6.11434 13.8857C5.37408 13.1454 4.85995 12.2096 4.63211 11.1878C4.40427 10.166 4.47215 9.10048 4.82781 8.11585C5.18346 7.13123 5.81218 6.26825 6.64039 5.62791C7.4686 4.98756 8.46206 4.59634 9.5045 4.5C8.89418 5.32569 8.60049 6.34302 8.67685 7.36695C8.75321 8.39087 9.19454 9.35339 9.92058 10.0794C10.6466 10.8055 11.6091 11.2468 12.6331 11.3231C13.657 11.3995 14.6743 11.1058 15.5 10.4955Z",stroke:"currentColor",strokeWidth:"1.13793",strokeLinecap:"round",strokeLinejoin:"round"})}),w3=({size:e=16})=>(0,te.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,te.jsx)("path",{d:"M11.3799 6.9572L9.05645 4.63375M11.3799 6.9572L6.74949 11.5699C6.61925 11.6996 6.45577 11.791 6.277 11.8339L4.29549 12.3092C3.93194 12.3964 3.60478 12.0683 3.69297 11.705L4.16585 9.75693C4.20893 9.57947 4.29978 9.4172 4.42854 9.28771L9.05645 4.63375M11.3799 6.9572L12.3455 5.98759C12.9839 5.34655 12.9839 4.31002 12.3455 3.66897C11.7033 3.02415 10.6594 3.02415 10.0172 3.66897L9.06126 4.62892L9.05645 4.63375",stroke:"currentColor",strokeWidth:"0.9",strokeLinecap:"round",strokeLinejoin:"round"})});var S3=({size:e=16})=>(0,te.jsx)("svg",{width:e,height:e,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,te.jsx)("path",{d:"M8.5 3.5L4 8L8.5 12.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});var k3=({size:e=24})=>(0,te.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",children:[(0,te.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",stroke:"currentColor",strokeWidth:"1.5"}),(0,te.jsx)("line",{x1:"3",y1:"9",x2:"21",y2:"9",stroke:"currentColor",strokeWidth:"1.5"}),(0,te.jsx)("line",{x1:"9",y1:"9",x2:"9",y2:"21",stroke:"currentColor",strokeWidth:"1.5"})]}),C3=({content:e,children:t,...n})=>{let[l,o]=(0,fo.useState)(!1),[a,i]=(0,fo.useState)(!1),[r,s]=(0,fo.useState)({top:0,right:0}),d=(0,fo.useRef)(null),f=(0,fo.useRef)(null),h=(0,fo.useRef)(null),_=()=>{if(d.current){let T=d.current.getBoundingClientRect();s({top:T.top+T.height/2,right:window.innerWidth-T.left+8})}},p=()=>{i(!0),h.current&&(clearTimeout(h.current),h.current=null),_(),f.current=ct(()=>{o(!0)},500)},w=()=>{f.current&&(clearTimeout(f.current),f.current=null),o(!1),h.current=ct(()=>{i(!1)},150)};return(0,fo.useEffect)(()=>()=>{f.current&&clearTimeout(f.current),h.current&&clearTimeout(h.current)},[]),(0,fi.jsxs)(fi.Fragment,{children:[(0,fi.jsx)("span",{ref:d,onMouseEnter:p,onMouseLeave:w,...n,children:t}),a&&(0,_b.createPortal)((0,fi.jsx)("div",{"data-feedback-toolbar":!0,style:{position:"fixed",top:r.top,right:r.right,transform:"translateY(-50%)",padding:"6px 10px",background:"#383838",color:"rgba(255, 255, 255, 0.7)",fontSize:"11px",fontWeight:400,lineHeight:"14px",borderRadius:"10px",width:"180px",textAlign:"left",zIndex:100020,pointerEvents:"none",boxShadow:"0px 1px 8px rgba(0, 0, 0, 0.28)",opacity:l?1:0,transition:"opacity 0.15s ease"},children:e}),document.body)]})},M3=`.styles-module__tooltip___mcXL2 {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: help;
}

.styles-module__tooltipIcon___Nq2nD {
  transform: translateY(0.5px);
  color: #fff;
  opacity: 0.2;
  transition: opacity 0.15s ease;
  will-change: transform;
}
.styles-module__tooltip___mcXL2:hover .styles-module__tooltipIcon___Nq2nD {
  opacity: 0.5;
}
[data-agentation-theme=light] .styles-module__tooltipIcon___Nq2nD {
  color: #000;
}`,k2={tooltip:"styles-module__tooltip___mcXL2",tooltipIcon:"styles-module__tooltipIcon___Nq2nD"},di=({content:e})=>(0,Yh.jsx)(C3,{className:k2.tooltip,content:e,children:(0,Yh.jsx)(_3,{className:k2.tooltipIcon})}),E3=`.styles-module__toolbar___wNsdK svg[fill=none],
.styles-module__markersLayer___-25j1 svg[fill=none],
.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] {
  fill: none !important;
}
.styles-module__toolbar___wNsdK svg[fill=none] :not([fill]),
.styles-module__markersLayer___-25j1 svg[fill=none] :not([fill]),
.styles-module__fixedMarkersLayer___ffyX6 svg[fill=none] :not([fill]) {
  fill: none !important;
}

.styles-module__controlsContent___9GJWU :where(button, input, select, textarea, label) {
  background: unset;
  border: unset;
  border-radius: unset;
  padding: unset;
  margin: unset;
  color: unset;
  font-family: unset;
  font-weight: unset;
  font-style: unset;
  line-height: unset;
  letter-spacing: unset;
  text-transform: unset;
  text-decoration: unset;
  box-shadow: unset;
  outline: unset;
}

@keyframes styles-module__toolbarEnter___u8RRu {
  from {
    opacity: 0;
    transform: scale(0.5) rotate(90deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
@keyframes styles-module__toolbarHide___y8kaT {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.8);
  }
}
@keyframes styles-module__badgeEnter___mVQLj {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleIn___c-r1K {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleOut___Wctwz {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.85);
  }
}
@keyframes styles-module__slideUp___kgD36 {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
@keyframes styles-module__slideDown___zcdje {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
}
@keyframes styles-module__fadeIn___b9qmf {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__fadeOut___6Ut6- {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes styles-module__hoverHighlightIn___6WYHY {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__hoverTooltipIn___FYGQx {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
.styles-module__disableTransitions___EopxO :is(*, *::before, *::after) {
  transition: none !important;
}

:host {
  /* Set here rather than inline so a consumer className rule can still hide the toolbar. */
  display: contents;
  position: fixed;
  top: auto;
  left: auto;
  bottom: 1.25rem;
  right: 1.25rem;
  z-index: 100000;
}

.styles-module__positionContext___AZFHE,
.styles-module__toolbar___wNsdK {
  position: inherit;
  top: inherit;
  left: inherit;
  bottom: inherit;
  right: inherit;
  z-index: inherit;
}

.styles-module__toolbar___wNsdK {
  width: 337px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  pointer-events: none;
  transition: left 0.36s cubic-bezier(0.19, 1, 0.22, 1), top 0s, right 0s, bottom 0s;
}
.styles-module__toolbar___wNsdK[data-dragging=true] {
  transition: none;
}

.styles-module__toolbarContainer___dIhma {
  position: relative;
  -webkit-user-select: none;
  user-select: none;
  margin-left: auto;
  align-self: flex-end;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2), 0 4px 16px rgba(0, 0, 0, 0.1);
  pointer-events: auto;
  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__toolbarContainer___dIhma.styles-module__entrance___sgHd8 {
  animation: styles-module__toolbarEnter___u8RRu 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
}
.styles-module__toolbarContainer___dIhma.styles-module__hiding___1td44 {
  animation: styles-module__toolbarHide___y8kaT 0.4s cubic-bezier(0.4, 0, 1, 1) forwards;
  pointer-events: none;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn {
  width: 44px;
  height: 44px;
  border-radius: 22px;
  padding: 0;
  cursor: pointer;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #2a2a2a;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:active {
  transform: scale(0.95);
}
.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx {
  height: 44px;
  border-radius: 22px;
  padding: 5px;
  width: 297px;
}
.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx.styles-module__serverConnected___Gfbou {
  width: 337px;
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__toolbar___wNsdK,
  .styles-module__toolbarContainer___dIhma {
    transition: none;
  }
}
.styles-module__buttonWrapper___rBcdv.styles-module__toggleWrapper___7N0-q {
  position: absolute;
  top: 0;
  right: 0;
  width: 44px;
  height: 44px;
}

.styles-module__togglePlaceholder___wnqrL {
  width: 34px;
  flex: 0 0 34px;
  height: 34px;
}

.styles-module__toggleContent___0yfyP {
  position: absolute;
  top: 0;
  right: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  padding: 0;
  margin: 0;
  background: transparent;
  color: #fff;
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__toggleContent___0yfyP::before {
  content: "";
  position: absolute;
  inset: 5px;
  border-radius: 50%;
  pointer-events: none;
  background: transparent;
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {
  color: rgba(255, 255, 255, 0.85);
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {
  color: #fff;
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {
  background: rgba(255, 255, 255, 0.12);
}
.styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active::before, .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:active .styles-module__toggleGlyph___R7Oom {
  transform: scale(0.92);
}

.styles-module__toggleIcon___Jbtus {
  transform: translateY(-0.5px);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.styles-module__expandedToggle___F7SRN .styles-module__toggleIcon___Jbtus {
  transform: none;
}

.styles-module__toggleGlyph___R7Oom {
  overflow: visible;
  transition: transform 0.1s ease;
}
.styles-module__toggleGlyph___R7Oom path {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.16s ease;
}

.styles-module__toggleTopLine___hQaCm,
.styles-module__toggleMiddleLine___sFFVe {
  vector-effect: non-scaling-stroke;
}

.styles-module__toggleBottomLine___V-jX3 {
  transform-origin: left center;
}

.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleTopLine___hQaCm {
  transform: translateY(5.25px) rotate(45deg) scaleX(1.1422494);
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleMiddleLine___sFFVe {
  transform: translateX(3.5px) rotate(-45deg) scaleX(2.4748737);
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleBottomLine___V-jX3 {
  transform: scaleX(0);
  opacity: 0;
}
.styles-module__toggleGlyph___R7Oom[data-active=true] .styles-module__toggleSparkle___eeF99 {
  transform: scale(0);
  opacity: 0;
}

.styles-module__toggleContent___0yfyP:focus-visible,
.styles-module__controlButton___8Q0jc:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 3px;
}

.styles-module__controlsContent___9GJWU {
  display: flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.14s ease-out, opacity 0.14s ease-out, transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW {
  transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease-out, transform 0.42s cubic-bezier(0.19, 1, 0.22, 1);
  opacity: 1;
  filter: blur(0px);
  transform: scale(1);
  visibility: visible;
  pointer-events: auto;
}
.styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {
  pointer-events: none;
  opacity: 0;
  filter: blur(6px);
  transform: scale(0.4);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__controlsContent___9GJWU,
  .styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW,
  .styles-module__toggleContent___0yfyP,
  .styles-module__toggleContent___0yfyP::before,
  .styles-module__toggleGlyph___R7Oom,
  .styles-module__toggleIcon___Jbtus,
  .styles-module__toggleGlyph___R7Oom path {
    transition: none;
  }
  .styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {
    filter: none;
    transform: none;
  }
}
.styles-module__badge___2XsgF {
  position: absolute;
  top: -13px;
  right: -13px;
  -webkit-user-select: none;
  user-select: none;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background-color: var(--agentation-color-accent);
  color: white;
  font-size: 0.625rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  opacity: 1;
  transition: transform 0.3s ease, opacity 0.2s ease;
  transform: scale(1);
}
.styles-module__badge___2XsgF.styles-module__fadeOut___6Ut6- {
  opacity: 0;
  transform: scale(0);
  pointer-events: none;
}
.styles-module__badge___2XsgF.styles-module__entrance___sgHd8 {
  animation: styles-module__badgeEnter___mVQLj 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) 0.4s both;
}

.styles-module__controlButton___8Q0jc {
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease, opacity 0.2s ease;
}
.styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}
.styles-module__controlButton___8Q0jc:active:not(:disabled) {
  transform: scale(0.92);
}
.styles-module__controlButton___8Q0jc:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.styles-module__controlButton___8Q0jc[data-active=true] {
  color: var(--agentation-color-blue);
  background-color: color-mix(in srgb, var(--agentation-color-blue) 25%, transparent);
}
.styles-module__controlButton___8Q0jc[data-error=true] {
  color: var(--agentation-color-red);
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
}
.styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
  color: var(--agentation-color-red);
}
.styles-module__controlButton___8Q0jc[data-no-hover=true], .styles-module__controlButton___8Q0jc.styles-module__statusShowing___te6iu {
  cursor: default;
  pointer-events: none;
  background: transparent !important;
}
.styles-module__controlButton___8Q0jc[data-auto-sync=true] {
  color: var(--agentation-color-green);
  background: transparent;
  cursor: default;
}
.styles-module__controlButton___8Q0jc[data-failed=true] {
  color: var(--agentation-color-red);
  background-color: color-mix(in srgb, var(--agentation-color-red) 25%, transparent);
}

.styles-module__buttonBadge___NeFWb {
  position: absolute;
  top: 0px;
  right: 0px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background-color: var(--agentation-color-accent);
  color: white;
  font-size: 0.625rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 2px #1a1a1a, 0 1px 3px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}
[data-agentation-theme=light] .styles-module__buttonBadge___NeFWb {
  box-shadow: 0 0 0 2px #fff, 0 1px 3px rgba(0, 0, 0, 0.2);
}

@keyframes styles-module__mcpIndicatorPulseConnected___EDodZ {
  0%, 100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  50% {
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpIndicatorPulseConnecting___cCYte {
  0%, 100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-yellow) 50%, transparent);
  }
  50% {
    box-shadow: 0 0 0 5px color-mix(in srgb, var(--agentation-color-yellow) 0%, transparent);
  }
}
.styles-module__mcpIndicator___zGJeL {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  pointer-events: none;
  transition: background-color 0.3s ease, opacity 0.15s ease, transform 0.15s ease;
  opacity: 1;
  transform: scale(1);
}
.styles-module__mcpIndicator___zGJeL.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpIndicatorPulseConnected___EDodZ 2.5s ease-in-out infinite;
}
.styles-module__mcpIndicator___zGJeL.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpIndicatorPulseConnecting___cCYte 1.5s ease-in-out infinite;
}
.styles-module__mcpIndicator___zGJeL.styles-module__hidden___Ae8H4 {
  opacity: 0;
  transform: scale(0);
  animation: none;
}

@keyframes styles-module__connectionPulse___-Zycw {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(0.9);
  }
}
.styles-module__connectionIndicatorWrapper___L-e-3 {
  width: 8px;
  height: 34px;
  margin-left: 6px;
  margin-right: 6px;
}

.styles-module__connectionIndicator___afk9p {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.3s ease, background-color 0.3s ease;
  cursor: default;
}

.styles-module__connectionIndicatorVisible___C-i5B {
  opacity: 1;
}

.styles-module__connectionIndicatorConnected___IY8pR {
  background-color: var(--agentation-color-green);
  animation: styles-module__connectionPulse___-Zycw 2.5s ease-in-out infinite;
}

.styles-module__connectionIndicatorDisconnected___kmpaZ {
  background-color: var(--agentation-color-red);
  animation: none;
}

.styles-module__connectionIndicatorConnecting___QmSLH {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__connectionPulse___-Zycw 1s ease-in-out infinite;
}

.styles-module__buttonWrapper___rBcdv {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) scale(1);
  transition-delay: 0.85s;
}
.styles-module__buttonWrapper___rBcdv:has(.styles-module__controlButton___8Q0jc:disabled):hover .styles-module__buttonTooltip___Burd9 {
  opacity: 0;
  visibility: hidden;
}

.styles-module__tooltipsInSession___-0lHH .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  transition-delay: 0s;
}

.styles-module__sendButtonWrapper___UUxG6 {
  width: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
  margin-left: -6px;
  transition: width 0.36s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.2s cubic-bezier(0.19, 1, 0.22, 1), margin 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__sendButtonWrapper___UUxG6 .styles-module__controlButton___8Q0jc {
  transform: scale(0.8);
  transition: transform 0.36s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU {
  width: 34px;
  opacity: 1;
  overflow: visible;
  pointer-events: auto;
  margin-left: 0;
}
.styles-module__sendButtonWrapper___UUxG6.styles-module__sendButtonVisible___WPSQU .styles-module__controlButton___8Q0jc {
  transform: scale(1);
}

.styles-module__buttonTooltip___Burd9 {
  position: absolute;
  bottom: calc(100% + 14px);
  left: 50%;
  transform: translateX(-50%) scale(0.95);
  padding: 6px 10px;
  background: #1a1a1a;
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 500;
  border-radius: 8px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 100001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  transition: opacity 0.135s ease, transform 0.135s ease, visibility 0.135s ease;
}
.styles-module__buttonTooltip___Burd9::after {
  content: "";
  position: absolute;
  top: calc(100% - 4px);
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: #1a1a1a;
  border-radius: 0 0 2px 0;
}

.styles-module__shortcut___lEAQk {
  margin-left: 4px;
  opacity: 0.5;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9 {
  bottom: auto;
  top: calc(100% + 14px);
  transform: translateX(-50%) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9::after {
  top: -4px;
  bottom: auto;
  border-radius: 2px 0 0 0;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-50%) scale(1);
}

.styles-module__tooltipsHidden___VtLJG .styles-module__buttonTooltip___Burd9 {
  opacity: 0 !important;
  visibility: hidden !important;
  transition: none !important;
}

.styles-module__tooltipVisible___0jcCv,
.styles-module__tooltipsHidden___VtLJG .styles-module__tooltipVisible___0jcCv {
  opacity: 1 !important;
  visibility: visible !important;
  transform: translateX(-50%) scale(1) !important;
  transition-delay: 0s !important;
}

.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(-12px) scale(0.95);
}
.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9::after {
  left: 16px;
}
.styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9::after {
  left: auto;
  right: 8px;
}
.styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__divider___c--s1 {
  width: 1px;
  height: 12px;
  background: rgba(255, 255, 255, 0.15);
  margin: 0 3px;
}

.styles-module__overlay___Q1O9y {
  position: fixed;
  inset: 0;
  z-index: 99997;
  pointer-events: none;
}
.styles-module__overlay___Q1O9y > * {
  pointer-events: auto;
}

.styles-module__hoverHighlight___ogakW {
  position: fixed;
  border: 2px solid color-mix(in srgb, var(--agentation-color-accent) 50%, transparent);
  border-radius: 4px;
  background-color: color-mix(in srgb, var(--agentation-color-accent) 4%, transparent);
  pointer-events: none !important;
  box-sizing: border-box;
  will-change: opacity;
  contain: layout style;
}
.styles-module__hoverHighlight___ogakW.styles-module__enter___WFIki {
  animation: styles-module__hoverHighlightIn___6WYHY 0.12s ease-out forwards;
}

.styles-module__multiSelectOutline___cSJ-m {
  position: fixed;
  border: 2px dashed color-mix(in srgb, var(--agentation-color-green) 60%, transparent);
  border-radius: 4px;
  pointer-events: none !important;
  background-color: color-mix(in srgb, var(--agentation-color-green) 5%, transparent);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__singleSelectOutline___QhX-O {
  position: fixed;
  border: 2px solid color-mix(in srgb, var(--agentation-color-blue) 60%, transparent);
  border-radius: 4px;
  pointer-events: none !important;
  background-color: color-mix(in srgb, var(--agentation-color-blue) 5%, transparent);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__hoverTooltip___bvLk7 {
  position: fixed;
  z-index: 99999;
  font-size: 0.6875rem;
  font-weight: 500;
  color: #fff;
  background: rgba(0, 0, 0, 0.85);
  padding: 0.35rem 0.6rem;
  border-radius: 0.375rem;
  pointer-events: none !important;
  white-space: nowrap;
  max-width: min(280px, 100vw - 16px - 1.2rem);
  overflow: hidden;
  text-overflow: ellipsis;
}
.styles-module__hoverTooltip___bvLk7.styles-module__enter___WFIki {
  animation: styles-module__hoverTooltipIn___FYGQx 0.1s ease-out forwards;
}

.styles-module__hoverReactPath___gx1IJ {
  font-size: 0.625rem;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.15rem;
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__hoverElementName___QMLMl {
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__markersLayer___-25j1 {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__markersLayer___-25j1 > * {
  pointer-events: auto;
}

.styles-module__fixedMarkersLayer___ffyX6 {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__fixedMarkersLayer___ffyX6 > * {
  pointer-events: auto;
}

.styles-module__marker___6sQrs {
  position: absolute;
  width: 22px;
  height: 22px;
  background: var(--agentation-color-blue);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 600;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  -webkit-user-select: none;
  user-select: none;
  will-change: transform, opacity;
  contain: layout style;
  z-index: 1;
}
.styles-module__marker___6sQrs:hover {
  z-index: 2;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7) {
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.styles-module__marker___6sQrs.styles-module__enter___WFIki {
  animation: styles-module__markerIn___5FaAP 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.styles-module__marker___6sQrs.styles-module__exit___fyOJ0 {
  animation: styles-module__markerOut___GU5jX 0.2s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs.styles-module__clearing___FQ--7 {
  animation: styles-module__markerOut___GU5jX 0.15s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7):hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.styles-module__marker___6sQrs.styles-module__pending___2IHLC {
  position: fixed;
  background-color: var(--agentation-color-blue);
  cursor: default;
}
.styles-module__marker___6sQrs.styles-module__fixed___dBMHC {
  position: fixed;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz {
  background-color: var(--agentation-color-green);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.75rem;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz.styles-module__pending___2IHLC {
  background-color: var(--agentation-color-green);
}
.styles-module__marker___6sQrs.styles-module__hovered___ZgXIy {
  background-color: var(--agentation-color-red);
}

.styles-module__renumber___nCTxD {
  display: block;
  animation: styles-module__renumberRoll___Wgbq3 0.2s ease-out;
}

@keyframes styles-module__renumberRoll___Wgbq3 {
  0% {
    transform: translateX(-40%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.styles-module__markerTooltip___aLJID {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%) scale(0.909);
  z-index: 100002;
  background: #1a1a1a;
  padding: 8px 0.75rem;
  border-radius: 0.75rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-weight: 400;
  color: #fff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  min-width: 120px;
  max-width: 200px;
  pointer-events: none;
  cursor: default;
}
.styles-module__markerTooltip___aLJID.styles-module__enter___WFIki {
  animation: styles-module__tooltipIn___0N31w 0.1s ease-out forwards;
}

.styles-module__markerQuote___FHmrz {
  display: block;
  font-size: 12px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 0.3125rem;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__markerNote___QkrrS {
  display: block;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-bottom: 2px;
}

.styles-module__markerHint___2iF-6 {
  display: block;
  font-size: 0.625rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 0.375rem;
  white-space: nowrap;
}

.styles-module__settingsPanel___OxX3Y {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  z-index: 1;
  overflow: hidden;
  background: #1c1c1c;
  border-radius: 1rem;
  padding: 13px 0 16px;
  min-width: 205px;
  cursor: default;
  opacity: 1;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y::before, .styles-module__settingsPanel___OxX3Y::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 16px;
  z-index: 2;
  pointer-events: none;
}
.styles-module__settingsPanel___OxX3Y::before {
  left: 0;
  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___OxX3Y::after {
  right: 0;
  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___OxX3Y .styles-module__settingsHeader___pwDY9,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrand___0gJeM,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrandSlash___uTG18,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsVersion___TUcFq,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsSection___m-YM2,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleButton___FMKfw,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY,
.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz,
.styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa,
.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax,
.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr,
.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp,
.styles-module__settingsPanel___OxX3Y .styles-module__themeToggle___2rUjA {
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__enter___WFIki {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0px);
  transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__exit___fyOJ0 {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
  filter: blur(5px);
  pointer-events: none;
  transition: opacity 0.1s ease, transform 0.1s ease, filter 0.1s ease;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y {
  background: #1a1a1a;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX {
  color: rgba(255, 255, 255, 0.6);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12 {
  color: rgba(255, 255, 255, 0.85);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12:hover {
  background: rgba(255, 255, 255, 0.1);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__settingsPanelContainer___Xksv8 {
  overflow: visible;
  position: relative;
  display: flex;
  padding: 0 1rem;
}

.styles-module__settingsPage___6YfHH {
  min-width: 100%;
  flex-shrink: 0;
  transition: transform 0.2s ease, opacity 0.2s ease;
  transition-delay: 0s;
  opacity: 1;
}

.styles-module__settingsPage___6YfHH.styles-module__slideLeft___Ps01J {
  transform: translateX(-24px);
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___uvCq6 {
  position: absolute;
  top: 0;
  left: 24px;
  width: 100%;
  height: 100%;
  padding: 3px 1rem 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, opacity 0.2s ease;
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___uvCq6.styles-module__slideIn___4-qXe {
  transform: translateX(-24px);
  opacity: 1;
  pointer-events: auto;
}

.styles-module__settingsNavLink___wCzJt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___wCzJt:hover {
  color: rgba(255, 255, 255, 0.9);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover {
  color: rgba(0, 0, 0, 0.8);
}
.styles-module__settingsNavLink___wCzJt svg {
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___wCzJt:hover svg {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt svg {
  color: rgba(0, 0, 0, 0.25);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___wCzJt:hover svg {
  color: rgba(0, 0, 0, 0.8);
}

.styles-module__settingsNavLinkRight___ZWwhj {
  display: flex;
  align-items: center;
  gap: 6px;
}

.styles-module__mcpNavIndicator___cl9pO {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpNavIndicator___cl9pO.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;
}
.styles-module__mcpNavIndicator___cl9pO.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___uNggr 1.5s ease-in-out infinite;
}

.styles-module__settingsBackButton___bIe2j {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 0 12px 0;
  margin: -6px 0 0.5rem 0;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 0;
  background: transparent;
  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.15px;
  color: #fff;
  cursor: pointer;
  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___bIe2j svg {
  opacity: 0.4;
  flex-shrink: 0;
  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___bIe2j:hover {
  border-bottom-color: rgba(255, 255, 255, 0.07);
}
.styles-module__settingsBackButton___bIe2j:hover svg {
  opacity: 1;
}
[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j {
  color: rgba(0, 0, 0, 0.85);
  border-bottom-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsBackButton___bIe2j:hover {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

.styles-module__automationHeader___InP0r {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  font-size: 0.8125rem;
  font-weight: 400;
  color: #fff;
}
[data-agentation-theme=light] .styles-module__automationHeader___InP0r {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__automationDescription___NKlmo {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
  line-height: 14px;
}
[data-agentation-theme=light] .styles-module__automationDescription___NKlmo {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__learnMoreLink___8xv-x {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__learnMoreLink___8xv-x:hover {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__learnMoreLink___8xv-x:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__autoSendRow___UblX5 {
  display: flex;
  align-items: center;
  gap: 8px;
}

.styles-module__autoSendLabel___icDc2 {
  font-size: 0.6875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {
  color: #66b8ff;
  color: color(display-p3 0.4 0.72 1);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2 {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___icDc2.styles-module__active___-zoN6 {
  color: var(--agentation-color-blue);
}

.styles-module__webhookUrlInput___2375C {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 60px;
  box-sizing: border-box;
  margin-top: 11px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 400;
  color: #fff;
  outline: none;
  resize: none;
  user-select: text;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.styles-module__webhookUrlInput___2375C::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__webhookUrlInput___2375C:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C {
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.03);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___2375C:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__settingsHeader___pwDY9 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  margin-bottom: 0.5rem;
  padding-bottom: 9px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.styles-module__settingsBrand___0gJeM {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.0094em;
  color: #fff;
  text-decoration: none;
}

.styles-module__settingsBrandSlash___uTG18 {
  color: var(--agentation-color-accent);
  transition: color 0.2s ease;
}

.styles-module__settingsVersion___TUcFq {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  margin-left: auto;
  letter-spacing: -0.0094em;
}

.styles-module__settingsSection___m-YM2 + .styles-module__settingsSection___m-YM2 {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__settingsSection___m-YM2.styles-module__settingsSectionExtraPadding___jdhFV {
  padding-top: calc(0.5rem + 4px);
}

.styles-module__settingsSectionGrow___h-5HZ {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.styles-module__settingsRow___3sdhc {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}
.styles-module__settingsRow___3sdhc.styles-module__settingsRowMarginTop___zA0Sp {
  margin-top: 8px;
}

.styles-module__dropdownContainer___BVnxe {
  position: relative;
}

.styles-module__dropdownButton___16NPz {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownButton___16NPz:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownButton___16NPz svg {
  opacity: 0.6;
}

.styles-module__cycleButton___FMKfw {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  letter-spacing: -0.0094em;
}
[data-agentation-theme=light] .styles-module__cycleButton___FMKfw {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__cycleButton___FMKfw:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {
  color: rgba(255, 255, 255, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsRowDisabled___EgS0V .styles-module__settingsLabel___8UjfX {
  color: rgba(0, 0, 0, 0.2);
}
.styles-module__settingsRowDisabled___EgS0V .styles-module__toggleSwitch___l4Ygm {
  opacity: 0.4;
  cursor: not-allowed;
}

@keyframes styles-module__cycleTextIn___Q6zJf {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.styles-module__cycleButtonText___fD1LR {
  display: inline-block;
  animation: styles-module__cycleTextIn___Q6zJf 0.2s ease-out;
}

.styles-module__cycleDots___LWuoQ {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.styles-module__cycleDot___nPgLY {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.667);
  transition: background-color 0.25s ease-out, transform 0.25s ease-out;
}
.styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: #fff;
  transform: scale(1);
}
[data-agentation-theme=light] .styles-module__cycleDot___nPgLY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: rgba(0, 0, 0, 0.7);
}

.styles-module__dropdownMenu___k73ER {
  position: absolute;
  right: 0;
  top: calc(100% + 0.25rem);
  background: #1a1a1a;
  border-radius: 0.5rem;
  padding: 0.25rem;
  min-width: 120px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
  z-index: 10;
  animation: styles-module__scaleIn___c-r1K 0.15s ease-out;
}

.styles-module__dropdownItem___ylsLj {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.5rem 0.625rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownItem___ylsLj:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownItem___ylsLj.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-weight: 600;
}

.styles-module__settingsLabel___8UjfX {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  gap: 0.125rem;
}
[data-agentation-theme=light] .styles-module__settingsLabel___8UjfX {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__settingsLabelMarker___ewdtV {
  padding-top: 3px;
  margin-bottom: 10px;
}

.styles-module__settingsOptions___LyrBA {
  display: flex;
  gap: 0.25rem;
}

.styles-module__settingsOption___UNa12 {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.6875rem;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.7);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.styles-module__settingsOption___UNa12:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);
  color: var(--agentation-color-blue);
}

.styles-module__sliderContainer___ducXj {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.styles-module__slider___GLdxp {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
}
.styles-module__slider___GLdxp::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp:hover::-webkit-slider-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}
.styles-module__slider___GLdxp:hover::-moz-range-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.styles-module__sliderLabels___FhLDB {
  display: flex;
  justify-content: space-between;
}

.styles-module__sliderLabel___U8sPr {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__sliderLabel___U8sPr:hover {
  color: rgba(255, 255, 255, 0.7);
}
.styles-module__sliderLabel___U8sPr.styles-module__active___-zoN6 {
  color: rgba(255, 255, 255, 0.9);
}

.styles-module__colorOptions___iHCNX {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.375rem;
  margin-bottom: 1px;
}

.styles-module__colorOption___IodiY {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid transparent;
  background-color: var(--swatch);
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOption___IodiY {
    background-color: var(--swatch-p3);
  }
}
.styles-module__colorOption___IodiY:hover {
  transform: scale(1.15);
}
.styles-module__colorOption___IodiY.styles-module__selected___OwRqP {
  transform: scale(0.83);
}

.styles-module__colorOptionRing___U2xpo {
  display: flex;
  width: 24px;
  height: 24px;
  border: 2px solid transparent;
  border-radius: 50%;
  transition: border-color 0.3s ease;
}
.styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {
  border-color: var(--swatch);
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOptionRing___U2xpo.styles-module__selected___OwRqP {
    border-color: var(--swatch-p3);
  }
}

.styles-module__settingsToggle___fBrFn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.styles-module__settingsToggle___fBrFn + .styles-module__settingsToggle___fBrFn {
  margin-top: calc(0.5rem + 6px);
}
.styles-module__settingsToggle___fBrFn input[type=checkbox] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.styles-module__settingsToggle___fBrFn.styles-module__settingsToggleMarginBottom___MZUyF {
  margin-bottom: calc(0.5rem + 6px);
}

@keyframes styles-module__mcpPulse___uNggr {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpPulseError___fov9B {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
}
.styles-module__mcpStatusDot___ibgkc {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__connecting___uo-CW {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___uNggr 1.5s infinite;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__connected___7c28g {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___uNggr 2.5s ease-in-out infinite;
}
.styles-module__mcpStatusDot___ibgkc.styles-module__disconnected___cHPxR {
  background-color: var(--agentation-color-red);
  animation: styles-module__mcpPulseError___fov9B 2s infinite;
}

.styles-module__drawCanvas___7cG9U {
  position: fixed;
  inset: 0;
  z-index: 99996;
  pointer-events: none !important;
}
.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6 {
  pointer-events: auto !important;
  cursor: crosshair !important;
}
.styles-module__drawCanvas___7cG9U.styles-module__active___-zoN6[data-stroke-hover] {
  cursor: pointer !important;
}

.styles-module__dragSelection___kZLq2 {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 60%, transparent);
  border-radius: 4px;
  background-color: color-mix(in srgb, var(--agentation-color-green) 8%, transparent);
  pointer-events: none;
  z-index: 99997;
  will-change: transform, width, height;
  contain: layout style;
}

.styles-module__dragCount___KM90j {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: var(--agentation-color-green);
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  min-width: 1.5rem;
  text-align: center;
}

.styles-module__highlightsContainer___-0xzG {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 99996;
}

.styles-module__selectedElementHighlight___fyVlI {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  border-radius: 4px;
  background: color-mix(in srgb, var(--agentation-color-green) 6%, transparent);
  pointer-events: none;
  will-change: transform, width, height;
  contain: layout style;
}

[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #f5f5f5;
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__toggleContent___0yfyP.styles-module__expandedToggle___F7SRN:hover::before {
  background: rgba(0, 0, 0, 0.06);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc:hover:not(:disabled):not([data-active=true]):not([data-failed=true]):not([data-auto-sync=true]):not([data-error=true]):not([data-no-hover=true]) {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-active=true] {
  color: var(--agentation-color-blue);
  background: color-mix(in srgb, var(--agentation-color-blue) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-error=true] {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled):not([data-active=true]):not([data-failed=true]) {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-auto-sync=true] {
  color: var(--agentation-color-green);
  background: transparent;
}
[data-agentation-theme=light] .styles-module__controlButton___8Q0jc[data-failed=true] {
  color: var(--agentation-color-red);
  background: color-mix(in srgb, var(--agentation-color-red) 15%, transparent);
}
[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9 {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__buttonTooltip___Burd9::after {
  background: #fff;
}
[data-agentation-theme=light] .styles-module__divider___c--s1 {
  background: rgba(0, 0, 0, 0.1);
}`,Y={toolbar:"styles-module__toolbar___wNsdK",markersLayer:"styles-module__markersLayer___-25j1",fixedMarkersLayer:"styles-module__fixedMarkersLayer___ffyX6",controlsContent:"styles-module__controlsContent___9GJWU",disableTransitions:"styles-module__disableTransitions___EopxO",positionContext:"styles-module__positionContext___AZFHE",toolbarContainer:"styles-module__toolbarContainer___dIhma",entrance:"styles-module__entrance___sgHd8",toolbarEnter:"styles-module__toolbarEnter___u8RRu",hiding:"styles-module__hiding___1td44",toolbarHide:"styles-module__toolbarHide___y8kaT",collapsed:"styles-module__collapsed___Rydsn",expanded:"styles-module__expanded___ofKPx",serverConnected:"styles-module__serverConnected___Gfbou",buttonWrapper:"styles-module__buttonWrapper___rBcdv",toggleWrapper:"styles-module__toggleWrapper___7N0-q",togglePlaceholder:"styles-module__togglePlaceholder___wnqrL",toggleContent:"styles-module__toggleContent___0yfyP",expandedToggle:"styles-module__expandedToggle___F7SRN",toggleGlyph:"styles-module__toggleGlyph___R7Oom",toggleIcon:"styles-module__toggleIcon___Jbtus",toggleTopLine:"styles-module__toggleTopLine___hQaCm",toggleMiddleLine:"styles-module__toggleMiddleLine___sFFVe",toggleBottomLine:"styles-module__toggleBottomLine___V-jX3",toggleSparkle:"styles-module__toggleSparkle___eeF99",controlButton:"styles-module__controlButton___8Q0jc",visible:"styles-module__visible___KHwEW",hidden:"styles-module__hidden___Ae8H4",badge:"styles-module__badge___2XsgF",fadeOut:"styles-module__fadeOut___6Ut6-",badgeEnter:"styles-module__badgeEnter___mVQLj",statusShowing:"styles-module__statusShowing___te6iu",buttonBadge:"styles-module__buttonBadge___NeFWb",mcpIndicator:"styles-module__mcpIndicator___zGJeL",connected:"styles-module__connected___7c28g",mcpIndicatorPulseConnected:"styles-module__mcpIndicatorPulseConnected___EDodZ",connecting:"styles-module__connecting___uo-CW",mcpIndicatorPulseConnecting:"styles-module__mcpIndicatorPulseConnecting___cCYte",connectionIndicatorWrapper:"styles-module__connectionIndicatorWrapper___L-e-3",connectionIndicator:"styles-module__connectionIndicator___afk9p",connectionIndicatorVisible:"styles-module__connectionIndicatorVisible___C-i5B",connectionIndicatorConnected:"styles-module__connectionIndicatorConnected___IY8pR",connectionPulse:"styles-module__connectionPulse___-Zycw",connectionIndicatorDisconnected:"styles-module__connectionIndicatorDisconnected___kmpaZ",connectionIndicatorConnecting:"styles-module__connectionIndicatorConnecting___QmSLH",buttonTooltip:"styles-module__buttonTooltip___Burd9",tooltipsInSession:"styles-module__tooltipsInSession___-0lHH",sendButtonWrapper:"styles-module__sendButtonWrapper___UUxG6",sendButtonVisible:"styles-module__sendButtonVisible___WPSQU",shortcut:"styles-module__shortcut___lEAQk",tooltipBelow:"styles-module__tooltipBelow___m6ats",tooltipsHidden:"styles-module__tooltipsHidden___VtLJG",tooltipVisible:"styles-module__tooltipVisible___0jcCv",buttonWrapperAlignLeft:"styles-module__buttonWrapperAlignLeft___myzIp",buttonWrapperAlignRight:"styles-module__buttonWrapperAlignRight___HCQFR",divider:"styles-module__divider___c--s1",overlay:"styles-module__overlay___Q1O9y",hoverHighlight:"styles-module__hoverHighlight___ogakW",enter:"styles-module__enter___WFIki",hoverHighlightIn:"styles-module__hoverHighlightIn___6WYHY",multiSelectOutline:"styles-module__multiSelectOutline___cSJ-m",fadeIn:"styles-module__fadeIn___b9qmf",exit:"styles-module__exit___fyOJ0",singleSelectOutline:"styles-module__singleSelectOutline___QhX-O",hoverTooltip:"styles-module__hoverTooltip___bvLk7",hoverTooltipIn:"styles-module__hoverTooltipIn___FYGQx",hoverReactPath:"styles-module__hoverReactPath___gx1IJ",hoverElementName:"styles-module__hoverElementName___QMLMl",marker:"styles-module__marker___6sQrs",clearing:"styles-module__clearing___FQ--7",markerIn:"styles-module__markerIn___5FaAP",markerOut:"styles-module__markerOut___GU5jX",pending:"styles-module__pending___2IHLC",fixed:"styles-module__fixed___dBMHC",multiSelect:"styles-module__multiSelect___YWiuz",hovered:"styles-module__hovered___ZgXIy",renumber:"styles-module__renumber___nCTxD",renumberRoll:"styles-module__renumberRoll___Wgbq3",markerTooltip:"styles-module__markerTooltip___aLJID",tooltipIn:"styles-module__tooltipIn___0N31w",markerQuote:"styles-module__markerQuote___FHmrz",markerNote:"styles-module__markerNote___QkrrS",markerHint:"styles-module__markerHint___2iF-6",settingsPanel:"styles-module__settingsPanel___OxX3Y",settingsHeader:"styles-module__settingsHeader___pwDY9",settingsBrand:"styles-module__settingsBrand___0gJeM",settingsBrandSlash:"styles-module__settingsBrandSlash___uTG18",settingsVersion:"styles-module__settingsVersion___TUcFq",settingsSection:"styles-module__settingsSection___m-YM2",settingsLabel:"styles-module__settingsLabel___8UjfX",cycleButton:"styles-module__cycleButton___FMKfw",cycleDot:"styles-module__cycleDot___nPgLY",dropdownButton:"styles-module__dropdownButton___16NPz",toggleLabel:"styles-module__toggleLabel___Xm8Aa",customCheckbox:"styles-module__customCheckbox___U39ax",sliderLabel:"styles-module__sliderLabel___U8sPr",slider:"styles-module__slider___GLdxp",themeToggle:"styles-module__themeToggle___2rUjA",settingsOption:"styles-module__settingsOption___UNa12",selected:"styles-module__selected___OwRqP",settingsPanelContainer:"styles-module__settingsPanelContainer___Xksv8",settingsPage:"styles-module__settingsPage___6YfHH",slideLeft:"styles-module__slideLeft___Ps01J",automationsPage:"styles-module__automationsPage___uvCq6",slideIn:"styles-module__slideIn___4-qXe",settingsNavLink:"styles-module__settingsNavLink___wCzJt",settingsNavLinkRight:"styles-module__settingsNavLinkRight___ZWwhj",mcpNavIndicator:"styles-module__mcpNavIndicator___cl9pO",mcpPulse:"styles-module__mcpPulse___uNggr",settingsBackButton:"styles-module__settingsBackButton___bIe2j",automationHeader:"styles-module__automationHeader___InP0r",automationDescription:"styles-module__automationDescription___NKlmo",learnMoreLink:"styles-module__learnMoreLink___8xv-x",autoSendRow:"styles-module__autoSendRow___UblX5",autoSendLabel:"styles-module__autoSendLabel___icDc2",active:"styles-module__active___-zoN6",webhookUrlInput:"styles-module__webhookUrlInput___2375C",settingsSectionExtraPadding:"styles-module__settingsSectionExtraPadding___jdhFV",settingsSectionGrow:"styles-module__settingsSectionGrow___h-5HZ",settingsRow:"styles-module__settingsRow___3sdhc",settingsRowMarginTop:"styles-module__settingsRowMarginTop___zA0Sp",dropdownContainer:"styles-module__dropdownContainer___BVnxe",settingsRowDisabled:"styles-module__settingsRowDisabled___EgS0V",toggleSwitch:"styles-module__toggleSwitch___l4Ygm",cycleButtonText:"styles-module__cycleButtonText___fD1LR",cycleTextIn:"styles-module__cycleTextIn___Q6zJf",cycleDots:"styles-module__cycleDots___LWuoQ",dropdownMenu:"styles-module__dropdownMenu___k73ER",scaleIn:"styles-module__scaleIn___c-r1K",dropdownItem:"styles-module__dropdownItem___ylsLj",settingsLabelMarker:"styles-module__settingsLabelMarker___ewdtV",settingsOptions:"styles-module__settingsOptions___LyrBA",sliderContainer:"styles-module__sliderContainer___ducXj",sliderLabels:"styles-module__sliderLabels___FhLDB",colorOptions:"styles-module__colorOptions___iHCNX",colorOption:"styles-module__colorOption___IodiY",colorOptionRing:"styles-module__colorOptionRing___U2xpo",settingsToggle:"styles-module__settingsToggle___fBrFn",settingsToggleMarginBottom:"styles-module__settingsToggleMarginBottom___MZUyF",mcpStatusDot:"styles-module__mcpStatusDot___ibgkc",disconnected:"styles-module__disconnected___cHPxR",mcpPulseError:"styles-module__mcpPulseError___fov9B",drawCanvas:"styles-module__drawCanvas___7cG9U",dragSelection:"styles-module__dragSelection___kZLq2",dragCount:"styles-module__dragCount___KM90j",highlightsContainer:"styles-module__highlightsContainer___-0xzG",selectedElementHighlight:"styles-module__selectedElementHighlight___fyVlI",scaleOut:"styles-module__scaleOut___Wctwz",slideUp:"styles-module__slideUp___kgD36",slideDown:"styles-module__slideDown___zcdje"};function T3({active:e}){return(0,_i.jsxs)("svg",{className:Y.toggleGlyph,"data-active":e,width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,_i.jsx)("path",{className:Y.toggleTopLine,d:"M5.5 6.75H18.5"}),(0,_i.jsx)("path",{className:Y.toggleMiddleLine,d:"M5.5 12H11.5"}),(0,_i.jsx)("path",{className:Y.toggleBottomLine,d:"M5.5 17.25H9.25"}),(0,_i.jsx)("path",{className:Y.toggleSparkle,d:"M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z"})]})}var ne={navigation:{width:800,height:56},hero:{width:800,height:320},header:{width:800,height:80},section:{width:800,height:400},sidebar:{width:240,height:400},footer:{width:800,height:160},modal:{width:480,height:300},card:{width:280,height:240},text:{width:400,height:120},image:{width:320,height:200},video:{width:480,height:270},table:{width:560,height:220},grid:{width:600,height:300},list:{width:300,height:180},chart:{width:400,height:240},button:{width:140,height:40},input:{width:280,height:56},form:{width:360,height:320},tabs:{width:480,height:240},dropdown:{width:200,height:200},toggle:{width:44,height:24},search:{width:320,height:44},avatar:{width:48,height:48},badge:{width:80,height:28},breadcrumb:{width:300,height:24},pagination:{width:300,height:36},progress:{width:240,height:8},divider:{width:600,height:1},accordion:{width:400,height:200},carousel:{width:600,height:300},toast:{width:320,height:64},tooltip:{width:180,height:40},pricing:{width:300,height:360},testimonial:{width:360,height:200},cta:{width:600,height:160},alert:{width:400,height:56},banner:{width:800,height:48},stat:{width:200,height:120},stepper:{width:480,height:48},tag:{width:72,height:28},rating:{width:160,height:28},map:{width:480,height:300},timeline:{width:360,height:320},fileUpload:{width:360,height:180},codeBlock:{width:480,height:200},calendar:{width:300,height:300},notification:{width:360,height:72},productCard:{width:280,height:360},profile:{width:280,height:200},drawer:{width:320,height:400},popover:{width:240,height:160},logo:{width:120,height:40},faq:{width:560,height:320},gallery:{width:560,height:360},checkbox:{width:20,height:20},radio:{width:20,height:20},slider:{width:240,height:32},datePicker:{width:300,height:320},skeleton:{width:320,height:120},chip:{width:96,height:32},icon:{width:24,height:24},spinner:{width:32,height:32},feature:{width:360,height:200},team:{width:560,height:280},login:{width:360,height:360},contact:{width:400,height:320}},fb=[{section:"Layout",items:[{type:"navigation",label:"Navigation",...ne.navigation},{type:"header",label:"Header",...ne.header},{type:"hero",label:"Hero",...ne.hero},{type:"section",label:"Section",...ne.section},{type:"sidebar",label:"Sidebar",...ne.sidebar},{type:"footer",label:"Footer",...ne.footer},{type:"modal",label:"Modal",...ne.modal},{type:"banner",label:"Banner",...ne.banner},{type:"drawer",label:"Drawer",...ne.drawer},{type:"popover",label:"Popover",...ne.popover},{type:"divider",label:"Divider",...ne.divider}]},{section:"Content",items:[{type:"card",label:"Card",...ne.card},{type:"text",label:"Text",...ne.text},{type:"image",label:"Image",...ne.image},{type:"video",label:"Video",...ne.video},{type:"table",label:"Table",...ne.table},{type:"grid",label:"Grid",...ne.grid},{type:"list",label:"List",...ne.list},{type:"chart",label:"Chart",...ne.chart},{type:"codeBlock",label:"Code Block",...ne.codeBlock},{type:"map",label:"Map",...ne.map},{type:"timeline",label:"Timeline",...ne.timeline},{type:"calendar",label:"Calendar",...ne.calendar},{type:"accordion",label:"Accordion",...ne.accordion},{type:"carousel",label:"Carousel",...ne.carousel},{type:"logo",label:"Logo",...ne.logo},{type:"faq",label:"FAQ",...ne.faq},{type:"gallery",label:"Gallery",...ne.gallery}]},{section:"Controls",items:[{type:"button",label:"Button",...ne.button},{type:"input",label:"Input",...ne.input},{type:"search",label:"Search",...ne.search},{type:"form",label:"Form",...ne.form},{type:"tabs",label:"Tabs",...ne.tabs},{type:"dropdown",label:"Dropdown",...ne.dropdown},{type:"toggle",label:"Toggle",...ne.toggle},{type:"stepper",label:"Stepper",...ne.stepper},{type:"rating",label:"Rating",...ne.rating},{type:"fileUpload",label:"File Upload",...ne.fileUpload},{type:"checkbox",label:"Checkbox",...ne.checkbox},{type:"radio",label:"Radio",...ne.radio},{type:"slider",label:"Slider",...ne.slider},{type:"datePicker",label:"Date Picker",...ne.datePicker}]},{section:"Elements",items:[{type:"avatar",label:"Avatar",...ne.avatar},{type:"badge",label:"Badge",...ne.badge},{type:"tag",label:"Tag",...ne.tag},{type:"breadcrumb",label:"Breadcrumb",...ne.breadcrumb},{type:"pagination",label:"Pagination",...ne.pagination},{type:"progress",label:"Progress",...ne.progress},{type:"alert",label:"Alert",...ne.alert},{type:"toast",label:"Toast",...ne.toast},{type:"notification",label:"Notification",...ne.notification},{type:"tooltip",label:"Tooltip",...ne.tooltip},{type:"stat",label:"Stat",...ne.stat},{type:"skeleton",label:"Skeleton",...ne.skeleton},{type:"chip",label:"Chip",...ne.chip},{type:"icon",label:"Icon",...ne.icon},{type:"spinner",label:"Spinner",...ne.spinner}]},{section:"Blocks",items:[{type:"pricing",label:"Pricing",...ne.pricing},{type:"testimonial",label:"Testimonial",...ne.testimonial},{type:"cta",label:"CTA",...ne.cta},{type:"productCard",label:"Product Card",...ne.productCard},{type:"profile",label:"Profile",...ne.profile},{type:"feature",label:"Feature",...ne.feature},{type:"team",label:"Team",...ne.team},{type:"login",label:"Login",...ne.login},{type:"contact",label:"Contact",...ne.contact}]}],jl={};for(let e of fb)for(let t of e.items)jl[t.type]=t;function j({w:e,h:t=3,strong:n}){return(0,u.jsx)("div",{style:{width:typeof e=="number"?`${e}px`:e,height:t,borderRadius:2,background:n?"var(--agd-bar-strong)":"var(--agd-bar)",flexShrink:0}})}function St({w:e,h:t,radius:n=3,style:l}){return(0,u.jsx)("div",{style:{width:typeof e=="number"?`${e}px`:e,height:typeof t=="number"?`${t}px`:t,borderRadius:n,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",flexShrink:0,...l}})}function $n({size:e}){return(0,u.jsx)("div",{style:{width:e,height:e,borderRadius:"50%",border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",flexShrink:0}})}function N3({width:e,height:t}){let n=Math.max(8,t*.2);return(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",height:"100%",padding:`0 ${n}px`,gap:e*.02},children:[(0,u.jsx)(St,{w:Math.max(20,t*.5),h:Math.max(12,t*.4),radius:2}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",gap:e*.03,marginLeft:e*.04},children:[(0,u.jsx)(j,{w:e*.06}),(0,u.jsx)(j,{w:e*.07}),(0,u.jsx)(j,{w:e*.05}),(0,u.jsx)(j,{w:e*.06})]}),(0,u.jsx)(St,{w:e*.1,h:Math.min(28,t*.5),radius:4})]})}function R3({width:e,height:t,text:n}){return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.05},children:[n?(0,u.jsx)("span",{style:{fontSize:Math.min(20,t*.08),fontWeight:600,color:"var(--agd-text-3)",textAlign:"center",maxWidth:"80%"},children:n}):(0,u.jsx)(j,{w:e*.5,h:Math.max(6,t*.04),strong:!0}),(0,u.jsx)(j,{w:e*.6}),(0,u.jsx)(j,{w:e*.4}),(0,u.jsx)(St,{w:Math.min(140,e*.2),h:Math.min(36,t*.12),radius:6,style:{marginTop:t*.06}})]})}function A3({width:e,height:t}){let n=Math.max(3,Math.floor(t/36));return(0,u.jsxs)("div",{style:{padding:e*.08,display:"flex",flexDirection:"column",gap:t*.03},children:[(0,u.jsx)(j,{w:e*.6,h:4,strong:!0}),Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,u.jsx)(St,{w:10,h:10,radius:2}),(0,u.jsx)(j,{w:e*(.4+o*17%30/100)})]},o))]})}function D3({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/160)));return(0,u.jsx)("div",{style:{display:"flex",padding:`${t*.12}px ${e*.03}px`,gap:e*.05},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsx)(j,{w:"60%",h:3,strong:!0}),(0,u.jsx)(j,{w:"80%",h:2}),(0,u.jsx)(j,{w:"70%",h:2}),(0,u.jsx)(j,{w:"60%",h:2})]},o))})}function z3({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsxs)("div",{style:{padding:"10px 12px",borderBottom:"1px solid var(--agd-stroke)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[(0,u.jsx)(j,{w:e*.3,h:4,strong:!0}),(0,u.jsx)("div",{style:{width:14,height:14,border:"1px solid var(--agd-stroke)",borderRadius:3}})]}),(0,u.jsxs)("div",{style:{flex:1,padding:12,display:"flex",flexDirection:"column",gap:6},children:[(0,u.jsx)(j,{w:"90%"}),(0,u.jsx)(j,{w:"70%"}),(0,u.jsx)(j,{w:"80%"})]}),(0,u.jsxs)("div",{style:{padding:"10px 12px",borderTop:"1px solid var(--agd-stroke)",display:"flex",justifyContent:"flex-end",gap:8},children:[(0,u.jsx)(St,{w:70,h:26,radius:4}),(0,u.jsx)(St,{w:70,h:26,radius:4,style:{background:"var(--agd-bar)"}})]})]})}function O3({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsx)("div",{style:{height:"40%",background:"var(--agd-fill)",borderBottom:"1px dashed var(--agd-stroke)"}}),(0,u.jsxs)("div",{style:{flex:1,padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,u.jsx)(j,{w:"70%",h:4,strong:!0}),(0,u.jsx)(j,{w:"95%",h:2}),(0,u.jsx)(j,{w:"85%",h:2}),(0,u.jsx)(j,{w:"50%",h:2})]})]})}function L3({width:e,height:t,text:n}){if(n)return(0,u.jsx)("div",{style:{padding:4,fontSize:Math.min(14,t*.3),lineHeight:1.5,color:"var(--agd-text-3)",wordBreak:"break-word",overflow:"hidden"},children:n});let l=Math.max(2,Math.floor(t/18));return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:6,padding:4},children:[(0,u.jsx)(j,{w:e*.6,h:5,strong:!0}),Array.from({length:l},(o,a)=>(0,u.jsx)(j,{w:`${70+a*13%25}%`,h:2},a))]})}function B3({width:e,height:t}){return(0,u.jsx)("div",{style:{height:"100%",position:"relative"},children:(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,preserveAspectRatio:"none",fill:"none",children:[(0,u.jsx)("line",{x1:"0",y1:"0",x2:e,y2:t,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,u.jsx)("line",{x1:e,y1:"0",x2:"0",y2:t,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,u.jsx)("circle",{cx:e*.3,cy:t*.3,r:Math.min(e,t)*.08,fill:"var(--agd-fill)",stroke:"var(--agd-stroke)",strokeWidth:"0.8"})]})})}function H3({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(e/100))),l=Math.max(2,Math.min(6,Math.floor(t/32)));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsx)("div",{style:{display:"flex",borderBottom:"1px solid var(--agd-stroke)",padding:"6px 0"},children:Array.from({length:n},(o,a)=>(0,u.jsx)("div",{style:{flex:1,padding:"0 8px"},children:(0,u.jsx)(j,{w:"70%",h:3,strong:!0})},a))}),Array.from({length:l},(o,a)=>(0,u.jsx)("div",{style:{display:"flex",borderBottom:"1px solid rgba(255,255,255,0.03)",padding:"6px 0"},children:Array.from({length:n},(i,r)=>(0,u.jsx)("div",{style:{flex:1,padding:"0 8px"},children:(0,u.jsx)(j,{w:`${50+(a*7+r*13)%40}%`,h:2})},r))},a))]})}function $3({width:e,height:t}){let n=Math.max(2,Math.floor(t/28));return(0,u.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:4,padding:4},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"4px 0"},children:[(0,u.jsx)($n,{size:8}),(0,u.jsx)(j,{w:`${55+o*17%35}%`,h:2})]},o))})}function U3({width:e,height:t,text:n}){return(0,u.jsx)("div",{style:{height:"100%",borderRadius:Math.min(8,t/3),border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:n?(0,u.jsx)("span",{style:{fontSize:Math.min(13,t*.4),fontWeight:500,color:"var(--agd-text-3)",letterSpacing:"-0.01em"},children:n}):(0,u.jsx)(j,{w:Math.max(20,e*.5),h:3,strong:!0})})}function Y3({width:e,height:t}){return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:4,height:"100%",justifyContent:"center"},children:[(0,u.jsx)(j,{w:Math.min(80,e*.3),h:2}),(0,u.jsx)("div",{style:{height:Math.min(36,t*.6),borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",paddingLeft:8},children:(0,u.jsx)(j,{w:"40%",h:2})})]})}function j3({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(t/56)));return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:t*.04,padding:8},children:[Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsx)(j,{w:60+o*17%30,h:2}),(0,u.jsx)(St,{w:"100%",h:28,radius:4})]},o)),(0,u.jsx)(St,{w:Math.min(120,e*.35),h:30,radius:6,style:{marginTop:8,alignSelf:"flex-end",background:"var(--agd-bar)"}})]})}function I3({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120)));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsx)("div",{style:{display:"flex",gap:2,borderBottom:"1px solid var(--agd-stroke)"},children:Array.from({length:n},(l,o)=>(0,u.jsx)("div",{style:{padding:"8px 12px",borderBottom:o===0?"2px solid var(--agd-bar-strong)":"none"},children:(0,u.jsx)(j,{w:60,h:3,strong:o===0})},o))}),(0,u.jsxs)("div",{style:{flex:1,padding:12,display:"flex",flexDirection:"column",gap:6},children:[(0,u.jsx)(j,{w:"80%",h:2}),(0,u.jsx)(j,{w:"65%",h:2}),(0,u.jsx)(j,{w:"75%",h:2})]})]})}function X3({width:e,height:t}){let n=Math.min(e,t)/2;return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("circle",{cx:e/2,cy:t/2,r:n-1,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"1.5",strokeDasharray:"3 2"}),(0,u.jsx)("circle",{cx:e/2,cy:t*.38,r:n*.28,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"0.8"}),(0,u.jsx)("path",{d:`M${e/2-n*.55} ${t*.78} C${e/2-n*.55} ${t*.55} ${e/2+n*.55} ${t*.55} ${e/2+n*.55} ${t*.78}`,stroke:"var(--agd-stroke)",fill:"var(--agd-fill)",strokeWidth:"0.8"})]})}function q3({width:e,height:t}){return(0,u.jsx)("div",{style:{height:"100%",borderRadius:t/2,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)(j,{w:Math.max(16,e*.5),h:2,strong:!0})})}function Q3({width:e,height:t}){return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.08},children:[(0,u.jsx)(j,{w:e*.5,h:Math.max(5,t*.06),strong:!0}),(0,u.jsx)(j,{w:e*.35})]})}function G3({width:e,height:t}){return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",height:"100%",gap:t*.04,padding:e*.04},children:[(0,u.jsx)(j,{w:e*.3,h:4,strong:!0}),(0,u.jsx)(j,{w:e*.7}),(0,u.jsx)(j,{w:e*.5}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",gap:e*.03,marginTop:t*.06},children:[(0,u.jsx)(St,{w:"33%",h:"100%",radius:4}),(0,u.jsx)(St,{w:"33%",h:"100%",radius:4}),(0,u.jsx)(St,{w:"33%",h:"100%",radius:4})]})]})}function V3({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/140))),l=Math.max(1,Math.min(3,Math.floor(t/120)));return(0,u.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${n}, 1fr)`,gridTemplateRows:`repeat(${l}, 1fr)`,gap:6,height:"100%"},children:Array.from({length:n*l},(o,a)=>(0,u.jsx)(St,{w:"100%",h:"100%",radius:4},a))})}function W3({width:e,height:t}){let n=Math.max(2,Math.floor((t-32)/28));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsx)("div",{style:{padding:"6px 8px",borderBottom:"1px solid var(--agd-stroke)"},children:(0,u.jsx)(j,{w:e*.5,h:3,strong:!0})}),(0,u.jsx)("div",{style:{flex:1,padding:4,display:"flex",flexDirection:"column",gap:2},children:Array.from({length:n},(l,o)=>(0,u.jsx)("div",{style:{padding:"4px 6px",borderRadius:3,background:o===0?"var(--agd-fill)":"transparent"},children:(0,u.jsx)(j,{w:`${50+o*17%35}%`,h:2,strong:o===0})},o))})]})}function F3({width:e,height:t}){let n=Math.min(e,t)/2;return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("rect",{x:"1",y:"1",width:e-2,height:t-2,rx:n,stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,u.jsx)("circle",{cx:e-n,cy:t/2,r:n*.7,fill:"var(--agd-bar)"})]})}function Z3({width:e,height:t}){let n=Math.min(t/2,20);return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:n,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:`0 ${n*.6}px`,gap:6},children:[(0,u.jsx)($n,{size:Math.min(14,t*.4)}),(0,u.jsx)(j,{w:"50%",h:2})]})}function K3({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,u.jsx)($n,{size:Math.min(20,t*.5)}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:"60%",h:3,strong:!0}),(0,u.jsx)(j,{w:"80%",h:2})]}),(0,u.jsx)("div",{style:{width:14,height:14,border:"1px solid var(--agd-stroke)",borderRadius:3,flexShrink:0}})]})}function J3({width:e,height:t}){return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("rect",{x:"0",y:"0",width:e,height:t,rx:t/2,stroke:"var(--agd-stroke)",strokeWidth:"0.8"}),(0,u.jsx)("rect",{x:"1",y:"1",width:e*.65,height:t-2,rx:(t-2)/2,fill:"var(--agd-bar)"})]})}function P3({width:e,height:t}){let n=Math.max(3,Math.min(7,Math.floor(e/50))),l=e/(n*2);return(0,u.jsx)("div",{style:{height:"100%",display:"flex",alignItems:"flex-end",justifyContent:"space-around",padding:"0 4px",borderBottom:"1px solid var(--agd-stroke)"},children:Array.from({length:n},(o,a)=>{let i=30+(a*37+17)%55;return(0,u.jsx)(St,{w:l,h:`${i}%`,radius:2},a)})})}function e6({width:e,height:t}){let n=Math.min(e,t)*.12;return(0,u.jsxs)("div",{style:{height:"100%",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[(0,u.jsx)(St,{w:"100%",h:"100%",radius:4}),(0,u.jsx)("div",{style:{position:"absolute",width:n*2,height:n*2,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)("div",{style:{width:0,height:0,borderLeft:`${n*.6}px solid var(--agd-bar-strong)`,borderTop:`${n*.4}px solid transparent`,borderBottom:`${n*.4}px solid transparent`,marginLeft:n*.15}})})]})}function t6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center"},children:[(0,u.jsx)("div",{style:{flex:1,width:"100%",borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)(j,{w:"60%",h:2})}),(0,u.jsx)("div",{style:{width:8,height:8,background:"var(--agd-fill)",border:"1px dashed var(--agd-stroke)",borderTop:"none",borderLeft:"none",transform:"rotate(45deg)",marginTop:-5}})]})}function n6({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/80)));return(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",height:"100%",gap:4},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4},children:[o>0&&(0,u.jsx)("span",{style:{color:"var(--agd-stroke)",fontSize:10},children:"/"}),(0,u.jsx)(j,{w:40+o*13%20,h:2,strong:o===n-1})]},o))})}function l6({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(e/40))),l=Math.min(28,t*.8);return(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",gap:4},children:Array.from({length:n},(o,a)=>(0,u.jsx)(St,{w:l,h:l,radius:4,style:a===1?{background:"var(--agd-bar)"}:void 0},a))})}function o6({width:e}){return(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",height:"100%"},children:(0,u.jsx)("div",{style:{width:"100%",height:1,background:"var(--agd-stroke)"}})})}function a6({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(t/40)));return(0,u.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%"},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{borderBottom:"1px solid var(--agd-stroke)",padding:"8px 6px",display:"flex",alignItems:"center",justifyContent:"space-between",flex:o===0?2:1},children:[(0,u.jsx)(j,{w:`${40+o*17%25}%`,h:3,strong:!0}),(0,u.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:o===0?"\u25BC":"\u25B6"})]},o))})}function i6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:6},children:[(0,u.jsxs)("div",{style:{flex:1,display:"flex",gap:6,alignItems:"center"},children:[(0,u.jsx)("span",{style:{fontSize:12,color:"var(--agd-stroke)"},children:"\u2039"}),(0,u.jsx)(St,{w:"100%",h:"100%",radius:4}),(0,u.jsx)("span",{style:{fontSize:12,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,u.jsxs)("div",{style:{display:"flex",justifyContent:"center",gap:4},children:[(0,u.jsx)($n,{size:5}),(0,u.jsx)($n,{size:5}),(0,u.jsx)($n,{size:5})]})]})}function r6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",padding:10,gap:t*.04},children:[(0,u.jsx)(j,{w:e*.4,h:3,strong:!0}),(0,u.jsx)(j,{w:e*.3,h:6,strong:!0}),(0,u.jsx)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4,width:"100%",padding:"8px 0"},children:Array.from({length:4},(n,l)=>(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4},children:[(0,u.jsx)($n,{size:5}),(0,u.jsx)(j,{w:`${50+l*17%35}%`,h:2})]},l))}),(0,u.jsx)(St,{w:e*.7,h:Math.min(32,t*.1),radius:6,style:{background:"var(--agd-bar)"}})]})}function s6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",padding:10,gap:8},children:[(0,u.jsx)("span",{style:{fontSize:18,lineHeight:1,color:"var(--agd-stroke)",fontFamily:"serif"},children:"\u201C"}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsx)(j,{w:"90%",h:2}),(0,u.jsx)(j,{w:"75%",h:2}),(0,u.jsx)(j,{w:"60%",h:2})]}),(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,u.jsx)($n,{size:20}),(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:2},children:[(0,u.jsx)(j,{w:60,h:3,strong:!0}),(0,u.jsx)(j,{w:40,h:2})]})]})]})}function c6({width:e,height:t}){return(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",gap:t*.08},children:[(0,u.jsx)(j,{w:e*.5,h:Math.max(4,t*.05),strong:!0}),(0,u.jsx)(j,{w:e*.35}),(0,u.jsx)(St,{w:Math.min(140,e*.25),h:Math.min(32,t*.15),radius:6,style:{marginTop:t*.04,background:"var(--agd-bar)"}})]})}function u6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,u.jsx)("div",{style:{width:16,height:16,borderRadius:"50%",border:"1.5px solid var(--agd-bar-strong)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:(0,u.jsx)("div",{style:{width:2,height:6,background:"var(--agd-bar-strong)",borderRadius:1}})}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:"40%",h:3,strong:!0}),(0,u.jsx)(j,{w:"70%",h:2})]})]})}function d6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"0 12px"},children:[(0,u.jsx)(j,{w:e*.4,h:3,strong:!0}),(0,u.jsx)(St,{w:60,h:Math.min(24,t*.6),radius:4})]})}function _6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,u.jsx)(j,{w:e*.5,h:2}),(0,u.jsx)(j,{w:e*.4,h:Math.max(8,t*.18),strong:!0}),(0,u.jsx)(j,{w:e*.3,h:2})]})}function f6({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(e/100))),l=Math.min(12,t*.35);return(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",height:"100%",padding:"0 8px"},children:Array.from({length:n},(o,a)=>(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:0,flex:1},children:[(0,u.jsx)("div",{style:{width:l,height:l,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:a===0?"var(--agd-bar)":"transparent",flexShrink:0}}),a<n-1&&(0,u.jsx)("div",{style:{flex:1,height:1,background:"var(--agd-stroke)",margin:"0 4px"}})]},a))})}function h6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:4,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",justifyContent:"center",gap:4,padding:"0 6px"},children:[(0,u.jsx)(j,{w:Math.max(16,e*.5),h:2,strong:!0}),(0,u.jsx)("div",{style:{width:8,height:8,borderRadius:"50%",border:"1px solid var(--agd-stroke)",flexShrink:0}})]})}function m6({width:e,height:t}){let l=Math.min(t*.7,e/7.5);return(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:"100%",gap:l*.2},children:Array.from({length:5},(o,a)=>(0,u.jsx)("svg",{width:l,height:l,viewBox:"0 0 16 16",fill:"none",children:(0,u.jsx)("path",{d:"M8 1.5l2 4 4.5.7-3.25 3.1.75 4.5L8 11.4l-4 2.4.75-4.5L1.5 6.2 6 5.5z",stroke:"var(--agd-stroke)",strokeWidth:"0.8",fill:a<3?"var(--agd-bar)":"none"})},a))})}function g6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",position:"relative",borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",overflow:"hidden"},children:[(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",style:{position:"absolute",inset:0},children:[(0,u.jsx)("line",{x1:0,y1:t*.3,x2:e,y2:t*.7,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".2"}),(0,u.jsx)("line",{x1:0,y1:t*.6,x2:e,y2:t*.2,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".15"}),(0,u.jsx)("line",{x1:e*.4,y1:0,x2:e*.6,y2:t,stroke:"var(--agd-stroke)",strokeWidth:"0.5",opacity:".15"})]}),(0,u.jsx)("div",{style:{position:"absolute",left:"50%",top:"40%",transform:"translate(-50%, -100%)"},children:(0,u.jsxs)("svg",{width:"16",height:"22",viewBox:"0 0 16 22",fill:"none",children:[(0,u.jsx)("path",{d:"M8 0C3.6 0 0 3.6 0 8c0 6 8 14 8 14s8-8 8-14c0-4.4-3.6-8-8-8z",fill:"var(--agd-bar)",opacity:".4"}),(0,u.jsx)("circle",{cx:"8",cy:"8",r:"3",fill:"var(--agd-fill)"})]})})]})}function y6({width:e,height:t}){let n=Math.max(3,Math.min(5,Math.floor(t/60)));return(0,u.jsxs)("div",{style:{display:"flex",height:"100%",padding:"8px 0"},children:[(0,u.jsx)("div",{style:{width:16,display:"flex",flexDirection:"column",alignItems:"center"},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",flex:1},children:[(0,u.jsx)($n,{size:8}),o<n-1&&(0,u.jsx)("div",{style:{flex:1,width:1,background:"var(--agd-stroke)"}})]},o))}),(0,u.jsx)("div",{style:{flex:1,display:"flex",flexDirection:"column",justifyContent:"space-around",paddingLeft:8},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:`${35+o*13%25}%`,h:3,strong:!0}),(0,u.jsx)(j,{w:`${50+o*17%30}%`,h:2})]},o))})]})}function p6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"2px dashed var(--agd-stroke)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,u.jsxs)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",children:[(0,u.jsx)("path",{d:"M12 16V4m0 0l-4 4m4-4l4 4",stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,u.jsx)("path",{d:"M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2",stroke:"var(--agd-stroke)",strokeWidth:"1.5"})]}),(0,u.jsx)(j,{w:e*.4,h:2}),(0,u.jsx)(j,{w:e*.25,h:2})]})}function b6({width:e,height:t}){let n=Math.max(3,Math.min(8,Math.floor(t/20)));return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:6,background:"var(--agd-fill)",border:"1px solid var(--agd-stroke)",padding:8,display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsxs)("div",{style:{display:"flex",gap:3,marginBottom:4},children:[(0,u.jsx)($n,{size:6}),(0,u.jsx)($n,{size:6}),(0,u.jsx)($n,{size:6})]}),Array.from({length:n},(l,o)=>(0,u.jsx)("div",{style:{display:"flex",gap:6,paddingLeft:o>0&&o<n-1?12:0},children:(0,u.jsx)(j,{w:`${25+o*23%50}%`,h:2,strong:o===0})},o))]})}function v6({width:e,height:t}){let o=Math.min((e-16)/7,(t-40)/6);return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 8px"},children:[(0,u.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:"\u2039"}),(0,u.jsx)(j,{w:e*.3,h:3,strong:!0}),(0,u.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,u.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:2,padding:"0 4px",flex:1},children:[Array.from({length:7},(a,i)=>(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:o*.6},children:(0,u.jsx)(j,{w:o*.5,h:2})},`h${i}`)),Array.from({length:35},(a,i)=>(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:o},children:(0,u.jsx)("div",{style:{width:o*.6,height:o*.6,borderRadius:"50%",background:i===12?"var(--agd-bar)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)("div",{style:{width:2,height:2,borderRadius:1,background:"var(--agd-bar-strong)",opacity:i===12?1:.3}})})},i))]})]})}function x6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 10px",gap:8},children:[(0,u.jsx)($n,{size:Math.min(32,t*.55)}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:"50%",h:3,strong:!0}),(0,u.jsx)(j,{w:"75%",h:2})]}),(0,u.jsx)(j,{w:30,h:2})]})}function w6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column"},children:[(0,u.jsx)("div",{style:{height:"50%",background:"var(--agd-fill)",borderBottom:"1px dashed var(--agd-stroke)"}}),(0,u.jsxs)("div",{style:{flex:1,padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,u.jsx)(j,{w:"65%",h:4,strong:!0}),(0,u.jsx)(j,{w:"40%",h:3}),(0,u.jsx)("div",{style:{flex:1}}),(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[(0,u.jsx)(j,{w:"30%",h:5,strong:!0}),(0,u.jsx)(St,{w:Math.min(70,e*.3),h:26,radius:4,style:{background:"var(--agd-bar)"}})]})]})]})}function S6({width:e,height:t}){let n=Math.min(48,t*.3);return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:t*.06},children:[(0,u.jsx)($n,{size:n}),(0,u.jsx)(j,{w:e*.45,h:4,strong:!0}),(0,u.jsx)(j,{w:e*.3,h:2}),(0,u.jsxs)("div",{style:{display:"flex",gap:e*.08,marginTop:t*.04},children:[(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,u.jsx)(j,{w:20,h:3,strong:!0}),(0,u.jsx)(j,{w:28,h:2})]}),(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,u.jsx)(j,{w:20,h:3,strong:!0}),(0,u.jsx)(j,{w:28,h:2})]}),(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:2},children:[(0,u.jsx)(j,{w:20,h:3,strong:!0}),(0,u.jsx)(j,{w:28,h:2})]})]})]})}function k6({width:e,height:t}){let n=Math.max(e*.6,80),l=Math.max(3,Math.floor(t/40));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex"},children:[(0,u.jsx)("div",{style:{width:e-n,background:"var(--agd-fill)",opacity:.3}}),(0,u.jsxs)("div",{style:{flex:1,borderLeft:"1px solid var(--agd-stroke)",display:"flex",flexDirection:"column",padding:e*.04},children:[(0,u.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:t*.06},children:[(0,u.jsx)(j,{w:n*.4,h:4,strong:!0}),(0,u.jsx)("div",{style:{width:12,height:12,border:"1px solid var(--agd-stroke)",borderRadius:3}})]}),Array.from({length:l},(o,a)=>(0,u.jsx)("div",{style:{padding:"6px 0"},children:(0,u.jsx)(j,{w:`${50+a*17%35}%`,h:2,strong:a===0})},a))]})]})}function C6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center"},children:[(0,u.jsxs)("div",{style:{flex:1,width:"100%",borderRadius:8,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",padding:10,display:"flex",flexDirection:"column",gap:5},children:[(0,u.jsx)(j,{w:"70%",h:3,strong:!0}),(0,u.jsx)(j,{w:"90%",h:2}),(0,u.jsx)(j,{w:"60%",h:2})]}),(0,u.jsx)("div",{style:{width:10,height:10,background:"var(--agd-fill)",border:"1px dashed var(--agd-stroke)",borderTop:"none",borderLeft:"none",transform:"rotate(45deg)",marginTop:-6}})]})}function M6({width:e,height:t}){let n=Math.min(t*.7,e*.3);return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",alignItems:"center",gap:e*.08},children:[(0,u.jsx)(St,{w:n,h:n,radius:n*.25}),(0,u.jsx)(j,{w:e*.45,h:Math.max(4,t*.2),strong:!0})]})}function E6({width:e,height:t}){let n=Math.max(2,Math.min(5,Math.floor(t/56)));return(0,u.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%"},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{borderBottom:"1px solid var(--agd-stroke)",padding:"8px 6px",display:"flex",alignItems:"center",justifyContent:"space-between",flex:o===0?2:1},children:[(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,u.jsx)("span",{style:{fontSize:9,fontWeight:700,color:"var(--agd-stroke)"},children:"Q"}),(0,u.jsx)(j,{w:e*(.3+o*13%25/100),h:3,strong:!0})]}),(0,u.jsx)("span",{style:{fontSize:8,color:"var(--agd-stroke)"},children:o===0?"\u25BC":"\u25B6"})]},o))})}function T6({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120))),l=Math.max(1,Math.min(3,Math.floor(t/120)));return(0,u.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${n}, 1fr)`,gridTemplateRows:`repeat(${l}, 1fr)`,gap:4,height:"100%"},children:Array.from({length:n*l},(o,a)=>(0,u.jsx)("div",{style:{borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",position:"relative",overflow:"hidden"},children:(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:"0 0 100 100",preserveAspectRatio:"none",fill:"none",children:[(0,u.jsx)("line",{x1:"0",y1:"0",x2:"100",y2:"100",stroke:"var(--agd-stroke)",strokeWidth:"0.5"}),(0,u.jsx)("line",{x1:"100",y1:"0",x2:"0",y2:"100",stroke:"var(--agd-stroke)",strokeWidth:"0.5"})]})},a))})}function N6({width:e,height:t}){let n=Math.min(e,t);return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("rect",{x:"1",y:(t-n+2)/2,width:n-2,height:n-2,rx:n*.15,stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,u.jsx)("path",{d:`M${n*.25} ${t/2}l${n*.2} ${n*.2} ${n*.3}-${n*.35}`,stroke:"var(--agd-bar)",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})]})}function R6({width:e,height:t}){let n=Math.min(e,t)/2-1;return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("circle",{cx:e/2,cy:t/2,r:n,stroke:"var(--agd-stroke)",strokeWidth:"1.5"}),(0,u.jsx)("circle",{cx:e/2,cy:t/2,r:n*.45,fill:"var(--agd-bar)"})]})}function A6({width:e,height:t}){let n=Math.max(2,t*.12),l=Math.min(t*.35,10),o=e*.55;return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",alignItems:"center",position:"relative"},children:[(0,u.jsx)("div",{style:{width:"100%",height:n,borderRadius:n/2,background:"var(--agd-fill)",border:"1px solid var(--agd-stroke)",position:"relative"},children:(0,u.jsx)("div",{style:{width:o,height:"100%",borderRadius:n/2,background:"var(--agd-bar)"}})}),(0,u.jsx)("div",{style:{position:"absolute",left:o-l,width:l*2,height:l*2,borderRadius:"50%",border:"1.5px solid var(--agd-stroke)",background:"var(--agd-fill)"}})]})}function D6({width:e,height:t}){let n=Math.min(36,t*.15),l=7,o=4,a=Math.min((e-16)/l,(t-n-40)/(o+1));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsxs)("div",{style:{height:n,borderRadius:4,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:"0 8px",justifyContent:"space-between"},children:[(0,u.jsx)(j,{w:"40%",h:2}),(0,u.jsxs)("svg",{width:"12",height:"12",viewBox:"0 0 16 16",fill:"none",children:[(0,u.jsx)("rect",{x:"2",y:"3",width:"12",height:"11",rx:"1",stroke:"var(--agd-stroke)",strokeWidth:"1"}),(0,u.jsx)("line",{x1:"2",y1:"6",x2:"14",y2:"6",stroke:"var(--agd-stroke)",strokeWidth:"0.5"})]})]}),(0,u.jsxs)("div",{style:{flex:1,borderRadius:6,border:"1px dashed var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",flexDirection:"column"},children:[(0,u.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"4px 6px"},children:[(0,u.jsx)("span",{style:{fontSize:7,color:"var(--agd-stroke)"},children:"\u2039"}),(0,u.jsx)(j,{w:e*.25,h:2,strong:!0}),(0,u.jsx)("span",{style:{fontSize:7,color:"var(--agd-stroke)"},children:"\u203A"})]}),(0,u.jsx)("div",{style:{display:"grid",gridTemplateColumns:`repeat(${l}, 1fr)`,gap:1,padding:"0 4px",flex:1},children:Array.from({length:l*o},(i,r)=>(0,u.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:a},children:(0,u.jsx)("div",{style:{width:a*.5,height:a*.5,borderRadius:"50%",background:r===10?"var(--agd-bar)":"transparent"},children:(0,u.jsx)("div",{style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)("div",{style:{width:1.5,height:1.5,borderRadius:1,background:"var(--agd-bar-strong)",opacity:r===10?1:.25}})})})},r))})]})]})}function z6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",gap:t*.08,padding:4},children:[(0,u.jsx)("div",{style:{width:"100%",height:t*.2,borderRadius:4,background:"var(--agd-fill)"}}),(0,u.jsx)("div",{style:{width:"70%",height:Math.max(6,t*.1),borderRadius:3,background:"var(--agd-fill)"}}),(0,u.jsx)("div",{style:{width:"90%",height:Math.max(4,t*.06),borderRadius:3,background:"var(--agd-fill)"}}),(0,u.jsx)("div",{style:{width:"50%",height:Math.max(4,t*.06),borderRadius:3,background:"var(--agd-fill)"}})]})}function O6({width:e,height:t}){return(0,u.jsx)("div",{style:{height:"100%",display:"flex",alignItems:"center",gap:6},children:(0,u.jsxs)("div",{style:{height:"100%",flex:1,borderRadius:t/2,border:"1px solid var(--agd-stroke)",background:"var(--agd-fill)",display:"flex",alignItems:"center",padding:`0 ${t*.3}px`,gap:4},children:[(0,u.jsx)(j,{w:"60%",h:2,strong:!0}),(0,u.jsx)("div",{style:{width:Math.max(6,t*.3),height:Math.max(6,t*.3),borderRadius:"50%",border:"1px solid var(--agd-stroke)",flexShrink:0,marginLeft:"auto"}})]})})}function L6({width:e,height:t}){let n=Math.min(e,t);return(0,u.jsx)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:(0,u.jsx)("path",{d:`M${e/2} ${(t-n)/2+n*.1}l${n*.12} ${n*.25} ${n*.28} ${n*.04}-${n*.2} ${n*.2} ${n*.05} ${n*.28}-${n*.25}-${n*.12}-${n*.25} ${n*.12} ${n*.05}-${n*.28}-${n*.2}-${n*.2} ${n*.28}-${n*.04}z`,stroke:"var(--agd-stroke)",strokeWidth:"1",fill:"var(--agd-fill)"})})}function B6({width:e,height:t}){let n=Math.min(e,t)/2-2;return(0,u.jsxs)("svg",{width:"100%",height:"100%",viewBox:`0 0 ${e} ${t}`,fill:"none",children:[(0,u.jsx)("circle",{cx:e/2,cy:t/2,r:n,stroke:"var(--agd-stroke)",strokeWidth:"1.5",opacity:".2"}),(0,u.jsx)("path",{d:`M${e/2} ${t/2-n}a${n} ${n} 0 0 1 ${n} ${n}`,stroke:"var(--agd-bar-strong)",strokeWidth:"1.5",strokeLinecap:"round"})]})}function H6({width:e,height:t}){let n=Math.min(36,t*.25,e*.12),l=Math.max(1,Math.min(3,Math.floor(t/80)));return(0,u.jsx)("div",{style:{display:"flex",flexDirection:"column",height:"100%",justifyContent:"space-around",padding:8},children:Array.from({length:l},(o,a)=>(0,u.jsxs)("div",{style:{display:"flex",gap:e*.04,alignItems:"flex-start"},children:[(0,u.jsx)(St,{w:n,h:n,radius:n*.25}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:4},children:[(0,u.jsx)(j,{w:`${40+a*13%20}%`,h:3,strong:!0}),(0,u.jsx)(j,{w:`${60+a*17%25}%`,h:2})]})]},a))})}function $6({width:e,height:t}){let n=Math.max(2,Math.min(4,Math.floor(e/120))),l=Math.min(36,t*.25);return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:t*.06,padding:t*.06},children:[(0,u.jsx)(j,{w:e*.3,h:4,strong:!0}),(0,u.jsx)("div",{style:{display:"flex",gap:e*.06,justifyContent:"center",flex:1,alignItems:"center"},children:Array.from({length:n},(o,a)=>(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:6},children:[(0,u.jsx)($n,{size:l}),(0,u.jsx)(j,{w:e*.12,h:3,strong:!0}),(0,u.jsx)(j,{w:e*.08,h:2})]},a))})]})}function U6({width:e,height:t}){let n=Math.max(2,Math.min(3,Math.floor(t/80)));return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",padding:e*.06,gap:t*.04},children:[(0,u.jsx)(j,{w:e*.5,h:Math.max(5,t*.04),strong:!0}),(0,u.jsx)(j,{w:e*.35,h:2}),(0,u.jsx)("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:t*.03,marginTop:t*.04},children:Array.from({length:n},(l,o)=>(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:Math.min(60,e*.2),h:2}),(0,u.jsx)(St,{w:"100%",h:Math.min(32,t*.1),radius:4})]},o))}),(0,u.jsx)(St,{w:"100%",h:Math.min(36,t*.12),radius:6,style:{marginTop:t*.03,background:"var(--agd-bar)"}}),(0,u.jsx)(j,{w:e*.4,h:2})]})}function Y6({width:e,height:t}){return(0,u.jsxs)("div",{style:{height:"100%",display:"flex",flexDirection:"column",padding:e*.04,gap:t*.03},children:[(0,u.jsx)(j,{w:e*.4,h:4,strong:!0}),(0,u.jsx)(j,{w:e*.6,h:2}),(0,u.jsxs)("div",{style:{display:"flex",gap:6,marginTop:t*.03},children:[(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:50,h:2}),(0,u.jsx)(St,{w:"100%",h:Math.min(28,t*.1),radius:4})]}),(0,u.jsxs)("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:40,h:2}),(0,u.jsx)(St,{w:"100%",h:Math.min(28,t*.1),radius:4})]})]}),(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3},children:[(0,u.jsx)(j,{w:50,h:2}),(0,u.jsx)(St,{w:"100%",h:Math.min(28,t*.1),radius:4})]}),(0,u.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:3,flex:1},children:[(0,u.jsx)(j,{w:60,h:2}),(0,u.jsx)(St,{w:"100%",h:"100%",radius:4})]}),(0,u.jsx)(St,{w:Math.min(120,e*.3),h:Math.min(30,t*.1),radius:6,style:{alignSelf:"flex-end",background:"var(--agd-bar)"}})]})}var j6={navigation:N3,hero:R3,sidebar:A3,footer:D3,modal:z3,card:O3,text:L3,image:B3,table:H3,list:$3,button:U3,input:Y3,form:j3,tabs:I3,avatar:X3,badge:q3,header:Q3,section:G3,grid:V3,dropdown:W3,toggle:F3,search:Z3,toast:K3,progress:J3,chart:P3,video:e6,tooltip:t6,breadcrumb:n6,pagination:l6,divider:o6,accordion:a6,carousel:i6,pricing:r6,testimonial:s6,cta:c6,alert:u6,banner:d6,stat:_6,stepper:f6,tag:h6,rating:m6,map:g6,timeline:y6,fileUpload:p6,codeBlock:b6,calendar:v6,notification:x6,productCard:w6,profile:S6,drawer:k6,popover:C6,logo:M6,faq:E6,gallery:T6,checkbox:N6,radio:R6,slider:A6,datePicker:D6,skeleton:z6,chip:O6,icon:L6,spinner:B6,feature:H6,team:$6,login:U6,contact:Y6};function I6({type:e,width:t,height:n,text:l}){let o=j6[e];return o?(0,u.jsx)("div",{style:{width:"100%",height:"100%",padding:8,position:"relative",pointerEvents:"none"},children:(0,u.jsx)(o,{width:t,height:n,text:l})}):(0,u.jsx)("div",{style:{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,u.jsx)("span",{style:{fontSize:10,fontWeight:600,color:"var(--agd-text-3)",textTransform:"uppercase",letterSpacing:"0.06em",opacity:.5},children:e})})}var X6=`.styles-module__overlay___aWh-q svg[fill=none],
.styles-module__rearrangeOverlay___-3R3t svg[fill=none] {
  fill: none !important;
}
.styles-module__overlay___aWh-q svg[fill=none] :not([fill]),
.styles-module__rearrangeOverlay___-3R3t svg[fill=none] :not([fill]) {
  fill: none !important;
}

.styles-module__overlayExiting___iEmYr {
  opacity: 0 !important;
  transition: opacity 0.25s ease !important;
  pointer-events: none !important;
}

.styles-module__overlay___aWh-q {
  position: fixed;
  inset: 0;
  z-index: 99995;
  pointer-events: auto;
  cursor: default;
  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;
  --agd-stroke: rgba(59, 130, 246, 0.35);
  --agd-fill: rgba(59, 130, 246, 0.06);
  --agd-bar: rgba(59, 130, 246, 0.18);
  --agd-bar-strong: rgba(59, 130, 246, 0.28);
  --agd-text-3: rgba(255, 255, 255, 0.6);
  --agd-surface: #fff;
}
.styles-module__overlay___aWh-q.styles-module__light___ORIft {
  --agd-surface: #fff;
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) {
  --agd-surface: #141414;
}
.styles-module__overlay___aWh-q.styles-module__wireframe___itvQU {
  --agd-stroke: rgba(249, 115, 22, 0.35);
  --agd-fill: rgba(249, 115, 22, 0.06);
  --agd-bar: rgba(249, 115, 22, 0.18);
  --agd-bar-strong: rgba(249, 115, 22, 0.28);
}
.styles-module__overlay___aWh-q.styles-module__placing___45yD8 {
  cursor: crosshair;
}
.styles-module__overlay___aWh-q.styles-module__passthrough___xaFeE {
  pointer-events: none;
}

.styles-module__blankCanvas___t2Eue {
  position: fixed;
  inset: 0;
  z-index: 99994;
  background: #fff;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.styles-module__blankCanvas___t2Eue.styles-module__visible___OKKqX {
  opacity: var(--canvas-opacity, 1);
  pointer-events: auto;
}
.styles-module__blankCanvas___t2Eue::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  background-position: 12px 12px;
  pointer-events: none;
  transition: opacity 0.2s ease;
}
.styles-module__blankCanvas___t2Eue.styles-module__gridActive___OZ-cf::after {
  opacity: 1;
  background-image: radial-gradient(circle, rgba(0, 0, 0, 0.22) 1px, transparent 1px);
}

.styles-module__paletteHeader___-Q5gQ {
  padding: 0 1rem 0.375rem;
}

.styles-module__paletteHeaderTitle___oHqZC {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  letter-spacing: -0.0094em;
}
.styles-module__light___ORIft .styles-module__paletteHeaderTitle___oHqZC {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__paletteHeaderDesc___6i74T {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 2px;
  line-height: 14px;
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T {
  color: rgba(0, 0, 0, 0.45);
}
.styles-module__paletteHeaderDesc___6i74T a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: underline dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__paletteHeaderDesc___6i74T a:hover {
  color: #fff;
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
.styles-module__light___ORIft .styles-module__paletteHeaderDesc___6i74T a:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__wireframePurposeWrap___To-tS {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.2s ease, opacity 0.15s ease;
  opacity: 1;
}
.styles-module__wireframePurposeWrap___To-tS.styles-module__collapsed___Ms9vS {
  grid-template-rows: 0fr;
  opacity: 0;
}

.styles-module__wireframePurposeInner___Lrahs {
  overflow: hidden;
}

.styles-module__wireframePurposeInput___7EtBN {
  display: block;
  width: calc(100% - 2rem);
  margin: 0.25rem 1rem 0.375rem;
  padding: 0.375rem 0.5rem;
  font-size: 0.8125rem;
  font-family: inherit;
  color: rgba(255, 255, 255, 0.85);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.375rem;
  resize: none;
  outline: none;
  transition: border-color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__wireframePurposeInput___7EtBN::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__wireframePurposeInput___7EtBN:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.05);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN {
  color: rgba(0, 0, 0, 0.7);
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
.styles-module__light___ORIft .styles-module__wireframePurposeInput___7EtBN:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__canvasToggle___-QqSy {
  width: calc(100% - 2rem);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  margin: 0.25rem 1rem 0.25rem;
  padding: 0.375rem 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: 1px dashed rgba(255, 255, 255, 0.1);
  background: transparent;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.styles-module__canvasToggle___-QqSy:hover {
  background: rgba(255, 255, 255, 0.04);
  border-color: rgba(255, 255, 255, 0.15);
}
.styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {
  background: #f97316;
  border-color: transparent;
  border-style: solid;
  box-shadow: none;
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy {
  border-color: rgba(0, 0, 0, 0.08);
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy:hover {
  background: rgba(0, 0, 0, 0.02);
  border-color: rgba(0, 0, 0, 0.12);
}
.styles-module__light___ORIft .styles-module__canvasToggle___-QqSy.styles-module__active___hosp7 {
  background: #f97316;
  border-color: transparent;
  border-style: solid;
  box-shadow: none;
}

.styles-module__canvasToggleIcon___7pJ82 {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.35);
}
.styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(255, 255, 255, 0.85);
}
.styles-module__light___ORIft .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(0, 0, 0, 0.25);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleIcon___7pJ82 {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__canvasToggleLabel___OanpY {
  font-size: 0.8125rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: -0.0094em;
}
.styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {
  color: #fff;
}
.styles-module__light___ORIft .styles-module__canvasToggleLabel___OanpY {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__canvasToggleLabel___OanpY {
  color: #fff;
}

.styles-module__placement___zcxv8 {
  position: absolute;
  border: 1.5px dashed rgba(59, 130, 246, 0.4);
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.08);
  cursor: grab;
  transition: box-shadow 0.15s, border-color 0.15s, opacity 0.15s ease, transform 0.15s ease;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  animation: styles-module__placementEnter___TdRhf 0.25s cubic-bezier(0.34, 1.2, 0.64, 1);
}
.styles-module__placement___zcxv8:active {
  cursor: grabbing;
}
.styles-module__placement___zcxv8:hover {
  border-color: rgba(59, 130, 246, 0.5);
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.12);
}
.styles-module__placement___zcxv8.styles-module__selected___6yrp6 {
  border-color: #3c82f7;
  border-style: solid;
  background: rgba(59, 130, 246, 0.1);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8 {
  border-color: rgba(249, 115, 22, 0.4);
  background: rgba(249, 115, 22, 0.08);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8:hover {
  border-color: rgba(249, 115, 22, 0.5);
  background: rgba(249, 115, 22, 0.1);
  box-shadow: 0 2px 8px rgba(249, 115, 22, 0.12);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6 {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.1);
  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);
}
.styles-module__wireframe___itvQU .styles-module__placement___zcxv8.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.15), 0 2px 8px rgba(249, 115, 22, 0.15);
}
.styles-module__placement___zcxv8.styles-module__dragging___le6KZ {
  opacity: 0.85;
  z-index: 50;
}
.styles-module__placement___zcxv8.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__placementContent___f64A4 {
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.styles-module__placementLabel___0KvWl {
  position: absolute;
  top: -18px;
  left: 0;
  font-size: 10px;
  font-weight: 600;
  color: rgba(59, 130, 246, 0.7);
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.8), 0 0 8px rgba(255, 255, 255, 0.5);
}
.styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {
  color: #3c82f7;
}
.styles-module__wireframe___itvQU .styles-module__placementLabel___0KvWl {
  color: rgba(249, 115, 22, 0.7);
}
.styles-module__wireframe___itvQU .styles-module__selected___6yrp6 .styles-module__placementLabel___0KvWl {
  color: #f97316;
}

.styles-module__placementAnnotation___78pTr {
  position: absolute;
  bottom: -18px;
  left: 0;
  right: 0;
  font-weight: 450;
  color: rgba(0, 0, 0, 0.5);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.styles-module__placementAnnotation___78pTr.styles-module__annotationVisible___mrUyA {
  opacity: 1;
  transform: translateY(0);
}

.styles-module__sectionAnnotation___aUIs0 {
  position: absolute;
  bottom: -18px;
  left: 0;
  right: 0;
  font-weight: 450;
  color: rgba(59, 130, 246, 0.6);
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-shadow: 0 0 4px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 255, 255, 0.6);
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.styles-module__sectionAnnotation___aUIs0.styles-module__annotationVisible___mrUyA {
  opacity: 1;
  transform: translateY(0);
}

.styles-module__handle___Ikbxm {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border: 1.5px solid #3c82f7;
  border-radius: 2px;
  z-index: 12;
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.12);
  opacity: 0;
  transform: scale(0.3);
  pointer-events: none;
  will-change: opacity, transform;
  transition: opacity 0.2s ease-out, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.styles-module__placement___zcxv8:hover .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:hover .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:hover .styles-module__handle___Ikbxm, .styles-module__placement___zcxv8:active .styles-module__handle___Ikbxm, .styles-module__sectionOutline___s0hy-:active .styles-module__handle___Ikbxm, .styles-module__ghostOutline___po-kO:active .styles-module__handle___Ikbxm, .styles-module__selected___6yrp6 .styles-module__handle___Ikbxm {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
.styles-module__sectionOutline___s0hy- .styles-module__handle___Ikbxm {
  border-color: inherit;
}
.styles-module__wireframe___itvQU .styles-module__handle___Ikbxm {
  border-color: #f97316;
}

.styles-module__handleNw___4TMIj {
  top: -4px;
  left: -4px;
  cursor: nw-resize;
}

.styles-module__handleNe___mnsTh {
  top: -4px;
  right: -4px;
  cursor: ne-resize;
}

.styles-module__handleSe___oSFnk {
  bottom: -4px;
  right: -4px;
  cursor: se-resize;
}

.styles-module__handleSw___pi--Z {
  bottom: -4px;
  left: -4px;
  cursor: sw-resize;
}

.styles-module__handleN___aBA-Q,
.styles-module__handleE___0hM5u,
.styles-module__handleS___JjDRv,
.styles-module__handleW___ERWGQ {
  opacity: 0 !important;
  pointer-events: none !important;
}

.styles-module__edgeHandle___XxXdT {
  position: absolute;
  z-index: 11;
  display: flex;
  align-items: center;
  justify-content: center;
}
.styles-module__edgeHandle___XxXdT::after {
  content: "";
  position: absolute;
  border-radius: 4px;
  background: #3c82f7;
}
.styles-module__wireframe___itvQU .styles-module__edgeHandle___XxXdT::after {
  background: #f97316;
}
.styles-module__edgeHandle___XxXdT::after {
  opacity: 0;
  transition: opacity 0.1s ease, transform 0.1s ease;
  transform: scale(0.8);
}
.styles-module__edgeHandle___XxXdT:hover::after {
  opacity: 0.85;
  transform: scale(1);
}
.styles-module__edgeHandle___XxXdT svg {
  position: relative;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.1s ease;
  filter: drop-shadow(0 0 2px var(--agd-surface));
}
.styles-module__edgeHandle___XxXdT:hover svg {
  opacity: 1;
}

.styles-module__edgeN___-JJDj,
.styles-module__edgeS___66lMX {
  left: 12px;
  right: 12px;
  height: 12px;
  cursor: n-resize;
}
.styles-module__edgeN___-JJDj::after,
.styles-module__edgeS___66lMX::after {
  width: 24px;
  height: 4px;
}

.styles-module__edgeN___-JJDj {
  top: -6px;
}

.styles-module__edgeS___66lMX {
  bottom: -6px;
  cursor: s-resize;
}

.styles-module__edgeE___1bGDa,
.styles-module__edgeW___lHQNo {
  top: 12px;
  bottom: 12px;
  width: 12px;
  cursor: e-resize;
}
.styles-module__edgeE___1bGDa::after,
.styles-module__edgeW___lHQNo::after {
  width: 4px;
  height: 24px;
}

.styles-module__edgeE___1bGDa {
  right: -6px;
}

.styles-module__edgeW___lHQNo {
  left: -6px;
  cursor: w-resize;
}

.styles-module__deleteButton___LkGCb {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  line-height: 1;
  z-index: 15;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.8);
  will-change: opacity, transform;
  transition: opacity 0.2s ease-out, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.12s ease, color 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
}
.styles-module__placement___zcxv8:hover .styles-module__deleteButton___LkGCb, .styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-:hover .styles-module__deleteButton___LkGCb, .styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO:hover .styles-module__deleteButton___LkGCb, .styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 .styles-module__deleteButton___LkGCb {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
.styles-module__deleteButton___LkGCb:hover {
  background: #ef4444;
  color: #fff;
  border-color: #ef4444;
  box-shadow: 0 1px 4px rgba(239, 68, 68, 0.3);
  transform: scale(1.1);
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb {
  background: rgba(40, 40, 40, 0.9);
  border-color: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.styles-module__overlay___aWh-q:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover, .styles-module__rearrangeOverlay___-3R3t:not(.styles-module__light___ORIft) .styles-module__deleteButton___LkGCb:hover {
  background: #ef4444;
  color: #fff;
  border-color: #ef4444;
}

.styles-module__drawBox___BrVAa {
  position: fixed;
  pointer-events: none;
  z-index: 99996;
  border: 2px solid #3c82f7;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.15);
}

.styles-module__selectBox___Iu8kB {
  position: fixed;
  pointer-events: none;
  z-index: 99996;
  border: 1px dashed #3c82f7;
  background: rgba(59, 130, 246, 0.08);
  border-radius: 2px;
}

.styles-module__sizeIndicator___7zJ4y {
  position: fixed;
  pointer-events: none;
  z-index: 100001;
  font-size: 10px;
  color: #fff;
  background: #3c82f7;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

.styles-module__guideLine___DUQY2 {
  pointer-events: none;
  z-index: 100001;
  background: #f0f;
  opacity: 0.5;
}

.styles-module__dragPreview___onPbU {
  position: fixed;
  z-index: 100002;
  pointer-events: none;
  border: 1.5px dashed #3c82f7;
  border-radius: 6px;
  background: rgba(59, 130, 246, 0.1);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 600;
  color: #3c82f7;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  box-shadow: 0 4px 16px rgba(59, 130, 246, 0.15);
  transition: width 0.08s ease, height 0.08s ease, opacity 0.08s ease;
}

.styles-module__dragPreviewWireframe___jsg0G {
  border-color: #f97316;
  background: rgba(249, 115, 22, 0.1);
  color: #f97316;
  box-shadow: 0 4px 16px rgba(249, 115, 22, 0.15);
}

.styles-module__palette___C7iSH {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  width: 256px;
  overflow: hidden;
  background: #1c1c1c;
  border: none;
  border-radius: 1rem;
  padding: 13px 0 16px;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  z-index: 100001;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  cursor: default;
  opacity: 0;
  filter: blur(5px);
}
.styles-module__palette___C7iSH .styles-module__paletteItem___6TlnA,
.styles-module__palette___C7iSH .styles-module__paletteItemLabel___6ncO4,
.styles-module__palette___C7iSH .styles-module__paletteSectionTitle___PqnjX,
.styles-module__palette___C7iSH .styles-module__paletteFooter___QYnAG {
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__palette___C7iSH {
  opacity: 0;
  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);
  transform-origin: var(--panel-origin, bottom right);
  filter: blur(2px);
  pointer-events: none;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.styles-module__palette___C7iSH[data-panel-present=true] {
  visibility: visible;
}
.styles-module__palette___C7iSH[data-panel-open=true] {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
  pointer-events: auto;
  transition-duration: 160ms;
}
@media (prefers-reduced-motion: reduce) {
  .styles-module__palette___C7iSH {
    transition: none;
    transform: none;
    filter: none;
  }
}
.styles-module__palette___C7iSH.styles-module__light___ORIft {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.styles-module__paletteSection___V8DEA {
  padding: 0 1rem;
}
.styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__light___ORIft .styles-module__paletteSection___V8DEA + .styles-module__paletteSection___V8DEA {
  border-top-color: rgba(0, 0, 0, 0.07);
}

.styles-module__paletteSectionTitle___PqnjX {
  font-size: 0.6875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: -0.0094em;
  padding: 0 0 3px 3px;
}
.styles-module__light___ORIft .styles-module__paletteSectionTitle___PqnjX {
  color: rgba(0, 0, 0, 0.4);
}

.styles-module__paletteItem___6TlnA {
  width: 100%;
  text-align: left;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.25rem;
  margin-bottom: 1px;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  border: 1px solid transparent;
  -webkit-user-select: none;
  user-select: none;
  min-height: 24px;
}
.styles-module__paletteItem___6TlnA:hover {
  background: rgba(255, 255, 255, 0.1);
}
.styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {
  background: #3c82f7;
  border-color: transparent;
}
.styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {
  background: #f97316;
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__active___hosp7 {
  background: #3c82f7;
  border-color: transparent;
}
.styles-module__light___ORIft .styles-module__paletteItem___6TlnA.styles-module__wireframe___itvQU.styles-module__active___hosp7 {
  background: #f97316;
}

.styles-module__paletteItemIcon___0NPQK {
  width: 20px;
  height: 16px;
  border-radius: 2px;
  border: 1px dashed rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.45);
}
.styles-module__paletteItemIcon___0NPQK svg {
  display: block;
  width: 20px;
  height: 16px;
}
.styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
.styles-module__light___ORIft .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(0, 0, 0, 0.12);
  background: rgba(0, 0, 0, 0.02);
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemIcon___0NPQK {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.styles-module__paletteItemLabel___6ncO4 {
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  letter-spacing: -0.0094em;
  line-height: 1;
  min-width: 0;
}
.styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {
  color: #fff;
  font-weight: 600;
}
.styles-module__light___ORIft .styles-module__paletteItemLabel___6ncO4 {
  color: rgba(0, 0, 0, 0.7);
}
.styles-module__light___ORIft .styles-module__active___hosp7 .styles-module__paletteItemLabel___6ncO4 {
  color: #fff;
  font-weight: 600;
}

.styles-module__placeScroll___7sClM {
  max-height: 240px;
  overflow-y: auto;
  overflow-x: hidden;
  padding-top: 0.25rem;
}
.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px);
  mask-image: linear-gradient(to bottom, transparent 0, black 32px);
}
.styles-module__placeScroll___7sClM.styles-module__fadeBottom___x3ShT {
  -webkit-mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);
  mask-image: linear-gradient(to bottom, black calc(100% - 32px), transparent 100%);
}
.styles-module__placeScroll___7sClM.styles-module__fadeTop___KT9tF.styles-module__fadeBottom___x3ShT {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, black 32px, black calc(100% - 32px), transparent 100%);
}
.styles-module__placeScroll___7sClM::-webkit-scrollbar {
  width: 3px;
}
.styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 2px;
}
.styles-module__light___ORIft .styles-module__placeScroll___7sClM::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
}

.styles-module__paletteFooterWrap___71-fI {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__paletteFooterWrap___71-fI.styles-module__footerHidden___fJUik {
  grid-template-rows: 0fr;
}

.styles-module__paletteFooterInnerContent___VC26h {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.styles-module__footerHidden___fJUik .styles-module__paletteFooterInnerContent___VC26h {
  opacity: 0;
  transform: translateY(4px);
}

.styles-module__paletteFooterInner___dfylY {
  overflow: hidden;
}

.styles-module__paletteFooter___QYnAG {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  padding: 0 1rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}
.styles-module__light___ORIft .styles-module__paletteFooter___QYnAG {
  border-top-color: rgba(0, 0, 0, 0.07);
}

.styles-module__paletteFooterCount___D3Fia {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
}
.styles-module__light___ORIft .styles-module__paletteFooterCount___D3Fia {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__paletteFooterClear___ybBoa {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  transition: color 0.15s ease;
}
.styles-module__paletteFooterClear___ybBoa:hover {
  color: rgba(255, 255, 255, 0.7);
}
.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___ORIft .styles-module__paletteFooterClear___ybBoa:hover {
  color: rgba(0, 0, 0, 0.6);
}

.styles-module__paletteFooterActions___fLzv8 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.styles-module__rollingWrap___S75jM {
  display: inline-block;
  overflow: hidden;
  height: 1.15em;
  position: relative;
  vertical-align: bottom;
}

.styles-module__rollingNum___1RKDx {
  position: absolute;
  left: 0;
  top: 0;
}

.styles-module__exitUp___AFDRW {
  animation: styles-module__numExitUp___FRQqx 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__enterUp___CPlXb {
  animation: styles-module__numEnterUp___2Yd-w 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__exitDown___-1yAy {
  animation: styles-module__numExitDown___xm5by 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.styles-module__enterDown___DDuFR {
  animation: styles-module__numEnterDown___hpxBk 0.25s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

@keyframes styles-module__numExitUp___FRQqx {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-110%);
    opacity: 0;
  }
}
@keyframes styles-module__numEnterUp___2Yd-w {
  from {
    transform: translateY(110%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
@keyframes styles-module__numExitDown___xm5by {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(110%);
    opacity: 0;
  }
}
@keyframes styles-module__numEnterDown___hpxBk {
  from {
    transform: translateY(-110%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
.styles-module__rearrangeOverlay___-3R3t {
  position: fixed;
  inset: 0;
  z-index: 99995;
  pointer-events: none;
  cursor: default;
  -webkit-user-select: none;
  user-select: none;
  animation: styles-module__overlayFadeIn___aECVy 0.15s ease;
}

.styles-module__hoverHighlight___8eT-v {
  position: fixed;
  pointer-events: none;
  z-index: 99994;
  border: 2px dashed rgba(59, 130, 246, 0.5);
  border-radius: 4px;
  background: rgba(59, 130, 246, 0.06);
  animation: styles-module__highlightFadeIn___Lg7KY 0.12s ease;
}

.styles-module__sectionOutline___s0hy- {
  position: fixed;
  border: 2px solid;
  border-radius: 4px;
  cursor: grab;
}
.styles-module__sectionOutline___s0hy-:active {
  cursor: grabbing;
}
.styles-module__sectionOutline___s0hy- {
  transition: box-shadow 0.15s, border-color 0.3s, background-color 0.3s, border-style 0s;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  animation: styles-module__sectionEnter___-8BXT 0.2s ease;
}
.styles-module__sectionOutline___s0hy-:hover {
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6 {
  border-style: solid;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__selected___6yrp6:hover {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) {
  border: 1.5px dashed rgba(150, 150, 150, 0.35);
  background-color: transparent !important;
  box-shadow: none;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover {
  border-color: rgba(150, 150, 150, 0.6);
  box-shadow: none;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionLabel___F80HQ {
  opacity: 0;
  transition: opacity 0.15s ease;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionLabel___F80HQ {
  opacity: 1;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__movedBadge___s8z-q,
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6) .styles-module__sectionDimensions___RcJSL {
  opacity: 0;
  transition: opacity 0.15s ease;
}
.styles-module__sectionOutline___s0hy-.styles-module__settled___b5U5o:not(.styles-module__selected___6yrp6):hover .styles-module__sectionDimensions___RcJSL {
  opacity: 1;
}
.styles-module__sectionOutline___s0hy-.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__sectionLabel___F80HQ {
  position: absolute;
  top: 4px;
  left: 4px;
  font-size: 10px;
  font-weight: 600;
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  max-width: calc(100% - 8px);
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__movedBadge___s8z-q {
  position: absolute;
  bottom: 22px;
  right: 4px;
  font-size: 9px;
  font-weight: 700;
  color: #fff;
  background: #22c55e;
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.styles-module__movedBadge___s8z-q.styles-module__badgeVisible___npbdS {
  opacity: 1;
  transform: scale(1);
  transition: opacity 0.2s cubic-bezier(0.34, 1.2, 0.64, 1), transform 0.2s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.styles-module__resizedBadge___u51V8 {
  background: #3c82f7;
  bottom: 40px;
}

.styles-module__sectionDimensions___RcJSL {
  position: absolute;
  bottom: 4px;
  right: 4px;
  font-size: 9px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(0, 0, 0, 0.5);
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.styles-module__light___ORIft .styles-module__sectionDimensions___RcJSL {
  color: rgba(0, 0, 0, 0.5);
  background: rgba(255, 255, 255, 0.7);
}

.styles-module__wireframeNotice___4GJyB {
  position: fixed;
  bottom: 16px;
  left: 24px;
  z-index: 99995;
  font-size: 9.5px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  pointer-events: auto;
  animation: styles-module__overlayFadeIn___aECVy 0.3s ease;
  line-height: 1.5;
  max-width: 280px;
}

.styles-module__wireframeOpacityRow___CJXzi {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.styles-module__wireframeOpacityLabel___afkfT {
  font-size: 9px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.32);
  letter-spacing: 0.02em;
  white-space: nowrap;
  -webkit-user-select: none;
  user-select: none;
}

.styles-module__wireframeOpacitySlider___YcoEs {
  -webkit-appearance: none;
  appearance: none;
  width: 56px;
  height: 4px;
  background: rgba(0, 0, 0, 0.08);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.15s ease;
}
.styles-module__wireframeOpacitySlider___YcoEs:hover {
  background: rgba(0, 0, 0, 0.13);
}
.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f97316;
  cursor: pointer;
  transition: background 0.15s ease;
}
.styles-module__wireframeOpacitySlider___YcoEs::-webkit-slider-thumb:hover {
  background: rgb(88.0082041185%, 37.39404381%, 2.2663056855%);
}
.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f97316;
  border: none;
  cursor: pointer;
}
.styles-module__wireframeOpacitySlider___YcoEs::-moz-range-track {
  background: rgba(0, 0, 0, 0.08);
  height: 4px;
  border-radius: 2px;
}

.styles-module__wireframeNoticeTitleRow___PJqyG {
  display: flex;
  align-items: center;
  gap: 0;
  margin-bottom: 2px;
}

.styles-module__wireframeNoticeTitle___okr08 {
  font-weight: 600;
  color: rgba(0, 0, 0, 0.55);
}

.styles-module__wireframeNoticeDivider___PNKQ6 {
  width: 1px;
  height: 8px;
  background: rgba(0, 0, 0, 0.12);
  margin: 0 8px;
  flex-shrink: 0;
}

.styles-module__wireframeStartOver___YFk-I {
  font-size: 9.5px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
  font-family: inherit;
  text-decoration: none;
  transition: color 0.12s ease;
  white-space: nowrap;
}
.styles-module__wireframeStartOver___YFk-I:hover {
  color: rgba(0, 0, 0, 0.6);
}

.styles-module__ghostOutline___po-kO {
  position: fixed;
  border: 1.5px dashed rgba(59, 130, 246, 0.4);
  border-radius: 4px;
  background: rgba(59, 130, 246, 0.04);
  cursor: grab;
  opacity: 0.5;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: auto;
  animation: styles-module__ghostEnter___EC3Mb 0.25s ease;
  transition: box-shadow 0.15s, border-color 0.3s, opacity 0.25s;
}
.styles-module__ghostOutline___po-kO:active {
  cursor: grabbing;
}
.styles-module__ghostOutline___po-kO:hover {
  opacity: 0.7;
  box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.1), 0 4px 12px rgba(0, 0, 0, 0.08);
}
.styles-module__ghostOutline___po-kO.styles-module__selected___6yrp6 {
  opacity: 1;
  border-style: solid;
  border-width: 2px;
  border-color: #3c82f7;
  background: rgba(59, 130, 246, 0.08);
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15), 0 2px 8px rgba(59, 130, 246, 0.15);
}
.styles-module__ghostOutline___po-kO.styles-module__exiting___YrM8F {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
  animation: none;
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

.styles-module__ghostBadge___tsQUK {
  position: absolute;
  bottom: calc(100% + 4px);
  left: -1px;
  font-size: 9px;
  font-weight: 600;
  color: rgba(59, 130, 246, 0.9);
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  padding: 1px 5px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  letter-spacing: 0.02em;
  line-height: 1.2;
  animation: styles-module__badgeSlideIn___typJ7 0.2s ease both;
}

@keyframes styles-module__badgeSlideIn___typJ7 {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.styles-module__ghostBadgeExtra___6CVoD {
  display: inline;
  animation: styles-module__badgeExtraIn___i4W8F 0.2s ease both;
}

@keyframes styles-module__badgeExtraIn___i4W8F {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.styles-module__originalOutline___Y6DD1 {
  position: fixed;
  border: 1.5px dashed rgba(150, 150, 150, 0.3);
  border-radius: 4px;
  background: transparent;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  animation: styles-module__sectionEnter___-8BXT 0.2s ease;
}

.styles-module__originalLabel___HqI9g {
  position: absolute;
  top: 4px;
  left: 4px;
  font-size: 9px;
  font-weight: 500;
  color: rgba(150, 150, 150, 0.5);
  padding: 1px 6px;
  border-radius: 3px;
  white-space: nowrap;
  pointer-events: none;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: rgba(150, 150, 150, 0.08);
}

.styles-module__connectorSvg___Lovld {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 99996;
}

.styles-module__connectorLine___XeWh- {
  transition: opacity 0.2s ease;
  animation: styles-module__connectorDraw___8sK5I 0.3s ease both;
}

.styles-module__connectorDot___yvf7C {
  transform-box: fill-box;
  transform-origin: center;
  animation: styles-module__connectorDotIn___NwTUq 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s both;
}

@keyframes styles-module__connectorDraw___8sK5I {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__connectorDotIn___NwTUq {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
.styles-module__connectorExiting___2lLOs {
  animation: styles-module__connectorOut___5QoPl 0.2s ease forwards;
}
.styles-module__connectorExiting___2lLOs .styles-module__connectorDot___yvf7C {
  animation: styles-module__connectorDotOut___FEq7e 0.2s ease forwards;
}

@keyframes styles-module__connectorOut___5QoPl {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes styles-module__connectorDotOut___FEq7e {
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0);
    opacity: 0;
  }
}
@keyframes styles-module__placementEnter___TdRhf {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__sectionEnter___-8BXT {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__highlightFadeIn___Lg7KY {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__overlayFadeIn___aECVy {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__ghostEnter___EC3Mb {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 0.6;
    transform: scale(1);
  }
}
.styles-module__canvasToggle___-QqSy:focus-visible,
.styles-module__paletteItem___6TlnA:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: -2px;
}`,B={overlay:"styles-module__overlay___aWh-q",rearrangeOverlay:"styles-module__rearrangeOverlay___-3R3t",overlayExiting:"styles-module__overlayExiting___iEmYr",overlayFadeIn:"styles-module__overlayFadeIn___aECVy",light:"styles-module__light___ORIft",wireframe:"styles-module__wireframe___itvQU",placing:"styles-module__placing___45yD8",passthrough:"styles-module__passthrough___xaFeE",blankCanvas:"styles-module__blankCanvas___t2Eue",visible:"styles-module__visible___OKKqX",gridActive:"styles-module__gridActive___OZ-cf",paletteHeader:"styles-module__paletteHeader___-Q5gQ",paletteHeaderTitle:"styles-module__paletteHeaderTitle___oHqZC",paletteHeaderDesc:"styles-module__paletteHeaderDesc___6i74T",wireframePurposeWrap:"styles-module__wireframePurposeWrap___To-tS",collapsed:"styles-module__collapsed___Ms9vS",wireframePurposeInner:"styles-module__wireframePurposeInner___Lrahs",wireframePurposeInput:"styles-module__wireframePurposeInput___7EtBN",canvasToggle:"styles-module__canvasToggle___-QqSy",active:"styles-module__active___hosp7",canvasToggleIcon:"styles-module__canvasToggleIcon___7pJ82",canvasToggleLabel:"styles-module__canvasToggleLabel___OanpY",placement:"styles-module__placement___zcxv8",placementEnter:"styles-module__placementEnter___TdRhf",selected:"styles-module__selected___6yrp6",dragging:"styles-module__dragging___le6KZ",exiting:"styles-module__exiting___YrM8F",placementContent:"styles-module__placementContent___f64A4",placementLabel:"styles-module__placementLabel___0KvWl",placementAnnotation:"styles-module__placementAnnotation___78pTr",annotationVisible:"styles-module__annotationVisible___mrUyA",sectionAnnotation:"styles-module__sectionAnnotation___aUIs0",handle:"styles-module__handle___Ikbxm",sectionOutline:"styles-module__sectionOutline___s0hy-",ghostOutline:"styles-module__ghostOutline___po-kO",handleNw:"styles-module__handleNw___4TMIj",handleNe:"styles-module__handleNe___mnsTh",handleSe:"styles-module__handleSe___oSFnk",handleSw:"styles-module__handleSw___pi--Z",handleN:"styles-module__handleN___aBA-Q",handleE:"styles-module__handleE___0hM5u",handleS:"styles-module__handleS___JjDRv",handleW:"styles-module__handleW___ERWGQ",edgeHandle:"styles-module__edgeHandle___XxXdT",edgeN:"styles-module__edgeN___-JJDj",edgeS:"styles-module__edgeS___66lMX",edgeE:"styles-module__edgeE___1bGDa",edgeW:"styles-module__edgeW___lHQNo",deleteButton:"styles-module__deleteButton___LkGCb",drawBox:"styles-module__drawBox___BrVAa",selectBox:"styles-module__selectBox___Iu8kB",sizeIndicator:"styles-module__sizeIndicator___7zJ4y",guideLine:"styles-module__guideLine___DUQY2",dragPreview:"styles-module__dragPreview___onPbU",dragPreviewWireframe:"styles-module__dragPreviewWireframe___jsg0G",palette:"styles-module__palette___C7iSH",paletteItem:"styles-module__paletteItem___6TlnA",paletteItemLabel:"styles-module__paletteItemLabel___6ncO4",paletteSectionTitle:"styles-module__paletteSectionTitle___PqnjX",paletteFooter:"styles-module__paletteFooter___QYnAG",paletteSection:"styles-module__paletteSection___V8DEA",paletteItemIcon:"styles-module__paletteItemIcon___0NPQK",placeScroll:"styles-module__placeScroll___7sClM",fadeTop:"styles-module__fadeTop___KT9tF",fadeBottom:"styles-module__fadeBottom___x3ShT",paletteFooterWrap:"styles-module__paletteFooterWrap___71-fI",footerHidden:"styles-module__footerHidden___fJUik",paletteFooterInnerContent:"styles-module__paletteFooterInnerContent___VC26h",paletteFooterInner:"styles-module__paletteFooterInner___dfylY",paletteFooterCount:"styles-module__paletteFooterCount___D3Fia",paletteFooterClear:"styles-module__paletteFooterClear___ybBoa",paletteFooterActions:"styles-module__paletteFooterActions___fLzv8",rollingWrap:"styles-module__rollingWrap___S75jM",rollingNum:"styles-module__rollingNum___1RKDx",exitUp:"styles-module__exitUp___AFDRW",numExitUp:"styles-module__numExitUp___FRQqx",enterUp:"styles-module__enterUp___CPlXb",numEnterUp:"styles-module__numEnterUp___2Yd-w",exitDown:"styles-module__exitDown___-1yAy",numExitDown:"styles-module__numExitDown___xm5by",enterDown:"styles-module__enterDown___DDuFR",numEnterDown:"styles-module__numEnterDown___hpxBk",hoverHighlight:"styles-module__hoverHighlight___8eT-v",highlightFadeIn:"styles-module__highlightFadeIn___Lg7KY",sectionEnter:"styles-module__sectionEnter___-8BXT",settled:"styles-module__settled___b5U5o",sectionLabel:"styles-module__sectionLabel___F80HQ",movedBadge:"styles-module__movedBadge___s8z-q",sectionDimensions:"styles-module__sectionDimensions___RcJSL",badgeVisible:"styles-module__badgeVisible___npbdS",resizedBadge:"styles-module__resizedBadge___u51V8",wireframeNotice:"styles-module__wireframeNotice___4GJyB",wireframeOpacityRow:"styles-module__wireframeOpacityRow___CJXzi",wireframeOpacityLabel:"styles-module__wireframeOpacityLabel___afkfT",wireframeOpacitySlider:"styles-module__wireframeOpacitySlider___YcoEs",wireframeNoticeTitleRow:"styles-module__wireframeNoticeTitleRow___PJqyG",wireframeNoticeTitle:"styles-module__wireframeNoticeTitle___okr08",wireframeNoticeDivider:"styles-module__wireframeNoticeDivider___PNKQ6",wireframeStartOver:"styles-module__wireframeStartOver___YFk-I",ghostEnter:"styles-module__ghostEnter___EC3Mb",ghostBadge:"styles-module__ghostBadge___tsQUK",badgeSlideIn:"styles-module__badgeSlideIn___typJ7",ghostBadgeExtra:"styles-module__ghostBadgeExtra___6CVoD",badgeExtraIn:"styles-module__badgeExtraIn___i4W8F",originalOutline:"styles-module__originalOutline___Y6DD1",originalLabel:"styles-module__originalLabel___HqI9g",connectorSvg:"styles-module__connectorSvg___Lovld",connectorLine:"styles-module__connectorLine___XeWh-",connectorDraw:"styles-module__connectorDraw___8sK5I",connectorDot:"styles-module__connectorDot___yvf7C",connectorDotIn:"styles-module__connectorDotIn___NwTUq",connectorExiting:"styles-module__connectorExiting___2lLOs",connectorOut:"styles-module__connectorOut___5QoPl",connectorDotOut:"styles-module__connectorDotOut___FEq7e"},Sr=24,Ed=5;function C2(e,t,n,l,o){let a=1/0,i=1/0,r=e.x,s=e.x+e.width,d=e.x+e.width/2,f=e.y,h=e.y+e.height,_=e.y+e.height/2,p=!l,w=p?[r,s,d]:[...l.left?[r]:[],...l.right?[s]:[]],T=p?[f,h,_]:[...l.top?[f]:[],...l.bottom?[h]:[]],M=[];for(let re of t)n.has(re.id)||M.push(re);o&&M.push(...o);for(let re of M){let J=re.x,_e=re.x+re.width,oe=re.x+re.width/2,se=re.y,he=re.y+re.height,$t=re.y+re.height/2;for(let je of w)for(let nt of[J,_e,oe]){let Ie=nt-je;Math.abs(Ie)<Ed&&Math.abs(Ie)<Math.abs(a)&&(a=Ie)}for(let je of T)for(let nt of[se,he,$t]){let Ie=nt-je;Math.abs(Ie)<Ed&&Math.abs(Ie)<Math.abs(i)&&(i=Ie)}}let y=Math.abs(a)<Ed?a:0,x=Math.abs(i)<Ed?i:0,g=[],k=new Set,I=r+y,K=s+y,R=d+y,V=f+x,$=h+x,Z=_+x;for(let re of M){let J=re.x,_e=re.x+re.width,oe=re.x+re.width/2,se=re.y,he=re.y+re.height,$t=re.y+re.height/2;for(let je of[J,oe,_e])for(let nt of[I,R,K])if(Math.abs(nt-je)<.5){let Ie=`x:${Math.round(je)}`;k.has(Ie)||(k.add(Ie),g.push({axis:"x",pos:je}))}for(let je of[se,$t,he])for(let nt of[V,Z,$])if(Math.abs(nt-je)<.5){let Ie=`y:${Math.round(je)}`;k.has(Ie)||(k.add(Ie),g.push({axis:"y",pos:je}))}}return{dx:y,dy:x,guides:g}}function M2(){return`dp-${Date.now()}-${Math.random().toString(36).slice(2,7)}`}function q6({placements:e,onChange:t,activeComponent:n,onActiveComponentChange:l,isDarkMode:o,exiting:a,onInteractionChange:i,className:r,passthrough:s,extraSnapRects:d,onSelectionChange:f,deselectSignal:h,onDragMove:_,onDragEnd:p,clearingPlacements:w,wireframe:T}){let[M,y]=(0,ut.useState)(new Set),[x,g]=(0,ut.useState)(null),[k,I]=(0,ut.useState)(null),[K,R]=(0,ut.useState)(null),[V,$]=(0,ut.useState)([]),[Z,re]=(0,ut.useState)(null),[J,_e]=(0,ut.useState)(!1),oe=(0,ut.useRef)(!1),[se,he]=(0,ut.useState)(new Set),$t=(0,ut.useRef)(new Map),je=(0,ut.useRef)(null),nt=(0,ut.useRef)(null),Ie=(0,ut.useRef)(e);Ie.current=e;let kt=(0,ut.useRef)(f);kt.current=f;let fn=(0,ut.useRef)(_);fn.current=_;let Un=(0,ut.useRef)(p);Un.current=p;let ze=(0,ut.useRef)(h);(0,ut.useEffect)(()=>{h!==ze.current&&(ze.current=h,y(new Set))},[h]),(0,ut.useEffect)(()=>{w?.length&&(y(F=>new Set([...F].filter(fe=>!w.some(Re=>Re.id===fe)))),nt.current=null)},[w]),(0,ut.useEffect)(()=>{let F=fe=>{let Re=fe.composedPath()[0]||fe.target;if(!(Re.tagName==="INPUT"||Re.tagName==="TEXTAREA"||Re.isContentEditable)){if((fe.key==="Backspace"||fe.key==="Delete")&&M.size>0){fe.preventDefault();let xe=new Set(M);he(xe),y(new Set),ct(()=>{t(Ie.current.filter(lt=>!xe.has(lt.id))),he(new Set)},180);return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(fe.key)&&M.size>0){fe.preventDefault();let xe=fe.shiftKey?20:1,lt=fe.key==="ArrowLeft"?-xe:fe.key==="ArrowRight"?xe:0,qe=fe.key==="ArrowUp"?-xe:fe.key==="ArrowDown"?xe:0;t(e.map(Je=>M.has(Je.id)?{...Je,x:Math.max(0,Je.x+lt),y:Math.max(0,Je.y+qe)}:Je));return}if(fe.key==="Escape"){n?l(null):M.size>0&&y(new Set);return}}};return document.addEventListener("keydown",F),()=>document.removeEventListener("keydown",F)},[M,n,e,t,l]);let Tl=(0,ut.useCallback)(F=>{if(F.button!==0||s||F.target.closest(`.${B.placement}`))return;F.preventDefault(),F.stopPropagation();let Re=window.scrollY,Me=F.clientX,xe=F.clientY;if(n){nt.current="place",i?.(!0);let lt=!1,qe=Me,Je=xe,Ze=N=>{qe=N.clientX,Je=N.clientY;let D=Math.abs(qe-Me),U=Math.abs(Je-xe);if((D>5||U>5)&&(lt=!0),lt){let X=Math.min(Me,qe),P=Math.min(xe,Je),ee=Math.abs(qe-Me),G=Math.abs(Je-xe);g({x:X,y:P,w:ee,h:G}),R({x:N.clientX+12,y:N.clientY+12,text:`${Math.round(ee)} \xD7 ${Math.round(G)}`})}},q=N=>{window.removeEventListener("mousemove",Ze),window.removeEventListener("mouseup",q),g(null),R(null),nt.current=null,i?.(!1);let D=ne[n],U,X,P,ee;lt?(U=Math.min(Me,qe),X=Math.min(xe,Je)+Re,P=Math.max(Sr,Math.abs(qe-Me)),ee=Math.max(Sr,Math.abs(Je-xe))):(P=D.width,ee=D.height,U=Me-P/2,X=xe+Re-ee/2),U=Math.max(0,U),X=Math.max(0,X);let G={id:M2(),type:n,x:U,y:X,width:P,height:ee,scrollY:Re,timestamp:Date.now()},ce=[...e,G];t(ce),y(new Set([G.id])),l(null)};window.addEventListener("mousemove",Ze),window.addEventListener("mouseup",q)}else{F.shiftKey||y(new Set),nt.current="select";let lt=!1,qe=Ze=>{let q=Math.abs(Ze.clientX-Me),N=Math.abs(Ze.clientY-xe);if((q>4||N>4)&&(lt=!0),lt){let D=Math.min(Me,Ze.clientX),U=Math.min(xe,Ze.clientY);I({x:D,y:U,w:Math.abs(Ze.clientX-Me),h:Math.abs(Ze.clientY-xe)})}},Je=Ze=>{if(window.removeEventListener("mousemove",qe),window.removeEventListener("mouseup",Je),nt.current=null,lt){let q=Math.min(Me,Ze.clientX),N=Math.min(xe,Ze.clientY)+Re,D=Math.abs(Ze.clientX-Me),U=Math.abs(Ze.clientY-xe),X=new Set(F.shiftKey?M:new Set);for(let P of e){let ee=P.y-Re;P.x+P.width>q&&P.x<q+D&&P.y+P.height>N&&P.y<N+U&&X.add(P.id)}y(X)}I(null)};window.addEventListener("mousemove",qe),window.addEventListener("mouseup",Je)}},[n,s,e,t,M]),ho=(0,ut.useCallback)((F,fe)=>{if(F.button!==0)return;let Re=F.target;if(Re.closest(`.${B.handle}`)||Re.closest(`.${B.deleteButton}`))return;F.preventDefault(),F.stopPropagation();let Me;F.shiftKey?(Me=new Set(M),Me.has(fe)?Me.delete(fe):Me.add(fe)):M.has(fe)?Me=new Set(M):Me=new Set([fe]),y(Me),(Me.size!==M.size||[...Me].some(ce=>!M.has(ce)))&&kt.current?.(Me,F.shiftKey);let lt=window.scrollY,qe=F.clientX,Je=F.clientY,Ze=new Map;for(let ce of e)Me.has(ce.id)&&Ze.set(ce.id,{x:ce.x,y:ce.y});nt.current="move",i?.(!0);let q=!1,N=!1,D=e,U=0,X=0,P=new Map;for(let ce of e)Ze.has(ce.id)&&P.set(ce.id,{w:ce.width,h:ce.height});let ee=ce=>{let we=ce.clientX-qe,Le=ce.clientY-Je;if((Math.abs(we)>2||Math.abs(Le)>2)&&(q=!0),!q)return;if(ce.altKey&&!N){N=!0;let Ct=[];for(let bt of e)Ze.has(bt.id)&&Ct.push({...bt,id:M2(),timestamp:Date.now()});D=[...e,...Ct]}let dt=1/0,gt=1/0,ot=-1/0,Qe=-1/0;for(let[Ct,bt]of Ze){let ae=P.get(Ct);ae&&(dt=Math.min(dt,bt.x+we),gt=Math.min(gt,bt.y+Le),ot=Math.max(ot,bt.x+we+ae.w),Qe=Math.max(Qe,bt.y+Le+ae.h))}let Ae={x:dt,y:gt,width:ot-dt,height:Qe-gt},{dx:Dt,dy:Tt,guides:yt}=C2(Ae,D,new Set(Ze.keys()),void 0,d);$(yt);let He=we+Dt,at=Le+Tt;U=He,X=at,t(D.map(Ct=>{let bt=Ze.get(Ct.id);return bt?{...Ct,x:Math.max(0,bt.x+He),y:Math.max(0,bt.y+at)}:Ct})),fn.current?.(He,at)},G=()=>{window.removeEventListener("mousemove",ee),window.removeEventListener("mouseup",G),nt.current=null,i?.(!1),$([]),Un.current?.(U,X,q)};window.addEventListener("mousemove",ee),window.addEventListener("mouseup",G)},[M,e,t,i]),Uo=(0,ut.useCallback)((F,fe,Re)=>{F.preventDefault(),F.stopPropagation();let Me=e.find(X=>X.id===fe);if(!Me)return;y(new Set([fe])),nt.current="resize",i?.(!0);let xe=F.clientX,lt=F.clientY,qe=Me.width,Je=Me.height,Ze=Me.x,q=Me.y,N={left:Re.includes("w"),right:Re.includes("e"),top:Re.includes("n"),bottom:Re.includes("s")},D=X=>{let P=X.clientX-xe,ee=X.clientY-lt,G=qe,ce=Je,we=Ze,Le=q;Re.includes("e")&&(G=Math.max(Sr,qe+P)),Re.includes("w")&&(G=Math.max(Sr,qe-P),we=Ze+qe-G),Re.includes("s")&&(ce=Math.max(Sr,Je+ee)),Re.includes("n")&&(ce=Math.max(Sr,Je-ee),Le=q+Je-ce);let dt={x:we,y:Le,width:G,height:ce},{dx:gt,dy:ot,guides:Qe}=C2(dt,Ie.current,new Set([fe]),N,d);$(Qe),gt!==0&&(N.right?G+=gt:N.left&&(we+=gt,G-=gt)),ot!==0&&(N.bottom?ce+=ot:N.top&&(Le+=ot,ce-=ot)),t(Ie.current.map(Ae=>Ae.id===fe?{...Ae,x:we,y:Le,width:G,height:ce}:Ae)),R({x:X.clientX+12,y:X.clientY+12,text:`${Math.round(G)} \xD7 ${Math.round(ce)}`})},U=()=>{window.removeEventListener("mousemove",D),window.removeEventListener("mouseup",U),R(null),nt.current=null,i?.(!1),$([])};window.addEventListener("mousemove",D),window.addEventListener("mouseup",U)},[e,t,i]),Yo=(0,ut.useCallback)(F=>{nt.current=null,he(fe=>{let Re=new Set(fe);return Re.add(F),Re}),y(fe=>{let Re=new Set(fe);return Re.delete(F),Re}),ct(()=>{t(Ie.current.filter(fe=>fe.id!==F)),he(fe=>{let Re=new Set(fe);return Re.delete(F),Re})},180)},[t]),mo=new Set(["text","hero","button","badge","cta","toast","modal","card","navigation","tabs","input","search","breadcrumb","pricing","testimonial","alert","banner","tag","notification","stat","productCard"]),go={hero:"Headline text",button:"Button label",badge:"Badge label",cta:"Call to action text",toast:"Notification message",modal:"Dialog title",card:"Card title",navigation:"Brand / nav items",tabs:"Tab labels",input:"Placeholder text",search:"Search placeholder",pricing:"Plan name or price",testimonial:"Quote text",alert:"Alert message",banner:"Banner text",tag:"Tag label",notification:"Notification message",stat:"Metric value",productCard:"Product name"},yo=(0,ut.useCallback)(F=>{let fe=e.find(Re=>Re.id===F);fe&&(oe.current=!!fe.text,re(F),_e(!1))},[e]),Ft=(0,ut.useCallback)(()=>{Z&&(_e(!0),ct(()=>{re(null),_e(!1)},150))},[Z]);(0,ut.useEffect)(()=>{a&&Z&&Ft()},[a]);let Nl=(0,ut.useCallback)(F=>{Z&&(t(e.map(fe=>fe.id===Z?{...fe,text:F.trim()||void 0}:fe)),Ft())},[Z,e,t,Ft]),Il=typeof window<"u"?window.scrollY:0,Ca=["nw","ne","se","sw"],ul=T?"#f97316":"#3c82f7",po=[{dir:"n",cls:B.edgeN,arrow:(0,At.jsx)("svg",{width:"8",height:"6",viewBox:"0 0 8 6",fill:"none",children:(0,At.jsx)("path",{d:"M4 0.5L1 4.5h6z",fill:ul})})},{dir:"e",cls:B.edgeE,arrow:(0,At.jsx)("svg",{width:"6",height:"8",viewBox:"0 0 6 8",fill:"none",children:(0,At.jsx)("path",{d:"M5.5 4L1.5 1v6z",fill:ul})})},{dir:"s",cls:B.edgeS,arrow:(0,At.jsx)("svg",{width:"8",height:"6",viewBox:"0 0 8 6",fill:"none",children:(0,At.jsx)("path",{d:"M4 5.5L1 1.5h6z",fill:ul})})},{dir:"w",cls:B.edgeW,arrow:(0,At.jsx)("svg",{width:"6",height:"8",viewBox:"0 0 6 8",fill:"none",children:(0,At.jsx)("path",{d:"M0.5 4L4.5 1v6z",fill:ul})})}];return(0,At.jsxs)(At.Fragment,{children:[(0,At.jsx)("div",{ref:je,className:`${B.overlay} ${o?"":B.light} ${n?B.placing:""} ${s?B.passthrough:""} ${a?B.overlayExiting:""} ${T?B.wireframe:""}${r?` ${r}`:""}`,"data-feedback-toolbar":!0,onMouseDown:Tl,children:e.map(F=>{let fe=M.has(F.id),Re=jl[F.type]?.label||F.type,Me=F.y-Il;return(0,At.jsxs)("div",{"data-design-placement":F.id,className:`${B.placement} ${fe?B.selected:""} ${se.has(F.id)||w?.includes(F)?B.exiting:""}`,style:{left:F.x,top:Me,width:F.width,height:F.height,position:"fixed"},onMouseDown:xe=>ho(xe,F.id),onDoubleClick:()=>yo(F.id),children:[(0,At.jsx)("span",{className:B.placementLabel,children:Re}),(0,At.jsx)("span",{className:`${B.placementAnnotation} ${F.text?B.annotationVisible:""}`,children:(F.text&&$t.current.set(F.id,F.text),F.text||$t.current.get(F.id)||"")}),(0,At.jsx)("div",{className:B.placementContent,children:(0,At.jsx)(I6,{type:F.type,width:F.width,height:F.height,text:F.text})}),(0,At.jsx)("div",{className:B.deleteButton,onMouseDown:xe=>xe.stopPropagation(),onClick:()=>Yo(F.id),children:"\u2715"}),Ca.map(xe=>(0,At.jsx)("div",{className:`${B.handle} ${B[`handle${xe.charAt(0).toUpperCase()}${xe.slice(1)}`]}`,onMouseDown:lt=>Uo(lt,F.id,xe)},xe)),po.map(({dir:xe,cls:lt,arrow:qe})=>(0,At.jsx)("div",{className:`${B.edgeHandle} ${lt}`,onMouseDown:Je=>Uo(Je,F.id,xe),children:qe},xe))]},F.id)})}),Z&&(()=>{let F=e.find(q=>q.id===Z);if(!F)return null;let fe=F.y-Il,Re=F.x+F.width/2,Me=fe-8,xe=fe+F.height+8,lt=Me>200,qe=xe<window.innerHeight-100,Je=Math.max(160,Math.min(window.innerWidth-160,Re)),Ze;return lt?Ze={left:Je,bottom:window.innerHeight-Me}:qe?Ze={left:Je,top:xe}:Ze={left:Je,top:Math.max(80,window.innerHeight/2-80)},(0,At.jsx)(Jh,{element:jl[F.type]?.label||F.type,placeholder:go[F.type]||"Label or content text",initialValue:F.text??"",submitLabel:oe.current?"Save":"Set",onSubmit:Nl,onCancel:Ft,onDelete:oe.current?()=>{Nl("")}:void 0,isExiting:J,lightMode:!o,style:Ze})})(),x&&(0,At.jsx)("div",{className:B.drawBox,style:{left:x.x,top:x.y,width:x.w,height:x.h},"data-feedback-toolbar":!0}),k&&(0,At.jsx)("div",{className:B.selectBox,style:{left:k.x,top:k.y,width:k.w,height:k.h},"data-feedback-toolbar":!0}),K&&(0,At.jsx)("div",{className:B.sizeIndicator,style:{left:K.x,top:K.y},"data-feedback-toolbar":!0,children:K.text}),V.map((F,fe)=>(0,At.jsx)("div",{className:B.guideLine,style:F.axis==="x"?{position:"fixed",left:F.pos,top:0,width:1,bottom:0}:{position:"fixed",left:0,top:F.pos-Il,right:0,height:1},"data-feedback-toolbar":!0},`${F.axis}-${F.pos}-${fe}`))]})}function hb(e,{keepMounted:t=!1,onExited:n}={}){let[l,o]=(0,ka.useState)(t||e),a=(0,ka.useRef)(null),i=(0,ka.useRef)(n);return e&&!l&&o(!0),(0,ka.useLayoutEffect)(()=>{i.current=n},[n]),(0,ka.useLayoutEffect)(()=>{let r=a.current;if(!r||r.dataset.panelOpen==="true"===e)return;getComputedStyle(r).opacity,r.dataset.panelPresent="true",r.dataset.panelOpen=String(e);let s=!1,d=r.getAnimations?.()??[];return Promise.allSettled(d.map(f=>f.finished)).then(()=>{s||e||(delete r.dataset.panelPresent,t||o(!1),i.current?.())}),()=>{s=!0}},[e,l,t]),{ref:a,mounted:l}}function Q6(e){if(!e)return"";let t=e.scrollTop>2,n=e.scrollTop+e.clientHeight<e.scrollHeight-2;return`${t?B.fadeTop:""} ${n?B.fadeBottom:""}`}var v="currentColor",L="0.5";function G6({type:e}){switch(e){case"navigation":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"4",width:"18",height:"8",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2.5",y:"7",width:"3",height:"1.5",rx:".5",fill:v,opacity:".4"}),(0,c.jsx)("rect",{x:"7",y:"7",width:"2.5",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"11",y:"7",width:"2.5",height:"1.5",rx:".5",fill:v,opacity:".25"})]});case"header":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3",y:"5.5",width:"8",height:"2",rx:".5",fill:v,opacity:".35"}),(0,c.jsx)("rect",{x:"3",y:"9",width:"12",height:"1",rx:".5",fill:v,opacity:".15"})]});case"hero":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"18",height:"14",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"5",width:"10",height:"1.5",rx:".5",fill:v,opacity:".35"}),(0,c.jsx)("rect",{x:"7",y:"8",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"7.5",y:"10.5",width:"5",height:"2.5",rx:"1",stroke:v,strokeWidth:L})]});case"section":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"18",height:"14",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3",y:"4",width:"6",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"3",y:"6.5",width:"14",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"3",y:"9",width:"10",height:"1",rx:".5",fill:v,opacity:".15"})]});case"sidebar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"7",height:"14",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2.5",y:"4",width:"4",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"2.5",y:"6.5",width:"3.5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2.5",y:"9",width:"4",height:"1",rx:".5",fill:v,opacity:".15"})]});case"footer":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"7",width:"18",height:"8",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3",y:"9.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"9.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"15",y:"9.5",width:"3",height:"1",rx:".5",fill:v,opacity:".2"})]});case"modal":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"7",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"10",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"11",y:"11",width:"5",height:"2",rx:".75",stroke:v,strokeWidth:L})]});case"divider":return(0,c.jsx)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:(0,c.jsx)("line",{x1:"2",y1:"8",x2:"18",y2:"8",stroke:v,strokeWidth:"0.5",opacity:".3"})});case"card":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"5.5",rx:"1",fill:v,opacity:".04"}),(0,c.jsx)("rect",{x:"4",y:"8.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"4",y:"11",width:"11",height:"1",rx:".5",fill:v,opacity:".12"})]});case"text":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"14",height:"1.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"11",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"9.5",width:"13",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"12",width:"8",height:"1",rx:".5",fill:v,opacity:".12"})]});case"image":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"2",y1:"2",x2:"18",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"18",y1:"2",x2:"2",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"})]});case"video":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M8.5 5.5v5l4.5-2.5z",stroke:v,strokeWidth:L,fill:v,opacity:".15"})]});case"table":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"1",y1:"5.5",x2:"19",y2:"5.5",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"1",y1:"9",x2:"19",y2:"9",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"7",y1:"2",x2:"7",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"}),(0,c.jsx)("line",{x1:"13",y1:"2",x2:"13",y2:"14",stroke:v,strokeWidth:".3",opacity:".25"})]});case"grid":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"2",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"11.5",y:"2",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"1.5",y:"9.5",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"11.5",y:"9.5",width:"7",height:"5.5",rx:"1",stroke:v,strokeWidth:L})]});case"list":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"3.5",cy:"4.5",r:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"4",width:"10",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"3.5",cy:"8",r:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"3.5",cy:"11.5",r:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"11",width:"11",height:"1",rx:".5",fill:v,opacity:".2"})]});case"chart":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"9",width:"2.5",height:"4",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"7",y:"6",width:"2.5",height:"7",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"11",y:"3",width:"2.5",height:"10",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"15",y:"5",width:"2.5",height:"8",rx:".5",fill:v,opacity:".2"})]});case"accordion":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"2",width:"17",height:"4",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3",y:"3.5",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"1.5",y:"7.5",width:"17",height:"3",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"1.5",y:"12",width:"17",height:"3",rx:"1",stroke:v,strokeWidth:L})]});case"carousel":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"10",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M1.5 7L3 8.5 1.5 10",stroke:v,strokeWidth:L,opacity:".35"}),(0,c.jsx)("path",{d:"M18.5 7L17 8.5 18.5 10",stroke:v,strokeWidth:L,opacity:".35"}),(0,c.jsx)("circle",{cx:"8.5",cy:"14",r:".6",fill:v,opacity:".35"}),(0,c.jsx)("circle",{cx:"10",cy:"14",r:".6",fill:v,opacity:".15"}),(0,c.jsx)("circle",{cx:"11.5",cy:"14",r:".6",fill:v,opacity:".15"})]});case"button":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"2",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"7.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"})]});case"input":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"5.5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"6.5",width:"16",height:"5.5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3.5",y:"8.5",width:"7",height:"1",rx:".5",fill:v,opacity:".12"})]});case"search":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4.5",width:"16",height:"7",rx:"3.5",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"6",cy:"8",r:"2",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("line",{x1:"7.5",y1:"9.5",x2:"9",y2:"11",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("rect",{x:"9.5",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"form":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1.5",width:"5.5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"3.5",width:"16",height:"3",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2",y:"8",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"2",y:"10",width:"16",height:"3",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"12",y:"14",width:"6",height:"2",rx:".75",stroke:v,strokeWidth:L})]});case"tabs":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"5",width:"18",height:"10",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"1",y:"2",width:"6",height:"3.5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2.5",y:"3.25",width:"3",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"2",width:"6",height:"3.5",rx:".75",stroke:v,strokeWidth:L})]});case"dropdown":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"4",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3.5",y:"3.5",width:"7",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("path",{d:"M15 3.5l1.5 1.5L18 3.5",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"7",rx:"1",stroke:v,strokeWidth:L,strokeDasharray:"2 1",opacity:".3"})]});case"toggle":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"4",y:"5",width:"12",height:"6",rx:"3",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"13",cy:"8",r:"2",fill:v,opacity:".3"})]});case"avatar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"6",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"10",cy:"6.5",r:"2",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M6.5 13c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5",stroke:v,strokeWidth:L})]});case"badge":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"3",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"})]});case"breadcrumb":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"7",width:"3.5",height:"1",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("path",{d:"M6.5 7l1 1-1 1",stroke:v,strokeWidth:L,opacity:".2"}),(0,c.jsx)("rect",{x:"9",y:"7",width:"3.5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("path",{d:"M14 7l1 1-1 1",stroke:v,strokeWidth:L,opacity:".2"}),(0,c.jsx)("rect",{x:"16.5",y:"7",width:"2",height:"1",rx:".5",fill:v,opacity:".15"})]});case"pagination":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"11",y:"5.5",width:"3.5",height:"5",rx:"1",fill:v,opacity:".15",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"15.5",y:"5.5",width:"3.5",height:"5",rx:"1",stroke:v,strokeWidth:L})]});case"progress":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"2",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2",y:"7",width:"10",height:"2",rx:"1",fill:v,opacity:".2"})]});case"toast":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"16",height:"8",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"5",cy:"8",r:"1.5",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("rect",{x:"8",y:"6.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"8",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".12"})]});case"tooltip":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"3",width:"14",height:"7",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5.5",y:"5.5",width:"9",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M9 10l1 2.5 1-2.5",stroke:v,strokeWidth:L})]});case"pricing":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6",y:"3",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"5.5",width:"6",height:"2",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"5",y:"9",width:"10",height:"1",rx:".5",fill:v,opacity:".1"}),(0,c.jsx)("rect",{x:"5",y:"11",width:"10",height:"1",rx:".5",fill:v,opacity:".1"}),(0,c.jsx)("rect",{x:"6",y:"13",width:"8",height:"1.5",rx:".5",fill:v,opacity:".2"})]});case"testimonial":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("text",{x:"4",y:"5.5",fontSize:"4",fill:v,opacity:".2",fontFamily:"serif",children:"\u201C"}),(0,c.jsx)("rect",{x:"4",y:"7",width:"12",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"9",width:"9",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("circle",{cx:"5.5",cy:"12.5",r:"1.5",stroke:v,strokeWidth:L,opacity:".25"}),(0,c.jsx)("rect",{x:"8",y:"12",width:"5",height:"1",rx:".5",fill:v,opacity:".15"})]});case"cta":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"2",width:"18",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"10",height:"1.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"6",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"7",y:"10",width:"6",height:"2.5",rx:"1",stroke:v,strokeWidth:L})]});case"alert":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"4",width:"16",height:"8",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"6",cy:"8",r:"2",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("line",{x1:"6",y1:"7",x2:"6",y2:"8.5",stroke:v,strokeWidth:"0.6",opacity:".5"}),(0,c.jsx)("circle",{cx:"6",cy:"9.3",r:".3",fill:v,opacity:".5"}),(0,c.jsx)("rect",{x:"9.5",y:"7",width:"6",height:"1",rx:".5",fill:v,opacity:".2"})]});case"banner":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"5",width:"18",height:"6",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"4",y:"7.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"14",y:"7",width:"3.5",height:"2",rx:".75",stroke:v,strokeWidth:L})]});case"stat":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6",y:"4.5",width:"8",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"10",height:"2.5",rx:".5",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"7",y:"11",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"stepper":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"4",cy:"8",r:"2",fill:v,opacity:".2",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"6",y1:"8",x2:"8",y2:"8",stroke:v,strokeWidth:".4",opacity:".3"}),(0,c.jsx)("circle",{cx:"10",cy:"8",r:"2",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"12",y1:"8",x2:"14",y2:"8",stroke:v,strokeWidth:".4",opacity:".3"}),(0,c.jsx)("circle",{cx:"16",cy:"8",r:"2",stroke:v,strokeWidth:L})]});case"tag":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"5",width:"14",height:"6",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5.5",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("line",{x1:"14",y1:"6.5",x2:"15.5",y2:"9.5",stroke:v,strokeWidth:L,opacity:".2"}),(0,c.jsx)("line",{x1:"15.5",y1:"6.5",x2:"14",y2:"9.5",stroke:v,strokeWidth:L,opacity:".2"})]});case"rating":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("path",{d:"M4 5.5l1 2 2.2.3-1.6 1.5.4 2.2L4 10.3l-2 1.2.4-2.2L.8 7.8 3 7.5z",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M10 5.5l1 2 2.2.3-1.6 1.5.4 2.2L10 10.3l-2 1.2.4-2.2L6.8 7.8 9 7.5z",fill:v,opacity:".25"}),(0,c.jsx)("path",{d:"M16 5.5l1 2 2.2.3-1.6 1.5.4 2.2L16 10.3l-2 1.2.4-2.2-1.6-1.5 2.2-.3z",stroke:v,strokeWidth:L,opacity:".25"})]});case"map":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"2",y1:"6",x2:"18",y2:"10",stroke:v,strokeWidth:".3",opacity:".15"}),(0,c.jsx)("line",{x1:"7",y1:"2",x2:"11",y2:"14",stroke:v,strokeWidth:".3",opacity:".15"}),(0,c.jsx)("path",{d:"M10 5c-1.7 0-3 1.3-3 3 0 2.5 3 5 3 5s3-2.5 3-5c0-1.7-1.3-3-3-3z",fill:v,opacity:".15",stroke:v,strokeWidth:L})]});case"timeline":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("line",{x1:"5",y1:"2",x2:"5",y2:"14",stroke:v,strokeWidth:".4",opacity:".25"}),(0,c.jsx)("circle",{cx:"5",cy:"4",r:"1.5",fill:v,opacity:".2",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"8",y:"3",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("circle",{cx:"5",cy:"8.5",r:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"8",y:"7.5",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("circle",{cx:"5",cy:"13",r:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"8",y:"12",width:"7",height:"1",rx:".5",fill:v,opacity:".15"})]});case"fileUpload":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"12",rx:"1.5",stroke:v,strokeWidth:L,strokeDasharray:"2 1"}),(0,c.jsx)("path",{d:"M10 10V5.5m0 0L7.5 8m2.5-2.5L12.5 8",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("rect",{x:"7",y:"11.5",width:"6",height:"1",rx:".5",fill:v,opacity:".15"})]});case"codeBlock":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"4",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"5.5",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"7",cy:"4",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("rect",{x:"4",y:"7",width:"7",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"6",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"11",width:"8",height:"1",rx:".5",fill:v,opacity:".12"})]});case"calendar":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"16",height:"12",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("line",{x1:"2",y1:"6.5",x2:"18",y2:"6.5",stroke:v,strokeWidth:".4",opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"4",width:"1",height:"1.5",rx:".3",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"4",width:"1",height:"1.5",rx:".3",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"7",cy:"9",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"9",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"13",cy:"9",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"7",cy:"12",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"12",r:".6",fill:v,opacity:".2"})]});case"notification":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"16",height:"10",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"5.5",cy:"8",r:"2",stroke:v,strokeWidth:L,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"6",width:"6",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"8.5",width:"4.5",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("circle",{cx:"16.5",cy:"4.5",r:"1.5",fill:v,opacity:".25"})]});case"productCard":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"6",rx:"1",fill:v,opacity:".04"}),(0,c.jsx)("rect",{x:"5",y:"8.5",width:"7",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"10.5",width:"4",height:"1.5",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"12",y:"12",width:"4",height:"2",rx:".75",stroke:v,strokeWidth:L})]});case"profile":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"5",r:"3",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"10",width:"10",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"12.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"})]});case"drawer":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"9",y:"1",width:"10",height:"14",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"10.5",y:"4",width:"5",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"10.5",y:"6.5",width:"7",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"10.5",y:"9",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"1",y:"1",width:"7",height:"14",rx:"1",stroke:v,strokeWidth:L,opacity:".15"})]});case"popover":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"2",width:"14",height:"9",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"4.5",width:"8",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"7",width:"6",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("path",{d:"M9 11l1 2.5 1-2.5",stroke:v,strokeWidth:L})]});case"logo":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"3",width:"10",height:"10",rx:"2",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M5 9.5l2-4 2 4",stroke:v,strokeWidth:L,opacity:".3"}),(0,c.jsx)("rect",{x:"14",y:"6",width:"4",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"8.5",width:"3",height:"1",rx:".5",fill:v,opacity:".12"})]});case"faq":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("text",{x:"2.5",y:"5.5",fontSize:"4",fill:v,opacity:".3",fontWeight:"bold",children:"?"}),(0,c.jsx)("rect",{x:"7",y:"3",width:"10",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"5.5",width:"8",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("text",{x:"2.5",y:"11.5",fontSize:"4",fill:v,opacity:".3",fontWeight:"bold",children:"?"}),(0,c.jsx)("rect",{x:"7",y:"9",width:"9",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"7",y:"11.5",width:"7",height:"1",rx:".5",fill:v,opacity:".12"})]});case"gallery":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"7.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"13.5",y:"1.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"1.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"7.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"13.5",y:"9.5",width:"5",height:"5",rx:".75",stroke:v,strokeWidth:L})]});case"checkbox":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"5",y:"4",width:"8",height:"8",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M7.5 8l1.5 1.5 3-3",stroke:v,strokeWidth:L,opacity:".35"})]});case"radio":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"4",stroke:v,strokeWidth:L}),(0,c.jsx)("circle",{cx:"10",cy:"8",r:"2",fill:v,opacity:".3"})]});case"slider":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"7.5",width:"16",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"2",y:"7.5",width:"10",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("circle",{cx:"12",cy:"8",r:"2.5",stroke:v,strokeWidth:L})]});case"datePicker":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"5",rx:"1",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"3.5",y:"3",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"14",y:"2.5",width:"2.5",height:"2",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"16",height:"8",rx:"1",stroke:v,strokeWidth:L,strokeDasharray:"2 1",opacity:".3"}),(0,c.jsx)("circle",{cx:"6",cy:"10",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"10",r:".6",fill:v,opacity:".3"}),(0,c.jsx)("circle",{cx:"14",cy:"10",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"6",cy:"13",r:".6",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"13",r:".6",fill:v,opacity:".2"})]});case"skeleton":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"16",height:"3",rx:"1",fill:v,opacity:".08"}),(0,c.jsx)("rect",{x:"2",y:"7",width:"10",height:"2",rx:".75",fill:v,opacity:".08"}),(0,c.jsx)("rect",{x:"2",y:"11",width:"13",height:"2",rx:".75",fill:v,opacity:".08"})]});case"chip":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"1.5",y:"5",width:"10",height:"6",rx:"3",fill:v,opacity:".08",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"4",y:"7.5",width:"4",height:"1",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("line",{x1:"9.5",y1:"6.5",x2:"10.5",y2:"9.5",stroke:v,strokeWidth:L,opacity:".2"}),(0,c.jsx)("line",{x1:"10.5",y1:"6.5",x2:"9.5",y2:"9.5",stroke:v,strokeWidth:L,opacity:".2"}),(0,c.jsx)("rect",{x:"13",y:"5",width:"5.5",height:"6",rx:"3",stroke:v,strokeWidth:L,opacity:".25"})]});case"icon":return(0,c.jsx)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:(0,c.jsx)("path",{d:"M10 3l1.5 3 3.5.5-2.5 2.5.5 3.5L10 11l-3 1.5.5-3.5L5 6.5l3.5-.5z",stroke:v,strokeWidth:L,opacity:".3"})});case"spinner":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"10",cy:"8",r:"5",stroke:v,strokeWidth:L,opacity:".12"}),(0,c.jsx)("path",{d:"M10 3a5 5 0 0 1 5 5",stroke:v,strokeWidth:L,opacity:".35",strokeLinecap:"round"})]});case"feature":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"2",width:"5",height:"5",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("path",{d:"M4.5 3.5v3m-1.5-1.5h3",stroke:v,strokeWidth:L,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"2.5",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"5.5",width:"6",height:"1",rx:".5",fill:v,opacity:".12"}),(0,c.jsx)("rect",{x:"2",y:"10",width:"5",height:"5",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"9",y:"10.5",width:"7",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"9",y:"13.5",width:"5",height:"1",rx:".5",fill:v,opacity:".12"})]});case"team":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("circle",{cx:"5",cy:"5",r:"2.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"2.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"15",cy:"5",r:"2.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"12.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("circle",{cx:"10",cy:"5",r:"2.5",stroke:v,strokeWidth:L,opacity:".5"}),(0,c.jsx)("rect",{x:"7.5",y:"9",width:"5",height:"1",rx:".5",fill:v,opacity:".15"}),(0,c.jsx)("rect",{x:"4",y:"12",width:"12",height:"1",rx:".5",fill:v,opacity:".1"})]});case"login":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"3",y:"1",width:"14",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6",y:"3",width:"8",height:"1.5",rx:".5",fill:v,opacity:".25"}),(0,c.jsx)("rect",{x:"5",y:"5.5",width:"10",height:"3",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"5",y:"9.5",width:"10",height:"3",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"6.5",y:"13.5",width:"7",height:"2",rx:".75",fill:v,opacity:".2"})]});case"contact":return(0,c.jsxs)("svg",{viewBox:"0 0 20 16",width:"20",height:"16",fill:"none",children:[(0,c.jsx)("rect",{x:"2",y:"1",width:"16",height:"14",rx:"1.5",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"4",y:"3",width:"5",height:"1",rx:".5",fill:v,opacity:".2"}),(0,c.jsx)("rect",{x:"4",y:"5",width:"12",height:"2.5",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"4",y:"8.5",width:"12",height:"4",rx:".75",stroke:v,strokeWidth:L}),(0,c.jsx)("rect",{x:"11",y:"13.5",width:"5",height:"1.5",rx:".5",fill:v,opacity:".2"})]});default:return null}}function V6({activeType:e,onSelect:t,onDragStart:n,scrollRef:l,fadeClass:o,blankCanvas:a}){return(0,c.jsx)("div",{ref:l,className:`${B.placeScroll} ${o||""}`,children:fb.map(i=>(0,c.jsxs)("div",{className:B.paletteSection,children:[(0,c.jsx)("div",{className:B.paletteSectionTitle,children:i.section}),i.items.map(r=>(0,c.jsxs)("button",{type:"button","aria-pressed":e===r.type,className:`${B.paletteItem} ${e===r.type?B.active:""} ${a?B.wireframe:""}`,onClick:()=>t(r.type),onMouseDown:s=>{s.button===0&&n(r.type,s)},children:[(0,c.jsx)("span",{className:B.paletteItemIcon,"aria-hidden":"true",children:(0,c.jsx)(G6,{type:r.type})}),(0,c.jsx)("span",{className:B.paletteItemLabel,children:r.label})]},r.type))]},i.section))})}function W6({value:e,suffix:t}){let[n,l]=(0,_n.useState)(null),[o,a]=(0,_n.useState)(t),[i,r]=(0,_n.useState)("up"),s=(0,_n.useRef)(e),d=(0,_n.useRef)(t),f=(0,_n.useRef)(),h=n!==null&&o!==t;return(0,_n.useEffect)(()=>{if(e!==s.current){if(e===0){s.current=e,d.current=t,l(null);return}r(e>s.current?"up":"down"),l(s.current),a(d.current),s.current=e,d.current=t,clearTimeout(f.current),f.current=ct(()=>l(null),250)}else d.current=t},[e,t]),n===null?(0,c.jsxs)(c.Fragment,{children:[e,t?` ${t}`:""]}):h?(0,c.jsxs)("span",{className:B.rollingWrap,children:[(0,c.jsxs)("span",{style:{visibility:"hidden"},children:[e," ",t]}),(0,c.jsxs)("span",{className:`${B.rollingNum} ${i==="up"?B.exitUp:B.exitDown}`,children:[n," ",o]},`o${n}-${e}`),(0,c.jsxs)("span",{className:`${B.rollingNum} ${i==="up"?B.enterUp:B.enterDown}`,children:[e," ",t]},`n${e}`)]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("span",{className:B.rollingWrap,children:[(0,c.jsx)("span",{style:{visibility:"hidden"},children:e}),(0,c.jsx)("span",{className:`${B.rollingNum} ${i==="up"?B.exitUp:B.exitDown}`,children:n},`o${n}-${e}`),(0,c.jsx)("span",{className:`${B.rollingNum} ${i==="up"?B.enterUp:B.enterDown}`,children:e},`n${e}`)]}),t?` ${t}`:""]})}function F6({activeType:e,onSelect:t,isDarkMode:n,sectionCount:l,onDetectSections:o,visible:a,onExited:i,placementCount:r,onClearPlacements:s,onDragStart:d,blankCanvas:f,onBlankCanvasChange:h,wireframePurpose:_,onWireframePurposeChange:p,Tooltip:w}){let{ref:T,mounted:M}=hb(a,{onExited:i}),[y,x]=(0,_n.useState)(!1),[g,k]=(0,_n.useState)(!0),I=(0,_n.useRef)(0),K=(0,_n.useRef)(""),R=(0,_n.useRef)(null),[V,$]=(0,_n.useState)(""),Z=r>0||l>0,re=r+l;if(re>0&&(I.current=re,K.current=f?re===1?"Component":"Components":re===1?"Change":"Changes"),(0,_n.useEffect)(()=>{if(Z)y?k(!1):(k(!0),x(!0),$d(()=>{$d(()=>{k(!1)})}));else{k(!0);let _e=ct(()=>x(!1),300);return()=>clearTimeout(_e)}},[Z]),(0,_n.useEffect)(()=>{if(!a)return;let _e=R.current;if(!_e)return;let oe=()=>$(Q6(_e));_e.addEventListener("scroll",oe,{passive:!0});let se=new ResizeObserver(oe);return se.observe(_e),()=>{_e.removeEventListener("scroll",oe),se.disconnect()}},[a]),!M)return null;let J=[];return r>0&&J.push("placed"),l>0&&J.push("captured"),(0,c.jsxs)("div",{className:`${B.palette} ${n?"":B.light}`,ref:_e=>{T.current=_e,_e?.toggleAttribute("inert",!a)},"aria-hidden":!a,"data-feedback-toolbar":!0,"data-agentation-palette":!0,onClick:_e=>_e.stopPropagation(),onMouseDown:_e=>_e.stopPropagation(),children:[(0,c.jsxs)("div",{className:B.paletteHeader,children:[(0,c.jsx)("div",{className:B.paletteHeaderTitle,children:"Layout Mode"}),(0,c.jsxs)("div",{className:B.paletteHeaderDesc,children:["Rearrange and resize existing elements, add new components, and explore layout ideas. Agent results may vary."," ",(0,c.jsx)("a",{href:"https://agentation.com/features#layout-mode",target:"_blank",rel:"noopener noreferrer",children:"Learn more."})]})]}),(0,c.jsxs)("button",{type:"button","aria-pressed":f,className:`${B.canvasToggle} ${f?B.active:""}`,onClick:()=>h(!f),children:[(0,c.jsx)("span",{className:B.canvasToggleIcon,"aria-hidden":"true",children:(0,c.jsxs)("svg",{viewBox:"0 0 14 14",width:"14",height:"14",fill:"none",children:[(0,c.jsx)("rect",{x:"1",y:"1",width:"12",height:"12",rx:"2",stroke:"currentColor",strokeWidth:"1"}),(0,c.jsx)("circle",{cx:"4.5",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"4.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"4.5",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"7",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"4.5",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"7",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"}),(0,c.jsx)("circle",{cx:"9.5",cy:"9.5",r:"0.8",fill:"currentColor",opacity:".6"})]})}),(0,c.jsx)("span",{className:B.canvasToggleLabel,children:"Wireframe New Page"})]}),(0,c.jsx)("div",{className:`${B.wireframePurposeWrap} ${f?"":B.collapsed}`,"aria-hidden":!f,ref:_e=>{_e?.toggleAttribute("inert",!f)},children:(0,c.jsx)("div",{className:B.wireframePurposeInner,children:(0,c.jsx)("textarea",{className:B.wireframePurposeInput,placeholder:"Describe this page to provide additional context for your agent.",value:_,onChange:_e=>p(_e.target.value),rows:2})})}),(0,c.jsx)(V6,{activeType:e,onSelect:t,onDragStart:d,scrollRef:R,fadeClass:V,blankCanvas:f}),y&&(0,c.jsx)("div",{className:`${B.paletteFooterWrap} ${g?B.footerHidden:""}`,children:(0,c.jsx)("div",{className:B.paletteFooterInner,children:(0,c.jsx)("div",{className:B.paletteFooterInnerContent,children:(0,c.jsxs)("div",{className:B.paletteFooter,children:[(0,c.jsx)("span",{className:B.paletteFooterCount,children:(0,c.jsx)(W6,{value:I.current,suffix:K.current})}),(0,c.jsx)("button",{className:B.paletteFooterClear,onClick:s,children:"Clear"})]})})})})]})}var Z6=new Set(["nav","header","main","section","article","footer","aside"]),jh={banner:"Header",navigation:"Navigation",main:"Main Content",contentinfo:"Footer",complementary:"Sidebar",region:"Section"},E2={nav:"Navigation",header:"Header",main:"Main Content",section:"Section",article:"Article",footer:"Footer",aside:"Sidebar"},K6=new Set(["script","style","noscript","link","meta"]),J6=40;function mb(e){let t=e;for(;t&&t!==document.body&&t!==document.documentElement;){let n=window.getComputedStyle(t).position;if(n==="fixed"||n==="sticky")return!0;t=t.parentElement}return!1}function hi(e){let t=e.tagName.toLowerCase();if(["nav","header","footer","main"].includes(t)&&document.querySelectorAll(t).length===1)return t;if(e.id)return`#${CSS.escape(e.id)}`;if(e.className&&typeof e.className=="string"){let o=e.className.split(/\s+/).filter(a=>a.length>0).find(a=>a.length>2&&!/^[a-zA-Z0-9]{6,}$/.test(a)&&!/^[a-z]{1,2}$/.test(a));if(o){let a=`${t}.${CSS.escape(o)}`;if(document.querySelectorAll(a).length===1)return a}}let n=e.parentElement;if(n){let o=Array.from(n.children).indexOf(e)+1;return`${n===document.body?"body":hi(n)} > ${t}:nth-child(${o})`}return t}function Ud(e){let t=e.tagName.toLowerCase(),n=e.getAttribute("aria-label");if(n)return n;let l=e.getAttribute("role");if(l&&jh[l])return jh[l];if(E2[t])return E2[t];let o=e.querySelector("h1, h2, h3, h4, h5, h6");if(o){let i=o.textContent?.trim();if(i&&i.length<=50)return i;if(i)return i.slice(0,47)+"..."}let{name:a}=Cr(e);return a.charAt(0).toUpperCase()+a.slice(1)}function gb(e){let t=e.className;return typeof t!="string"||!t?null:t.split(/\s+/).map(l=>l.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(l=>l.length>2&&!/^[a-z]{1,2}$/.test(l))||null}function yb(e){let t=e.textContent?.trim();if(!t)return null;let n=t.replace(/\s+/g," ");return n.length<=30?n:n.slice(0,30)+"\u2026"}function P6(){let e=document.querySelector("main")||document.body,t=Array.from(e.children),n=t;e!==document.body&&t.length<3&&(n=Array.from(document.body.children));let l=[];return n.forEach((o,a)=>{if(!(o instanceof HTMLElement))return;let i=o.tagName.toLowerCase();if(K6.has(i)||o.hasAttribute("data-feedback-toolbar")||o.closest("[data-feedback-toolbar]"))return;let r=window.getComputedStyle(o);if(r.display==="none"||r.visibility==="hidden")return;let s=o.getBoundingClientRect();if(s.height<J6)return;let d=Z6.has(i),f=o.getAttribute("role")&&jh[o.getAttribute("role")],h=i==="div"&&s.height>=60;if(!d&&!f&&!h)return;let _=window.scrollY,p=mb(o),w={x:s.x,y:p?s.y:s.y+_,width:s.width,height:s.height};l.push({id:`rs-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,label:Ud(o),tagName:i,selector:hi(o),role:o.getAttribute("role"),className:gb(o),textSnippet:yb(o),originalRect:w,currentRect:{...w},originalIndex:a,isFixed:p})}),l}function e8(e){let t=window.scrollY,n=e.getBoundingClientRect(),l=mb(e),o={x:n.x,y:l?n.y:n.y+t,width:n.width,height:n.height},a=e.parentElement,i=0;return a&&(i=Array.from(a.children).indexOf(e)),{id:`rs-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,label:Ud(e),tagName:e.tagName.toLowerCase(),selector:hi(e),role:e.getAttribute("role"),className:gb(e),textSnippet:yb(e),originalRect:o,currentRect:{...o},originalIndex:i,isFixed:l}}var T2={bg:"rgba(59, 130, 246, 0.08)",border:"rgba(59, 130, 246, 0.5)",pill:"#3b82f6"},N2=["nw","n","ne","e","se","s","sw","w"],Td=24,R2=16,Nd=5;function A2(e,t,n,l){let o=1/0,a=1/0,i=e.x,r=e.x+e.width,s=e.x+e.width/2,d=e.y,f=e.y+e.height,h=e.y+e.height/2,_=[];for(let R of t)n.has(R.id)||_.push(R.currentRect);l&&_.push(...l);for(let R of _){let V=R.x,$=R.x+R.width,Z=R.x+R.width/2,re=R.y,J=R.y+R.height,_e=R.y+R.height/2;for(let oe of[i,r,s])for(let se of[V,$,Z]){let he=se-oe;Math.abs(he)<Nd&&Math.abs(he)<Math.abs(o)&&(o=he)}for(let oe of[d,f,h])for(let se of[re,J,_e]){let he=se-oe;Math.abs(he)<Nd&&Math.abs(he)<Math.abs(a)&&(a=he)}}let p=Math.abs(o)<Nd?o:0,w=Math.abs(a)<Nd?a:0,T=[],M=new Set,y=i+p,x=r+p,g=s+p,k=d+w,I=f+w,K=h+w;for(let R of _){let V=R.x,$=R.x+R.width,Z=R.x+R.width/2,re=R.y,J=R.y+R.height,_e=R.y+R.height/2;for(let oe of[V,Z,$])for(let se of[y,g,x])if(Math.abs(se-oe)<.5){let he=`x:${Math.round(oe)}`;M.has(he)||(M.add(he),T.push({axis:"x",pos:oe}))}for(let oe of[re,_e,J])for(let se of[k,K,I])if(Math.abs(se-oe)<.5){let he=`y:${Math.round(oe)}`;M.has(he)||(M.add(he),T.push({axis:"y",pos:oe}))}}return{dx:p,dy:w,guides:T}}var t8=new Set(["script","style","noscript","link","meta","br","hr"]);function D2(e){let t=e;for(;t&&t!==document.body&&t!==document.documentElement;){if(t.closest("[data-feedback-toolbar]"))return null;if(t8.has(t.tagName.toLowerCase())){t=t.parentElement;continue}let n=t.getBoundingClientRect();if(n.width>=R2&&n.height>=R2)return t;t=t.parentElement}return null}function n8({rearrangeState:e,onChange:t,isDarkMode:n,exiting:l,className:o,blankCanvas:a,extraSnapRects:i,onSelectionChange:r,deselectSignal:s,onDragMove:d,onDragEnd:f,clearing:h}){let{sections:_}=e,p=(0,Ce.useRef)(e);p.current=e;let[w,T]=(0,Ce.useState)(new Set);(0,Ce.useEffect)(()=>{h&&T(new Set)},[h]);let M=(0,Ce.useRef)(s);(0,Ce.useEffect)(()=>{s!==M.current&&(M.current=s,T(new Set))},[s]);let[y,x]=(0,Ce.useState)(null),[g,k]=(0,Ce.useState)(!1),I=(0,Ce.useRef)(!1),K=(0,Ce.useCallback)(N=>{let D=_.find(U=>U.id===N);D&&(I.current=!!D.note,x(N),k(!1))},[_]),R=(0,Ce.useCallback)(()=>{y&&(k(!0),ct(()=>{x(null),k(!1)},150))},[y]),V=(0,Ce.useCallback)(N=>{y&&(t({...e,sections:_.map(D=>D.id===y?{...D,note:N.trim()||void 0}:D)}),R())},[y,_,e,t,R]);(0,Ce.useEffect)(()=>{l&&y&&R()},[l]);let[$,Z]=(0,Ce.useState)(new Set),re=(0,Ce.useRef)(new Map),[J,_e]=(0,Ce.useState)(null),[oe,se]=(0,Ce.useState)(null),[he,$t]=(0,Ce.useState)([]),[je,nt]=(0,Ce.useState)(0),Ie=(0,Ce.useRef)(null),kt=(0,Ce.useRef)(new Set),fn=(0,Ce.useRef)(new Map),[Un,ze]=(0,Ce.useState)(new Map),[Tl,ho]=(0,Ce.useState)(new Map),Uo=(0,Ce.useRef)(new Set),Yo=(0,Ce.useRef)(new Map),mo=(0,Ce.useRef)(r);mo.current=r;let go=(0,Ce.useRef)(d);go.current=d;let yo=(0,Ce.useRef)(f);yo.current=f,(0,Ce.useEffect)(()=>{a&&T(new Set)},[a]);let[Ft,Nl]=(0,Ce.useState)(()=>!e.sections.some(N=>{let D=N.originalRect,U=N.currentRect;return Math.abs(D.x-U.x)>1||Math.abs(D.y-U.y)>1||Math.abs(D.width-U.width)>1||Math.abs(D.height-U.height)>1}));(0,Ce.useEffect)(()=>{if(!Ft){let N=ct(()=>Nl(!0),380);return()=>clearTimeout(N)}},[]);let Il=(0,Ce.useRef)(new Set);(0,Ce.useEffect)(()=>{Il.current=new Set(_.map(N=>N.selector))},[_]),(0,Ce.useEffect)(()=>{let N=()=>nt(window.scrollY);return N(),window.addEventListener("scroll",N,{passive:!0}),window.addEventListener("resize",N,{passive:!0}),()=>{window.removeEventListener("scroll",N),window.removeEventListener("resize",N)}},[]),(0,Ce.useEffect)(()=>{let N=D=>{if(Ie.current){_e(null);return}let U=document.elementFromPoint(D.clientX,D.clientY);if(!U){_e(null);return}if(U.closest("[data-feedback-toolbar]")){_e(null);return}if(U.closest("[data-design-placement]")){_e(null);return}if(U.closest("[data-annotation-popup]")){_e(null);return}let X=D2(U);if(!X){_e(null);return}for(let ee of Il.current)try{let G=document.querySelector(ee);if(G&&(G===X||X.contains(G))){_e(null);return}}catch{}let P=X.getBoundingClientRect();_e({x:P.x,y:P.y,w:P.width,h:P.height})};return document.addEventListener("mousemove",N,{passive:!0}),()=>document.removeEventListener("mousemove",N)},[_]),(0,Ce.useEffect)(()=>{let N=document.body.style.userSelect;return document.body.style.webkitUserSelect="none",document.body.style.userSelect="none",()=>{document.body.style.webkitUserSelect=N,document.body.style.userSelect=N}},[]),(0,Ce.useEffect)(()=>{let N=D=>{if(Ie.current||D.button!==0)return;let U=D.composedPath()[0]??D.target;if(!U||U.closest("[data-feedback-toolbar]")||U.closest("[data-design-placement]")||U.closest("[data-annotation-popup]"))return;let X=D2(U),P=!1;if(X)for(let G of Il.current)try{let ce=document.querySelector(G);if(ce&&(ce===X||X.contains(ce))){P=!0;break}}catch{}let ee=!!(D.shiftKey||D.metaKey||D.ctrlKey);if(X&&!P){D.preventDefault(),D.stopPropagation();let G=e8(X),ce=[..._,G],we=[...e.originalOrder,G.id];t({...e,sections:ce,originalOrder:we});let Le=new Set([G.id]);T(Le),mo.current?.(Le,ee),_e(null);let dt=D.clientX,gt=D.clientY,ot={x:G.currentRect.x,y:G.currentRect.y},Qe=G.originalRect,Ae=!1,Dt=0,Tt=0;Ie.current="move";let yt=at=>{let Ct=at.clientX-dt,bt=at.clientY-gt;if(!Ae&&(Math.abs(Ct)>2||Math.abs(bt)>2)&&(Ae=!0),!Ae)return;let ae={x:ot.x+Ct,y:ot.y+bt,width:G.currentRect.width,height:G.currentRect.height},Zn=A2(ae,ce,new Set([G.id]),i);$t(Zn.guides);let Yn=Ct+Zn.dx,kn=bt+Zn.dy;Dt=Yn,Tt=kn;let Xl=q().querySelector(`[data-rearrange-section="${G.id}"]`);Xl&&(Xl.style.transform=`translate(${Yn}px, ${kn}px)`),ze(new Map([[G.id,{x:ot.x+Yn,y:ot.y+kn,width:G.currentRect.width,height:G.currentRect.height}]])),go.current?.(Yn,kn)},He=()=>{window.removeEventListener("mousemove",yt),window.removeEventListener("mouseup",He),Ie.current=null,$t([]),ze(new Map);let at=q().querySelector(`[data-rearrange-section="${G.id}"]`);at&&(at.style.transform=""),Ae&&t({...e,sections:ce.map(Ct=>Ct.id===G.id?{...Ct,currentRect:{...Ct.currentRect,x:Math.max(0,ot.x+Dt),y:Math.max(0,ot.y+Tt)}}:Ct),originalOrder:we}),yo.current?.(Dt,Tt,Ae)};window.addEventListener("mousemove",yt),window.addEventListener("mouseup",He)}else if(P&&X){D.preventDefault();for(let G of _)try{let ce=document.querySelector(G.selector);if(ce&&ce===X){let we=new Set([G.id]);T(we),mo.current?.(we,ee);return}}catch{}ee||(T(new Set),mo.current?.(new Set,!1))}else ee||(T(new Set),mo.current?.(new Set,!1))};return document.addEventListener("mousedown",N,!0),()=>document.removeEventListener("mousedown",N,!0)},[_,e,t]),(0,Ce.useEffect)(()=>{let N=D=>{let U=D.composedPath()[0]||D.target;if(!(U.tagName==="INPUT"||U.tagName==="TEXTAREA"||U.isContentEditable)){if((D.key==="Backspace"||D.key==="Delete")&&w.size>0){D.preventDefault();let X=new Set(w);Z(P=>{let ee=new Set(P);for(let G of X)ee.add(G);return ee}),T(new Set),ct(()=>{let P=p.current;t({...P,sections:P.sections.filter(ee=>!X.has(ee.id)),originalOrder:P.originalOrder.filter(ee=>!X.has(ee))}),Z(ee=>{let G=new Set(ee);for(let ce of X)G.delete(ce);return G})},180);return}if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(D.key)&&w.size>0){D.preventDefault();let X=D.shiftKey?20:1,P=D.key==="ArrowLeft"?-X:D.key==="ArrowRight"?X:0,ee=D.key==="ArrowUp"?-X:D.key==="ArrowDown"?X:0;t({...e,sections:_.map(G=>w.has(G.id)?{...G,currentRect:{...G.currentRect,x:Math.max(0,G.currentRect.x+P),y:Math.max(0,G.currentRect.y+ee)}}:G)});return}D.key==="Escape"&&w.size>0&&T(new Set)}};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[w,_,e,t]);let Ca=(0,Ce.useCallback)((N,D)=>{if(N.button!==0)return;let U=N.target;if(U.closest(`.${B.handle}`)||U.closest(`.${B.deleteButton}`))return;N.preventDefault(),N.stopPropagation();let X;N.shiftKey||N.metaKey||N.ctrlKey?(X=new Set(w),X.has(D)?X.delete(D):X.add(D)):w.has(D)?X=new Set(w):X=new Set([D]),T(X),(X.size!==w.size||[...X].some(Ae=>!w.has(Ae)))&&mo.current?.(X,!!(N.shiftKey||N.metaKey||N.ctrlKey));let ee=N.clientX,G=N.clientY,ce=new Map;for(let Ae of _)X.has(Ae.id)&&ce.set(Ae.id,{x:Ae.currentRect.x,y:Ae.currentRect.y});Ie.current="move";let we=!1,Le=0,dt=0,gt=new Map;for(let Ae of _)if(X.has(Ae.id)){let Dt=q().querySelector(`[data-rearrange-section="${Ae.id}"]`);gt.set(Ae.id,{outlineEl:Dt,curW:Ae.currentRect.width,curH:Ae.currentRect.height})}let ot=Ae=>{let Dt=Ae.clientX-ee,Tt=Ae.clientY-G;if(Dt===0&&Tt===0)return;we=!0;let yt=1/0,He=1/0,at=-1/0,Ct=-1/0;for(let[kn,{curW:Xl,curH:bo}]of gt){let Rl=ce.get(kn);if(!Rl)continue;let dl=Rl.x+Dt,Dr=Rl.y+Tt;yt=Math.min(yt,dl),He=Math.min(He,Dr),at=Math.max(at,dl+Xl),Ct=Math.max(Ct,Dr+bo)}let bt=A2({x:yt,y:He,width:at-yt,height:Ct-He},_,X,i),ae=Dt+bt.dx,Zn=Tt+bt.dy;Le=ae,dt=Zn,$t(bt.guides);for(let[,{outlineEl:kn}]of gt)kn&&(kn.style.transform=`translate(${ae}px, ${Zn}px)`);let Yn=new Map;for(let[kn,{curW:Xl,curH:bo}]of gt){let Rl=ce.get(kn);if(Rl){let dl={x:Math.max(0,Rl.x+ae),y:Math.max(0,Rl.y+Zn),width:Xl,height:bo};Yn.set(kn,dl)}}ze(Yn),go.current?.(ae,Zn)},Qe=Ae=>{window.removeEventListener("mousemove",ot),window.removeEventListener("mouseup",Qe),Ie.current=null,$t([]),ze(new Map);for(let[,{outlineEl:Dt}]of gt)Dt&&(Dt.style.transform="");if(we){let Dt=Ae.clientX-ee,Tt=Ae.clientY-G;if(Math.abs(Dt)<5&&Math.abs(Tt)<5)t({...e,sections:_.map(yt=>{let He=ce.get(yt.id);return He?{...yt,currentRect:{...yt.currentRect,x:He.x,y:He.y}}:yt})});else{t({...e,sections:_.map(yt=>{let He=ce.get(yt.id);return He?{...yt,currentRect:{...yt.currentRect,x:Math.max(0,He.x+Le),y:Math.max(0,He.y+dt)}}:yt})}),yo.current?.(Le,dt,!0);return}}yo.current?.(0,0,!1)};window.addEventListener("mousemove",ot),window.addEventListener("mouseup",Qe)},[w,_,e,t]),ul=(0,Ce.useCallback)((N,D,U)=>{N.preventDefault(),N.stopPropagation();let X=_.find(Qe=>Qe.id===D);if(!X)return;T(new Set([D])),Ie.current="resize";let P=N.clientX,ee=N.clientY,G={...X.currentRect},ce=X.originalRect,we=G.width/G.height,Le={...G},dt=q().querySelector(`[data-rearrange-section="${D}"]`),gt=Qe=>{let Ae=Qe.clientX-P,Dt=Qe.clientY-ee,Tt=G.x,yt=G.y,He=G.width,at=G.height;if(U.includes("e")&&(He=Math.max(Td,G.width+Ae)),U.includes("w")&&(He=Math.max(Td,G.width-Ae),Tt=G.x+G.width-He),U.includes("s")&&(at=Math.max(Td,G.height+Dt)),U.includes("n")&&(at=Math.max(Td,G.height-Dt),yt=G.y+G.height-at),Qe.shiftKey)if(U.length===2){let bt=Math.abs(He-G.width),ae=Math.abs(at-G.height);bt>ae?at=He/we:He=at*we,U.includes("w")&&(Tt=G.x+G.width-He),U.includes("n")&&(yt=G.y+G.height-at)}else U==="e"||U==="w"?at=He/we:He=at*we,U==="w"&&(Tt=G.x+G.width-He),U==="n"&&(yt=G.y+G.height-at);Le={x:Tt,y:yt,width:He,height:at},dt&&(dt.style.left=`${Tt}px`,dt.style.top=`${yt-je}px`,dt.style.width=`${He}px`,dt.style.height=`${at}px`),se({x:Qe.clientX+12,y:Qe.clientY+12,text:`${Math.round(He)} \xD7 ${Math.round(at)}`}),ze(new Map([[D,Le]]))},ot=()=>{window.removeEventListener("mousemove",gt),window.removeEventListener("mouseup",ot),se(null),Ie.current=null,ze(new Map),t({...e,sections:_.map(Qe=>Qe.id===D?{...Qe,currentRect:Le}:Qe)})};window.addEventListener("mousemove",gt),window.addEventListener("mouseup",ot)},[_,e,t,je]),po=(0,Ce.useCallback)(N=>{Z(D=>{let U=new Set(D);return U.add(N),U}),T(D=>{let U=new Set(D);return U.delete(N),U}),ct(()=>{let D=p.current;t({...D,sections:D.sections.filter(U=>U.id!==N),originalOrder:D.originalOrder.filter(U=>U!==N)}),Z(U=>{let X=new Set(U);return X.delete(N),X})},180)},[t]),F=N=>{let D=N.originalRect,U=N.currentRect;return Math.abs(D.x-U.x)>1||Math.abs(D.y-U.y)>1||Math.abs(D.width-U.width)>1||Math.abs(D.height-U.height)>1},fe=N=>{let D=N.originalRect,U=N.currentRect;return Math.abs(D.x-U.x)>1||Math.abs(D.y-U.y)>1},Re=N=>{let D=N.originalRect,U=N.currentRect;return Math.abs(D.width-U.width)>1||Math.abs(D.height-U.height)>1};for(let N of _)fn.current.has(N.id)||(fe(N)?fn.current.set(N.id,"move"):Re(N)&&fn.current.set(N.id,"resize"));for(let N of fn.current.keys())_.some(D=>D.id===N)||fn.current.delete(N);let Me=_.filter(N=>{try{if($.has(N.id)||w.has(N.id))return!0;let D=document.querySelector(N.selector);if(!D)return!1;let U=D.getBoundingClientRect(),X=N.originalRect;return Math.abs(U.width-X.width)+Math.abs(U.height-X.height)<200}catch{return!1}}),xe=Me.filter(N=>F(N)),lt=Me.filter(N=>!F(N)),qe=new Set(xe.map(N=>N.id));for(let N of kt.current)qe.has(N)||kt.current.delete(N);let Je=[...qe].sort().join(",");for(let N of xe)Yo.current.set(N.id,{currentRect:N.currentRect,originalRect:N.originalRect,isFixed:N.isFixed});(0,Ce.useEffect)(()=>{let N=Uo.current;Uo.current=qe;let D=new Map;for(let U of N)if(!qe.has(U)){if(!_.some(P=>P.id===U))continue;let X=Yo.current.get(U);X&&(D.set(U,{orig:X.originalRect,target:X.currentRect,isFixed:X.isFixed}),Yo.current.delete(U))}if(D.size>0){ho(X=>{let P=new Map(X);for(let[ee,G]of D)P.set(ee,G);return P});let U=ct(()=>{ho(X=>{let P=new Map(X);for(let ee of D.keys())P.delete(ee);return P})},250);return()=>clearTimeout(U)}},[Je,_]);let Ze=(0,Ce.useRef)(null),q=()=>Ze.current?.getRootNode()??document;return(0,Ke.jsxs)(Ke.Fragment,{children:[(0,Ke.jsxs)("div",{ref:Ze,className:`${B.rearrangeOverlay} ${n?"":B.light} ${l?B.overlayExiting:""}${o?` ${o}`:""}`,"data-feedback-toolbar":!0,children:[J&&(0,Ke.jsx)("div",{className:B.hoverHighlight,style:{left:J.x,top:J.y,width:J.w,height:J.h}}),lt.map(N=>{let D=N.currentRect,U=N.isFixed?D.y:D.y-je,X=T2,P=w.has(N.id);return(0,Ke.jsxs)("div",{"data-rearrange-section":N.id,className:`${B.sectionOutline} ${P?B.selected:""} ${h||l||$.has(N.id)?B.exiting:""}`,style:{left:D.x,top:U,width:D.width,height:D.height,borderColor:X.border,backgroundColor:X.bg,...Ft?{}:{opacity:0,animation:"none",transition:"none"}},onMouseDown:ee=>Ca(ee,N.id),onDoubleClick:()=>K(N.id),children:[(0,Ke.jsx)("span",{className:B.sectionLabel,style:{backgroundColor:X.pill},children:N.label}),(0,Ke.jsx)("span",{className:`${B.sectionAnnotation} ${N.note?B.annotationVisible:""}`,children:(N.note&&re.current.set(N.id,N.note),N.note||re.current.get(N.id)||"")}),(0,Ke.jsxs)("span",{className:B.sectionDimensions,children:[Math.round(D.width)," \xD7 ",Math.round(D.height)]}),(0,Ke.jsx)("div",{className:B.deleteButton,onMouseDown:ee=>ee.stopPropagation(),onClick:()=>po(N.id),children:"\u2715"}),N2.map(ee=>(0,Ke.jsx)("div",{className:`${B.handle} ${B[`handle${ee.charAt(0).toUpperCase()}${ee.slice(1)}`]}`,onMouseDown:G=>ul(G,N.id,ee)},ee))]},N.id)}),xe.map(N=>{let D=N.currentRect,U=N.isFixed?D.y:D.y-je,X=w.has(N.id),P=fe(N),ee=Re(N);if(a&&!X)return null;let ce=!kt.current.has(N.id);return ce&&kt.current.add(N.id),(0,Ke.jsxs)("div",{"data-rearrange-section":N.id,className:`${B.ghostOutline} ${X?B.selected:""} ${h||l||$.has(N.id)?B.exiting:""}`,style:{left:D.x,top:U,width:D.width,height:D.height,...Ft?{}:{opacity:0,animation:"none",transition:"none"},...ce?{}:{animation:"none"}},onMouseDown:we=>Ca(we,N.id),onDoubleClick:()=>K(N.id),children:[(0,Ke.jsx)("span",{className:B.sectionLabel,style:{backgroundColor:T2.pill},children:N.label}),(0,Ke.jsx)("span",{className:`${B.sectionAnnotation} ${N.note?B.annotationVisible:""}`,children:(N.note&&re.current.set(N.id,N.note),N.note||re.current.get(N.id)||"")}),(0,Ke.jsxs)("span",{className:B.sectionDimensions,children:[Math.round(D.width)," \xD7 ",Math.round(D.height)]}),(0,Ke.jsx)("div",{className:B.deleteButton,onMouseDown:we=>we.stopPropagation(),onClick:()=>po(N.id),children:"\u2715"}),N2.map(we=>(0,Ke.jsx)("div",{className:`${B.handle} ${B[`handle${we.charAt(0).toUpperCase()}${we.slice(1)}`]}`,onMouseDown:Le=>ul(Le,N.id,we)},we)),(0,Ke.jsx)("span",{className:B.ghostBadge,children:(()=>{let we=fn.current.get(N.id);if(P&&ee){let[Le,dt]=we==="resize"?["Resize","Move"]:["Move","Resize"];return(0,Ke.jsxs)(Ke.Fragment,{children:["Suggested ",Le," ",(0,Ke.jsxs)("span",{className:B.ghostBadgeExtra,children:["& ",dt]})]})}return`Suggested ${ee?"Resize":"Move"}`})()})]},N.id)})]}),!a&&(()=>{let N=[];for(let D of xe){let U=Un.get(D.id);N.push({id:D.id,orig:D.originalRect,target:U||D.currentRect,isFixed:D.isFixed,isSelected:w.has(D.id),isExiting:$.has(D.id)})}for(let[D,U]of Un)if(!N.some(X=>X.id===D)){let X=_.find(P=>P.id===D);X&&N.push({id:D,orig:X.originalRect,target:U,isFixed:X.isFixed,isSelected:w.has(D)})}for(let[D,U]of Tl)N.some(X=>X.id===D)||N.push({id:D,orig:U.orig,target:U.target,isFixed:U.isFixed,isSelected:!1,isExiting:!0});return N.length===0?null:(0,Ke.jsxs)("svg",{className:`${B.connectorSvg} ${h||l?B.connectorExiting:""}`,children:[N.map(({id:D,orig:U,target:X,isFixed:P,isSelected:ee,isExiting:G})=>{let ce=U.x+U.width/2,we=(P?U.y:U.y-je)+U.height/2,Le=X.x+X.width/2,dt=(P?X.y:X.y-je)+X.height/2,gt=Le-ce,ot=dt-we,Qe=Math.sqrt(gt*gt+ot*ot);if(Qe<2)return null;let Ae=Math.min(1,Qe/40),Dt=Math.min(Qe*.3,60),Tt=Qe>0?-ot/Qe:0,yt=Qe>0?gt/Qe:0,He=(ce+Le)/2+Tt*Dt,at=(we+dt)/2+yt*Dt,Ct=Un.has(D),bt=Ct||ee?1:.4,ae=Ct||ee?1:.5;return(0,Ke.jsxs)("g",{className:G?B.connectorExiting:"",children:[(0,Ke.jsx)("path",{className:B.connectorLine,d:`M ${ce} ${we} Q ${He} ${at} ${Le} ${dt}`,fill:"none",stroke:"rgba(59, 130, 246, 0.45)",strokeWidth:"1.5",opacity:bt*Ae}),(0,Ke.jsx)("circle",{className:B.connectorDot,cx:ce,cy:we,r:4*Ae,fill:"rgba(59, 130, 246, 0.8)",stroke:"#fff",strokeWidth:"1.5",opacity:ae*Ae,filter:"url(#connDotShadow)"}),(0,Ke.jsx)("circle",{className:B.connectorDot,cx:Le,cy:dt,r:4*Ae,fill:"rgba(59, 130, 246, 0.8)",stroke:"#fff",strokeWidth:"1.5",opacity:ae*Ae,filter:"url(#connDotShadow)"})]},`conn-${D}`)}),(0,Ke.jsx)("defs",{children:(0,Ke.jsx)("filter",{id:"connDotShadow",x:"-50%",y:"-50%",width:"200%",height:"200%",children:(0,Ke.jsx)("feDropShadow",{dx:"0",dy:"0.5",stdDeviation:"1",floodOpacity:"0.15"})})})]})})(),y&&(()=>{let N=_.find(dt=>dt.id===y);if(!N)return null;let D=N.currentRect,U=N.isFixed?D.y:D.y-je,X=D.x+D.width/2,P=U-8,ee=U+D.height+8,G=P>200,ce=ee<window.innerHeight-100,we=Math.max(160,Math.min(window.innerWidth-160,X)),Le;return G?Le={left:we,bottom:window.innerHeight-P}:ce?Le={left:we,top:ee}:Le={left:we,top:Math.max(80,window.innerHeight/2-80)},(0,Ke.jsx)(Jh,{element:N.label,placeholder:"Add a note about this section",initialValue:N.note??"",submitLabel:I.current?"Save":"Set",onSubmit:V,onCancel:R,onDelete:I.current?()=>{V("")}:void 0,isExiting:g,lightMode:!n,style:Le})})(),oe&&(0,Ke.jsx)("div",{className:B.sizeIndicator,style:{left:oe.x,top:oe.y},"data-feedback-toolbar":!0,children:oe.text}),he.map((N,D)=>(0,Ke.jsx)("div",{className:B.guideLine,style:N.axis==="x"?{position:"fixed",left:N.pos,top:0,width:1,height:"100vh"}:{position:"fixed",left:0,top:N.pos-je,width:"100vw",height:1}},`${N.axis}-${N.pos}-${D}`))]})}var Ih=new Set(["script","style","noscript","link","meta","br","hr"]);function l8(){let e=document.querySelector("main")||document.body,t=[],n=Array.from(e.children),l=e!==document.body&&n.length<3?Array.from(document.body.children):n;for(let o of l){if(!(o instanceof HTMLElement)||Ih.has(o.tagName.toLowerCase())||o.hasAttribute("data-feedback-toolbar"))continue;let a=window.getComputedStyle(o);if(a.display==="none"||a.visibility==="hidden")continue;let i=o.getBoundingClientRect();if(!(i.height<10||i.width<10)){t.push({label:Ud(o),selector:hi(o),top:i.top,bottom:i.bottom,left:i.left,right:i.right,area:i.width*i.height});for(let r of Array.from(o.children)){if(!(r instanceof HTMLElement)||Ih.has(r.tagName.toLowerCase())||r.hasAttribute("data-feedback-toolbar"))continue;let s=window.getComputedStyle(r);if(s.display==="none"||s.visibility==="hidden")continue;let d=r.getBoundingClientRect();d.height<10||d.width<10||t.push({label:Ud(r),selector:hi(r),top:d.top,bottom:d.bottom,left:d.left,right:d.right,area:d.width*d.height})}}}return t}function o8(e){let t=window.scrollY;return e.map(({label:n,selector:l,rect:o})=>{let a=o.y-t;return{label:n,selector:l,top:a,bottom:a+o.height,left:o.x,right:o.x+o.width,area:o.width*o.height}})}function a8(e){let t=window.scrollY,n=e.y-t,l=e.x;return{top:n,bottom:n+e.height,left:l,right:l+e.width,area:e.width*e.height}}function Xh(e,t){let n=t?o8(t):l8(),l=a8(e),o=null,a=null,i=null,r=null,s=null;for(let w of n){if(Math.abs(w.left-l.left)<2&&Math.abs(w.top-l.top)<2&&Math.abs(w.right-w.left-e.width)<2&&Math.abs(w.bottom-w.top-e.height)<2)continue;w.left<=l.left+2&&w.right>=l.right-2&&w.top<=l.top+2&&w.bottom>=l.bottom-2&&w.area>l.area*1.5&&(!s||w.area<s._area)&&(s={label:w.label,selector:w.selector,_area:w.area});let T=l.right>w.left+5&&l.left<w.right-5,M=l.bottom>w.top+5&&l.top<w.bottom-5;if(T&&w.bottom<=l.top+5){let y=Math.round(l.top-w.bottom);(!o||y<o._dist)&&(o={label:w.label,selector:w.selector,gap:Math.max(0,y),_dist:y})}if(T&&w.top>=l.bottom-5){let y=Math.round(w.top-l.bottom);(!a||y<a._dist)&&(a={label:w.label,selector:w.selector,gap:Math.max(0,y),_dist:y})}if(M&&w.right<=l.left+5){let y=Math.round(l.left-w.right);(!i||y<i._dist)&&(i={label:w.label,selector:w.selector,gap:Math.max(0,y),_dist:y})}if(M&&w.left>=l.right-5){let y=Math.round(w.left-l.right);(!r||y<r._dist)&&(r={label:w.label,selector:w.selector,gap:Math.max(0,y),_dist:y})}}let d=window.innerWidth,f=window.innerHeight,h=r8(e,d),_=w=>w?{label:w.label,selector:w.selector,gap:w.gap}:null,p=i8(l,e,d,f,s?{label:s.label,selector:s.selector,_area:s._area}:null,n);return{above:_(o),below:_(a),left:_(i),right:_(r),alignment:h,containedIn:s?{label:s.label,selector:s.selector}:null,outOfBounds:p}}function i8(e,t,n,l,o,a){let i={},r=!1,s=[];if(e.left<-2&&s.push("left"),e.right>n+2&&s.push("right"),e.top<-2&&s.push("top"),e.bottom>l+2&&s.push("bottom"),s.length>0&&(i.viewport=s,r=!0),o){let d=a.find(f=>f.label===o.label&&f.selector===o.selector&&Math.abs(f.area-o._area)<10);if(d){let f=[];e.left<d.left-2&&f.push("left"),e.right>d.right+2&&f.push("right"),e.top<d.top-2&&f.push("top"),e.bottom>d.bottom+2&&f.push("bottom"),f.length>0&&(i.container={label:o.label,edges:f},r=!0)}}return r?i:null}function r8(e,t){if(e.width/t>.85)return"full-width";let l=e.x+e.width/2,o=t/2,a=l-o,i=t*.08;return Math.abs(a)<i?"center":a<0?"left":"right"}function pb(e){switch(e){case"full-width":return"full-width";case"center":return"centered";case"left":return"left-aligned";case"right":return"right-aligned"}}function bb(e,t={}){let n=[];e.above&&n.push(`Below \`${e.above.label}\`${e.above.gap>0?` (${e.above.gap}px gap)`:""}`),e.below&&n.push(`Above \`${e.below.label}\`${e.below.gap>0?` (${e.below.gap}px gap)`:""}`),t.includeLeftRight&&(e.left&&n.push(`Right of \`${e.left.label}\`${e.left.gap>0?` (${e.left.gap}px gap)`:""}`),e.right&&n.push(`Left of \`${e.right.label}\`${e.right.gap>0?` (${e.right.gap}px gap)`:""}`));let l=pb(e.alignment);return e.containedIn?n.push(`${l.charAt(0).toUpperCase()+l.slice(1)} in \`${e.containedIn.label}\``):n.push(`${l.charAt(0).toUpperCase()+l.slice(1)} in page`),t.includePixelRef&&t.pixelRef&&n.push(`Pixel ref: \`${t.pixelRef}\``),e.outOfBounds&&(e.outOfBounds.viewport&&n.push(`**Outside viewport** (${e.outOfBounds.viewport.join(", ")} edge${e.outOfBounds.viewport.length>1?"s":""})`),e.outOfBounds.container&&n.push(`**Outside \`${e.outOfBounds.container.label}\`** (${e.outOfBounds.container.edges.join(", ")} edge${e.outOfBounds.container.edges.length>1?"s":""})`)),n}function s8(e,t,n){let l=[];e.above&&l.push(`below \`${e.above.label}\``),e.below&&l.push(`above \`${e.below.label}\``),e.left&&l.push(`right of \`${e.left.label}\``),e.right&&l.push(`left of \`${e.right.label}\``),e.containedIn&&l.push(`inside \`${e.containedIn.label}\``),l.push(pb(e.alignment)),e.outOfBounds?.viewport&&l.push(`**outside viewport** (${e.outOfBounds.viewport.join(", ")})`),e.outOfBounds?.container&&l.push(`**outside \`${e.outOfBounds.container.label}\`** (${e.outOfBounds.container.edges.join(", ")})`);let o=n?`, ${Math.round(n.width)}\xD7${Math.round(n.height)}px`:"";return`at (${Math.round(t.x)}, ${Math.round(t.y)})${o}: ${l.join(", ")}`}var z2=15;function O2(e){if(e.length<2)return[];let t=[],n=new Set;for(let l=0;l<e.length;l++){if(n.has(l))continue;let o=[l];for(let a=l+1;a<e.length;a++)n.has(a)||Math.abs(e[l].rect.y-e[a].rect.y)<z2&&o.push(a);if(o.length>=2){let a=o.map(s=>e[s]);a.sort((s,d)=>s.rect.x-d.rect.x);let i=[];for(let s=0;s<a.length-1;s++)i.push(Math.round(a[s+1].rect.x-(a[s].rect.x+a[s].rect.width)));let r=Math.round(a.reduce((s,d)=>s+d.rect.y,0)/a.length);t.push({labels:a.map(s=>s.label),type:"row",sharedEdge:r,gaps:i,avgGap:i.length?Math.round(i.reduce((s,d)=>s+d,0)/i.length):0}),o.forEach(s=>n.add(s))}}for(let l=0;l<e.length;l++){if(n.has(l))continue;let o=[l];for(let a=l+1;a<e.length;a++)n.has(a)||Math.abs(e[l].rect.x-e[a].rect.x)<z2&&o.push(a);if(o.length>=2){let a=o.map(s=>e[s]);a.sort((s,d)=>s.rect.y-d.rect.y);let i=[];for(let s=0;s<a.length-1;s++)i.push(Math.round(a[s+1].rect.y-(a[s].rect.y+a[s].rect.height)));let r=Math.round(a.reduce((s,d)=>s+d.rect.x,0)/a.length);t.push({labels:a.map(s=>s.label),type:"column",sharedEdge:r,gaps:i,avgGap:i.length?Math.round(i.reduce((s,d)=>s+d,0)/i.length):0}),o.forEach(s=>n.add(s))}}return t}function c8(e){if(e.length<2)return[];let t=O2(e.map(i=>({label:i.label,rect:i.originalRect}))),n=O2(e.map(i=>({label:i.label,rect:i.currentRect}))),l=[],o=new Set;for(let i of t){let r=new Set(i.labels),s=null,d=0;for(let f of n){let h=f.labels.filter(_=>r.has(_)).length;h>=2&&h>d&&(s=f,d=h)}if(s){let f=s.labels.filter(_=>r.has(_)),h=f.join(", ");if(s.type!==i.type){let _=i.type==="row"?"y":"x",p=s.type==="row"?"y":"x";l.push(`**${h}**: ${i.type} (${_}\u2248${i.sharedEdge}, ${i.avgGap}px gaps) \u2192 ${s.type} (${p}\u2248${s.sharedEdge}, ${s.avgGap}px gaps)`)}else if(Math.abs(i.sharedEdge-s.sharedEdge)>20||Math.abs(i.avgGap-s.avgGap)>5){let _=i.type==="row"?"y":"x",p=Math.abs(i.sharedEdge-s.sharedEdge)>20?` ${_}: ${i.sharedEdge} \u2192 ${s.sharedEdge}`:"",w=Math.abs(i.avgGap-s.avgGap)>5?` gaps: ${i.avgGap}px \u2192 ${s.avgGap}px`:"";l.push(`**${h}**: ${i.type} shifted \u2014${p}${w}`)}f.forEach(_=>o.add(_))}else{let f=i.labels.join(", "),h=i.type==="row"?"y":"x";l.push(`**${f}**: ${i.type} (${h}\u2248${i.sharedEdge}) dissolved`),i.labels.forEach(_=>o.add(_))}}for(let i of n){if(i.labels.every(d=>o.has(d))||i.labels.filter(d=>!o.has(d)).length<2)continue;if(!t.some(d=>d.labels.filter(h=>i.labels.includes(h)).length>=2)){let d=i.type==="row"?"y":"x";l.push(`**${i.labels.join(", ")}**: new ${i.type} (${d}\u2248${i.sharedEdge}, ${i.avgGap}px gaps)`),i.labels.forEach(f=>o.add(f))}}let a=e.filter(i=>!o.has(i.label));if(a.length>=2){let i={};for(let r of a){let s=Math.round(r.currentRect.x/5)*5;(i[s]??(i[s]=[])).push(r.label)}for(let[r,s]of Object.entries(i))s.length>=2&&l.push(`**${s.join(", ")}**: shared left edge at x\u2248${r}`)}return l}function vb(e){if(typeof document>"u")return{viewport:e,contentArea:null};let t=[],n=new Set,l=r=>{n.has(r)||r instanceof HTMLElement&&(r.hasAttribute("data-feedback-toolbar")||Ih.has(r.tagName.toLowerCase())||(n.add(r),t.push(r)))},o=document.querySelector("main");o&&l(o);let a=document.querySelector("[role='main']");a&&l(a);for(let r of Array.from(document.body.children))if(l(r),r.children){for(let s of Array.from(r.children))if(l(s),s.children)for(let d of Array.from(s.children))l(d)}let i=null;for(let r of t){let s=r.getBoundingClientRect();if(s.height<50)continue;let d=getComputedStyle(r);if(d.maxWidth&&d.maxWidth!=="none"&&d.maxWidth!=="0px"){(!i||s.width<i.rect.width)&&(i={el:r,rect:s});continue}!i&&s.width<e.width-20&&s.width>100&&(i={el:r,rect:s})}if(i){let{el:r,rect:s}=i;return{viewport:e,contentArea:{width:Math.round(s.width),left:Math.round(s.left),right:Math.round(s.right),centerX:Math.round(s.left+s.width/2),selector:hi(r)}}}return{viewport:e,contentArea:null}}function u8(e){if(typeof document>"u")return null;let t=document.querySelector(e);if(!t?.parentElement)return null;let n=getComputedStyle(t.parentElement),l={parentDisplay:n.display,parentSelector:hi(t.parentElement)};return n.display.includes("flex")&&(l.flexDirection=n.flexDirection),n.display.includes("grid")&&n.gridTemplateColumns!=="none"&&(l.gridCols=n.gridTemplateColumns),n.gap&&n.gap!=="normal"&&n.gap!=="0px"&&(l.gap=n.gap),l}function xb(e,t){let n=t.contentArea,l=n?n.width:t.viewport.width,o=n?n.left:0,a=n?n.centerX:Math.round(t.viewport.width/2),i=Math.round(e.x-o),r=Math.round(o+l-(e.x+e.width)),s=(e.width/l*100).toFixed(1),d=e.x+e.width/2,f=Math.abs(d-a)<20,h=e.width/l>.95,_=[];return h?_.push("`width: 100%` of container"):_.push(`left \`${i}px\` in container, right \`${r}px\`, width \`${s}%\` (\`${Math.round(e.width)}px\`)`),f&&!h&&_.push("centered \u2014 `margin-inline: auto`"),_.join(" \u2014 ")}function wb(e){let{viewport:t,contentArea:n}=e,l=`### Reference Frame
`;if(l+=`- Viewport: \`${t.width}\xD7${t.height}px\`
`,n){let o=n;l+=`- Content area: \`${o.width}px\` wide, left edge at \`x=${o.left}\`, right at \`x=${o.right}\` (\`${o.selector}\`)
`,l+=`- Pixel \u2192 CSS translation:
`,l+=`  - **Horizontal position in container**: \`element.x - ${o.left}\` \u2192 use as \`margin-left\` or \`left\`
`,l+=`  - **Width as % of container**: \`element.width / ${o.width} \xD7 100\` \u2192 use as \`width: X%\`
`,l+="  - **Vertical gap between elements**: `nextElement.y - (prevElement.y + prevElement.height)` \u2192 use as `margin-top` or `gap`\n",l+=`  - **Centered**: if \`|element.centerX - ${o.centerX}| < 20px\` \u2192 use \`margin-inline: auto\`
`}else l+=`- No distinct content container \u2014 elements positioned relative to full viewport
`,l+=`- Pixel \u2192 CSS translation:
`,l+=`  - **Width as % of viewport**: \`element.width / ${t.width} \xD7 100\` \u2192 use as \`width: X%\`
`,l+=`  - **Centered**: if \`|(element.x + element.width/2) - ${Math.round(t.width/2)}| < 20px\` \u2192 use \`margin-inline: auto\`
`;return l+=`
`,l}function d8(e){let t=u8(e);if(!t)return null;let n=`\`${t.parentDisplay}\``;return t.flexDirection&&(n+=`, flex-direction: \`${t.flexDirection}\``),t.gridCols&&(n+=`, grid-template-columns: \`${t.gridCols}\``),t.gap&&(n+=`, gap: \`${t.gap}\``),`Parent: ${n} (\`${t.parentSelector}\`)`}function L2(e,t,n,l="standard"){if(e.length===0)return"";let o=[...e].sort((M,y)=>Math.abs(M.y-y.y)<20?M.x-y.x:M.y-y.y),a="";if(n?.blankCanvas?(a+=`## Wireframe: New Page

`,n.wireframePurpose&&(a+=`> **Purpose:** ${n.wireframePurpose}
>
`),a+=`> ${e.length} component${e.length!==1?"s":""} placed \u2014 this is a standalone wireframe, not related to the current page.
>
> This wireframe is a rough sketch for exploring ideas.

`):a+=`## Design Layout

> ${e.length} component${e.length!==1?"s":""} placed

`,l==="compact")return a+=`### Components
`,o.forEach((M,y)=>{let x=jl[M.type]?.label||M.type;a+=`${y+1}. **${x}** \u2014 \`${Math.round(M.width)}\xD7${Math.round(M.height)}px\` at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`,M.text&&(a+=`   - Note: "${M.text}"
`)}),a;let i=vb(t);a+=wb(i),a+=`### Components
`,o.forEach((M,y)=>{let x=jl[M.type]?.label||M.type,g={x:M.x,y:M.y,width:M.width,height:M.height};a+=`${y+1}. **${x}** \u2014 \`${Math.round(M.width)}\xD7${Math.round(M.height)}px\` at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`,M.text&&(a+=`   - Note: "${M.text}"
`);let k=Xh(g),K=bb(k,{includeLeftRight:l==="detailed"||l==="forensic"});for(let V of K)a+=`   - ${V}
`;let R=xb(g,i);R&&(a+=`   - CSS: ${R}
`)}),a+=`
### Layout Analysis
`;let r=[];for(let M of o){let y=r.find(x=>Math.abs(x.y-M.y)<30);y?y.items.push(M):r.push({y:M.y,items:[M]})}if(r.sort((M,y)=>M.y-y.y),r.forEach((M,y)=>{M.items.sort((g,k)=>g.x-k.x);let x=M.items.map(g=>jl[g.type]?.label||g.type);if(M.items.length===1){let k=M.items[0].width>t.width*.8;a+=`- Row ${y+1} (y\u2248${Math.round(M.y)}): ${x[0]}${k?" \u2014 full width":""}
`}else a+=`- Row ${y+1} (y\u2248${Math.round(M.y)}): ${x.join(" | ")} \u2014 ${M.items.length} items side by side
`}),l==="detailed"||l==="forensic"){a+=`
### Spacing & Gaps
`;for(let M=0;M<o.length-1;M++){let y=o[M],x=o[M+1],g=jl[y.type]?.label||y.type,k=jl[x.type]?.label||x.type,I=Math.round(x.y-(y.y+y.height)),K=Math.round(x.x-(y.x+y.width));Math.abs(y.y-x.y)<30?a+=`- ${g} \u2192 ${k}: \`${K}px\` horizontal gap
`:a+=`- ${g} \u2192 ${k}: \`${I}px\` vertical gap
`}if(l==="forensic"&&o.length>2){a+=`
### All Pairwise Gaps
`;for(let M=0;M<o.length;M++)for(let y=M+1;y<o.length;y++){let x=o[M],g=o[y],k=jl[x.type]?.label||x.type,I=jl[g.type]?.label||g.type,K=Math.round(g.y-(x.y+x.height)),R=Math.round(g.x-(x.x+x.width));a+=`- ${k} \u2194 ${I}: h=\`${R}px\` v=\`${K}px\`
`}}l==="forensic"&&(a+=`
### Z-Order (placement order)
`,e.forEach((M,y)=>{let x=jl[M.type]?.label||M.type;a+=`${y}. ${x} at \`(${Math.round(M.x)}, ${Math.round(M.y)})\`
`}))}a+=`
### Suggested Implementation
`;let s=o.some(M=>M.type==="navigation"),d=o.some(M=>M.type==="hero"),f=o.some(M=>M.type==="sidebar"),h=o.some(M=>M.type==="footer"),_=o.filter(M=>M.type==="card"),p=o.filter(M=>M.type==="form"),w=o.filter(M=>M.type==="table"),T=o.filter(M=>M.type==="modal");if(s&&(a+=`- Top navigation bar with logo + nav links + CTA
`),d&&(a+=`- Hero section with heading, subtext, and call-to-action
`),f&&(a+=`- Sidebar layout \u2014 use CSS Grid with sidebar + main content area
`),_.length>1?a+=`- ${_.length}-column card grid \u2014 use CSS Grid or Flexbox
`:_.length===1&&(a+=`- Card component with image + content area
`),p.length>0&&(a+=`- ${p.length} form${p.length>1?"s":""} \u2014 add proper labels, validation, and submit handling
`),w.length>0&&(a+=`- Data table \u2014 consider sortable columns and pagination
`),T.length>0&&(a+=`- Modal dialog \u2014 add overlay backdrop and focus trapping
`),h&&(a+=`- Multi-column footer with links
`),l==="detailed"||l==="forensic"){if(a+=`
### CSS Suggestions
`,f){let M=o.find(y=>y.type==="sidebar");a+=`- \`display: grid; grid-template-columns: ${Math.round(M.width)}px 1fr;\`
`}if(_.length>1){let M=Math.round(_[0].width);a+=`- \`display: grid; grid-template-columns: repeat(${_.length}, ${M}px); gap: 16px;\`
`}s&&(a+="- Navigation: `position: sticky; top: 0; z-index: 50;`\n")}return a}function B2(e,t="standard",n){let{sections:l}=e,o=[];for(let f of l){let h=f.originalRect,_=f.currentRect,p=Math.abs(h.x-_.x)>1||Math.abs(h.y-_.y)>1,w=Math.abs(h.width-_.width)>1||Math.abs(h.height-_.height)>1,T=!!f.note;if(!p&&!w&&!T){t==="forensic"&&o.push({section:f,posMoved:!1,sizeChanged:!1});continue}o.push({section:f,posMoved:p,sizeChanged:w})}if(o.length===0||t!=="forensic"&&o.every(f=>!f.posMoved&&!f.sizeChanged&&!f.section.note))return"";let a=`## Suggested Layout Changes

`,i=n?n.width:typeof window<"u"?window.innerWidth:0,r=n?n.height:typeof window<"u"?window.innerHeight:0,s=vb({width:i,height:r});t!=="compact"&&(a+=wb(s)),t==="forensic"&&(a+=`> Detected at: \`${new Date(e.detectedAt).toISOString()}\`
`,a+=`> Total sections: ${l.length}

`);let d=f=>l.map(h=>({label:h.label,selector:h.selector,rect:f==="original"?h.originalRect:h.currentRect}));a+=`**Changes:**
`;for(let{section:f,posMoved:h,sizeChanged:_}of o){let p=f.originalRect,w=f.currentRect;if(!h&&!_){f.note?(a+=`- **${f.label}** \u2014 note only
`,a+=`  - Note: "${f.note}"
`):a+=`- ${f.label} \u2014 unchanged at (${Math.round(w.x)}, ${Math.round(w.y)}) ${Math.round(w.width)}\xD7${Math.round(w.height)}px
`;continue}if(t==="compact"){h&&_?a+=`- Suggested: move **${f.label}** to (${Math.round(w.x)}, ${Math.round(w.y)}) ${Math.round(w.width)}\xD7${Math.round(w.height)}px
`:h?a+=`- Suggested: move **${f.label}** to (${Math.round(w.x)}, ${Math.round(w.y)})
`:a+=`- Suggested: resize **${f.label}** to ${Math.round(w.width)}\xD7${Math.round(w.height)}px
`,f.note&&(a+=`  - Note: "${f.note}"
`);continue}if(h&&_?a+=`- Suggested: move and resize **${f.label}**
`:h?a+=`- Suggested: move **${f.label}**
`:a+=`- Suggested: resize **${f.label}** from ${Math.round(p.width)}\xD7${Math.round(p.height)}px to ${Math.round(w.width)}\xD7${Math.round(w.height)}px
`,f.note&&(a+=`  - Note: "${f.note}"
`),h){let M=Xh(p,d("original")),y=Xh(w,d("current")),x=_?{width:p.width,height:p.height}:void 0;a+=`  - Currently ${s8(M,{x:p.x,y:p.y},x)}
`;let g=_?{width:w.width,height:w.height}:void 0,k=`at (${Math.round(w.x)}, ${Math.round(w.y)})`,I=g?`, ${Math.round(g.width)}\xD7${Math.round(g.height)}px`:"",R=bb(y,{includeLeftRight:t==="detailed"||t==="forensic"});if(R.length>0){a+=`  - Suggested position ${k}${I}: ${R[0]}
`;for(let $=1;$<R.length;$++)a+=`    ${R[$]}
`}else a+=`  - Suggested position ${k}${I}
`;let V=xb(w,s);V&&(a+=`  - CSS: ${V}
`)}let T=d8(f.selector);if(T&&(a+=`  - ${T}
`),a+=`  - Selector: \`${f.selector}\`
`,t==="detailed"||t==="forensic"){let M=f.className?`${f.tagName}.${f.className.split(" ")[0]}`:f.tagName;M!==f.selector&&(a+=`  - Element: \`${M}\`
`),f.role&&(a+=`  - Role: \`${f.role}\`
`),t==="forensic"&&f.textSnippet&&(a+=`  - Text: "${f.textSnippet}"
`)}t==="forensic"&&(a+=`  - Original rect: \`{ x: ${Math.round(p.x)}, y: ${Math.round(p.y)}, w: ${Math.round(p.width)}, h: ${Math.round(p.height)} }\`
`,a+=`  - Current rect: \`{ x: ${Math.round(w.x)}, y: ${Math.round(w.y)}, w: ${Math.round(w.width)}, h: ${Math.round(w.height)} }\`
`)}if(t!=="compact"){let f=o.filter(_=>_.posMoved).map(_=>({label:_.section.label,originalRect:_.section.originalRect,currentRect:_.section.currentRect})),h=c8(f);if(h.length>0){a+=`
### Layout Summary
`;for(let _ of h)a+=`- ${_}
`}}if(t!=="compact"&&l.length>1){a+=`
### All Sections (current positions)
`;let f=[...l].sort((h,_)=>Math.abs(h.currentRect.y-_.currentRect.y)<20?h.currentRect.x-_.currentRect.x:h.currentRect.y-_.currentRect.y);for(let h of f){let _=h.currentRect,p=Math.abs(_.x-h.originalRect.x)>1||Math.abs(_.y-h.originalRect.y)>1||Math.abs(_.width-h.originalRect.width)>1||Math.abs(_.height-h.originalRect.height)>1;a+=`- ${h.label}: \`${Math.round(_.width)}\xD7${Math.round(_.height)}px\` at \`(${Math.round(_.x)}, ${Math.round(_.y)})\`${p?" \u2190 suggested":""}
`}}return a}var qh="feedback-annotations-",Sb=7;function Ph(e){return`${qh}${e}`}function xa(e){if(typeof window>"u")return[];try{let t=localStorage.getItem(Ph(e));if(!t)return[];let n=JSON.parse(t),l=Date.now()-Sb*24*60*60*1e3;return n.filter(o=>!o.timestamp||o.timestamp>l)}catch{return[]}}function kb(e,t){if(!(typeof window>"u"))try{localStorage.setItem(Ph(e),JSON.stringify(t))}catch{}}function _8(){let e=new Map;if(typeof window>"u")return e;try{let t=Date.now()-Sb*24*60*60*1e3;for(let n=0;n<localStorage.length;n++){let l=localStorage.key(n);if(l?.startsWith(qh)){let o=l.slice(qh.length),a=localStorage.getItem(l);if(a){let r=JSON.parse(a).filter(s=>!s.timestamp||s.timestamp>t);r.length>0&&e.set(o,r)}}}}catch{}return e}function Th(e,t,n){let l=t.map(o=>({...o,_syncedTo:n}));kb(e,l)}var em="agentation-design-";function f8(e){if(typeof window>"u")return[];try{let t=localStorage.getItem(`${em}${e}`);return t?JSON.parse(t):[]}catch{return[]}}function h8(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${em}${e}`,JSON.stringify(t))}catch{}}function m8(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${em}${e}`)}catch{}}var tm="agentation-rearrange-";function g8(e){if(typeof window>"u")return null;try{let t=localStorage.getItem(`${tm}${e}`);return t?JSON.parse(t):null}catch{return null}}function y8(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${tm}${e}`,JSON.stringify(t))}catch{}}function p8(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${tm}${e}`)}catch{}}var nm="agentation-wireframe-";function b8(e){if(typeof window>"u")return null;try{let t=localStorage.getItem(`${nm}${e}`);return t?JSON.parse(t):null}catch{return null}}function H2(e,t){if(!(typeof window>"u"))try{localStorage.setItem(`${nm}${e}`,JSON.stringify(t))}catch{}}function Rd(e){if(!(typeof window>"u"))try{localStorage.removeItem(`${nm}${e}`)}catch{}}var Cb="agentation-session-";function lm(e){return`${Cb}${e}`}function v8(e){if(typeof window>"u")return null;try{return localStorage.getItem(lm(e))}catch{return null}}function Nh(e,t){if(!(typeof window>"u"))try{localStorage.setItem(lm(e),t)}catch{}}function x8(e){if(!(typeof window>"u"))try{localStorage.removeItem(lm(e))}catch{}}var Qh=`${Cb}toolbar-hidden`;function w8(){if(typeof window>"u")return!1;try{return sessionStorage.getItem(Qh)==="1"}catch{return!1}}function S8(e){if(!(typeof window>"u"))try{e?sessionStorage.setItem(Qh,"1"):sessionStorage.removeItem(Qh)}catch{}}async function Rh(e,t){let n=await fetch(`${e}/sessions`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:t})});if(!n.ok)throw new Error(`Failed to create session: ${n.status}`);return n.json()}async function $2(e,t){let n=await fetch(`${e}/sessions/${t}`);if(!n.ok)throw new Error(`Failed to get session: ${n.status}`);return n.json()}async function U2(e,t,n){!n.elementPath&&(n.element==="body"||n.element==="html")&&(n={...n,elementPath:n.element});let l=await fetch(`${e}/sessions/${t}/annotations`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!l.ok)throw new Error(`Failed to sync annotation: ${l.status}`);return l.json()}async function Ah(e,t,n){let l=await fetch(`${e}/annotations/${t}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!l.ok)throw new Error(`Failed to update annotation: ${l.status}`);return l.json()}async function Ad(e,t){let n=await fetch(`${e}/annotations/${t}`,{method:"DELETE"});if(!n.ok)throw new Error(`Failed to delete annotation: ${n.status}`)}var mt={FunctionComponent:0,ClassComponent:1,IndeterminateComponent:2,HostRoot:3,HostPortal:4,HostComponent:5,HostText:6,Fragment:7,Mode:8,ContextConsumer:9,ContextProvider:10,ForwardRef:11,Profiler:12,SuspenseComponent:13,MemoComponent:14,SimpleMemoComponent:15,LazyComponent:16,IncompleteClassComponent:17,DehydratedFragment:18,SuspenseListComponent:19,ScopeComponent:21,OffscreenComponent:22,LegacyHiddenComponent:23,CacheComponent:24,TracingMarkerComponent:25,HostHoistable:26,HostSingleton:27,IncompleteFunctionComponent:28,Throw:29,ViewTransitionComponent:30,ActivityComponent:31},Y2=new Set(["Component","PureComponent","Fragment","Suspense","Profiler","StrictMode","Routes","Route","Outlet","Root","ErrorBoundaryHandler","HotReload","Hot"]),j2=[/Boundary$/,/BoundaryHandler$/,/Provider$/,/Consumer$/,/^(Inner|Outer)/,/Router$/,/^Client(Page|Segment|Root)/,/^Segment(ViewNode|Node)$/,/^LayoutSegment/,/^Server(Root|Component|Render)/,/^RSC/,/Context$/,/^Hot(Reload)?$/,/^(Dev|React)(Overlay|Tools|Root)/,/Overlay$/,/Handler$/,/^With[A-Z]/,/Wrapper$/,/^Root$/],k8=[/Page$/,/View$/,/Screen$/,/Section$/,/Card$/,/List$/,/Item$/,/Form$/,/Modal$/,/Dialog$/,/Button$/,/Nav$/,/Header$/,/Footer$/,/Layout$/,/Panel$/,/Tab$/,/Menu$/];function C8(e){let t=e?.mode??"filtered",n=Y2;if(e?.skipExact){let l=e.skipExact instanceof Set?e.skipExact:new Set(e.skipExact);n=new Set([...Y2,...l])}return{maxComponents:e?.maxComponents??6,maxDepth:e?.maxDepth??30,mode:t,skipExact:n,skipPatterns:e?.skipPatterns?[...j2,...e.skipPatterns]:j2,userPatterns:e?.userPatterns??k8,filter:e?.filter}}function M8(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/([A-Z])([A-Z][a-z])/g,"$1-$2").toLowerCase()}function E8(e,t=10){let n=new Set,l=e,o=0;for(;l&&o<t;)l.className&&typeof l.className=="string"&&l.className.split(/\s+/).forEach(a=>{if(a.length>1){let i=a.replace(/[_][a-zA-Z0-9]{5,}.*$/,"").toLowerCase();i.length>1&&n.add(i)}}),l=l.parentElement,o++;return n}function T8(e,t){let n=M8(e);for(let l of t){if(l===n)return!0;let o=n.split("-").filter(i=>i.length>2),a=l.split("-").filter(i=>i.length>2);for(let i of o)for(let r of a)if(i===r||i.includes(r)||r.includes(i))return!0}return!1}function N8(e,t,n,l){if(n.filter)return n.filter(e,t);switch(n.mode){case"all":return!0;case"filtered":return!(n.skipExact.has(e)||n.skipPatterns.some(o=>o.test(e)));case"smart":return n.skipExact.has(e)||n.skipPatterns.some(o=>o.test(e))?!1:!!(l&&T8(e,l)||n.userPatterns.some(o=>o.test(e)));default:return!0}}var kr=null,R8=new WeakMap;function Dh(e){return Object.keys(e).some(t=>t.startsWith("__reactFiber$")||t.startsWith("__reactInternalInstance$")||t.startsWith("__reactProps$"))}function A8(){if(kr!==null)return kr;if(typeof document>"u")return!1;if(document.body&&Dh(document.body))return kr=!0,!0;let e=["#root","#app","#__next","[data-reactroot]"];for(let t of e){let n=document.querySelector(t);if(n&&Dh(n))return kr=!0,!0}if(document.body){for(let t of document.body.children)if(Dh(t))return kr=!0,!0}return kr=!1,!1}var Js={map:R8};function D8(e){return Object.keys(e).find(n=>n.startsWith("__reactFiber$")||n.startsWith("__reactInternalInstance$"))||null}function z8(e){let t=D8(e);return t?e[t]:null}function ui(e){return e?e.displayName?e.displayName:e.name?e.name:null:null}function O8(e){let{tag:t,type:n,elementType:l}=e;if(t===mt.HostComponent||t===mt.HostText||t===mt.HostHoistable||t===mt.HostSingleton||t===mt.Fragment||t===mt.Mode||t===mt.Profiler||t===mt.DehydratedFragment||t===mt.HostRoot||t===mt.HostPortal||t===mt.ScopeComponent||t===mt.OffscreenComponent||t===mt.LegacyHiddenComponent||t===mt.CacheComponent||t===mt.TracingMarkerComponent||t===mt.Throw||t===mt.ViewTransitionComponent||t===mt.ActivityComponent)return null;if(t===mt.ForwardRef){let o=l;if(o?.render){let a=ui(o.render);if(a)return a}return o?.displayName?o.displayName:ui(n)}if(t===mt.MemoComponent||t===mt.SimpleMemoComponent){let o=l;if(o?.type){let a=ui(o.type);if(a)return a}return o?.displayName?o.displayName:ui(n)}if(t===mt.ContextProvider){let o=n;return o?._context?.displayName?`${o._context.displayName}.Provider`:null}if(t===mt.ContextConsumer){let o=n;return o?.displayName?`${o.displayName}.Consumer`:null}if(t===mt.LazyComponent){let o=l;return o?._status===1&&o._result?ui(o._result):null}return t===mt.SuspenseComponent||t===mt.SuspenseListComponent?null:t===mt.IncompleteClassComponent||t===mt.IncompleteFunctionComponent||t===mt.FunctionComponent||t===mt.ClassComponent||t===mt.IndeterminateComponent?ui(n):null}function L8(e){return e.length<=2||e.length<=3&&e===e.toLowerCase()}function B8(e,t){let n=C8(t),l=n.mode==="all";if(l){let s=Js.map.get(e);if(s!==void 0)return s}if(!A8()){let s={path:null,components:[]};return l&&Js.map.set(e,s),s}let o=n.mode==="smart"?E8(e):void 0,a=[];try{let s=z8(e),d=0;for(;s&&d<n.maxDepth&&a.length<n.maxComponents;){let f=O8(s);f&&!L8(f)&&N8(f,d,n,o)&&a.push(f),s=s.return,d++}}catch{let s={path:null,components:[]};return l&&Js.map.set(e,s),s}if(a.length===0){let s={path:null,components:[]};return l&&Js.map.set(e,s),s}let r={path:a.slice().reverse().map(s=>`<${s}>`).join(" "),components:a};return l&&Js.map.set(e,r),r}var Ps={FunctionComponent:0,ClassComponent:1,IndeterminateComponent:2,HostRoot:3,HostPortal:4,HostComponent:5,HostText:6,Fragment:7,Mode:8,ContextConsumer:9,ContextProvider:10,ForwardRef:11,Profiler:12,SuspenseComponent:13,MemoComponent:14,SimpleMemoComponent:15,LazyComponent:16};function $8(e){if(!e||typeof e!="object")return null;let t=Object.keys(e),n=t.find(a=>a.startsWith("__reactFiber$"));if(n)return e[n]||null;let l=t.find(a=>a.startsWith("__reactInternalInstance$"));if(l)return e[l]||null;let o=t.find(a=>{if(!a.startsWith("__react"))return!1;let i=e[a];return i&&typeof i=="object"&&"_debugSource"in i});return o&&e[o]||null}function ic(e){if(!e.type||typeof e.type=="string")return null;if(typeof e.type=="object"||typeof e.type=="function"){let t=e.type;if(t.displayName)return t.displayName;if(t.name)return t.name}return null}function U8(e,t=50){let n=e,l=0;for(;n&&l<t;){if(n._debugSource)return{source:n._debugSource,componentName:ic(n)};if(n._debugOwner?._debugSource)return{source:n._debugOwner._debugSource,componentName:ic(n._debugOwner)};n=n.return,l++}return null}function Y8(e){let t=e,n=0,l=50;for(;t&&n<l;){let o=t,a=["_debugSource","__source","_source","debugSource"];for(let i of a){let r=o[i];if(r&&typeof r=="object"&&"fileName"in r)return{source:r,componentName:ic(t)}}if(t.memoizedProps){let i=t.memoizedProps;if(i.__source&&typeof i.__source=="object"){let r=i.__source;if(r.fileName&&r.lineNumber)return{source:{fileName:r.fileName,lineNumber:r.lineNumber,columnNumber:r.columnNumber},componentName:ic(t)}}}t=t.return,n++}return null}var Dd=new Map;function j8(e){let t=e.tag,n=e.type,l=e.elementType;if(typeof n=="string"||n==null||typeof n=="function"&&n.prototype?.isReactComponent)return null;if((t===Ps.FunctionComponent||t===Ps.IndeterminateComponent)&&typeof n=="function")return n;if(t===Ps.ForwardRef&&l){let o=l.render;if(typeof o=="function")return o}if((t===Ps.MemoComponent||t===Ps.SimpleMemoComponent)&&l){let o=l.type;if(typeof o=="function")return o}return typeof n=="function"?n:null}function I8(){let e=H8,t=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;if(t&&"H"in t)return{get:()=>t.H,set:l=>{t.H=l}};let n=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;if(n){let l=n.ReactCurrentDispatcher;if(l&&"current"in l)return{get:()=>l.current,set:o=>{l.current=o}}}return null}function X8(e,t){let n=e.split(`
`),l=[/source-location/,/\/dist\/index\./,/node_modules\//,/react-dom/,/react\.development/,/react\.production/,/chunk-[A-Z0-9]+/i,/\/_next\/static\/chunks\//,/\/\.vite\/deps\//,/\/_astro\//,/\/assets\/[^\s/]+[-.][\w-]{8,}\.m?js(?:[?:]|$)/,/react-stack-bottom-frame/,/react-reconciler/,/scheduler/,/<anonymous>/],o=/^\s*at\s+(?:.*?\s+\()?(.+?):(\d+):(\d+)\)?$/,a=/^[^@]*@(.+?):(\d+):(\d+)$/;for(let i of n){let r=i.trim();if(!r||l.some(d=>d.test(r)))continue;if(t){let d=t.replace(/^bound /,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(!new RegExp(`(?:at (?:Object\\.)?|^)${d}(?: \\(|@| \\[)`).test(r))continue}let s=o.exec(r)||a.exec(r);if(s)return{fileName:s[1],line:parseInt(s[2],10),column:parseInt(s[3],10)}}return null}function q8(e){let t=e;return t=t.replace(/[?#].*$/,""),t=t.replace(/^turbopack:\/\/\/\[project\]\//,""),t=t.replace(/^webpack-internal:\/\/\/\.\//,""),t=t.replace(/^webpack-internal:\/\/\//,""),t=t.replace(/^webpack:\/\/\/\.\//,""),t=t.replace(/^webpack:\/\/\//,""),t=t.replace(/^turbopack:\/\/\//,""),t=t.replace(/^https?:\/\/[^/]+\//,""),t=t.replace(/^file:\/\/\//,"/"),t=t.replace(/^\([^)]+\)\/\.\//,""),t=t.replace(/^\.\//,""),t}function Q8(e){let t=j8(e);if(!t)return null;if(Dd.has(t))return Dd.get(t);let n=I8();if(!n)return Dd.set(t,null),null;let l=n.get(),o=null;try{let a=new Proxy({},{get(){throw new Error("probe")}});n.set(a);try{t({})}catch(i){if(i instanceof Error&&i.message==="probe"&&i.stack){let r=X8(i.stack,t.name);r&&(o={fileName:q8(r.fileName),lineNumber:r.line,columnNumber:r.column,componentName:ic(e)||void 0})}}}finally{n.set(l)}return Dd.set(t,o),o}function G8(e,t=15){let n=e,l=0;for(;n&&l<t;){let o=Q8(n);if(o)return o;n=n.return,l++}return null}function Gh(e){let t=$8(e);if(!t)return{found:!1,reason:"no-fiber",isReactApp:!1,isProduction:!1};let n=U8(t);if(n||(n=Y8(t)),n?.source)return{found:!0,source:{fileName:n.source.fileName,lineNumber:n.source.lineNumber,columnNumber:n.source.columnNumber,componentName:n.componentName||void 0},isReactApp:!0,isProduction:!1};let l=G8(t);return l?{found:!0,source:l,isReactApp:!0,isProduction:!1}:{found:!1,reason:"no-debug-source",isReactApp:!0,isProduction:!1}}function V8(e,t="path"){let{fileName:n,lineNumber:l,columnNumber:o}=e,a=`${n}:${l}`;return o!==void 0&&(a+=`:${o}`),t==="vscode"?`vscode://file${n.startsWith("/")?"":"/"}${a}`:a}function W8(e,t=10){let n=e,l=0;for(;n&&l<t;){let o=Gh(n);if(o.found)return o;n=n.parentElement,l++}return Gh(e)}var ec=[{value:"compact",label:"Compact"},{value:"standard",label:"Standard"},{value:"detailed",label:"Detailed"},{value:"forensic",label:"Forensic"}];function Hd(e,t){let n=`## Page Feedback: ${e}
`,l=t?.replace(/[\r\n\t]+/g," ").trim();return l&&(n+=`**App:** ${l.replace(/[\\`*_\[\]<>]/g,"\\$&")}
`),n}function I2(e,t,n="standard",l={}){if(e.length===0)return"";let o=typeof window<"u"?`${window.innerWidth}\xD7${window.innerHeight}`:"unknown",a=Hd(t,l.appName);return n==="forensic"?(a+=`
**Environment:**
`,a+=`- Viewport: ${o}
`,typeof window<"u"&&(a+=`- URL: ${window.location.href}
`,a+=`- User Agent: ${navigator.userAgent}
`,a+=`- Timestamp: ${new Date().toISOString()}
`,a+=`- Device Pixel Ratio: ${window.devicePixelRatio}
`),a+=`
---
`):n!=="compact"&&(a+=`**Viewport:** ${o}
`),a+=`
`,e.forEach((i,r)=>{n==="compact"?(a+=`${r+1}. **${i.element}**${i.sourceFile?` (${i.sourceFile})`:""}: ${i.comment}`,i.selectedText&&(a+=` (re: "${i.selectedText.slice(0,30)}${i.selectedText.length>30?"...":""}")`),a+=`
`):n==="forensic"?(a+=`### ${r+1}. ${i.element}
`,i.isMultiSelect&&i.fullPath&&(a+=`*Forensic data shown for first element of selection*
`),i.fullPath&&(a+=`**Full DOM Path:** ${i.fullPath}
`),i.cssClasses&&(a+=`**CSS Classes:** ${i.cssClasses}
`),i.boundingBox&&(a+=`**Position:** x:${Math.round(i.boundingBox.x)}, y:${Math.round(i.boundingBox.y)} (${Math.round(i.boundingBox.width)}\xD7${Math.round(i.boundingBox.height)}px)
`),a+=`**Annotation at:** ${i.x.toFixed(1)}% from left, ${Math.round(i.y)}px from top
`,i.selectedText&&(a+=`**Selected text:** "${i.selectedText}"
`),i.nearbyText&&!i.selectedText&&(a+=`**Context:** ${i.nearbyText.slice(0,100)}
`),i.computedStyles&&(a+=`**Computed Styles:** ${i.computedStyles}
`),i.accessibility&&(a+=`**Accessibility:** ${i.accessibility}
`),i.nearbyElements&&(a+=`**Nearby Elements:** ${i.nearbyElements}
`),i.sourceFile&&(a+=`**Source:** ${i.sourceFile}
`),i.reactComponents&&(a+=`**React:** ${i.reactComponents}
`),a+=`**Feedback:** ${i.comment}

`):(a+=`### ${r+1}. ${i.element}
`,a+=`**Location:** ${i.elementPath}
`,i.sourceFile&&(a+=`**Source:** ${i.sourceFile}
`),i.reactComponents&&(a+=`**React:** ${i.reactComponents}
`),n==="detailed"&&(i.cssClasses&&(a+=`**Classes:** ${i.cssClasses}
`),i.boundingBox&&(a+=`**Position:** ${Math.round(i.boundingBox.x)}px, ${Math.round(i.boundingBox.y)}px (${Math.round(i.boundingBox.width)}\xD7${Math.round(i.boundingBox.height)}px)
`)),i.selectedText&&(a+=`**Selected text:** "${i.selectedText}"
`),n==="detailed"&&i.nearbyText&&!i.selectedText&&(a+=`**Context:** ${i.nearbyText.slice(0,100)}
`),a+=`**Feedback:** ${i.comment}

`)}),a.trim()}function X2(e,t,n="markdown"){return n==="markdown"?t:[...new Set(e.map(l=>n==="source"?l.sourceFile:n==="classes"?l.cssClasses:l.attributes?.[n.attribute]).filter(l=>typeof l=="string"&&l.length>0))].join(`
`)}async function F8(e){if(typeof window>"u")return!1;try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}return Z8(e)}function Z8(e){let t=document.createElement("textarea"),n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;let l=n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement?n:null,o=l&&l.selectionStart!==null?{start:l.selectionStart,end:l.selectionEnd,direction:l.selectionDirection}:null,a=document.getSelection(),i=a?Array.from({length:a.rangeCount},(r,s)=>a.getRangeAt(s).cloneRange()):[];try{return t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;left:-9999px;top:0;opacity:0;pointer-events:none;",document.body.appendChild(t),t.focus({preventScroll:!0}),t.select(),t.setSelectionRange(0,e.length),document.execCommand("copy")}catch{return!1}finally{if(t.remove(),n instanceof HTMLElement&&n.isConnected&&(n.focus({preventScroll:!0}),l&&o&&l.setSelectionRange(o.start,o.end,o.direction)),a){a.removeAllRanges();for(let r of i)a.addRange(r)}}}function q2(e){if(!e)return e;try{let t=new URL(e,"http://agentation.invalid");return t.pathname+t.search+t.hash}catch{return e}}function Q2(e,t,n=[]){let l=new Map,o=new Map(n.map(r=>[r.id,r])),a=!1;async function i(r,s){if(a||s.running||s.timer)return;let d=s.desired,f=t.get(r);if(!d&&!f){l.delete(r),t.delete(r);return}let h=d?JSON.stringify(d):void 0;if(!(d&&f&&s.synced===h)){s.running=!0;try{if(!d)await e.remove(f),t.delete(r),s.synced=void 0;else if(f)await e.update(f,d),s.synced=h;else{t.set(r,"");let _=await e.create(d);t.set(r,_.id),s.synced=h}s.retries=0,s.running=!1,!a&&l.get(r)===s&&i(r,s)}catch(_){if(s.running=!1,!a&&l.get(r)===s&&(console.warn("[Agentation] Failed to sync layout feedback:",_),t.get(r)&&s.retries<3)){let p=500*2**s.retries++;s.timer=ct(()=>{s.timer=void 0,i(r,s)},p)}}}}return{replace(r){let s=new Map(r.map(d=>[d.id,d]));for(let[d,f]of s){let h=l.get(d);if(!h){h={running:!1,retries:0},l.set(d,h);let _=[...o.values()].find(p=>p.kind===f.kind&&q2(p.url)===q2(f.url)&&(f.kind==="placement"?p.timestamp===f.timestamp&&p.element===f.element:p.element===f.element));_&&(t.set(d,_.id),o.delete(_.id))}JSON.stringify(h.desired)!==JSON.stringify(f)&&(h.retries=0,h.timer&&clearTimeout(h.timer),h.timer=void 0),h.desired=f}for(let[d,f]of l)s.has(d)||(f.desired=void 0),i(d,f)},forget(r){let s=l.get(r);s?.timer&&clearTimeout(s.timer),l.delete(r),t.delete(r)},dispose(){a=!0;for(let r of l.values())r.timer&&clearTimeout(r.timer)}}}function K8(e,t,n,l){let o=!1,a,i,r=1e3,s,d=p=>{!o&&(p?.status==="resolved"||p?.status==="dismissed")&&l(p)},f=async()=>{if(o||s||!n())return;let p=new AbortController;s=p;let w=ct(()=>p.abort(),5e3);try{let T=await fetch(`${e}/sessions/${t}`,{signal:p.signal});if(!T.ok)return;let M=await T.json();!o&&!p.signal.aborted&&Array.isArray(M.annotations)&&M.annotations.forEach(d)}catch{}finally{clearTimeout(w),s===p&&(s=void 0)}},h=()=>{if(o)return;let p=new EventSource(`${e}/sessions/${t}/events`),w=()=>{r=1e3,f()},T=y=>{try{d(JSON.parse(y.data).payload)}catch{}},M=()=>{p.readyState!==EventSource.CLOSED||o||i!==void 0||(a?.(),i=ct(()=>{i=void 0,h()},r),r=Math.min(r*2,1e4))};p.addEventListener("open",w),p.addEventListener("annotation.updated",T),p.addEventListener("error",M),a=()=>{p.removeEventListener("open",w),p.removeEventListener("annotation.updated",T),p.removeEventListener("error",M),p.close()}};h();let _=P2(()=>{f()},1e4);return()=>{o=!0,a?.(),i!==void 0&&clearTimeout(i),clearInterval(_),s?.abort()}}var J8=`.styles-module__surface___7qnpJ {
  padding: 0;
  width: var(--preview-width, 200px);
  max-width: calc(100vw - 24px);
  overflow: auto;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  border-radius: 12px;
  z-index: inherit;
  will-change: auto;
  transform: translateX(-50%);
  transition: left 200ms cubic-bezier(0.2, 0.8, 0.2, 1), top 200ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), width 200ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 100ms ease-out, visibility 0s 200ms;
}
.styles-module__surface___7qnpJ[data-positioning] {
  transition: none;
}
.styles-module__surface___7qnpJ[data-direct-entry] *, .styles-module__surface___7qnpJ[data-direct-entry] *::before, .styles-module__surface___7qnpJ[data-direct-entry] *::after {
  transition: none !important;
}
.styles-module__surface___7qnpJ[data-state=preview], .styles-module__surface___7qnpJ[data-state=edit] {
  opacity: 1;
  visibility: visible;
  transition-delay: 0s;
}
.styles-module__surface___7qnpJ[data-state=edit], .styles-module__surface___7qnpJ[data-annotation-popup][data-state=hidden] {
  width: 280px;
  border-radius: 16px;
}
.styles-module__surface___7qnpJ[data-state=edit] {
  pointer-events: auto;
}
.styles-module__surface___7qnpJ[data-state=preview] {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__surface___7qnpJ[data-state=preview] {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__surface___7qnpJ {
    transition: opacity 100ms ease-out, visibility 0s 100ms;
  }
}`,P8={surface:"styles-module__surface___7qnpJ"},e7=(0,Fn.forwardRef)(function({annotation:t,editing:n,exiting:l,restorePreview:o,editorProps:a,lightMode:i,scrollY:r,onExited:s},d){let f=(0,Fn.useRef)({annotation:t,editorProps:a}),h=t??f.current.annotation,_=t?a:f.current.editorProps,p=(0,Fn.useRef)(null),w=(0,Fn.useRef)(null),T=(0,Fn.useRef)(),M=(0,Fn.useRef)(r),y=n&&!l?"edit":t&&(!n||o)?"preview":"hidden",x=y==="preview"||!n;return(0,Fn.useLayoutEffect)(()=>{t&&(f.current={annotation:t,editorProps:a})},[t,a]),(0,Fn.useLayoutEffect)(()=>{let g=p.current;if(!g||!h)return;let k=y==="edit"&&(T.current!==h.id||g.dataset.state==="hidden"&&getComputedStyle(g).opacity==="0");k&&(g.dataset.directEntry="true");let I=()=>{let V=h.x/100*window.innerWidth,$=h.isFixed?h.y:h.y-r,Z=y==="preview"||!n,re=parseFloat(g.style.getPropertyValue("--preview-width"))||200,J=Math.min(re,window.innerWidth-24),_e=Math.max(12,Math.min(window.innerWidth-J-12,V-J/2)),oe=Z?J:Math.min(280,window.innerWidth-24),se=Math.min(Z?12:20,(window.innerWidth-oe)/2),he=$>window.innerHeight-(Z?101:290);g.style.left=`${Math.max(se,Math.min(window.innerWidth-oe-se,_e))}px`,g.style.right="auto",g.style.top=`${Math.max(12,Math.min(window.innerHeight-12,$+(he?-21:21)))}px`,g.style.bottom="auto",g.style.transform=he?"translateY(-100%)":"translateY(0)",g.style.maxHeight=`${Math.max(100,he?$-33:window.innerHeight-$-33)}px`},K=T.current!==h.id||M.current!==r||g.dataset.state==="hidden";K&&(g.dataset.positioning="true"),I(),(K||k)&&g.getBoundingClientRect(),delete g.dataset.positioning,delete g.dataset.directEntry,g.dataset.state=y,g.inert=y!=="edit",T.current=h.id,M.current=r;let R=()=>{g.dataset.positioning="true",I(),g.getBoundingClientRect(),delete g.dataset.positioning};return window.addEventListener("resize",R),()=>window.removeEventListener("resize",R)},[h?.id,h?.x,h?.y,h?.isFixed,y,n,r,h?.comment]),(0,Fn.useLayoutEffect)(()=>{n&&!l&&w.current?.focus()},[n,l,h?.id]),Zh(p,l,s),(0,Fn.useImperativeHandle)(d,()=>({shake(){p.current?.animate?.([{translate:"0px"},{translate:"-3px"},{translate:"3px"},{translate:"-2px"},{translate:"2px"},{translate:"0px"}],{duration:250}),w.current?.focus()}}),[]),!h||!_?null:(0,Vh.jsx)("div",{ref:p,className:`${$e.popup} ${P8.surface} ${i?$e.light:""}`,"data-feedback-toolbar":!0,"data-annotation-card":!0,"data-annotation-popup":n?"":void 0,"data-state":"hidden","aria-hidden":y==="hidden",onClick:g=>g.stopPropagation(),onKeyDownCapture:g=>{g.key!=="Escape"||g.nativeEvent.isComposing||!n||(g.preventDefault(),g.stopPropagation(),_.onCancel())},children:(0,Vh.jsx)(db,{ref:w,..._,variant:"card",preview:x,resetOnPreview:!n,disabled:!n||l},h.id)})}),t7=`@keyframes styles-module__markerIn___x4G8D {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
@keyframes styles-module__markerOut___6VhQN {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
}
@keyframes styles-module__renumberRoll___akV9B {
  0% {
    transform: translateX(-40%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.styles-module__marker___9CKF7 {
  padding: 0;
  border: 0;
  box-sizing: border-box;
  font-family: inherit;
  line-height: 1;
  text-align: center;
  appearance: none;
  position: absolute;
  width: 22px;
  height: 22px;
  background: var(--agentation-color-blue);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 600;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  -webkit-user-select: none;
  user-select: none;
  will-change: transform, opacity;
  contain: layout style;
  z-index: 1;
}
.styles-module__marker___9CKF7 > * {
  pointer-events: none;
}
.styles-module__marker___9CKF7:focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 3px;
}
.styles-module__marker___9CKF7:hover, .styles-module__marker___9CKF7:focus-visible, .styles-module__marker___9CKF7.styles-module__previewVisible___imMag {
  z-index: 2;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq) {
  transition: background-color 0.15s ease, transform 0.1s ease, z-index 0s 0.1s;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):focus-visible, .styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq).styles-module__previewVisible___imMag {
  transition-delay: 0s;
}
.styles-module__marker___9CKF7.styles-module__enter___8kI3q {
  animation: styles-module__markerIn___x4G8D 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.styles-module__marker___9CKF7.styles-module__confirm___BtMvq {
  animation: styles-module__markerConfirm___RT4Sk 220ms ease-out both;
}
.styles-module__marker___9CKF7.styles-module__exit___KBdR3 {
  animation: styles-module__markerOut___6VhQN 0.2s ease-out both;
  pointer-events: none;
}
.styles-module__marker___9CKF7.styles-module__clearing___8rM7K {
  animation: styles-module__markerOut___6VhQN 0.15s ease-out both;
  pointer-events: none;
}
.styles-module__marker___9CKF7:not(.styles-module__enter___8kI3q):not(.styles-module__exit___KBdR3):not(.styles-module__clearing___8rM7K):not(.styles-module__confirm___BtMvq):hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.styles-module__marker___9CKF7.styles-module__pending___BiY-U {
  background-color: var(--agentation-color-blue);
  cursor: default;
}
.styles-module__marker___9CKF7.styles-module__pending___BiY-U.styles-module__exit___KBdR3 {
  animation-duration: 150ms;
}
.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC {
  background-color: var(--agentation-color-green);
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.75rem;
}
.styles-module__marker___9CKF7.styles-module__multiSelect___CPfTC.styles-module__pending___BiY-U {
  background-color: var(--agentation-color-green);
}
.styles-module__marker___9CKF7.styles-module__hovered___-mg2N {
  background-color: var(--agentation-color-red);
}

.styles-module__renumber___16lvD {
  display: block;
  animation: styles-module__renumberRoll___akV9B 0.2s ease-out;
}

@keyframes styles-module__markerConfirm___RT4Sk {
  0% {
    transform: translate(-50%, -50%) scale(1);
  }
  25% {
    transform: translate(-50%, -50%) scale(0.94);
  }
  65% {
    transform: translate(-50%, -50%) scale(1.06);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
  }
}
.styles-module__number___1JFu9 {
  display: block;
}

.styles-module__numberGlyph___qchdk {
  display: block;
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
  transition: opacity 140ms ease-out, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), filter 140ms ease-out;
}

.styles-module__actionGlyph___AFRt0 {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: translateY(2px) scale(0.8) rotate(-12deg);
  filter: blur(1px);
  transition: opacity 120ms ease-out, transform 160ms cubic-bezier(0.22, 1, 0.36, 1), filter 120ms ease-out;
}

.styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk {
  opacity: 0;
  transform: translateY(-2px) scale(0.8);
  filter: blur(1px);
}
.styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {
  opacity: 1;
  transform: translateY(0) scale(1) rotate(0);
  filter: blur(0);
}

.styles-module__plus___xslMP {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
  filter: blur(1px);
  transition: opacity 100ms ease-out, transform 140ms ease-out, filter 100ms ease-out;
  pointer-events: none;
}

.styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk {
  opacity: 0;
  transform: translateY(5px);
  filter: blur(2px);
}
.styles-module__pending___BiY-U .styles-module__plus___xslMP {
  opacity: 1;
  transform: rotate(0) scale(1);
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .styles-module__marker___9CKF7.styles-module__enter___8kI3q, .styles-module__marker___9CKF7.styles-module__exit___KBdR3, .styles-module__marker___9CKF7.styles-module__clearing___8rM7K, .styles-module__marker___9CKF7.styles-module__confirm___BtMvq {
    animation-duration: 1ms;
    animation-delay: 0ms !important;
  }
  .styles-module__numberGlyph___qchdk, .styles-module__actionGlyph___AFRt0, .styles-module__plus___xslMP {
    transition: opacity 100ms ease-out;
    transform: none;
    filter: none;
  }
  .styles-module__pending___BiY-U .styles-module__numberGlyph___qchdk, .styles-module__pending___BiY-U .styles-module__plus___xslMP,
  .styles-module__actionVisible___Kb--l .styles-module__numberGlyph___qchdk, .styles-module__actionVisible___Kb--l .styles-module__actionGlyph___AFRt0 {
    transform: none;
    filter: none;
  }
}`,wn={marker:"styles-module__marker___9CKF7",previewVisible:"styles-module__previewVisible___imMag",enter:"styles-module__enter___8kI3q",exit:"styles-module__exit___KBdR3",clearing:"styles-module__clearing___8rM7K",confirm:"styles-module__confirm___BtMvq",markerIn:"styles-module__markerIn___x4G8D",markerConfirm:"styles-module__markerConfirm___RT4Sk",markerOut:"styles-module__markerOut___6VhQN",pending:"styles-module__pending___BiY-U",multiSelect:"styles-module__multiSelect___CPfTC",hovered:"styles-module__hovered___-mg2N",renumber:"styles-module__renumber___16lvD",renumberRoll:"styles-module__renumberRoll___akV9B",number:"styles-module__number___1JFu9",numberGlyph:"styles-module__numberGlyph___qchdk",actionGlyph:"styles-module__actionGlyph___AFRt0",actionVisible:"styles-module__actionVisible___Kb--l",plus:"styles-module__plus___xslMP"},G2=(0,El.memo)(function({annotation:t,pending:n=!1,globalIndex:l,layerIndex:o,layerSize:a,isExiting:i,isClearing:r,isAnimated:s,isNew:d,isHovered:f,isRemoving:h,onRemoveComplete:_,isEditingAny:p,renumberFrom:w,markerClickBehavior:T,onHoverEnter:M,onEnterComplete:y,onHoverLeave:x,onClick:g,onContextMenu:k}){let[I,K]=(0,El.useState)(s),R=(0,El.useRef)(n),[V,$]=(0,El.useState)(!1),Z=R.current&&!n&&I&&!V;(0,El.useLayoutEffect)(()=>{i&&K(!1)},[i]);let re=(0,El.useRef)(null),J=(0,El.useRef)({action:!1,delete:!1}),_e=f&&!p,oe=_e&&T==="delete";(0,El.useLayoutEffect)(()=>{h||(J.current={action:_e,delete:oe})},[h,_e,oe]);let se=h?J.current.action:_e,he=h?J.current.delete:oe;Zh(re,h,()=>_(t.id));let $t=t.isMultiSelect,je=$t?"var(--agentation-color-green)":"var(--agentation-color-accent)",nt=r?wn.clearing:i||h?wn.exit:Z?wn.confirm:!s&&!I?wn.enter:"",Ie=r?`${Math.min(o*20,120)}ms`:h||n||Z?"0ms":i?`${(a-1-o)*20}ms`:`${d?0:o*20}ms`;return(0,_o.jsxs)("button",{ref:re,type:"button","aria-label":n?"Pending annotation":`${T==="delete"?"Delete":"Edit"} annotation ${l+1}: ${t.element}`,disabled:n||i||h||r,tabIndex:n||p?-1:0,className:`${wn.marker} ${n?wn.pending:""} ${$t?wn.multiSelect:""} ${nt} ${!n&&se?wn.actionVisible:""} ${he?wn.hovered:""} ${f&&!p&&!h?wn.previewVisible:""}`,"data-annotation-marker":n?void 0:"","data-annotation-pending":n?"":void 0,style:{left:`${t.x}%`,top:t.y,backgroundColor:he?void 0:je,animationDelay:Ie},onAnimationEnd:kt=>{kt.target===kt.currentTarget&&(nt===wn.enter||nt===wn.confirm)&&(K(!0),n||$(!0),n||y(t.id))},onMouseOver:()=>{n||M(t)},onMouseOut:kt=>{let fn=kt.relatedTarget;(!(fn instanceof Node)||!kt.currentTarget.contains(fn))&&x(t.id)},onFocus:kt=>{!n&&kt.currentTarget.matches(":focus-visible")&&M(t)},onBlur:()=>x(t.id),onClick:kt=>{kt.stopPropagation(),!n&&!i&&!h&&g(t,kt.currentTarget)},onContextMenu:k?kt=>{T==="delete"&&(kt.preventDefault(),kt.stopPropagation(),!n&&!i&&!h&&k(t,kt.currentTarget))}:void 0,children:[(0,_o.jsx)("span",{className:`${wn.number} ${w!==null&&l>=w?wn.renumber:""}`,"aria-hidden":"true",children:(0,_o.jsx)("span",{className:wn.numberGlyph,children:l+1})},l),(0,_o.jsx)("span",{className:wn.actionGlyph,"aria-hidden":"true",children:T==="delete"?(0,_o.jsx)(b3,{size:$t?18:16}):(0,_o.jsx)(w3,{size:16})}),R.current&&(0,_o.jsx)("span",{className:wn.plus,"aria-hidden":"true",children:(0,_o.jsx)(d3,{size:12})})]})}),n7=`.styles-module__switchContainer___Ka-AB {
  display: flex;
  align-items: center;
  position: relative;
  padding: 2px;
  width: 24px;
  height: 16px;
  border-radius: 8px;
  background-color: #cdcdcd;
  transition: background-color 0.15s, opacity 0.15s;
}
[data-agentation-theme=dark] .styles-module__switchContainer___Ka-AB {
  background-color: #484848;
}
.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:checked) {
  background-color: var(--agentation-color-blue);
}
.styles-module__switchContainer___Ka-AB:has(.styles-module__switchInput___kYDSD:disabled) {
  opacity: 0.3;
}

.styles-module__switchInput___kYDSD {
  position: absolute;
  z-index: 1;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  cursor: pointer;
}
.styles-module__switchInput___kYDSD:disabled {
  cursor: not-allowed;
}

.styles-module__switchThumb___4sCPH {
  border-radius: 50%;
  width: 12px;
  height: 12px;
  background-color: #fff;
  transition: transform 0.15s;
}
.styles-module__switchContainer___Ka-AB[data-checked] .styles-module__switchThumb___4sCPH {
  transform: translateX(8px);
}`,zh={switchContainer:"styles-module__switchContainer___Ka-AB",switchInput:"styles-module__switchInput___kYDSD",switchThumb:"styles-module__switchThumb___4sCPH"},Oh=({className:e="",checked:t,onChange:n,...l})=>(0,rc.jsxs)("div",{className:`${zh.switchContainer} ${e}`,"data-checked":t?"":void 0,children:[(0,rc.jsx)("input",{className:zh.switchInput,checked:t,onChange:n,type:"checkbox",...l}),(0,rc.jsx)("div",{className:zh.switchThumb})]}),l7=`.styles-module__checkboxContainer___joqZk {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  border: 1px solid rgba(26, 26, 26, 0.2);
  border-radius: 4px;
  width: 14px;
  height: 14px;
  background-color: #fff;
  transition: background-color 0.2s ease;
}
[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk {
  border-color: rgba(255, 255, 255, 0.2);
  background-color: #252525;
}
.styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {
  background-color: #1a1a1a;
}
[data-agentation-theme=dark] .styles-module__checkboxContainer___joqZk:has(.styles-module__checkboxInput___ECzzO:checked) {
  background-color: #fff;
}

.styles-module__checkboxInput___ECzzO {
  position: absolute;
  z-index: 1;
  inset: -1px;
  border-radius: inherit;
  opacity: 0;
  cursor: pointer;
}

.styles-module__checkboxCheck___fUXpr {
  color: #fafafa;
}
[data-agentation-theme=dark] .styles-module__checkboxCheck___fUXpr {
  color: #1a1a1a;
}

.styles-module__checkboxCheckPath___cDyh8 {
  stroke-dasharray: 9.29px;
  stroke-dashoffset: 9.29px;
  color: #fafafa;
  transition: stroke-dashoffset 0.1s ease;
}
[data-agentation-theme=dark] .styles-module__checkboxCheckPath___cDyh8 {
  color: #1a1a1a;
}
.styles-module__checkboxContainer___joqZk[data-checked] .styles-module__checkboxCheckPath___cDyh8 {
  transition-duration: 0.2s;
  stroke-dashoffset: 0;
}`,zd={checkboxContainer:"styles-module__checkboxContainer___joqZk",checkboxInput:"styles-module__checkboxInput___ECzzO",checkboxCheck:"styles-module__checkboxCheck___fUXpr",checkboxCheckPath:"styles-module__checkboxCheckPath___cDyh8"},o7=({className:e="",checked:t,onChange:n,...l})=>(0,Mr.jsxs)("div",{className:`${zd.checkboxContainer} ${e}`,"data-checked":t?"":void 0,children:[(0,Mr.jsx)("input",{className:zd.checkboxInput,type:"checkbox",checked:t,onChange:n,...l}),(0,Mr.jsx)("svg",{className:zd.checkboxCheck,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",children:(0,Mr.jsx)("path",{className:zd.checkboxCheckPath,d:"M3.94 7L6.13 9.19L10.5 4.81",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]}),a7=`.styles-module__container___w8eAF {
  display: flex;
  align-items: center;
  height: 24px;
}

.styles-module__label___J5mxE {
  padding-inline: 8px 2px;
  line-height: 20px;
  font-size: 13px;
  letter-spacing: -0.15px;
  color: rgba(26, 26, 26, 0.5);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
}
[data-agentation-theme=dark] .styles-module__label___J5mxE {
  color: rgba(255, 255, 255, 0.5);
}`,V2={container:"styles-module__container___w8eAF",label:"styles-module__label___J5mxE"},W2=({className:e="",label:t,tooltip:n,checked:l,onChange:o,...a})=>{let i=(0,Mb.useId)();return(0,Er.jsxs)("div",{className:`${V2.container} ${e}`,...a,children:[(0,Er.jsx)(o7,{id:i,onChange:o,checked:l}),(0,Er.jsx)("label",{className:V2.label,htmlFor:i,children:t}),n&&(0,Er.jsx)(di,{content:n})]})},i7=`@keyframes styles-module__cycleTextIn___VBNTi {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes styles-module__scaleIn___QpQ8E {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__mcpPulse___5Q3Jj {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-green) 0%, transparent);
  }
}
@keyframes styles-module__mcpPulseError___VHxhx {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 50%, transparent);
  }
  70% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--agentation-color-red) 0%, transparent);
  }
}
@keyframes styles-module__themeIconIn___qUWMV {
  0% {
    opacity: 0;
    transform: scale(0.8) rotate(-30deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
.styles-module__settingsPanel___qNkn- :where(button, a, input, select, textarea):focus-visible {
  outline: 2px solid var(--agentation-color-accent);
  outline-offset: 2px;
}
.styles-module__settingsPanel___qNkn- {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  z-index: 1;
  overflow: hidden;
  background: #1c1c1c;
  border-radius: 16px;
  padding: 12px 0;
  width: 253px;
  max-width: calc(100vw - 20px);
  cursor: default;
  opacity: 1;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}
.styles-module__settingsPanel___qNkn-::before, .styles-module__settingsPanel___qNkn-::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 16px;
  z-index: 2;
  pointer-events: none;
}
.styles-module__settingsPanel___qNkn-::before {
  left: 0;
  background: linear-gradient(to right, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___qNkn-::after {
  right: 0;
  background: linear-gradient(to left, #1c1c1c 0%, transparent 100%);
}
.styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP,
.styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM,
.styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9,
.styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4,
.styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ,
.styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3,
.styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY,
.styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8,
.styles-module__settingsPanel___qNkn- .styles-module__sliderLabel___6K5v1,
.styles-module__settingsPanel___qNkn- .styles-module__slider___v5z-c,
.styles-module__settingsPanel___qNkn- .styles-module__themeToggle___3imlT {
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__settingsPanel___qNkn- {
  opacity: 0;
  transform: translateY(var(--panel-offset-y, 4px)) scale(0.98);
  transform-origin: var(--panel-origin, bottom right);
  filter: blur(2px);
  pointer-events: none;
  visibility: hidden;
  transition: opacity 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94), filter 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.styles-module__settingsPanel___qNkn-[data-panel-present=true] {
  visibility: visible;
}
.styles-module__settingsPanel___qNkn-[data-panel-open=true] {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0);
  pointer-events: auto;
  transition-duration: 160ms;
}
@media (prefers-reduced-motion: reduce) {
  .styles-module__settingsPanel___qNkn- {
    transition: none;
    transform: none;
    filter: none;
  }
}
.styles-module__settingsPanel___qNkn-.styles-module__below___Vpv-k {
  --panel-offset-y: -4px;
  --panel-origin: top right;
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- {
  background: #1a1a1a;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {
  color: rgba(255, 255, 255, 0.6);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH- {
  color: rgba(255, 255, 255, 0.85);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-:hover {
  background: rgba(255, 255, 255, 0.1);
}
[data-agentation-theme=dark] .styles-module__settingsPanel___qNkn- .styles-module__settingsOption___JoyH-.styles-module__selected___k1-Vq {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.styles-module__settingsPanelContainer___5it-H {
  overflow: visible;
  position: relative;
  display: flex;
  padding: 0 16px;
}

.styles-module__settingsPage___BMn-3 {
  min-width: 100%;
  flex-basis: 0;
  flex-shrink: 0;
  transition: transform 0.2s ease, opacity 0.2s ease;
  transition-delay: 0s;
  opacity: 1;
}

.styles-module__settingsPage___BMn-3.styles-module__slideLeft___qUvW4 {
  transform: translateX(-24px);
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___N7By0 {
  position: absolute;
  top: 0;
  left: 24px;
  width: 100%;
  height: 100%;
  padding: 0 16px 4px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, opacity 0.2s ease;
  opacity: 0;
  pointer-events: none;
}

.styles-module__automationsPage___N7By0.styles-module__slideIn___uXDSu {
  transform: translateX(-24px);
  opacity: 1;
  pointer-events: auto;
}

.styles-module__settingsHeader___Fn1DP {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 24px;
}

.styles-module__settingsBrand___OoKlM {
  display: flex;
  align-items: center;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: -0.0094em;
  color: #bbb;
  text-decoration: none;
}

.styles-module__settingsVersion___rXmL9 {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  margin-left: 6px;
  letter-spacing: -0.0094em;
}

.styles-module__themeToggle___3imlT {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: auto;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  transition: background-color 0.15s ease, color 0.15s ease;
  cursor: pointer;
}
.styles-module__themeToggle___3imlT:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}
[data-agentation-theme=light] .styles-module__themeToggle___3imlT {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__themeToggle___3imlT:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.7);
}

.styles-module__themeIconWrapper___pyaYa {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 20px;
  height: 20px;
}

.styles-module__themeIcon___w7lAm {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: styles-module__themeIconIn___qUWMV 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.styles-module__settingsSectionGrow___eZTRw {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.styles-module__settingsRow___y-tDE {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}
.styles-module__settingsRow___y-tDE.styles-module__settingsRowMarginTop___uLpGb {
  margin-top: 8px;
}

.styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {
  color: rgba(255, 255, 255, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsRowDisabled___ydl3Q .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.2);
}

.styles-module__settingsLabel___VCVOQ {
  display: flex;
  align-items: center;
  column-gap: 2px;
  line-height: 20px;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: -0.15px;
  color: rgba(255, 255, 255, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__cycleButton___XMBx3 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  letter-spacing: -0.0094em;
}
[data-agentation-theme=light] .styles-module__cycleButton___XMBx3 {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__cycleButton___XMBx3:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.styles-module__cycleButtonText___mbbnD {
  display: inline-block;
  animation: styles-module__cycleTextIn___VBNTi 0.2s ease-out;
}

.styles-module__cycleDots___ehp6i {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.styles-module__cycleDot___zgSXY {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.667);
  transition: background-color 0.25s ease-out, transform 0.25s ease-out;
}
.styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: #fff;
  transform: scale(1);
}
[data-agentation-theme=light] .styles-module__cycleDot___zgSXY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: rgba(0, 0, 0, 0.7);
}

.styles-module__colorOptions___pbxZx {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 6px;
  height: 26px;
}

.styles-module__colorOption___Co955 {
  padding: 0;
  position: relative;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  background-color: #fff;
  cursor: pointer;
}
[data-agentation-theme=dark] .styles-module__colorOption___Co955 {
  background-color: #1a1a1a;
}
.styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background-color: var(--swatch);
  transition: opacity 0.2s, transform 0.2s;
}
@supports (color: color(display-p3 0 0 0)) {
  .styles-module__colorOption___Co955::before, .styles-module__colorOption___Co955::after {
    --color: var(--swatch-p3);
  }
}
.styles-module__colorOption___Co955::after {
  z-index: -1;
  transform: scale(1.2);
  opacity: 0;
}
.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::before {
  transform: scale(0.8);
}
.styles-module__colorOption___Co955.styles-module__selected___k1-Vq::after {
  opacity: 1;
}

.styles-module__settingsNavLink___uYIwM {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  font-family: inherit;
  line-height: 20px;
  font-size: 13px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.15s ease;
  cursor: pointer;
}
.styles-module__settingsNavLink___uYIwM:hover {
  color: rgba(255, 255, 255, 0.9);
}
.styles-module__settingsNavLink___uYIwM svg {
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s ease;
}
.styles-module__settingsNavLink___uYIwM:hover svg {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover {
  color: rgba(0, 0, 0, 0.8);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM svg {
  color: rgba(0, 0, 0, 0.25);
}
[data-agentation-theme=light] .styles-module__settingsNavLink___uYIwM:hover svg {
  color: rgba(0, 0, 0, 0.8);
}

.styles-module__settingsNavLinkRight___XBUzC {
  display: flex;
  align-items: center;
  gap: 6px;
}

.styles-module__settingsBackButton___fflll {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  border: none;
  background: transparent;
  font-family: inherit;
  line-height: 20px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.15px;
  color: #fff;
  cursor: pointer;
  transition: transform 0.12s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___fflll svg {
  opacity: 0.4;
  flex-shrink: 0;
  transition: opacity 0.15s ease, transform 0.18s cubic-bezier(0.32, 0.72, 0, 1);
}
.styles-module__settingsBackButton___fflll:hover svg {
  opacity: 1;
}
[data-agentation-theme=light] .styles-module__settingsBackButton___fflll {
  color: rgba(0, 0, 0, 0.85);
  border-bottom-color: rgba(0, 0, 0, 0.08);
}

.styles-module__automationHeader___Avra9 {
  display: flex;
  align-items: center;
  gap: 0.125rem;
  font-size: 0.8125rem;
  font-weight: 400;
  color: #fff;
}
[data-agentation-theme=light] .styles-module__automationHeader___Avra9 {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__automationDescription___vFTmJ {
  font-size: 0.6875rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.5);
  margin-top: 2px;
  line-height: 14px;
}
[data-agentation-theme=light] .styles-module__automationDescription___vFTmJ {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__learnMoreLink___cG7OI {
  color: rgba(255, 255, 255, 0.8);
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-decoration-color: rgba(255, 255, 255, 0.2);
  text-underline-offset: 2px;
  transition: color 0.15s ease;
}
.styles-module__learnMoreLink___cG7OI:hover {
  color: #fff;
}
[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI {
  color: rgba(0, 0, 0, 0.6);
  text-decoration-color: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__learnMoreLink___cG7OI:hover {
  color: rgba(0, 0, 0, 0.85);
}

.styles-module__autoSendContainer___VpkXk {
  display: flex;
  align-items: center;
}

.styles-module__autoSendLabel___ngNdC {
  padding-inline-end: 8px;
  font-size: 11px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  transition: color 0.15s, opacity 0.15s;
  cursor: pointer;
}
.styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {
  color: #66b8ff;
  color: color(display-p3 0.4 0.72 1);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__autoSendLabel___ngNdC.styles-module__active___dpAhM {
  color: var(--agentation-color-blue);
}
.styles-module__autoSendLabel___ngNdC.styles-module__disabled___9AZYS {
  opacity: 0.3;
  cursor: not-allowed;
}

.styles-module__mcpStatusDot___8AMxP {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__connecting___QEO1r {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___5Q3Jj 1.5s infinite;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__connected___WyFkx {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;
}
.styles-module__mcpStatusDot___8AMxP.styles-module__disconnected___mvmvQ {
  background-color: var(--agentation-color-red);
  animation: styles-module__mcpPulseError___VHxhx 2s infinite;
}

.styles-module__mcpNavIndicator___auBHI {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.styles-module__mcpNavIndicator___auBHI.styles-module__connected___WyFkx {
  background-color: var(--agentation-color-green);
  animation: styles-module__mcpPulse___5Q3Jj 2.5s ease-in-out infinite;
}
.styles-module__mcpNavIndicator___auBHI.styles-module__connecting___QEO1r {
  background-color: var(--agentation-color-yellow);
  animation: styles-module__mcpPulse___5Q3Jj 1.5s ease-in-out infinite;
}

.styles-module__webhookUrlInput___WDDDC {
  display: block;
  width: 100%;
  flex: 1;
  min-height: 60px;
  box-sizing: border-box;
  margin-top: 11px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.03);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 400;
  color: #fff;
  outline: none;
  resize: none;
  user-select: text;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
.styles-module__webhookUrlInput___WDDDC::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.styles-module__webhookUrlInput___WDDDC:focus {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.08);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC {
  border-color: rgba(0, 0, 0, 0.1);
  background: rgba(0, 0, 0, 0.03);
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC::placeholder {
  color: rgba(0, 0, 0, 0.3);
}
[data-agentation-theme=light] .styles-module__webhookUrlInput___WDDDC:focus {
  border-color: rgba(0, 0, 0, 0.25);
  background: rgba(0, 0, 0, 0.05);
}

[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::before {
  background: linear-gradient(to right, #fff 0%, transparent 100%);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn-::after {
  background: linear-gradient(to left, #fff 0%, transparent 100%);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsHeader___Fn1DP {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsBrand___OoKlM {
  color: #333;
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsVersion___rXmL9 {
  color: rgba(0, 0, 0, 0.4);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsSection___n5V-4 {
  border-top-color: rgba(0, 0, 0, 0.08);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__settingsLabel___VCVOQ {
  color: rgba(0, 0, 0, 0.5);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleButton___XMBx3 {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY {
  background: rgba(0, 0, 0, 0.2);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__cycleDot___zgSXY.styles-module__active___dpAhM {
  background: rgba(0, 0, 0, 0.7);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8 {
  color: rgba(0, 0, 0, 0.85);
}
[data-agentation-theme=light] .styles-module__settingsPanel___qNkn- .styles-module__dropdownButton___mKHe8:hover {
  background: rgba(0, 0, 0, 0.05);
}

.styles-module__checkboxField___ZrSqv:not(:first-child) {
  margin-top: 8px;
}

.styles-module__divider___h6Yux {
  margin-block: 8px;
  width: 100%;
  height: 1px;
  background-color: rgba(26, 26, 26, 0.07);
}
[data-agentation-theme=dark] .styles-module__divider___h6Yux {
  background-color: rgba(255, 255, 255, 0.07);
}`,ie={settingsPanel:"styles-module__settingsPanel___qNkn-",settingsHeader:"styles-module__settingsHeader___Fn1DP",settingsBrand:"styles-module__settingsBrand___OoKlM",settingsVersion:"styles-module__settingsVersion___rXmL9",settingsSection:"styles-module__settingsSection___n5V-4",settingsLabel:"styles-module__settingsLabel___VCVOQ",cycleButton:"styles-module__cycleButton___XMBx3",cycleDot:"styles-module__cycleDot___zgSXY",dropdownButton:"styles-module__dropdownButton___mKHe8",sliderLabel:"styles-module__sliderLabel___6K5v1",slider:"styles-module__slider___v5z-c",themeToggle:"styles-module__themeToggle___3imlT",below:"styles-module__below___Vpv-k",settingsOption:"styles-module__settingsOption___JoyH-",selected:"styles-module__selected___k1-Vq",settingsPanelContainer:"styles-module__settingsPanelContainer___5it-H",settingsPage:"styles-module__settingsPage___BMn-3",slideLeft:"styles-module__slideLeft___qUvW4",automationsPage:"styles-module__automationsPage___N7By0",slideIn:"styles-module__slideIn___uXDSu",themeIconWrapper:"styles-module__themeIconWrapper___pyaYa",themeIcon:"styles-module__themeIcon___w7lAm",themeIconIn:"styles-module__themeIconIn___qUWMV",settingsSectionGrow:"styles-module__settingsSectionGrow___eZTRw",settingsRow:"styles-module__settingsRow___y-tDE",settingsRowMarginTop:"styles-module__settingsRowMarginTop___uLpGb",settingsRowDisabled:"styles-module__settingsRowDisabled___ydl3Q",cycleButtonText:"styles-module__cycleButtonText___mbbnD",cycleTextIn:"styles-module__cycleTextIn___VBNTi",cycleDots:"styles-module__cycleDots___ehp6i",active:"styles-module__active___dpAhM",colorOptions:"styles-module__colorOptions___pbxZx",colorOption:"styles-module__colorOption___Co955",settingsNavLink:"styles-module__settingsNavLink___uYIwM",settingsNavLinkRight:"styles-module__settingsNavLinkRight___XBUzC",settingsBackButton:"styles-module__settingsBackButton___fflll",automationHeader:"styles-module__automationHeader___Avra9",automationDescription:"styles-module__automationDescription___vFTmJ",learnMoreLink:"styles-module__learnMoreLink___cG7OI",autoSendContainer:"styles-module__autoSendContainer___VpkXk",autoSendLabel:"styles-module__autoSendLabel___ngNdC",disabled:"styles-module__disabled___9AZYS",mcpStatusDot:"styles-module__mcpStatusDot___8AMxP",connecting:"styles-module__connecting___QEO1r",mcpPulse:"styles-module__mcpPulse___5Q3Jj",connected:"styles-module__connected___WyFkx",disconnected:"styles-module__disconnected___mvmvQ",mcpPulseError:"styles-module__mcpPulseError___VHxhx",mcpNavIndicator:"styles-module__mcpNavIndicator___auBHI",webhookUrlInput:"styles-module__webhookUrlInput___WDDDC",checkboxField:"styles-module__checkboxField___ZrSqv",divider:"styles-module__divider___h6Yux",scaleIn:"styles-module__scaleIn___QpQ8E"},r7=(0,Sa.memo)(function({settings:t,onSettingsChange:n,isDarkMode:l,onToggleTheme:o,isDevMode:a,connectionStatus:i,endpoint:r,onExited:s,isOpen:d,toolbarNearBottom:f,settingsPage:h,onSettingsPageChange:_,onHideToolbar:p}){let{ref:w}=hb(d,{keepMounted:!0,onExited:s}),T=(0,Sa.useRef)(null),M=(0,Sa.useRef)(null),y=(0,Sa.useRef)(!1);(0,Sa.useLayoutEffect)(()=>{!d||!y.current||(y.current=!1,(h==="automations"?M:T).current?.focus())},[d,h]);let x=l?"Switch to light mode":"Switch to dark mode";return(0,le.jsx)("div",{className:`${ie.settingsPanel} ${f?ie.below:""}`,style:f?{bottom:"auto",top:"calc(100% + 0.5rem)"}:void 0,"data-agentation-settings-panel":!0,ref:g=>{w.current=g,g?.toggleAttribute("inert",!d)},role:"group","aria-label":"Feedback settings","aria-hidden":!d,children:(0,le.jsxs)("div",{className:ie.settingsPanelContainer,children:[(0,le.jsxs)("div",{className:`${ie.settingsPage} ${h==="automations"?ie.slideLeft:""}`,ref:g=>{g?.toggleAttribute("inert",h!=="main")},"aria-hidden":h!=="main",children:[(0,le.jsxs)("div",{className:ie.settingsHeader,children:[(0,le.jsx)("a",{className:ie.settingsBrand,href:"https://agentation.com",target:"_blank",rel:"noopener noreferrer","aria-label":"Agentation",children:"Agentation"}),(0,le.jsxs)("p",{className:ie.settingsVersion,children:["v","3.1.2"]}),(0,le.jsx)("button",{className:ie.themeToggle,onClick:o,title:x,"aria-label":x,children:(0,le.jsx)("span",{className:ie.themeIconWrapper,children:(0,le.jsx)("span",{className:ie.themeIcon,children:l?(0,le.jsx)(v3,{size:20}):(0,le.jsx)(x3,{size:20})},l?"sun":"moon")})})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("div",{className:ie.settingsSection,children:[(0,le.jsxs)("div",{className:ie.settingsRow,children:[(0,le.jsxs)("div",{className:ie.settingsLabel,children:["Output Detail",(0,le.jsx)(di,{content:"Controls how much detail is included in the copied output"})]}),(0,le.jsxs)("button",{className:ie.cycleButton,onClick:()=>{let k=(ec.findIndex(I=>I.value===t.outputDetail)+1)%ec.length;n({outputDetail:ec[k].value})},children:[(0,le.jsx)("span",{className:ie.cycleButtonText,children:ec.find(g=>g.value===t.outputDetail)?.label},t.outputDetail),(0,le.jsx)("span",{className:ie.cycleDots,children:ec.map(g=>(0,le.jsx)("span",{className:`${ie.cycleDot} ${t.outputDetail===g.value?ie.active:""}`},g.value))})]})]}),(0,le.jsxs)("div",{className:`${ie.settingsRow} ${ie.settingsRowMarginTop} ${a?"":ie.settingsRowDisabled}`,children:[(0,le.jsxs)("div",{className:ie.settingsLabel,children:["React Components",(0,le.jsx)(di,{content:a?"Include React component names in annotations":"Disabled \u2014 production builds minify component names, making detection unreliable. Use in development mode."})]}),(0,le.jsx)(Oh,{"aria-label":"React Components",checked:a&&t.reactEnabled,onChange:g=>n({reactEnabled:g.target.checked}),disabled:!a})]}),(0,le.jsxs)("div",{className:`${ie.settingsRow} ${ie.settingsRowMarginTop}`,children:[(0,le.jsxs)("div",{className:ie.settingsLabel,children:["Hide Until Restart",(0,le.jsx)(di,{content:"Hides the toolbar until you open a new tab"})]}),(0,le.jsx)(Oh,{"aria-label":"Hide Until Restart",checked:!1,onChange:g=>{g.target.checked&&p()}})]})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("div",{className:ie.settingsSection,children:[(0,le.jsx)("div",{className:`${ie.settingsLabel} ${ie.settingsLabelMarker}`,children:"Marker Color"}),(0,le.jsx)("div",{className:ie.colorOptions,children:oc.map(g=>(0,le.jsx)("button",{className:`${ie.colorOption} ${t.annotationColorId===g.id?ie.selected:""}`,style:{"--swatch":g.srgb,"--swatch-p3":g.p3},onClick:()=>n({annotationColorId:g.id}),title:g.label,"aria-label":g.label,type:"button"},g.id))})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("div",{className:ie.settingsSection,children:[(0,le.jsx)(W2,{className:"checkbox-field",label:"Clear on copy/send",checked:t.autoClearAfterCopy,onChange:g=>n({autoClearAfterCopy:g.target.checked}),tooltip:"Automatically clear annotations after copying"}),(0,le.jsx)(W2,{className:ie.checkboxField,label:"Block page interactions",checked:t.blockInteractions,onChange:g=>n({blockInteractions:g.target.checked})})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("button",{className:ie.settingsNavLink,ref:T,onClick:g=>{y.current=g.detail===0,g.currentTarget.blur(),_("automations")},children:[(0,le.jsx)("span",{children:"Manage MCP & Webhooks"}),(0,le.jsxs)("span",{className:ie.settingsNavLinkRight,children:[r&&i!=="disconnected"&&(0,le.jsx)("span",{className:`${ie.mcpNavIndicator} ${ie[i]}`}),(0,le.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,le.jsx)("path",{d:"M7.5 12.5L12 8L7.5 3.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]})]}),(0,le.jsxs)("div",{className:`${ie.settingsPage} ${ie.automationsPage} ${h==="automations"?ie.slideIn:""}`,ref:g=>{g?.toggleAttribute("inert",h!=="automations")},"aria-hidden":h!=="automations",children:[(0,le.jsxs)("button",{className:ie.settingsBackButton,ref:M,"aria-label":"Back to settings",onClick:g=>{y.current=g.detail===0,g.currentTarget.blur(),_("main")},children:[(0,le.jsx)(S3,{size:16}),(0,le.jsx)("span",{children:"Manage MCP & Webhooks"})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("div",{className:ie.settingsSection,children:[(0,le.jsxs)("div",{className:ie.settingsRow,children:[(0,le.jsxs)("span",{className:ie.automationHeader,children:["MCP Connection",(0,le.jsx)(di,{content:"Connect via Model Context Protocol to let AI agents like Claude Code receive annotations in real-time."})]}),r&&(0,le.jsx)("div",{className:`${ie.mcpStatusDot} ${ie[i]}`,title:i==="connected"?"Connected":i==="connecting"?"Connecting...":"Disconnected"})]}),(0,le.jsxs)("p",{className:ie.automationDescription,style:{paddingBottom:6},children:["MCP connection allows agents to receive and act on annotations."," ",(0,le.jsx)("a",{href:"https://agentation.com/mcp",target:"_blank",rel:"noopener noreferrer",className:ie.learnMoreLink,children:"Learn more"})]})]}),(0,le.jsx)("div",{className:ie.divider}),(0,le.jsxs)("div",{className:`${ie.settingsSection} ${ie.settingsSectionGrow}`,children:[(0,le.jsxs)("div",{className:ie.settingsRow,children:[(0,le.jsxs)("span",{className:ie.automationHeader,children:["Webhooks",(0,le.jsx)(di,{content:"Send annotation data to any URL endpoint when annotations change. Useful for custom integrations."})]}),(0,le.jsxs)("div",{className:ie.autoSendContainer,children:[(0,le.jsx)("label",{htmlFor:"agentation-auto-send",className:`${ie.autoSendLabel} ${t.webhooksEnabled?ie.active:""} ${t.webhookUrl?"":ie.disabled}`,children:"Auto-Send"}),(0,le.jsx)(Oh,{id:"agentation-auto-send",checked:t.webhooksEnabled,onChange:g=>n({webhooksEnabled:g.target.checked}),disabled:!t.webhookUrl})]})]}),(0,le.jsx)("p",{className:ie.automationDescription,children:"The webhook URL will receive live annotation changes and annotation data."}),(0,le.jsx)("textarea",{className:ie.webhookUrlInput,placeholder:"Webhook URL","aria-label":"Webhook URL",value:t.webhookUrl,onKeyDown:g=>g.stopPropagation(),onChange:g=>n({webhookUrl:g.target.value})})]})]})]})})});function s7({x:e,y:t,elementName:n,reactComponents:l}){let o=(0,qd.useRef)(null);return(0,qd.useLayoutEffect)(()=>{let a=o.current;if(!a)return;let i=()=>{let r=a.offsetWidth,s=a.offsetHeight;a.style.left=`${Math.max(8,Math.min(e,window.innerWidth-r-8))}px`;let d=t-s-8;a.style.top=`${Math.max(8,Math.min(d,window.innerHeight-s-8))}px`};return i(),window.addEventListener("resize",i),()=>window.removeEventListener("resize",i)},[e,t,n,l]),(0,sc.jsxs)("div",{ref:o,className:`${Y.hoverTooltip} ${Y.enter}`,children:[l&&(0,sc.jsx)("div",{className:Y.hoverReactPath,children:l}),(0,sc.jsx)("div",{className:Y.hoverElementName,children:n})]})}var c7=`@charset "UTF-8";
/* Reset box-model and set borders */
/* ============================================ */
*,
::before,
::after {
  border-width: 0;
  border-style: solid;
  box-sizing: border-box;
}

/* Document */
/* ============================================ */
/**
 * 1. Correct line height in all browsers.
 * 2. Prevent adjustments of font size after orientation changes in iOS.
 * 3. Remove gray overlay on links for iOS.
 * 4. Render kerning consistently in all browsers.
 * 5. Correct font smoothing for macOS.
 */
:host {
  /* Inherited properties cross the shadow boundary, so a host page's
     text-transform, letter-spacing or font would otherwise restyle the UI. */
  font: 400 16px/1.5 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-variant: normal;
  color: initial;
  letter-spacing: normal;
  word-spacing: normal;
  text-transform: none;
  text-align: start;
  text-indent: 0;
  text-shadow: none;
  white-space: normal;
  direction: ltr;
  writing-mode: horizontal-tb;
  hyphens: manual;
  word-break: normal;
  overflow-wrap: normal;
  tab-size: 8;
  list-style: none;
  quotes: initial;
  caret-color: auto;
  user-select: auto;
  -webkit-text-fill-color: initial;
  -webkit-text-stroke: 0;
  text-rendering: auto;
  -webkit-text-size-adjust: 100%; /* 2 */
  -webkit-tap-highlight-color: transparent; /* 3 */
  font-feature-settings: "kern"; /* 4 */
  -webkit-font-feature-settings: "kern"; /* 5 */
  -moz-font-feature-settings: "kern"; /* 5 */
  -webkit-font-smoothing: antialiased; /* 5 */
  -moz-osx-font-smoothing: grayscale; /* 5 */
}

/* Vertical rhythm */
/* ============================================ */
p,
table,
blockquote,
address,
pre,
iframe,
form,
figure,
dl {
  margin: 0;
}

/* Headings */
/* ============================================ */
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

/* Lists (enumeration) */
/* ============================================ */
ul,
ol,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Lists (definition) */
/* ============================================ */
dd {
  margin-left: 0;
}

/* Grouping content */
/* ============================================ */
/**
 * 1. Add the correct box sizing in Firefox.
 * 2. Show the overflow in Edge and IE.
 */
hr {
  clear: both;
  margin: 0;
  border-top-width: 1px;
  height: 0; /* 1 */
  box-sizing: content-box; /* 1 */
  overflow: visible; /* 2 */
  color: inherit;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd \`em\` font sizing in all browsers.
 * 3. Wrap lines by default instead of overflow.
 */
pre {
  font-family: inherit; /* 1 */
  font-size: inherit; /* 2 */
  white-space: pre-line; /* 3 */
}

address {
  font-style: inherit;
}

/* Text-level semantics */
/* ============================================ */
/**
 * Remove the gray background on active links in IE 10.
 */
a {
  background-color: transparent;
  text-decoration: none;
  color: inherit;
}

/**
 * 1. Remove the bottom border in Chrome 57-
 * 2. Add the correct text decoration in Chrome, Edge, IE, Opera, and Safari.
 */
abbr[title] {
  border-bottom: none; /* 1 */
  text-decoration: none; /* 2 */
}

/**
 * Add the correct font weight in Chrome, Edge, and Safari.
 */
b,
strong {
  font-weight: bolder;
}

/**
 * 1. Correct the inheritance and scaling of font size in all browsers.
 * 2. Correct the odd \`em\` font sizing in all browsers.
 */
code,
kbd,
samp {
  font-family: "Menlo", "Monaco", "Consolas", "Courier New", monospace; /* 1 */
  font-size: inherit; /* 2 */
}

/**
 * Add the correct font size in all browsers.
 */
small {
  font-size: 80%;
}

/**
 * Prevent \`sub\` and \`sup\` elements from affecting the line height in all browsers.
 */
sub,
sup {
  position: relative;
  vertical-align: baseline;
  line-height: 0;
  font-size: 75%;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/* Replaced content */
/* ============================================ */
/**
 * Prevent vertical alignment issues.
 */
svg,
img,
embed,
object,
iframe {
  vertical-align: bottom;
}

/*
 * 1. Remove image default bottom space.
 * 2. Prevent image from overflowing the container.
 */
img {
  display: block;
  max-width: 100%;
}

/**
 * Prevent alignment issues on Safari.
 */
@supports (background: -webkit-named-image(i)) {
  svg {
    will-change: transform;
  }
}
/* Forms */
/* ============================================ */
/**
 * Reset form fields to make them styleable.
 * 1. Make form elements stylable across systems iOS especially.
 * 2. Inherit text-transform from parent.
 */
button,
input,
optgroup,
select,
textarea {
  -webkit-appearance: none; /* 1 */
  appearance: none;
  border-radius: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  vertical-align: middle;
  text-align: inherit;
  text-transform: inherit; /* 2 */
  font: inherit;
  color: inherit;
}

/**
 * Correct cursors for clickable elements.
 */
button,
[type=button],
[type=reset],
[type=submit] {
  cursor: pointer;
}

button:disabled,
[type=button]:disabled,
[type=reset]:disabled,
[type=submit]:disabled {
  cursor: default;
}

/**
 * Clickable labels and selects.
 */
select,
label {
  cursor: pointer;
}

/**
 * Improve outlines for Firefox and unify style with input elements & buttons.
 */
:-moz-focusring {
  outline: auto;
}

select:disabled {
  opacity: inherit;
}

/**
 * 1. Remove padding.
 */
option {
  padding: 0; /* 1 */
}

/**
 * Reset to invisible
 */
fieldset {
  margin: 0;
  padding: 0;
  min-width: 0;
}

legend {
  display: contents;
  padding: 0;
}

/**
 * Add the correct vertical alignment in Chrome, Firefox, and Opera.
 */
progress {
  vertical-align: baseline;
}

/**
 * Remove the default vertical scrollbar in IE 10+.
 */
textarea {
  overflow: auto;
}

/**
 * Remove increment and decrement buttons in Chrome.
 */
[type=number]::-webkit-inner-spin-button,
[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
}

/**
 * Correct the outline style in Safari.
 */
[type=search] {
  outline-offset: -2px;
}

/**
 * Remove the inner padding in Chrome and Safari on macOS.
 */
[type=search]::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
 * Remove the \u2018X\u2019 from Chrome and Safari.
 */
[type=search]::-webkit-search-decoration,
[type=search]::-webkit-search-cancel-button,
[type=search]::-webkit-search-results-button,
[type=search]::-webkit-search-results-decoration {
  display: none;
}

/**
 * 1. Hide file input completely.
 * 2. Remove selected file text.
 * 3. Set cursor to pointer for all browsers.
 */
[type=file] {
  opacity: 0; /* 1 */
  font-size: 0; /* 2 */
  cursor: pointer; /* 3 */
}

/**
	* Fix appearance for Firefox
	*/
[type=number] {
  -moz-appearance: textfield;
}

/**
 * Set cursor to pointer for all browsers.
 */
[type=range] {
  cursor: pointer;
}

/**
 * Reset slider thumbs to make them styleable.
 */
[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
}

[type=range]::-moz-range-thumb {
  -moz-appearance: none;
  appearance: none;
  border-width: 0;
  border-radius: 0;
  background-color: transparent;
}

/* Interactive */
/* ============================================ */
/*
 * Add the correct display in Edge, IE 10+, and Firefox.
 */
details {
  display: block;
}

/*
 * Add the correct display in all browsers.
 */
summary {
  display: list-item;
}

/*
 * Remove outline for editable content.
 */
[contenteditable]:focus {
  outline: auto;
}

/* Tables */
/* ============================================ */
/**
1. Correct table border color inheritance in all Chrome and Safari.
*/
table {
  border-color: inherit; /* 1 */
  border-collapse: collapse;
}

caption {
  text-align: left;
}

td,
th {
  vertical-align: top;
  padding: 0;
}

th {
  text-align: left;
  font-weight: inherit;
}

/* Misc */
/* ============================================ */
/*
 * Make placeholder style consistent across all browsers.
 */
::placeholder {
  color: #999;
  opacity: 1;
}

/*
 * Hide focus outline but keep it visible for Windows High Contrast Mode.
 */
:focus {
  outline-style: solid;
  outline-color: transparent;
}

/*
 * Hide input arrow when used with datalist.
 */
::-webkit-calendar-picker-indicator {
  display: none !important;
}`,u7=[c7,E3,sb,l7,X6,M3,Xd,t7,J8,a7,i7,n7].join(`
`);function Od(e,t="filtered",n){let{name:l,path:o}=Cr(e,n);if(t==="off")return{name:l,elementName:l,path:o,reactComponents:null};let a=B8(e,{mode:t});return{name:a.path?`${a.path} ${l}`:l,elementName:l,path:o,reactComponents:a.path}}var F2=!1,Lh={outputDetail:"standard",autoClearAfterCopy:!1,annotationColorId:"blue",blockInteractions:!0,reactEnabled:!0,markerClickBehavior:"edit",webhookUrl:"",webhooksEnabled:!0},Z2=e=>{if(!e||!e.trim())return!1;try{let t=new URL(e.trim());return t.protocol==="http:"||t.protocol==="https:"}catch{return!1}},d7={compact:"off",standard:"filtered",detailed:"smart",forensic:"all"},wa=e=>e.metaKey||e.ctrlKey,oc=[{id:"indigo",label:"Indigo",srgb:"#6155F5",p3:"color(display-p3 0.38 0.33 0.96)"},{id:"blue",label:"Blue",srgb:"#0088FF",p3:"color(display-p3 0.00 0.53 1.00)"},{id:"cyan",label:"Cyan",srgb:"#00C3D0",p3:"color(display-p3 0.00 0.76 0.82)"},{id:"green",label:"Green",srgb:"#34C759",p3:"color(display-p3 0.20 0.78 0.35)"},{id:"yellow",label:"Yellow",srgb:"#FFCC00",p3:"color(display-p3 1.00 0.80 0.00)"},{id:"orange",label:"Orange",srgb:"#FF8D28",p3:"color(display-p3 1.00 0.55 0.16)"},{id:"red",label:"Red",srgb:"#FF383C",p3:"color(display-p3 1.00 0.22 0.24)"}],_7=[...oc.map(e=>`
    [data-agentation-accent="${e.id}"] {
      --agentation-color-accent: ${e.srgb};
    }
    @supports (color: color(display-p3 0 0 0)) {
      [data-agentation-accent="${e.id}"] {
        --agentation-color-accent: ${e.p3};
      }
    }
  `),`:host {
    ${oc.map(e=>`--agentation-color-${e.id}: ${e.srgb};`).join(`
`)}
  }`,`@supports (color: color(display-p3 0 0 0)) {
    :host {
      ${oc.map(e=>`--agentation-color-${e.id}: ${e.p3};`).join(`
`)}
    }
  }`].join("");function Bh(e){let t=e;for(let l=sl(t.ownerDocument);l;l=sl(t.ownerDocument))t=l;let n=t;for(;n&&n!==document.body;){let o=window.getComputedStyle(n).position;if(o==="fixed"||o==="sticky")return!0;n=n.parentElement}return!1}function tc(e){return e.kind!=="placement"&&e.kind!=="rearrange"&&e.status!=="resolved"&&e.status!=="dismissed"}function Ld(e){let t=Gh(e),n=t.found?t:W8(e);if(n.found&&n.source)return V8(n.source,"path")}function Tb(e={}){let t=i3(e.useHashLocation??!1),n=(0,C.useState)(!1),l=c3(e.portalContainer);return l?(0,ab.createPortal)((0,Eb.createElement)(f7,{...e,key:e.useHashLocation?t:void 0,pathname:t,activeState:n,portalHost:l}),l):null}function f7({pathname:e,activeState:t,portalHost:n,useHashLocation:l=!1,appName:o,enableKeyboardShortcuts:a=!0,identifyingAttributes:i=Fh,copyFormat:r="markdown",onOpenSource:s,portalContainer:d,demoAnnotations:f,demoDelay:h=1e3,enableDemoMode:_=!1,onAnnotationAdd:p,onAnnotationDelete:w,onAnnotationUpdate:T,onAnnotationsClear:M,onCopy:y,onSubmit:x,copyToClipboard:g=!0,endpoint:k,sessionId:I,onSessionCreated:K,webhookUrl:R,className:V}){let[$,Z]=t,[,re]=(0,C.useState)(0),[J]=(0,C.useState)(()=>F4(document,()=>re(m=>m+1)));(0,C.useEffect)(()=>(J.start(),()=>J.stop()),[J]);let _e=typeof r=="object"?r.attribute:void 0,oe=(0,C.useMemo)(()=>_e?[...i,_e]:i,[i,_e]),se=(0,C.useRef)(!0);(0,C.useLayoutEffect)(()=>(se.current=!0,()=>{se.current=!1}),[]);let he=(0,C.useCallback)(m=>l?r3(JSON.stringify([k,e]),m):m(),[k,e,l]),$t=(0,C.useRef)(new Map),je=(0,C.useRef)(new Set),nt=m=>tc(m)&&!je.current.has(m.id),Ie=async(...m)=>{let b=await U2(...m),S=m[2],E=S.id;if(E&&($t.current.set(E,b.id),je.current.has(E)&&je.current.add(b.id)),!l){let z=new URL(S.url||window.location.href).pathname,A=xa(z).find(O=>O.id===E);try{if(je.current.has(E))await Ad(m[0],b.id);else if(A&&A.comment!==S.comment)return await Ah(m[0],b.id,{comment:A.comment}),{...b,comment:A.comment}}catch(O){console.warn("[Agentation] Failed to apply changes made during sync:",O)}}return b},kt=m=>l?{...m,annotations:m.annotations.filter(b=>!je.current.has(b.id)&&s3(b.url||m.url,e,window.location.origin))}:m,fn=(0,C.useRef)(e);fn.current=e;let Un=(m,b,S,E=e)=>{let z=X4(m,xa(E),b,$t.current).filter(nt);E===fn.current&&se.current&&Tl(z),Th(E,z,S)},[ze,Tl]=(0,C.useState)([]),[ho,Uo]=(0,C.useState)(!0),[Yo,mo]=(0,C.useState)(()=>w8()),[go,yo]=(0,C.useState)(!1);(0,C.useLayoutEffect)(()=>{J2()},[]);let Ft=(0,C.useRef)(null),Nl=(0,C.useRef)(null),Il=(0,C.useRef)(null),Ca=(0,C.useRef)(null),ul=(0,C.useRef)(!1),po=(0,C.useRef)(!1),F=(0,C.useRef)(!1);(0,C.useLayoutEffect)(()=>{$&&ul.current?(ul.current=!1,Il.current?.querySelector("button:not(:disabled)")?.focus()):!$&&po.current&&(po.current=!1,Nl.current?.focus())},[$]),(0,C.useEffect)(()=>{let m=S=>{let E=Ft.current;E&&S.composedPath().includes(E)&&S.stopPropagation()},b=["mousedown","click","pointerdown"];return b.forEach(S=>n.addEventListener(S,m)),()=>{b.forEach(S=>n.removeEventListener(S,m))}},[n]);let[fe,Re]=(0,C.useState)(!1),[Me,xe]=(0,C.useState)(!1),[lt,qe]=(0,C.useState)(null),[Je,Ze]=(0,C.useState)({x:0,y:0}),[q,N]=(0,C.useState)(null),[D,U]=(0,C.useState)(!1),X=b2(),P=b2(),[ee,G]=(0,C.useState)("idle"),[ce,we]=(0,C.useState)(!1),Le=(0,C.useRef)(new Set),dt=(0,C.useRef)(new Set),gt=(0,C.useRef)(),ot=(0,C.useCallback)(()=>{!Le.current.size&&!gt.current&&we(!1)},[]);(0,C.useEffect)(()=>()=>clearTimeout(gt.current),[]);let[Qe,Ae]=(0,C.useState)(null),[Dt,Tt]=(0,C.useState)(null),[yt,He]=(0,C.useState)([]),[at,Ct]=(0,C.useState)(null),bt=(0,C.useRef)(null);(0,C.useEffect)(()=>()=>{bt.current&&clearTimeout(bt.current)},[]);let[ae,Zn]=(0,C.useState)(null),Yn=(0,C.useRef)(null),kn=(0,C.useRef)(!1),[Xl,bo]=(0,C.useState)(!1);(0,C.useLayoutEffect)(()=>{if(ae||!Yn.current)return;let m=Yn.current;if(Yn.current=null,q)return;($&&m.isConnected&&!m.disabled?m:Nl.current)?.focus({preventScroll:!0})},[ae,$,q]);let[Rl,dl]=(0,C.useState)(null),[Dr,zr]=(0,C.useState)([]),[Ma,im]=(0,C.useState)(0),[rm,sm]=(0,C.useState)(!1),[_t,Hb]=(0,C.useState)(!1),[_l,cm]=(0,C.useState)(!1),[Cn,Ea]=(0,C.useState)(!1),[$b,um]=(0,C.useState)("main"),[dm,Wd]=(0,C.useState)(!1),[Pe,Fd]=(0,C.useState)(!1),[Ta,Or]=(0,C.useState)(!1),[Ue,vo]=(0,C.useState)([]),[mi,Na]=(0,C.useState)(null),Zd=(0,C.useRef)(!1),[zt,_m]=(0,C.useState)(!1),[fm,Kd]=(0,C.useState)(!1),[hm,Ub]=(0,C.useState)(1),[mm,b7]=(0,C.useState)("new-page"),[Mn,mc]=(0,C.useState)(""),[Yb,jb]=(0,C.useState)(!1),[me,ql]=(0,C.useState)(null),Jd=(0,C.useRef)(!1),Pd=(0,C.useRef)({rearrange:null,placements:[]}),Ra=(0,C.useRef)({rearrange:null,placements:[]}),[Ib,gm]=(0,C.useState)(0),[Xb,qb]=(0,C.useState)(0),[gi,ym]=(0,C.useState)([]),[yi,pm]=(0,C.useState)(null),bm=(0,C.useRef)({designPlacements:Ue,rearrangeState:me,blankCanvas:zt,wireframePurpose:Mn});bm.current={designPlacements:Ue,rearrangeState:me,blankCanvas:zt,wireframePurpose:Mn};let pi=(0,C.useRef)({placements:gi,rearrange:yi}),Lr=(0,C.useRef)(new Set),gc=(0,C.useRef)(new Set),Al=(0,C.useRef)(null),bi=(0,C.useRef)(),vm=Pe&&$&&!Ta&&zt;(0,C.useEffect)(()=>{if(vm){Kd(!1);let m=$d(()=>{Kd(!0)});return()=>cancelAnimationFrame(m)}else Kd(!1)},[vm]);let e_=(0,C.useRef)(new Map),t_=(0,C.useRef)([]),n_=(0,C.useRef)(new Map),Aa=(0,C.useRef)(null),[fl,l_]=(0,C.useState)(!1),[Dl,Qb]=(0,C.useState)([]),o_=(0,C.useRef)(Dl);o_.current=Dl;let[xm,v7]=(0,C.useState)(null),a_=(0,C.useRef)(null),x7=(0,C.useRef)(!1),w7=(0,C.useRef)([]),S7=(0,C.useRef)(0),k7=(0,C.useRef)(null),C7=(0,C.useRef)(null),M7=(0,C.useRef)(1),[i_,wm]=(0,C.useState)(!1),vi=(0,C.useRef)(null),[jn,jo]=(0,C.useState)([]),Br=(0,C.useRef)(!1),En=()=>{Wd(!0)},Gb=()=>{Wd(!1)},Sm=()=>{i_||(vi.current=ct(()=>wm(!0),850))},km=()=>{vi.current&&(clearTimeout(vi.current),vi.current=null),wm(!1),Gb()};(0,C.useEffect)(()=>()=>{vi.current&&clearTimeout(vi.current)},[]);let[it,Vb]=(0,C.useState)(()=>{try{let m=JSON.parse(localStorage.getItem("feedback-toolbar-settings")??"");return{...Lh,...m,annotationColorId:oc.find(b=>b.id===m.annotationColorId)?m.annotationColorId:Lh.annotationColorId}}catch{return Lh}}),[Ql,Cm]=(0,C.useState)(!0),[Mm,Em]=(0,C.useState)(!1),Wb=(0,C.useCallback)(m=>{Vb(b=>({...b,...m}))},[]),Fb=(0,C.useCallback)(()=>{Ft.current?.classList.add(Y.disableTransitions),Cm(m=>!m),$d(()=>{Ft.current?.classList.remove(Y.disableTransitions)})},[]),Tm=!1,xo=Tm&&it.reactEnabled?d7[it.outputDetail]:"off",[nn,r_]=(0,C.useState)(l?null:I??null),Nm=(0,C.useRef)(!1),[Da,za]=(0,C.useState)(k?"connecting":"disconnected"),[qt,s_]=(0,C.useState)(null),[yc,Rm]=(0,C.useState)(!1),Hr=(0,C.useRef)(null),pc=(0,C.useRef)(!1),Oa=(0,C.useRef)(new Set),bc=(0,C.useRef)(new Map),Am=(0,C.useCallback)(m=>{Oa.current.add(m),zl.current===m&&(zl.current=null)},[]),[Io,vc]=(0,C.useState)(new Set),[hl,$r]=(0,C.useState)(!1),[La,xi]=(0,C.useState)(!1),[wo,c_]=(0,C.useState)(!1),Ba=(0,C.useRef)(null),ml=(0,C.useRef)(null),Ur=(0,C.useRef)(null),wi=(0,C.useRef)(null),Yr=(0,C.useRef)(!1),Dm=(0,C.useRef)(0),zl=(0,C.useRef)(null),zm=(0,C.useRef)(null),u_=8,Zb=50,d_=(0,C.useRef)(null),xc=(0,C.useRef)(null),jr=(0,C.useRef)(null),Kb=(0,C.useCallback)(()=>um("main"),[]);(0,C.useEffect)(()=>{Cn||Wd(!1)},[Cn]),(0,C.useLayoutEffect)(()=>{Cn&&F.current&&(F.current=!1,Ft.current?.querySelector("[data-agentation-settings-panel] button")?.focus())},[Cn]);let wc=$&&ho&&!Pe;(0,C.useEffect)(()=>{if(wc)xe(!1),Re(!0),Oa.current.clear();else if(fe){xe(!0);let m=ct(()=>{Re(!1),xe(!1)},250);return()=>clearTimeout(m)}},[wc]),(0,C.useEffect)(()=>{Hb(!0),im(window.scrollY);let m=xa(e);Tl(m.filter(tc)),F2||(Em(!0),F2=!0,ct(()=>Em(!1),750));try{let b=localStorage.getItem("feedback-toolbar-theme");b!==null&&Cm(b==="dark")}catch{}try{let b=localStorage.getItem("feedback-toolbar-position");if(b){let S=JSON.parse(b);typeof S.x=="number"&&typeof S.y=="number"&&s_(S)}}catch{}},[e]),(0,C.useEffect)(()=>{_t&&localStorage.setItem("feedback-toolbar-settings",JSON.stringify(it))},[it,_t]),(0,C.useEffect)(()=>{_t&&localStorage.setItem("feedback-toolbar-theme",Ql?"dark":"light")},[Ql,_t]);let Om=(0,C.useRef)(!1);(0,C.useEffect)(()=>{let m=Om.current;Om.current=yc,m&&!yc&&qt&&_t&&localStorage.setItem("feedback-toolbar-position",JSON.stringify(qt))},[yc,qt,_t]),(0,C.useEffect)(()=>{if(!k||!_t||Nm.current)return;Nm.current=!0,za("connecting");let m=window.location.href;he(async()=>{try{let S=v8(e),E=I||S,z=!1;if(E)try{let A=xa(e),O=kt(await $2(k,E));t_.current=O.annotations.filter(ge=>ge.kind==="placement"||ge.kind==="rearrange"),se.current&&(r_(O.id),za("connected")),Nh(e,O.id),z=!0;let W=xa(e).filter(tc),de=new Set(O.annotations.map(ge=>ge.id)),ye=W.filter(ge=>!de.has(ge.id));if(ye.length>0){let pe=`${typeof window<"u"?window.location.origin:""}${e}`,Xe=(await Promise.allSettled(ye.map(be=>Ie(k,O.id,{...be,sessionId:O.id,url:pe})))).map((be,Ee)=>be.status==="fulfilled"?be.value:(console.warn("[Agentation] Failed to sync annotation:",be.reason),ye[Ee])),ue=[...O.annotations,...Xe];Un(A,ue,O.id)}else Un(A,O.annotations,O.id)}catch(A){console.warn("[Agentation] Could not join session, creating new:",A),x8(e)}if(!z){let A=await Rh(k,m);Nh(e,A.id),se.current&&(r_(A.id),za("connected"),K?.(A.id));let O=l?new Map([[e,xa(e)]]):_8(),W=typeof window<"u"?window.location.origin:"",de=[];for(let[ye,ge]of O){let pe=ge.filter(ue=>tc(ue)&&!ue._syncedTo);if(pe.length===0)continue;let Oe=`${W}${ye}`,Xe=ye===e;de.push((async()=>{try{let ue=Xe?A:await Rh(k,Oe),Ee=(await Promise.allSettled(pe.map(et=>Ie(k,ue.id,{...et,sessionId:ue.id,url:Oe})))).map((et,Ut)=>et.status==="fulfilled"?et.value:(console.warn("[Agentation] Failed to sync annotation:",et.reason),pe[Ut]));Un(pe,Ee,ue.id,ye)}catch(ue){console.warn(`[Agentation] Failed to sync annotations for ${ye}:`,ue)}})())}await Promise.allSettled(de)}}catch(S){se.current&&za("disconnected"),console.warn("[Agentation] Failed to initialize session, using local storage:",S)}})},[k,I,_t,K,e,he]),(0,C.useEffect)(()=>{if(!k||!_t)return;let m=async()=>{try{(await fetch(`${k}/health`)).ok?za("connected"):za("disconnected")}catch{za("disconnected")}};m();let b=P2(m,1e4);return()=>clearInterval(b)},[k,_t]);let Sc=(0,C.useRef)(ze),Lm=(0,C.useRef)(!1);(0,C.useLayoutEffect)(()=>{Sc.current=ze,Lm.current=ze.length>0||Ue.length>0||(me?.sections.length??0)>0},[ze,Ue.length,me?.sections.length]);let __=(0,C.useCallback)(m=>{let b=Le.current.has(m);if(b&&(dt.current.delete(m),dt.current.size))return;let S=b?new Set(Le.current):new Set([m]);b&&(Le.current.clear(),ot());for(let A of S)bc.current.delete(A),Oa.current.delete(A);Tl(A=>A.filter(O=>!S.has(O.id))),vc(A=>new Set([...A].filter(O=>!S.has(O))));let E=b?[]:Sc.current.filter(A=>A.kind!=="placement"&&A.kind!=="rearrange"),z=E.findIndex(A=>A.id===m);z>=0&&z<E.length-1&&(Ct(A=>A===null?z:Math.min(A,z)),bt.current&&clearTimeout(bt.current),bt.current=ct(()=>Ct(null),200))},[ot]);(0,C.useEffect)(()=>!k||!_t||!nn?void 0:K8(k,nn,()=>Lm.current,S=>{let{id:E,kind:z}=S;if(z==="placement"){for(let[A,O]of e_.current)if(O===E){Aa.current?.placements.forget(A),vo(W=>W.filter(de=>de.id!==A));break}}else if(z==="rearrange"){for(let[A,O]of n_.current)if(O===E){Aa.current?.rearrange.forget(A),ql(W=>{if(!W)return null;let de=W.sections.filter(ye=>ye.id!==A);return de.length===0?null:{...W,sections:de}});break}}else{if(!Sc.current.some(A=>A.id===E))return;vc(A=>new Set(A).add(E))}}),[k,_t,nn]),(0,C.useEffect)(()=>{if(!k||!_t)return;let m=zm.current==="disconnected",b=Da==="connected";zm.current=Da,m&&b&&he(async()=>{try{let E=xa(e).filter(tc);if(E.length===0)return;let A=`${typeof window<"u"?window.location.origin:""}${e}`,O=nn,W=[];if(O)try{W=kt(await $2(k,O)).annotations}catch{O=null}O||(O=(await Rh(k,A)).id,se.current&&r_(O),Nh(e,O));let de=new Set(W.map(ge=>ge.id)),ye=E.filter(ge=>!de.has(ge.id));if(ye.length>0){let pe=(await Promise.allSettled(ye.map(Xe=>Ie(k,O,{...Xe,sessionId:O,url:A})))).map((Xe,ue)=>Xe.status==="fulfilled"?Xe.value:(console.warn("[Agentation] Failed to sync annotation on reconnect:",Xe.reason),ye[ue])),Oe=[...W,...pe];Un(E,Oe,O)}}catch(E){console.warn("[Agentation] Failed to sync on reconnect:",E)}})},[Da,k,_t,nn,e,he]);let Jb=(0,C.useCallback)(()=>{go||(yo(!0),Ea(!1),Z(!1),ct(()=>{S8(!0),mo(!0),yo(!1)},400))},[go]);(0,C.useEffect)(()=>{if(!_||!_t||!f||f.length===0||ze.length>0)return;let m=[];return m.push(ct(()=>{Z(!0)},h-200)),f.forEach((b,S)=>{let E=h+S*300;m.push(ct(()=>{let z=document.querySelector(b.selector);if(!z)return;let A=tn(z),{name:O,path:W}=Cr(z),de={id:`demo-${Date.now()}-${S}`,x:(A.left+A.width/2)/window.innerWidth*100,y:A.top+A.height/2+window.scrollY,comment:b.comment,element:O,elementPath:W,timestamp:Date.now(),selectedText:b.selectedText,boundingBox:{x:A.left,y:A.top+window.scrollY,width:A.width,height:A.height},nearbyText:Zs(z),cssClasses:Ks(z)};Tl(ye=>[...ye,de])},E))}),()=>{m.forEach(clearTimeout)}},[_,_t,f,h]),(0,C.useEffect)(()=>{let m=()=>{im(window.scrollY),re(b=>b+1),sm(!0),jr.current&&clearTimeout(jr.current),jr.current=ct(()=>{sm(!1)},150)};return J.addEventListener("scroll",m,{passive:!0,capture:!0}),()=>{J.removeEventListener("scroll",m,!0),jr.current&&clearTimeout(jr.current)}},[J]),(0,C.useEffect)(()=>{if(!_t)return;let m=ze.filter(b=>!Io.has(b.id));m.length>0?nn?Th(e,m,nn):kb(e,m):localStorage.removeItem(Ph(e))},[ze,e,_t,nn,ce,Io]),(0,C.useEffect)(()=>{if(_t&&!Zd.current){Zd.current=!0;let m=f8(e);m.length>0&&vo(m)}},[_t,e]),(0,C.useEffect)(()=>{if(_t&&Zd.current&&!zt){let m=Ue.filter(b=>!gi.includes(b));m.length>0?h8(e,m):m8(e)}},[Ue,e,_t,zt,gi]),(0,C.useEffect)(()=>{if(_t&&!Jd.current){Jd.current=!0;let m=g8(e);if(m){let b={...m,sections:m.sections.map(S=>({...S,currentRect:S.currentRect??{...S.originalRect}}))};ql(b)}}},[_t,e]),(0,C.useEffect)(()=>{_t&&Jd.current&&!zt&&(me&&me!==yi?y8(e,me):p8(e))},[me,e,_t,zt,yi]);let f_=(0,C.useRef)(!1);(0,C.useEffect)(()=>{if(_t&&!f_.current){f_.current=!0;let m=b8(e);m&&(Ra.current={rearrange:m.rearrange,placements:m.placements||[]},m.purpose&&mc(m.purpose))}},[_t,e]),(0,C.useEffect)(()=>{if(!_t||!f_.current||ce)return;let m=Ra.current;zt?(me?.sections?.length??0)>0||Ue.length>0||Mn?H2(e,{rearrange:me,placements:Ue,purpose:Mn}):Rd(e):(m.rearrange?.sections?.length??0)>0||m.placements.length>0||Mn?H2(e,{rearrange:m.rearrange,placements:m.placements,purpose:Mn}):Rd(e)},[me,Ue,Mn,zt,e,_t,ce]),(0,C.useEffect)(()=>{Pe&&!me&&ql({sections:[],originalOrder:[],detectedAt:Date.now()})},[Pe,me]),(0,C.useEffect)(()=>{if(!k||!nn)return;let m={create:S=>he(()=>U2(k,nn,S)),update:(S,E)=>he(()=>Ah(k,S,E)),remove:S=>he(()=>Ad(k,S))};e_.current=new Map,n_.current=new Map;let b={placements:Q2(m,e_.current,t_.current.filter(S=>S.kind==="placement")),rearrange:Q2(m,n_.current,t_.current.filter(S=>S.kind==="rearrange"))};return Aa.current=b,()=>{b.placements.dispose(),b.rearrange.dispose(),Aa.current===b&&(Aa.current=null)}},[k,nn,e,he]),(0,C.useEffect)(()=>{let m=window.location.pathname+window.location.search+window.location.hash;Aa.current?.placements.replace(Ue.filter(b=>!gi.includes(b)).map(b=>({id:b.id,x:b.x/window.innerWidth*100,y:b.y,comment:`Place ${b.type} at (${Math.round(b.x)}, ${Math.round(b.y)}), ${b.width}\xD7${b.height}px${b.text?` \u2014 "${b.text}"`:""}`,element:`[design:${b.type}]`,elementPath:"[placement]",timestamp:b.timestamp,url:m,intent:"change",severity:"important",kind:"placement",placement:{componentType:b.type,width:b.width,height:b.height,scrollY:b.scrollY,text:b.text}})))},[Ue,k,nn,e,gi]),(0,C.useEffect)(()=>{let m=Aa.current;if(!m)return;if(me===yi){m.rearrange.replace([]);return}let b=ct(()=>{let S=window.location.pathname+window.location.search+window.location.hash,E=[];for(let z of me?.sections??[]){let A=z.originalRect,O=z.currentRect,W=Math.abs(A.x-O.x)>1||Math.abs(A.y-O.y)>1||Math.abs(A.width-O.width)>1||Math.abs(A.height-O.height)>1;if(!W&&!z.note)continue;let de=z.note?` \u2014 "${z.note}"`:"";E.push({id:z.id,x:O.x/window.innerWidth*100,y:O.y,comment:W?`Move ${z.label} section (${z.tagName}) \u2014 from (${Math.round(A.x)},${Math.round(A.y)}) ${Math.round(A.width)}\xD7${Math.round(A.height)} to (${Math.round(O.x)},${Math.round(O.y)}) ${Math.round(O.width)}\xD7${Math.round(O.height)}${de}`:`Note on ${z.label} section (${z.tagName})${de}`,element:z.selector,elementPath:"[rearrange]",timestamp:me.detectedAt,url:S,intent:"change",severity:"important",kind:"rearrange",rearrange:{selector:z.selector,label:z.label,tagName:z.tagName,originalRect:A,currentRect:O}})}m.rearrange.replace(E)},300);return()=>clearTimeout(b)},[me,k,nn,e,yi]);let h_=(0,C.useCallback)(()=>{clearTimeout(bi.current),Or(!1),Fd(!0)},[]);(0,C.useEffect)(()=>()=>clearTimeout(bi.current),[]);let Ir=(0,C.useCallback)(()=>{Or(!0),Fd(!1),Na(null),clearTimeout(bi.current),bi.current=ct(()=>{Or(!1)},300)},[]),kc=(0,C.useCallback)(()=>{let m=Nl.current?.getRootNode();po.current=!!m?.activeElement&&!!Ft.current?.contains(m.activeElement),po.current&&m?.activeElement?.blur(),Ea(!1),Pe&&(Or(!0),Fd(!1),Na(null),clearTimeout(bi.current),bi.current=ct(()=>{Or(!1)},300)),Z(!1)},[Pe]),Bm=(0,C.useCallback)(()=>{_l||(I4(),cm(!0))},[_l]),Cc=(0,C.useCallback)(()=>{_l&&(p2(),cm(!1))},[_l]),m_=(0,C.useCallback)(()=>{_l?Cc():Bm()},[_l,Bm,Cc]),Xr=(0,C.useCallback)((m=jn)=>{let b=m.filter(O=>O.element.isConnected);if(b.length===0){jo([]);return}let S=b[0],E=S.element,z=b.length>1,A=b.map(O=>tn(O.element));if(z){let O={left:Math.min(...A.map(Ee=>Ee.left)),top:Math.min(...A.map(Ee=>Ee.top)),right:Math.max(...A.map(Ee=>Ee.right)),bottom:Math.max(...A.map(Ee=>Ee.bottom))},W=b.slice(0,5).map(Ee=>Ee.name).join(", "),de=b.length>5?` +${b.length-5} more`:"",ye=A.map(Ee=>({x:Ee.left,y:Ee.top+window.scrollY,width:Ee.width,height:Ee.height})),pe=b[b.length-1].element,Oe=A[A.length-1],Xe=Oe.left+Oe.width/2,ue=Oe.top+Oe.height/2,be=Bh(pe);N({id:Date.now().toString(),x:Xe/window.innerWidth*100,y:be?ue:ue+window.scrollY,clientY:ue,element:`${b.length} elements: ${W}${de}`,elementPath:"multi-select",boundingBox:{x:O.left,y:O.top+window.scrollY,width:O.right-O.left,height:O.bottom-O.top},isMultiSelect:!0,isFixed:be,elementBoundingBoxes:ye,multiSelectElements:b.map(Ee=>Ee.element),targetElement:pe,fullPath:lc(E),accessibility:kd(E),computedStyles:Sd(E),computedStylesObj:wd(E),nearbyElements:xd(E),cssClasses:Ks(E),nearbyText:Zs(E),sourceFile:Ld(E),attributes:nc(E,oe)})}else{let O=A[0],W=Bh(E);N({id:Date.now().toString(),x:O.left/window.innerWidth*100,y:W?O.top:O.top+window.scrollY,clientY:O.top,element:S.name,elementPath:S.path,boundingBox:{x:O.left,y:W?O.top:O.top+window.scrollY,width:O.width,height:O.height},isFixed:W,fullPath:lc(E),accessibility:kd(E),computedStyles:Sd(E),computedStylesObj:wd(E),nearbyElements:xd(E),cssClasses:Ks(E),nearbyText:Zs(E),reactComponents:S.reactComponents,targetElement:E,sourceFile:Ld(E),attributes:nc(E,oe)})}jo([]),qe(null)},[jn,oe]);(0,C.useEffect)(()=>{$||(N(null),Zn(null),dl(null),zr([]),qe(null),Ea(!1),jo([]),Br.current=!1,_l&&Cc())},[$,_l,Cc]),(0,C.useEffect)(()=>()=>{p2()},[]),(0,C.useEffect)(()=>{if(!$)return;let m=["p","span","h1","h2","h3","h4","h5","h6","li","td","th","label","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","u","s","a","time","address","cite","q","abbr","dfn","mark","small","sub","sup","[contenteditable]"].join(", "),b=document.createElement("style");return b.id="agentation-cursor",b.textContent=`
      body { cursor: crosshair !important; }
      body :is(${m}) { cursor: text !important; }
    `,document.head.appendChild(b),()=>{let S=document.getElementById("agentation-cursor");S&&S.remove()}},[$]),(0,C.useEffect)(()=>{if(xm!==null&&$)return document.documentElement.setAttribute("data-drawing-hover",""),()=>document.documentElement.removeAttribute("data-drawing-hover")},[xm,$]),(0,C.useEffect)(()=>{if(!$||q||ae||fl||Pe)return;let m=null,b=(A,O,W)=>{let de=Bd(A,O),ye=W?x2(A,O):de;if(!ye||Sn(ye,"[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")){qe(null);return}let{name:ge,elementName:pe,path:Oe,reactComponents:Xe}=Od(ye,xo,oe);qe({element:ge,elementName:pe,elementPath:Oe,rect:tn(ye),reactComponents:Xe,isPiercing:W&&ye!==de}),Ze({x:A,y:O})},S=A=>{let O=A.composedPath()[0]||A.target;if(Sn(O,"[data-feedback-toolbar], [data-annotation-popup], [data-annotation-marker]")){m=null,qe(null);return}m={x:A.clientX,y:A.clientY},b(A.clientX,A.clientY,wa(A))},E=A=>{(A.key==="Meta"||A.key==="Control")&&m&&b(m.x,m.y,wa(A))},z=()=>{m=null,qe(null)};return J.addEventListener("mousemove",S),J.addEventListener("keydown",E),J.addEventListener("keyup",E),J.addEventListener("mouseleave",z),window.addEventListener("blur",z),()=>{J.removeEventListener("mousemove",S),J.removeEventListener("keydown",E),J.removeEventListener("keyup",E),J.removeEventListener("mouseleave",z),window.removeEventListener("blur",z)}},[$,q,ae,fl,Pe,xo,oe]);let Mc=(0,C.useCallback)((m,b)=>{if(ae&&!La){xc.current?.shake();return}if(q&&!hl){if(Ft.current?.querySelector("[data-annotation-popup]:not([data-annotation-card]) textarea")?.value.trim()){d_.current?.shake();return}$r(!0)}if(Yn.current=b??null,kn.current=b?.matches(":focus-visible")??!1,bo(!1),xi(!1),Zn(m),Ae(null),Tt(null),He([]),m.elementBoundingBoxes?.length){let S=[];for(let E of m.elementBoundingBoxes){let z=E.x+E.width/2,A=E.y+E.height/2-window.scrollY,O=Cd(z,A,E);O&&S.push(O)}zr(S),dl(null)}else if(m.boundingBox){let S=m.boundingBox,E=S.x+S.width/2,z=m.isFixed?S.y+S.height/2:S.y+S.height/2-window.scrollY,A=Cd(E,z,S);if(A){let O=tn(A),W=O.width/S.width,de=O.height/S.height;W<.5||de<.5?dl(null):dl(A)}else dl(null);zr([])}else dl(null),zr([])},[q,hl,ae,La]);(0,C.useEffect)(()=>{if(!$||fl||Pe)return;let m=b=>{if(Yr.current){Yr.current=!1,b.preventDefault(),b.stopPropagation();return}let S=b.composedPath()[0]||b.target;if(Sn(S,"[data-feedback-toolbar]")||Sn(S,"[data-annotation-popup]")||Sn(S,"[data-annotation-marker]"))return;if(wa(b)&&!q&&!ae){b.preventDefault(),b.stopPropagation(),Br.current=b.shiftKey;let Ee=x2(b.clientX,b.clientY);if(!Ee)return;let et=tn(Ee),{name:Ut,path:Dn,reactComponents:Te}=Od(Ee,xo,oe),Se=jn.findIndex(rt=>rt.element===Ee);Se>=0?jo(rt=>rt.filter((Qt,Wl)=>Wl!==Se)):jo(rt=>[...rt,{element:Ee,rect:et,name:Ut,path:Dn,reactComponents:Te??void 0}]);return}let E=Sn(S,"button, a, input, select, textarea, [role='button'], [onclick]");if(it.blockInteractions&&(b.preventDefault(),b.stopPropagation()),q&&!hl){if(E&&!it.blockInteractions)return;b.preventDefault(),d_.current?.shake();return}if(ae&&!La){if(E&&!it.blockInteractions)return;b.preventDefault(),xc.current?.shake();return}b.preventDefault();let z=Bd(b.clientX,b.clientY);if(!z)return;let{name:A,path:O,reactComponents:W}=Od(z,xo,oe),de=tn(z),ye=b.clientX/window.innerWidth*100,ge=Bh(z),pe=ge?b.clientY:b.clientY+window.scrollY,Oe=z.ownerDocument.defaultView?.getSelection(),Xe;Oe&&Oe.toString().trim().length>0&&(Xe=Oe.toString().trim().slice(0,500));let ue=wd(z),be=Sd(z);$r(!1),N({id:Date.now().toString(),x:ye,y:pe,clientY:b.clientY,element:A,elementPath:O,selectedText:Xe,boundingBox:{x:de.left,y:ge?de.top:de.top+window.scrollY,width:de.width,height:de.height},nearbyText:Zs(z),cssClasses:Ks(z),isFixed:ge,fullPath:lc(z),accessibility:kd(z),computedStyles:be,computedStylesObj:ue,nearbyElements:xd(z),reactComponents:W??void 0,sourceFile:Ld(z),attributes:nc(z,oe),frame:Q4(z,b.clientX,b.clientY),targetElement:z}),qe(null)};return J.addEventListener("click",m,!0),()=>J.removeEventListener("click",m,!0)},[$,fl,Pe,q,hl,ae,La,it.blockInteractions,xo,oe,jn]),(0,C.useEffect)(()=>{if(!$)return;let m=S=>{let E=(S.key==="Meta"||S.key==="Control")&&!wa(S),z=S.key==="Shift"&&Br.current;(E||z)&&!ml.current&&jn.length>0&&Xr()},b=()=>{Br.current=!1,jo([]),qe(null),Ba.current=null,ml.current=null,c_(!1),wi.current?.replaceChildren()};return J.addEventListener("keyup",m),window.addEventListener("blur",b),()=>{J.removeEventListener("keyup",m),window.removeEventListener("blur",b)}},[$,jn,Xr]),(0,C.useEffect)(()=>{if(!$||q||fl||Pe)return;let m=b=>{if(b.button!==0)return;Yr.current=!1;let S=b.composedPath()[0]||b.target;if(Sn(S,"[data-feedback-toolbar]")||Sn(S,"[data-annotation-marker]")||Sn(S,"[data-annotation-popup]"))return;let E=new Set(["P","SPAN","H1","H2","H3","H4","H5","H6","LI","TD","TH","LABEL","BLOCKQUOTE","FIGCAPTION","CAPTION","LEGEND","DT","DD","PRE","CODE","EM","STRONG","B","I","U","S","A","TIME","ADDRESS","CITE","Q","ABBR","DFN","MARK","SMALL","SUB","SUP"]);!wa(b)&&(E.has(S.tagName)||S.isContentEditable)||(b.preventDefault(),Ba.current={x:b.clientX,y:b.clientY})};return J.addEventListener("mousedown",m),()=>J.removeEventListener("mousedown",m)},[$,q,fl,Pe]),(0,C.useEffect)(()=>{if(!$||q)return;let m=b=>{if(!Ba.current)return;let S=b.clientX-Ba.current.x,E=b.clientY-Ba.current.y,z=S*S+E*E,A=u_*u_;if(!wo&&z>=A&&(ml.current=Ba.current,c_(!0),b.preventDefault()),(wo||z>=A)&&ml.current){if(Ur.current){let Te=Math.min(ml.current.x,b.clientX),Se=Math.min(ml.current.y,b.clientY),rt=Math.abs(b.clientX-ml.current.x),Qt=Math.abs(b.clientY-ml.current.y);Ur.current.style.transform=`translate(${Te}px, ${Se}px)`,Ur.current.style.width=`${rt}px`,Ur.current.style.height=`${Qt}px`}let O=Date.now();if(O-Dm.current<Zb)return;Dm.current=O;let W=ml.current.x,de=ml.current.y,ye=Math.min(W,b.clientX),ge=Math.min(de,b.clientY),pe=Math.max(W,b.clientX),Oe=Math.max(de,b.clientY),Xe=(ye+pe)/2,ue=(ge+Oe)/2,be=new Set,Ee=[[ye,ge],[pe,ge],[ye,Oe],[pe,Oe],[Xe,ue],[Xe,ge],[Xe,Oe],[ye,ue],[pe,ue]];for(let[Te,Se]of Ee){let rt=document.elementsFromPoint(Te,Se);for(let Qt of rt)Qt instanceof HTMLElement&&be.add(Qt)}let et=J.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th, div, span, section, article, aside, nav");for(let Te of et)if(Te instanceof HTMLElement){let Se=tn(Te),rt=Se.left+Se.width/2,Qt=Se.top+Se.height/2,Wl=rt>=ye&&rt<=pe&&Qt>=ge&&Qt<=Oe,Ol=Math.min(Se.right,pe)-Math.max(Se.left,ye),Qr=Math.min(Se.bottom,Oe)-Math.max(Se.top,ge),Dc=Ol>0&&Qr>0?Ol*Qr:0,hn=Se.width*Se.height,Gr=hn>0?Dc/hn:0;(Wl||Gr>.5)&&be.add(Te)}let Ut=[],Dn=new Set(["BUTTON","A","INPUT","IMG","P","H1","H2","H3","H4","H5","H6","LI","LABEL","TD","TH","SECTION","ARTICLE","ASIDE","NAV"]);for(let Te of be){if(Sn(Te,"[data-feedback-toolbar]")||Sn(Te,"[data-annotation-marker]"))continue;let Se=tn(Te);if(!(Se.width>window.innerWidth*.8&&Se.height>window.innerHeight*.5)&&!(Se.width<10||Se.height<10)&&Se.left<pe&&Se.right>ye&&Se.top<Oe&&Se.bottom>ge){let rt=Te.tagName,Qt=Dn.has(rt);if(!Qt&&(rt==="DIV"||rt==="SPAN")){let Wl=Te.textContent&&Te.textContent.trim().length>0,Ol=Te.onclick!==null||Te.getAttribute("role")==="button"||Te.getAttribute("role")==="link"||Te.classList.contains("clickable")||Te.hasAttribute("data-clickable");(Wl||Ol)&&!Te.querySelector("p, h1, h2, h3, h4, h5, h6, button, a")&&(Qt=!0)}if(Qt){let Wl=!1;for(let Ol of Ut)if(Ol.left<=Se.left&&Ol.right>=Se.right&&Ol.top<=Se.top&&Ol.bottom>=Se.bottom){Wl=!0;break}Wl||Ut.push(Se)}}}if(wi.current){let Te=wi.current;for(;Te.children.length>Ut.length;)Te.removeChild(Te.lastChild);Ut.forEach((Se,rt)=>{let Qt=Te.children[rt];Qt||(Qt=document.createElement("div"),Qt.className=Y.selectedElementHighlight,Te.appendChild(Qt)),Qt.style.transform=`translate(${Se.left}px, ${Se.top}px)`,Qt.style.width=`${Se.width}px`,Qt.style.height=`${Se.height}px`})}}};return J.addEventListener("mousemove",m,{passive:!0}),()=>J.removeEventListener("mousemove",m)},[$,q,wo,u_]),(0,C.useEffect)(()=>{if(!$)return;let m=b=>{let S=wo,E=ml.current;if(wo&&E){Yr.current=!0;let z=Math.min(E.x,b.clientX),A=Math.min(E.y,b.clientY),O=Math.max(E.x,b.clientX),W=Math.max(E.y,b.clientY),de=[];J.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th").forEach(ue=>{if(!(ue instanceof HTMLElement)||Sn(ue,"[data-feedback-toolbar]")||Sn(ue,"[data-annotation-marker]"))return;let be=tn(ue);be.width>window.innerWidth*.8&&be.height>window.innerHeight*.5||be.width<10||be.height<10||be.left<O&&be.right>z&&be.top<W&&be.bottom>A&&de.push({element:ue,rect:be})});let ge=de.filter(({element:ue})=>!de.some(({element:be})=>be!==ue&&ue.contains(be))),pe=b.clientX/window.innerWidth*100,Oe=b.clientY+window.scrollY,Xe=(wa(b)||jn.length>0)&&!q&&!ae;if(ge.length>0)if(Xe){let ue=[...jn];for(let{element:be,rect:Ee}of ge){if(ue.some(Te=>Te.element===be))continue;let{name:et,path:Ut,reactComponents:Dn}=Od(be,xo,oe);ue.push({element:be,rect:Ee,name:et,path:Ut,reactComponents:Dn??void 0})}Br.current=b.shiftKey,wa(b)?jo(ue):Xr(ue)}else{let ue=ge.reduce((Te,{rect:Se})=>({left:Math.min(Te.left,Se.left),top:Math.min(Te.top,Se.top),right:Math.max(Te.right,Se.right),bottom:Math.max(Te.bottom,Se.bottom)}),{left:1/0,top:1/0,right:-1/0,bottom:-1/0}),be=ge.slice(0,5).map(({element:Te})=>Cr(Te).name).join(", "),Ee=ge.length>5?` +${ge.length-5} more`:"",et=ge[0].element,Ut=wd(et),Dn=Sd(et);N({id:Date.now().toString(),x:pe,y:Oe,clientY:b.clientY,element:`${ge.length} elements: ${be}${Ee}`,elementPath:"multi-select",boundingBox:{x:ue.left,y:ue.top+window.scrollY,width:ue.right-ue.left,height:ue.bottom-ue.top},isMultiSelect:!0,fullPath:lc(et),accessibility:kd(et),computedStyles:Dn,computedStylesObj:Ut,nearbyElements:xd(et),cssClasses:Ks(et),nearbyText:Zs(et),sourceFile:Ld(et),attributes:nc(et,oe)})}else if(Xe&&!wa(b))Xr();else if(!Xe){let ue=Math.abs(O-z),be=Math.abs(W-A);ue>20&&be>20&&N({id:Date.now().toString(),x:pe,y:Oe,clientY:b.clientY,element:"Area selection",elementPath:`region at (${Math.round(z)}, ${Math.round(A)})`,boundingBox:{x:z,y:A+window.scrollY,width:ue,height:be},isMultiSelect:!0})}qe(null)}else S&&(Yr.current=!0);Ba.current=null,ml.current=null,c_(!1),wi.current&&(wi.current.innerHTML="")};return J.addEventListener("mouseup",m),()=>J.removeEventListener("mouseup",m)},[$,wo,q,ae,xo,oe,jn,Xr]);let Gl=(0,C.useCallback)(async(m,b,S)=>{let E=it.webhookUrl||R;if(!E||!it.webhooksEnabled&&!S)return!1;try{return(await fetch(E,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event:m,timestamp:Date.now(),url:typeof window<"u"?window.location.href:void 0,...b})})).ok}catch(z){return console.warn("[Agentation] Webhook failed:",z),!1}},[R,it.webhookUrl,it.webhooksEnabled]),Pb=(0,C.useCallback)(m=>{if(!q||q.isSubmitted)return;let b={id:q.id,x:q.x,y:q.y,comment:m,element:q.element,elementPath:q.elementPath,timestamp:Date.now(),selectedText:q.selectedText,boundingBox:q.boundingBox,nearbyText:q.nearbyText,cssClasses:q.cssClasses,isMultiSelect:q.isMultiSelect,isFixed:q.isFixed,fullPath:q.fullPath,accessibility:q.accessibility,computedStyles:q.computedStyles,nearbyElements:q.nearbyElements,reactComponents:q.reactComponents,sourceFile:q.sourceFile,attributes:q.attributes,frame:q.frame,elementBoundingBoxes:q.elementBoundingBoxes,...k&&nn?{sessionId:nn,url:typeof window<"u"?window.location.href:void 0,status:"pending"}:{}};Tl(S=>[...S,b]),N({...q,isSubmitted:!0}),zl.current=b.id,p?.(b),Gl("annotation.add",{annotation:b}),$r(!0),window.getSelection()?.removeAllRanges(),k&&nn&&he(async()=>{let S=await Ie(k,nn,b);if(l){let E=xa(e);Th(e,E.map(z=>z.id===b.id?{...z,id:S.id}:z),nn)}!se.current||je.current.has(b.id)||S.id!==b.id&&(bc.current.set(S.id,b.id),zl.current===b.id&&(zl.current=S.id),Tl(E=>E.map(z=>z.id===b.id?{...z,id:S.id}:z)),Oa.current.delete(b.id)&&Oa.current.add(S.id))}).catch(S=>{console.warn("[Agentation] Failed to sync annotation:",S)})},[q,p,Gl,k,nn,he,e,l]),g_=(0,C.useCallback)(()=>{$r(!0)},[]),y_=(0,C.useCallback)(()=>{N(null),$r(!1)},[]),p_=(0,C.useCallback)(m=>{if(je.current.has(m))return;je.current.add(m);let b=ze.find(S=>S.id===m);ae?.id===m&&(bo(!1),xi(!0)),vc(S=>new Set(S).add(m)),b&&(w?.(b),Gl("annotation.delete",{annotation:b})),k&&he(()=>Ad(k,$t.current.get(m)??m)).catch(S=>{console.warn("[Agentation] Failed to delete annotation from server:",S)})},[ze,ae,w,Gl,k,he]),Ec=(0,C.useCallback)(m=>{if(!m){Ae(null),Tt(null),He([]);return}if(Ae(m.id),m.elementBoundingBoxes?.length){let b=[];for(let S of m.elementBoundingBoxes){let E=S.x+S.width/2,z=S.y+S.height/2-window.scrollY,A=Cd(E,z,S);A&&b.push(A)}He(b),Tt(null)}else if(m.boundingBox){let b=m.boundingBox,S=b.x+b.width/2,E=m.isFixed?b.y+b.height/2:b.y+b.height/2-window.scrollY,z=Cd(S,E,b);if(z){let A=tn(z),O=A.width/b.width,W=A.height/b.height;O<.5||W<.5?Tt(null):Tt(z)}else Tt(null);He([])}else Tt(null),He([])},[]),ev=(0,C.useCallback)(m=>{if(!ae)return;let b={...ae,comment:m};Zn(b),Tl(S=>S.map(E=>E.id===ae.id?b:E)),T?.(b),Gl("annotation.update",{annotation:b}),k&&he(()=>Ah(k,$t.current.get(ae.id)??ae.id,{comment:m})).catch(S=>{console.warn("[Agentation] Failed to update annotation on server:",S)}),bo(kn.current||!!Yn.current?.matches(":hover")),xi(!0)},[ae,T,Gl,k,he]),tv=(0,C.useCallback)(()=>{bo(kn.current||!!Yn.current?.matches(":hover")),xi(!0)},[]),nv=(0,C.useCallback)(()=>{Xl&&ae&&!q&&Ae(ae.id),Zn(null),dl(null),zr([]),xi(!1)},[Xl,ae,q]),Tc=(0,C.useCallback)((m,b)=>{if(!m.length&&!b)return;we(!0);let S={placements:[...pi.current.placements,...m],rearrange:b??pi.current.rearrange};pi.current=S,ym(S.placements),pm(S.rearrange),clearTimeout(gt.current),gt.current=ct(()=>{vo(E=>E.filter(z=>!S.placements.includes(z))),ql(E=>E===S.rearrange?null:E),pi.current={placements:[],rearrange:null},ym([]),pm(null),gt.current=void 0,ot()},200)},[ot]),Ha=(0,C.useCallback)(()=>{if(!se.current)return;let m=new Map(Sc.current.map(W=>[W.id,W])),b=[];for(let W of ze){let de=m.get($t.current.get(W.id)??W.id)??m.get(W.id);de&&de.comment===W.comment&&!je.current.has(de.id)&&!b.includes(de)&&b.push(de)}let S=b.length,E=bm.current,z=Ue.filter(W=>E.designPlacements.includes(W)&&!pi.current.placements.includes(W)),A=me===E.rearrangeState&&me!==pi.current.rearrange?me:null,O=Dl.filter(W=>o_.current.includes(W));if(!(S===0&&O.length===0&&z.length===0&&!A)){for(let W of b)je.current.add(W.id),Le.current.add(W.id),dt.current.add(W.id);if(vc(W=>new Set([...W,...b.map(de=>de.id)])),M?.(b),Gl("annotations.clear",{annotations:b}),k&&Promise.all(b.map(W=>he(()=>Ad(k,$t.current.get(W.id)??W.id)).catch(de=>{console.warn("[Agentation] Failed to delete annotation from server:",de)}))),we(!0),Qb(W=>W.filter(de=>!O.includes(de))),O.length>0&&O.length===o_.current.length){let W=a_.current;W?.getContext("2d")?.clearRect(0,0,W.width,W.height)}Tc(z,A),zt===E.blankCanvas&&Mn===E.wireframePurpose&&Ue===E.designPlacements&&me===E.rearrangeState&&(zt&&_m(!1),Mn&&mc(""),Ra.current={rearrange:null,placements:[]},Rd(e)),ot()}},[e,ze,Dl,Ue,me,zt,Mn,M,Gl,k,he,ot,Tc]),b_=(0,C.useCallback)(async()=>{let m=X.start(),b=typeof window<"u"?window.location.pathname+window.location.search+window.location.hash:e,S=Pe&&zt,E;if(S){if(Ue.length===0&&!me&&!Mn)return;E=o?Hd(b,o):""}else{if(E=I2(ze,b,it.outputDetail,{appName:o}),!E&&Dl.length===0&&Ue.length===0&&!me)return;E||(E=Hd(b,o))}if(!S&&Dl.length>0){let A=new Set;for(let ye of ze)ye.drawingIndex!=null&&A.add(ye.drawingIndex);let O=a_.current;O&&(O.style.visibility="hidden");let W=[],de=window.scrollY;for(let ye=0;ye<Dl.length;ye++){if(A.has(ye))continue;let ge=Dl[ye];if(ge.points.length<2)continue;let pe=ge.fixed?ge.points:ge.points.map(Kt=>({x:Kt.x,y:Kt.y-de})),Oe=1/0,Xe=1/0,ue=-1/0,be=-1/0;for(let Kt of pe)Oe=Math.min(Oe,Kt.x),Xe=Math.min(Xe,Kt.y),ue=Math.max(ue,Kt.x),be=Math.max(be,Kt.y);let Ee=ue-Oe,et=be-Xe,Ut=Math.hypot(Ee,et),Dn=pe[0],Te=pe[pe.length-1],Se=Math.hypot(Te.x-Dn.x,Te.y-Dn.y),rt,Qt=Se<Ut*.35,Wl=Ee/Math.max(et,1);if(Qt&&Ut>20){let Kt=Math.max(Ee,et)*.15,Xo=0;for(let $a of pe){let ov=$a.x-Oe<Kt,av=ue-$a.x<Kt,iv=$a.y-Xe<Kt,rv=be-$a.y<Kt;(ov||av)&&(iv||rv)&&Xo++}rt=Xo>pe.length*.15?"box":"circle"}else Wl>3&&et<40?rt="underline":Se>Ut*.5?rt="arrow":rt="drawing";let Ol=Math.min(10,pe.length),Qr=Math.max(1,Math.floor(pe.length/Ol)),Dc=new Set,hn=[],Gr=[Dn];for(let Kt=Qr;Kt<pe.length-1;Kt+=Qr)Gr.push(pe[Kt]);Gr.push(Te);for(let Kt of Gr){let Xo=Bd(Kt.x,Kt.y);if(!Xo||Dc.has(Xo)||Sn(Xo,"[data-feedback-toolbar]"))continue;Dc.add(Xo);let{name:$a}=Cr(Xo);hn.includes($a)||hn.push($a)}let zc=`${Math.round(Oe)},${Math.round(Xe)} \u2192 ${Math.round(ue)},${Math.round(be)}`,ki;(rt==="circle"||rt==="box")&&hn.length>0?ki=`${rt==="box"?"Boxed":"Circled"} **${hn[0]}**${hn.length>1?` (and ${hn.slice(1).join(", ")})`:""} (region: ${zc})`:rt==="underline"&&hn.length>0?ki=`Underlined **${hn[0]}** (${zc})`:rt==="arrow"&&hn.length>=2?ki=`Arrow from **${hn[0]}** to **${hn[hn.length-1]}** (${Math.round(Dn.x)},${Math.round(Dn.y)} \u2192 ${Math.round(Te.x)},${Math.round(Te.y)})`:hn.length>0?ki=`${rt==="arrow"?"Arrow":"Drawing"} near **${hn.join("**, **")}** (region: ${zc})`:ki=`Drawing at ${zc}`,W.push(ki)}O&&(O.style.visibility=""),W.length>0&&(E+=`
**Drawings:**
`,W.forEach((ye,ge)=>{E+=`${ge+1}. ${ye}
`}))}if((Ue.length>0||S&&Mn)&&(E+=`
`+L2(Ue,{width:window.innerWidth,height:window.innerHeight},{blankCanvas:zt,wireframePurpose:Mn||void 0},it.outputDetail)),me){let A=B2(me,it.outputDetail,{width:window.innerWidth,height:window.innerHeight});A&&(E+=`
`+A)}if(E=X2(ze,E,r),!E){U(!1);return}let z=!g||await F8(E);y?.(E),X.isCurrent(m)&&(U(z),z&&(X.schedule(m,()=>U(!1),2e3),it.autoClearAfterCopy&&X.schedule(m,Ha,500)))},[ze,Dl,Ue,me,zt,Pe,mm,Mn,e,it.outputDetail,xo,oe,it.autoClearAfterCopy,Ha,X,g,r,o,y]),v_=Z2(it.webhookUrl)||Z2(R||""),Vl=x!=null||v_&&!it.webhooksEnabled,Nc=$?Vl?337:297:44,x_=(0,C.useCallback)(async()=>{let m=P.start(),b=typeof window<"u"?window.location.href:e,S=typeof window<"u"?window.location.pathname+window.location.search+window.location.hash:e,E=I2(ze,S,it.outputDetail,{appName:o});if(!E&&Ue.length===0&&!me)return;if(E||(E=Hd(S,o)),Ue.length>0&&(E+=`
`+L2(Ue,{width:window.innerWidth,height:window.innerHeight},{blankCanvas:zt,wireframePurpose:Mn||void 0},it.outputDetail)),me){let W=B2(me,it.outputDetail,{width:window.innerWidth,height:window.innerHeight});W&&(E+=`
`+W)}G("sending");let z=!0;try{await x?.(E,ze)}catch(W){console.warn("[Agentation] Submit callback failed:",W),z=!1}if(!P.isCurrent(m))return;let A=v_?await Gl("submit",{output:E,annotations:ze,url:b},!0):!0,O=z&&A&&Vl;P.isCurrent(m)&&(G(O?"sent":"failed"),P.schedule(m,()=>G("idle"),2500),O&&it.autoClearAfterCopy&&P.schedule(m,Ha,500))},[x,o,Gl,ze,Ue,me,zt,mm,e,it.outputDetail,xo,oe,it.autoClearAfterCopy,Ha,v_,Vl,P]);(0,C.useEffect)(()=>{let b=(A=!1)=>{Hr.current?.dragging&&(pc.current=A,Rm(!1)),Hr.current=null},S=A=>{let O=Hr.current;if(!O)return;if((A.buttons&1)===0){b();return}let W=A.clientX-O.x,de=A.clientY-O.y,ye=Math.sqrt(W*W+de*de);if(!O.dragging&&ye>10&&(O.dragging=!0,Rm(!0)),O.dragging){let ge=O.toolbarX+W,pe=O.toolbarY+de,Oe=20,Xe=337,ue=44,Ee=Xe-Nc,et=Oe-Ee,Ut=window.innerWidth-Oe-Xe;ge=Math.max(et,Math.min(Ut,ge)),pe=Math.max(Oe,Math.min(window.innerHeight-ue-Oe,pe)),s_({x:ge,y:pe})}},E=()=>b(!0),z=()=>b();return J.addEventListener("mousemove",S),J.addEventListener("mouseup",E,!0),window.addEventListener("blur",z),()=>{J.removeEventListener("mousemove",S),J.removeEventListener("mouseup",E,!0),window.removeEventListener("blur",z)}},[Nc]);let lv=(0,C.useCallback)(m=>{if(pc.current=!1,Hr.current=null,m.button!==0||m.target.closest("button")&&(m.target.closest("button")!==Nl.current||$)||m.target.closest("[data-agentation-settings-panel]"))return;let b=m.currentTarget.parentElement;if(!b)return;let S=tn(b);Hr.current={x:m.clientX,y:m.clientY,toolbarX:S.left,toolbarY:S.top,dragging:!1}},[$]);(0,C.useLayoutEffect)(()=>{if(!qt)return;let m=()=>{let z=qt.x,A=qt.y,de=20-(337-Nc),ye=window.innerWidth-20-337;z=Math.max(de,Math.min(ye,z)),A=Math.max(20,Math.min(window.innerHeight-44-20,A)),(z!==qt.x||A!==qt.y)&&s_({x:z,y:A})};return m(),window.addEventListener("resize",m),()=>window.removeEventListener("resize",m)},[qt,Nc]),(0,C.useEffect)(()=>{if(!a)return;let m=S=>{if(S.defaultPrevented||S.isComposing||S.altKey)return;let E=S.composedPath()[0]||S.target,z=E.tagName==="INPUT"||E.tagName==="TEXTAREA"||E.tagName==="SELECT"||E.isContentEditable;if(S.key==="Escape"){if(d&&!q&&!ae&&($||Cn||Pe||fl||jn.length)&&(S.preventDefault(),S.stopPropagation()),Cn){S.preventDefault(),Ea(!1),Ca.current?.focus();return}if(Pe){mi?Na(null):Ir();return}if(fl){l_(!1);return}if(jn.length>0){jo([]);return}q||ae||$&&(En(),kc())}if((S.metaKey||S.ctrlKey)&&S.shiftKey&&(S.key==="f"||S.key==="F")){S.preventDefault(),En(),$?kc():(Nl.current?.blur(),ul.current=!0,Z(!0));return}!$||z||S.metaKey||S.ctrlKey||S.repeat||((S.key==="p"||S.key==="P")&&(S.preventDefault(),En(),m_()),(S.key==="l"||S.key==="L")&&(S.preventDefault(),En(),fl&&l_(!1),Cn&&Ea(!1),q&&g_(),Pe?Ir():h_()),(S.key==="h"||S.key==="H")&&ze.length>0&&(S.preventDefault(),En(),Uo(A=>!A)),(S.key==="c"||S.key==="C")&&(ze.length>0||Ue.length>0||me)&&(S.preventDefault(),En(),b_()),(S.key==="x"||S.key==="X")&&(ze.length>0||Ue.length>0||me)&&(S.preventDefault(),En(),Ha(),Ue.length>0&&vo([]),me&&ql(null)),(S.key==="s"||S.key==="S")&&ze.length>0&&Vl&&ee==="idle"&&(S.preventDefault(),En(),x_()))},b=!!d;return J.addEventListener("keydown",m,b),()=>J.removeEventListener("keydown",m,b)},[a,d,ae,$,fl,Pe,mi,Ue,me,q,ze.length,Vl,ee,x_,m_,b_,Ha,jn,Cn,kc,h_,Ir]);let qr=ze.length>0,Rc=G4(),Ac=ze.filter(m=>m.kind!=="placement"&&m.kind!=="rearrange"),Hm=Ac.flatMap((m,b)=>{let S=Rc(m);return S?[{annotation:S,index:b}]:[]}),$m=q&&!q.isSubmitted?Rc({...q,comment:"",timestamp:0}):null,Um=[...fe?Hm.map(m=>({...m,pending:!1})):[],...$m?[{annotation:$m,index:Ac.length,pending:!0}]:[]];(0,C.useEffect)(()=>{let m=new Set(fe&&!Yo?Hm.map(({annotation:b})=>b.id):[]);zl.current&&!m.has(zl.current)&&(zl.current=null);for(let b of Io)m.has(b)||__(b)}),(0,C.useEffect)(()=>{ae&&Io.has(ae.id)&&(bo(!1),xi(!0))},[ae,Io]);let Ym=(0,C.useCallback)(m=>{!Me&&m.id!==zl.current&&Ec(m)},[Me,Ec]),jm=(0,C.useCallback)(m=>{Qe===m&&Ec(null)},[Qe,Ec]),Im=(0,C.useCallback)((m,b)=>{if(ae&&!La){xc.current?.shake();return}hl&&y_(),it.markerClickBehavior==="delete"?p_(m.id):Mc(m,b)},[it.markerClickBehavior,p_,Mc,hl,y_,ae,La]),gl=ae??(wc&&!q&&!ce?ze.find(m=>m.id===Qe&&!Io.has(m.id)):null),Xm=_l?"Resume animations":"Pause animations",qm=Pe?"Exit layout mode":"Layout mode",Qm=ho?"Hide markers":"Show markers",Gm=r!=="markdown"&&!X2(ze,"",r),Vm=typeof r=="object"?`Copy ${r.attribute}`:r==="source"?"Copy source paths":r==="classes"?"Copy classes":Pe&&zt?"Copy layout":"Copy feedback",Si=$?0:-1;return!_t||Yo?null:(0,Q.jsxs)(u3,{host:"agentation-toolbar",className:V,children:[(0,Q.jsxs)("style",{"data-agentation-styles":"toolbar",children:[u7,_7]}),(0,Q.jsxs)("div",{ref:Ft,className:Y.positionContext,style:{display:"contents"},"data-agentation-theme":Ql?"dark":"light","data-agentation-accent":it.annotationColorId,"data-agentation-root":"",children:[(0,Q.jsx)("div",{className:Y.toolbar,"data-feedback-toolbar":!0,"data-agentation-toolbar":!0,"data-dragging":yc||void 0,style:qt?{left:qt.x,top:qt.y,right:"auto",bottom:"auto"}:void 0,children:(0,Q.jsxs)("div",{className:`${Y.toolbarContainer} ${$?Y.expanded:Y.collapsed} ${Mm?Y.entrance:""} ${go?Y.hiding:""} ${Vl?Y.serverConnected:""}`,onMouseDown:lv,children:[(0,Q.jsxs)("div",{className:`${Y.controlsContent} ${$?Y.visible:Y.hidden} ${qt&&qt.y<100?Y.tooltipBelow:""} ${dm||Cn?Y.tooltipsHidden:""} ${i_?Y.tooltipsInSession:""}`,ref:m=>{Il.current=m,m?.toggleAttribute("inert",!$)},role:"group","aria-label":"Feedback controls","aria-hidden":!$,onMouseEnter:Sm,onMouseLeave:km,children:[(0,Q.jsxs)("div",{className:`${Y.buttonWrapper} ${qt&&qt.x<120?Y.buttonWrapperAlignLeft:""}`,children:[(0,Q.jsx)("button",{className:Y.controlButton,onClick:m=>{m.stopPropagation(),En(),m_()},"data-active":_l,"aria-label":Xm,"aria-pressed":_l,tabIndex:Si,children:(0,Q.jsx)(g3,{size:24,isPaused:_l})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:[Xm,a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"P"})]})]}),(0,Q.jsxs)("div",{className:Y.buttonWrapper,children:[(0,Q.jsx)("button",{className:`${Y.controlButton} ${Ql?"":Y.light}`,onClick:m=>{m.stopPropagation(),En(),fl&&l_(!1),Cn&&Ea(!1),q&&g_(),Pe?Ir():h_()},"data-active":Pe,"aria-label":qm,"aria-pressed":Pe,tabIndex:Si,style:Pe&&zt?{color:"#f97316",background:"rgba(249, 115, 22, 0.25)"}:void 0,children:(0,Q.jsx)(k3,{size:21})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:[qm,a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"L"})]})]}),(0,Q.jsxs)("div",{className:Y.buttonWrapper,children:[(0,Q.jsx)("button",{className:Y.controlButton,onClick:m=>{m.stopPropagation(),En(),Uo(!ho)},disabled:!qr||Pe,"aria-label":Qm,tabIndex:Si,children:(0,Q.jsx)(m3,{size:24,isOpen:ho})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:[Qm,a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"H"})]})]}),(0,Q.jsxs)("div",{className:Y.buttonWrapper,children:[(0,Q.jsx)("button",{className:`${Y.controlButton} ${D?Y.statusShowing:""}`,onClick:m=>{m.stopPropagation(),En(),b_()},disabled:Gm||(Pe&&zt?Ue.length===0&&!me?.sections?.length:!qr&&Dl.length===0&&Ue.length===0&&!me?.sections?.length),"data-active":D,"aria-label":Vm,tabIndex:Si,children:(0,Q.jsx)(f3,{size:24,copied:D,tint:Pe&&zt&&(Ue.length>0||me?.sections?.length)?"#f97316":void 0})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:[Gm?"No matching metadata":Vm,a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"C"})]})]}),(0,Q.jsxs)("div",{className:`${Y.buttonWrapper} ${Y.sendButtonWrapper} ${$&&Vl?Y.sendButtonVisible:""}`,children:[(0,Q.jsxs)("button",{className:`${Y.controlButton} ${ee==="sent"||ee==="failed"?Y.statusShowing:""}`,onClick:m=>{m.stopPropagation(),En(),x_()},disabled:!qr||!Vl||ee==="sending","data-no-hover":ee==="sent"||ee==="failed",tabIndex:$&&Vl?0:-1,"aria-label":"Send Annotations","aria-hidden":!Vl,children:[(0,Q.jsx)(h3,{size:24,state:ee}),qr&&ee==="idle"&&(0,Q.jsx)("span",{className:Y.buttonBadge,children:ze.length})]}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:["Send Annotations",a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"S"})]})]}),(0,Q.jsxs)("div",{className:Y.buttonWrapper,children:[(0,Q.jsx)("button",{className:Y.controlButton,onClick:m=>{m.stopPropagation(),En(),Ha()},disabled:!qr&&Dl.length===0&&Ue.length===0&&!me?.sections?.length,"data-danger":!0,"aria-label":"Clear all",tabIndex:Si,children:(0,Q.jsx)(p3,{size:24})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,children:["Clear all",a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"X"})]})]}),(0,Q.jsxs)("div",{className:Y.buttonWrapper,children:[(0,Q.jsx)("button",{ref:Ca,"aria-label":"Settings","aria-expanded":Cn,tabIndex:Si,className:Y.controlButton,onClick:m=>{m.stopPropagation(),En(),Pe&&Ir(),F.current=!Cn&&m.detail===0,Ea(!Cn)},children:(0,Q.jsx)(y3,{size:24})}),k&&Da!=="disconnected"&&(0,Q.jsx)("span",{className:`${Y.mcpIndicator} ${Y[Da]} ${Cn?Y.hidden:""}`,title:Da==="connected"?"MCP Connected":"MCP Connecting..."}),(0,Q.jsx)("span",{className:Y.buttonTooltip,children:"Settings"})]}),(0,Q.jsx)("div",{className:Y.divider}),(0,Q.jsx)("div",{className:Y.togglePlaceholder,"aria-hidden":"true"})]}),(0,Q.jsxs)("div",{className:`${Y.buttonWrapper} ${Y.toggleWrapper} ${qt&&qt.y<100?Y.tooltipBelow:""} ${!$||dm||Cn?Y.tooltipsHidden:""} ${i_?Y.tooltipsInSession:""} ${qt&&typeof window<"u"&&qt.x>window.innerWidth-120?Y.buttonWrapperAlignRight:""}`,onMouseEnter:Sm,onMouseLeave:km,children:[(0,Q.jsx)("button",{ref:Nl,type:"button",className:`${Y.toggleContent} ${$?Y.expandedToggle:""}`,"aria-label":$?"Exit":"Start feedback mode","aria-expanded":$,"aria-keyshortcuts":a?"Meta+Shift+F Control+Shift+F":void 0,title:$?void 0:a?"Start feedback mode (\u2318\u21E7F / Ctrl+Shift+F)":"Start feedback mode",onClick:m=>{if(pc.current){pc.current=!1,m.preventDefault();return}m.stopPropagation(),$?(En(),kc()):(m.currentTarget.blur(),ul.current=m.detail===0,Z(!0))},children:(0,Q.jsxs)("span",{className:Y.toggleIcon,children:[(0,Q.jsx)(T3,{active:$}),Ac.length>0&&(0,Q.jsx)("span",{className:`${Y.badge} ${$?Y.fadeOut:""} ${Mm?Y.entrance:""}`,children:Ac.length})]})}),(0,Q.jsxs)("span",{className:Y.buttonTooltip,"aria-hidden":!$,children:["Exit",a&&(0,Q.jsx)("span",{className:Y.shortcut,children:"Esc"})]})]}),(0,Q.jsx)(F6,{visible:Pe&&$,activeType:mi,onSelect:m=>{Na(mi===m?null:m)},isDarkMode:Ql,sectionCount:me?.sections.length??0,onDetectSections:()=>{let m=P6(),b=me?.sections??[],S=new Set(b.map(O=>O.selector)),E=m.filter(O=>!S.has(O.selector)),z=[...b,...E],A=[...me?.originalOrder??[],...E.map(O=>O.id)];ql({sections:z,originalOrder:A,detectedAt:Date.now()})},placementCount:Ue.length,onClearPlacements:()=>{Tc(Ue,me)},blankCanvas:zt,onBlankCanvasChange:m=>{let b={sections:[],originalOrder:[],detectedAt:Date.now()};m?(Pd.current={rearrange:me,placements:Ue},ql(Ra.current.rearrange||b),vo(Ra.current.placements),Na(null)):(Ra.current={rearrange:me,placements:Ue},ql(Pd.current.rearrange||b),vo(Pd.current.placements)),_m(m)},wireframePurpose:Mn,onWireframePurposeChange:mc,Tooltip:di,onDragStart:(m,b)=>{b.preventDefault();let S=ne[m],E=null,z=!1,A=b.clientX,O=b.clientY,de=b.target.closest("[data-feedback-toolbar]")?.getBoundingClientRect().top??window.innerHeight,ye=pe=>{let Oe=pe.clientX-A,Xe=pe.clientY-O;if(!z&&(Math.abs(Oe)>4||Math.abs(Xe)>4)&&(z=!0,E=document.createElement("div"),E.className=`${B.dragPreview}${zt?` ${B.dragPreviewWireframe}`:""}`,Ft.current?.appendChild(E)),!E)return;let ue=Math.max(0,de-pe.clientY),be=Math.min(1,ue/180),Ee=1-Math.pow(1-be,2),et=28,Ut=20,Dn=Math.min(140,S.width*.18),Te=Math.min(90,S.height*.18),Se=et+(Dn-et)*Ee,rt=Ut+(Te-Ut)*Ee;E.style.width=`${Se}px`,E.style.height=`${rt}px`,E.style.left=`${pe.clientX-Se/2}px`,E.style.top=`${pe.clientY-rt/2}px`,E.style.opacity=`${.5+.5*Ee}`,E.textContent=Ee>.25?m:""},ge=pe=>{if(window.removeEventListener("mousemove",ye),window.removeEventListener("mouseup",ge),E&&E.remove(),z){let Oe=S.width,Xe=S.height,ue=window.scrollY,be=Math.max(0,pe.clientX-Oe/2),Ee=Math.max(0,pe.clientY+ue-Xe/2),et={id:`dp-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,type:m,x:be,y:Ee,width:Oe,height:Xe,scrollY:ue,timestamp:Date.now()};vo(Ut=>[...Ut,et]),Na(null),Lr.current=new Set,gm(Ut=>Ut+1)}};window.addEventListener("mousemove",ye),window.addEventListener("mouseup",ge)}}),(0,Q.jsx)(r7,{settings:it,onSettingsChange:Wb,isDarkMode:Ql,onToggleTheme:Fb,isDevMode:Tm,connectionStatus:Da,endpoint:k,onExited:Kb,isOpen:$&&Cn,toolbarNearBottom:!!qt&&qt.y<230,settingsPage:$b,onSettingsPageChange:um,onHideToolbar:Jb})]})}),(Pe||Ta)&&(0,Q.jsx)("div",{className:`${B.blankCanvas} ${fm?B.visible:""} ${Yb?B.gridActive:""}`,style:{"--canvas-opacity":hm},"data-feedback-toolbar":!0}),Pe&&zt&&fm&&(0,Q.jsxs)("div",{className:B.wireframeNotice,"data-feedback-toolbar":!0,children:[(0,Q.jsxs)("div",{className:B.wireframeOpacityRow,children:[(0,Q.jsx)("span",{className:B.wireframeOpacityLabel,children:"Toggle Opacity"}),(0,Q.jsx)("input",{type:"range",className:B.wireframeOpacitySlider,min:0,max:1,step:.01,value:hm,onChange:m=>Ub(Number(m.target.value))})]}),(0,Q.jsxs)("div",{className:B.wireframeNoticeTitleRow,children:[(0,Q.jsx)("span",{className:B.wireframeNoticeTitle,children:"Wireframe Mode"}),(0,Q.jsx)("span",{className:B.wireframeNoticeDivider}),(0,Q.jsx)("button",{className:B.wireframeStartOver,onClick:()=>{Tc(Ue,me),Ra.current={rearrange:null,placements:[]},mc(""),Rd(e)},children:"Start Over"})]}),"Drag components onto the canvas.",(0,Q.jsx)("br",{}),"Copied output will only include the wireframed layout."]}),(Pe||Ta)&&(0,Q.jsx)(q6,{placements:Ue,onChange:vo,activeComponent:Ta?null:mi,onActiveComponentChange:Na,isDarkMode:Ql,exiting:Ta,onInteractionChange:jb,passthrough:!mi,extraSnapRects:me?.sections.map(m=>m.currentRect),deselectSignal:Ib,clearingPlacements:gi,wireframe:zt,onSelectionChange:(m,b)=>{Lr.current=m,b||(gc.current=new Set,qb(S=>S+1))},onDragMove:(m,b)=>{let S=gc.current;if(!(!S.size||!me)){if(!Al.current){Al.current=new Map;for(let E of me.sections)S.has(E.id)&&Al.current.set(E.id,{x:E.currentRect.x,y:E.currentRect.y})}for(let E of me.sections){if(!S.has(E.id)||!Al.current.get(E.id))continue;let A=Ft.current?.querySelector(`[data-rearrange-section="${E.id}"]`);A&&(A.style.transform=`translate(${m}px, ${b}px)`)}}},onDragEnd:(m,b,S)=>{let E=gc.current,z=Al.current;if(Al.current=null,!(!E.size||!me||!z)){for(let A of E){let O=Ft.current?.querySelector(`[data-rearrange-section="${A}"]`);O&&(O.style.transform="")}S&&ql(A=>A&&{...A,sections:A.sections.map(O=>{let W=z.get(O.id);return W?{...O,currentRect:{...O.currentRect,x:Math.max(0,W.x+m),y:Math.max(0,W.y+b)}}:O})})}}}),(Pe||Ta)&&me&&(0,Q.jsx)(n8,{rearrangeState:me,onChange:ql,isDarkMode:Ql,exiting:Ta,blankCanvas:zt,extraSnapRects:Ue.map(m=>({x:m.x,y:m.y,width:m.width,height:m.height})),clearing:me===yi,deselectSignal:Xb,onSelectionChange:(m,b)=>{gc.current=m,b||(Lr.current=new Set,gm(S=>S+1))},onDragMove:(m,b)=>{let S=Lr.current;if(S.size){if(!Al.current){Al.current=new Map;for(let E of Ue)S.has(E.id)&&Al.current.set(E.id,{x:E.x,y:E.y})}for(let E of S){let z=Ft.current?.querySelector(`[data-design-placement="${E}"]`);z&&(z.style.transform=`translate(${m}px, ${b}px)`)}}},onDragEnd:(m,b,S)=>{let E=Lr.current,z=Al.current;if(Al.current=null,!(!E.size||!z)){for(let A of E){let O=Ft.current?.querySelector(`[data-design-placement="${A}"]`);O&&(O.style.transform="")}S&&vo(A=>A.map(O=>{let W=z.get(O.id);return W?{...O,x:Math.max(0,W.x+m),y:Math.max(0,W.y+b)}:O}))}}}),(0,Q.jsx)("canvas",{ref:a_,className:`${Y.drawCanvas} ${fl?Y.active:""}`,"aria-hidden":"true",style:{opacity:wc?1:0,transition:"opacity 0.15s ease"},"data-feedback-toolbar":!0}),(0,Q.jsx)("div",{className:Y.markersLayer,"data-feedback-toolbar":!0,children:Um.filter(({annotation:m})=>!m.isFixed).map(({annotation:m,index:b,pending:S},E,z)=>(0,Q.jsx)(G2,{annotation:m,pending:S,globalIndex:b,layerIndex:E,layerSize:z.length,isExiting:S?hl:Me,isClearing:Le.current.has(m.id),isAnimated:Oa.current.has(m.id),isNew:zl.current===m.id,onEnterComplete:Am,isHovered:!Me&&Qe===m.id,isRemoving:Io.has(m.id),onRemoveComplete:__,isEditingAny:!!ae,renumberFrom:at,markerClickBehavior:it.markerClickBehavior,onHoverEnter:Ym,onHoverLeave:jm,onClick:Im,onContextMenu:Mc},bc.current.get(m.id)??m.id))}),(0,Q.jsx)("div",{className:Y.fixedMarkersLayer,"data-feedback-toolbar":!0,children:Um.filter(({annotation:m})=>m.isFixed).map(({annotation:m,index:b,pending:S},E,z)=>(0,Q.jsx)(G2,{annotation:m,pending:S,globalIndex:b,layerIndex:E,layerSize:z.length,isExiting:S?hl:Me,isClearing:Le.current.has(m.id),isAnimated:Oa.current.has(m.id),isNew:zl.current===m.id,onEnterComplete:Am,isHovered:!Me&&Qe===m.id,isRemoving:Io.has(m.id),onRemoveComplete:__,isEditingAny:!!ae,renumberFrom:at,markerClickBehavior:it.markerClickBehavior,onHoverEnter:Ym,onHoverLeave:jm,onClick:Im,onContextMenu:Mc},bc.current.get(m.id)??m.id))}),$&&lt&&!q&&!ae&&!rm&&!wo&&(0,Q.jsx)(s7,{x:Je.x,y:Je.y,elementName:lt.elementName,reactComponents:lt.reactComponents}),$&&(0,Q.jsxs)("div",{className:Y.overlay,"data-feedback-toolbar":!0,style:q||ae?{zIndex:"inherit"}:void 0,children:[lt?.rect&&!q&&!rm&&!wo&&(0,Q.jsx)("div",{className:`${Y.hoverHighlight} ${Y.enter}`,style:{left:lt.rect.left,top:lt.rect.top,width:lt.rect.width,height:lt.rect.height,borderColor:"color-mix(in srgb, var(--agentation-color-accent) 50%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 4%, transparent)",...lt.isPiercing?{borderStyle:"dashed"}:{}}}),jn.filter(m=>m.element.isConnected).map((m,b)=>{let S=tn(m.element),E=jn.length>1;return(0,Q.jsx)("div",{className:E?Y.multiSelectOutline:Y.singleSelectOutline,style:{position:"fixed",left:S.left,top:S.top,width:S.width,height:S.height,...E?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}},b)}),Qe&&!q&&(()=>{let m=ze.find(z=>z.id===Qe);if(!m?.boundingBox)return null;if(m.elementBoundingBoxes?.length)return yt.length>0?yt.filter(z=>z.isConnected).map((z,A)=>{let O=tn(z);return(0,Q.jsx)("div",{className:`${Y.multiSelectOutline} ${Y.enter}`,style:{left:O.left,top:O.top,width:O.width,height:O.height}},`hover-outline-live-${A}`)}):m.elementBoundingBoxes.map((z,A)=>(0,Q.jsx)("div",{className:`${Y.multiSelectOutline} ${Y.enter}`,style:{left:z.x,top:z.y-Ma,width:z.width,height:z.height}},`hover-outline-${A}`));let b=Dt&&Dt.isConnected?tn(Dt):null,S=b?{x:b.left,y:b.top,width:b.width,height:b.height}:{x:m.boundingBox.x,y:m.isFixed?m.boundingBox.y:m.boundingBox.y-Ma,width:m.boundingBox.width,height:m.boundingBox.height},E=m.isMultiSelect;return(0,Q.jsx)("div",{className:`${E?Y.multiSelectOutline:Y.singleSelectOutline} ${Y.enter}`,style:{left:S.x,top:S.y,width:S.width,height:S.height,...E?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}})})(),q&&(0,Q.jsxs)(Q.Fragment,{children:[q.multiSelectElements?.length?q.multiSelectElements.filter(m=>m.isConnected).map((m,b)=>{let S=tn(m);return(0,Q.jsx)("div",{className:`${Y.multiSelectOutline} ${hl?Y.exit:Y.enter}`,style:{left:S.left,top:S.top,width:S.width,height:S.height}},`pending-multi-${b}`)}):q.targetElement&&q.targetElement.isConnected?(()=>{let m=tn(q.targetElement);return(0,Q.jsx)("div",{className:`${Y.singleSelectOutline} ${hl?Y.exit:Y.enter}`,style:{left:m.left,top:m.top,width:m.width,height:m.height,borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}})})():q.boundingBox&&(0,Q.jsx)("div",{className:`${q.isMultiSelect?Y.multiSelectOutline:Y.singleSelectOutline} ${hl?Y.exit:Y.enter}`,style:{left:q.boundingBox.x,top:q.boundingBox.y-Ma,width:q.boundingBox.width,height:q.boundingBox.height,...q.isMultiSelect?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}}),(()=>{let m=Rc(q)??q,b=m.x,S=m.isFixed?m.y:m.y-Ma;return(0,Q.jsx)(Q.Fragment,{children:(0,Q.jsx)(Jh,{ref:d_,element:q.element,selectedText:q.selectedText,allowEmpty:typeof r=="object"&&!!q.attributes?.[r.attribute],onOpenSource:s&&q.sourceFile?()=>s(q.sourceFile):void 0,computedStyles:q.computedStylesObj,placeholder:typeof r=="object"&&q.attributes?.[r.attribute]?"Add a note (optional)":q.element==="Area selection"?"What should change in this area?":q.isMultiSelect?"Feedback for this group of elements...":"What should change?",onSubmit:Pb,onExitComplete:y_,onCancel:g_,isExiting:hl,lightMode:!Ql,accentColor:q.isMultiSelect?"var(--agentation-color-green)":"var(--agentation-color-accent)",style:{left:Math.max(160,Math.min(window.innerWidth-160,b/100*window.innerWidth)),...S>window.innerHeight-290?{bottom:window.innerHeight-S+20}:{top:S+20}}},q.id)})})()]}),ae&&(0,Q.jsx)(Q.Fragment,{children:ae.elementBoundingBoxes?.length?Dr.length>0?Dr.filter(m=>m.isConnected).map((m,b)=>{let S=tn(m);return(0,Q.jsx)("div",{className:`${Y.multiSelectOutline} ${Y.enter}`,style:{left:S.left,top:S.top,width:S.width,height:S.height}},`edit-multi-live-${b}`)}):ae.elementBoundingBoxes.map((m,b)=>(0,Q.jsx)("div",{className:`${Y.multiSelectOutline} ${Y.enter}`,style:{left:m.x,top:m.y-Ma,width:m.width,height:m.height}},`edit-multi-${b}`)):(()=>{let m=Rl&&Rl.isConnected?tn(Rl):null,b=m?{x:m.left,y:m.top,width:m.width,height:m.height}:ae.boundingBox?{x:ae.boundingBox.x,y:ae.isFixed?ae.boundingBox.y:ae.boundingBox.y-Ma,width:ae.boundingBox.width,height:ae.boundingBox.height}:null;return b?(0,Q.jsx)("div",{className:`${ae.isMultiSelect?Y.multiSelectOutline:Y.singleSelectOutline} ${Y.enter}`,style:{left:b.x,top:b.y,width:b.width,height:b.height,...ae.isMultiSelect?{}:{borderColor:"color-mix(in srgb, var(--agentation-color-accent) 60%, transparent)",backgroundColor:"color-mix(in srgb, var(--agentation-color-accent) 5%, transparent)"}}}):null})()}),wo&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)("div",{ref:Ur,className:Y.dragSelection}),(0,Q.jsx)("div",{ref:wi,className:Y.highlightsContainer})]})]}),(0,Q.jsx)(e7,{ref:xc,annotation:gl?Rc(gl)??ae:null,editing:!!ae,exiting:La,restorePreview:Xl,scrollY:Ma,lightMode:!Ql,onExited:nv,editorProps:gl?{element:gl.element,selectedText:gl.selectedText,allowEmpty:typeof r=="object"&&!!gl.attributes?.[r.attribute],onOpenSource:s&&gl.sourceFile?()=>s(gl.sourceFile):void 0,computedStyles:l3(gl.computedStyles),placeholder:"Edit your feedback...",initialValue:gl.comment,submitLabel:"Save",onSubmit:ev,onCancel:tv,onDelete:()=>p_(gl.id),accentColor:gl.isMultiSelect?"var(--agentation-color-green)":"var(--agentation-color-accent)"}:void 0})]})]})}var h7="https://github.com/imevstratov-pixel/checkout-training-simulator-dev/issues/new",m7="https://imevstratov-pixel.github.io/checkout-training-simulator-dev/",Nb={cashier:"\u041A\u0430\u0441\u0441\u0438\u0440",admin:"\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440"},g7=["\u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430","\u043F\u0435\u0440\u0432\u0430\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0430","\u0432\u0442\u043E\u0440\u0430\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0430"],Rb={case:"\u0440\u0430\u0431\u043E\u0442\u0430 \u0441 \u0447\u0435\u043A\u043E\u043C",review:"\u0440\u0430\u0437\u0431\u043E\u0440",finish:"\u0438\u0442\u043E\u0433"};function uc(e){let t=new URL(m7);if(t.searchParams.set("review","1"),new URLSearchParams(e.search).get("example")==="report")return t.searchParams.set("example","report"),{label:"\u041F\u0440\u0438\u043C\u0435\u0440 \u043E\u0442\u0447\u0451\u0442\u0430",url:t.href};if(e.hash==="#completed")return t.hash="#completed",{label:"\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D\u043E",url:t.href};let n=new Map([["#login","\u0412\u0445\u043E\u0434 \u0443\u0447\u0435\u043D\u0438\u043A\u0430"],["#tour","\u041F\u0435\u0440\u0432\u043E\u0435 \u0441\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"],["#tour/levels","\u041E\u043F\u044B\u0442 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B"],["#practice/clean","\u041F\u043E\u0445\u043E\u0436\u0438\u0435 \u0442\u043E\u0432\u0430\u0440\u044B"],["#practice/refusal","\u041F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C \u043F\u0435\u0440\u0435\u0434\u0443\u043C\u0430\u043B"],["#practice/cash","\u0421\u0434\u0430\u0447\u0430 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u043C\u0438"]]);if(n.has(e.hash))return t.hash=e.hash,{label:n.get(e.hash),url:t.href};let l=/^#(cashier|admin)\/([012])\/(case|review|finish)$/.exec(e.hash);if(!l)return t.hash="#welcome",{label:"\u0412\u044B\u0431\u043E\u0440 \u0440\u043E\u043B\u0438",url:t.href};let[,o,a,i]=l;return t.hash=l[0],{label:(i==="finish"?[Nb[o],Rb[i]]:[Nb[o],g7[a],Rb[i]]).join(" \xB7 "),url:t.href}}function Ab(e){let t=e.attributes||{},n=["data-action","data-role","data-go"].find(l=>/^[a-z0-9:_-]{1,60}$/i.test(t[l]||""));return n?n+"="+t[n]:String(e.elementPath||"").slice(0,130)}function Db(e){let t=new Map;for(let r of e)t.has(r.screen.url)||t.set(r.screen.url,[]),t.get(r.screen.url).push(r);let n=[];for(let r of t.values()){let{label:s,url:d}=r[0].screen,f=r.map((h,_)=>_+1+". "+(h.element?"["+h.element+"] ":"")+h.text);n.push("## "+s+`
`+d+`

`+f.join(`

`))}let l=n.join(`

---

`),o=new URL(h7),a=t.size===1?e[0].screen.label:"\u041F\u0440\u0430\u0432\u043A\u0438 \u043A \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0443";o.searchParams.set("title","[\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F] "+a),o.searchParams.set("body",l);let i=o.href.length>3600;return i&&o.searchParams.set("body","\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0441\u044E\u0434\u0430 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u0430\u0432\u043E\u043A \u0438\u0437 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0430."),{url:o.href,body:l,requiresPaste:i}}var fc="checkout-training-simulator:review:note-v1:",zb="checkout-training-simulator:review:migrated-v1",dc=new Map,_c=!1;function om(e,t){t?dc.set(e,t):dc.delete(e);try{t?localStorage.setItem(fc+e,JSON.stringify(t)):localStorage.removeItem(fc+e)}catch{_c=!0}}function hc(e){return"agent:"+e.id}function Qd(e,t=uc(location)){return{id:hc(e),screen:t,text:e.comment||"",element:Ab(e),time:e.timestamp||Date.now()}}function y7(){if(localStorage.getItem(zb))return;let e="feedback-annotations-"+location.pathname,t=Object.keys(localStorage).filter(n=>n===e||n.startsWith(e+"#")&&/^#(welcome|(cashier|admin)\/[012]\/(case|review|finish))$/.test(n.slice(e.length)));for(let n of t){let l;try{l=JSON.parse(localStorage.getItem(n))}catch{continue}if(Array.isArray(l))for(let o of l){if(!o?.id||!o.comment?.trim())continue;let a=uc({hash:n.slice(e.length),search:""}),i=Qd(o,a);localStorage.getItem(fc+i.id)||om(i.id,i)}}localStorage.setItem(zb,"1")}function Gd(){if(!_c)try{y7();let e=new Map;for(let t of Object.keys(localStorage)){if(!t.startsWith(fc))continue;let n;try{n=JSON.parse(localStorage.getItem(t))}catch{continue}n?.id&&n.screen?.url&&typeof n.text=="string"&&e.set(n.id,n)}if(!_c){dc.clear();for(let[t,n]of e)dc.set(t,n)}}catch{_c=!0}return[...dc.values()].sort((e,t)=>e.time-t.time)}function Ob(){return _c}function Lb(e){return!e||e.startsWith(fc)}function Vd(e){om(e.id,e)}function am(e){om(e,null)}var De=ke(Wt());function p7({desktop:e}){let[t,n]=(0,cl.useState)(Gd),[l,o]=(0,cl.useState)(""),[a,i]=(0,cl.useState)(""),[r,s]=(0,cl.useState)(null),[d,f]=(0,cl.useState)(""),h=(0,cl.useRef)(null),_=(0,cl.useRef)(null),p=(0,cl.useRef)(new Map),w=Db(t);function T(){n(Gd())}(0,cl.useEffect)(()=>{let R=V=>{Lb(V.key)&&T()};return window.addEventListener("storage",R),()=>window.removeEventListener("storage",R)},[]),(0,cl.useEffect)(()=>{l&&!h.current.open&&h.current.showModal()},[l]);function M(){T(),f(""),o("batch")}function y(){let R=uc(location);s(R),i(p.current.get(R.url)||""),f(""),o("write")}function x(R){R.preventDefault(),a.trim()&&(Vd({id:"screen:"+crypto.randomUUID(),time:Date.now(),screen:r,element:"",text:a.trim()}),p.current.delete(r.url),T(),h.current.close(),f("\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435. \u041C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C\u0443 \u044D\u043A\u0440\u0430\u043D\u0443."))}function g(R){Vd(Qd(R)),T()}function k(R){let V=Gd().find($=>$.id===hc(R));V&&(Vd({...V,text:R.comment,element:Qd(R).element}),T())}function I(R){am(R),T()}async function K(){try{await navigator.clipboard.writeText(w.body),f("\u0421\u043F\u0438\u0441\u043E\u043A \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u0432 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0430 GitHub.")}catch{_.current.focus(),_.current.select(),f("\u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0434\u0435\u043B\u0435\u043D. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB \u0432 \u043C\u0435\u043D\u044E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.")}}return(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("div",{className:"feedback-bar",children:[(0,De.jsx)("button",{type:"button",onClick:y,children:"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435"}),(0,De.jsxs)("button",{type:"button",className:"feedback-send",onClick:M,"data-review-send":"",children:["\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u0440\u0430\u0432\u043A\u0438 \xB7 ",t.length]})]}),(0,De.jsx)("div",{className:"sr",role:"status",children:d}),e&&(0,De.jsx)(Tb,{appName:"\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043A\u0430\u0441\u0441\u0430",useHashLocation:!0,identifyingAttributes:["data-action","data-role","data-go","id","name"],onAnnotationAdd:g,onAnnotationUpdate:k,onAnnotationDelete:R=>I(hc(R)),onAnnotationsClear:R=>{for(let V of R)am(hc(V));T()}}),(0,De.jsxs)("dialog",{ref:h,onClose:()=>o(""),className:"feedback-dialog","data-feedback-toolbar":"","aria-labelledby":"feedback-title",children:[l==="write"&&(0,De.jsxs)("form",{onSubmit:x,children:[(0,De.jsx)("h2",{id:"feedback-title",children:"\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \u043A \u044D\u043A\u0440\u0430\u043D\u0443"}),(0,De.jsx)("p",{children:r.label}),(0,De.jsx)("label",{htmlFor:"checkout-feedback-text",children:"\u0427\u0442\u043E \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u043F\u0440\u0430\u0432\u0438\u0442\u044C?"}),(0,De.jsx)("textarea",{id:"checkout-feedback-text",value:a,autoFocus:!0,onChange:R=>{p.current.set(r.url,R.target.value),i(R.target.value)}}),(0,De.jsxs)("div",{className:"feedback-actions",children:[(0,De.jsx)("button",{type:"submit",className:"strong",disabled:!a.trim(),children:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435"}),(0,De.jsx)("button",{type:"button",onClick:()=>h.current.close(),children:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C"})]})]}),l==="batch"&&(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("h2",{id:"feedback-title",children:"\u0412\u0441\u0435 \u043F\u0440\u0430\u0432\u043A\u0438 \u043A \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0443"}),Ob()&&(0,De.jsx)("p",{children:"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u043D\u043E\u0432\u044B\u0435 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F. \u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0438\u0442\u0435 \u0438\u0445 \u0432 GitHub \u043F\u0435\u0440\u0435\u0434 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u043C \u0438\u043B\u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B."}),t.length?(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("ul",{className:"feedback-list",children:t.map(R=>(0,De.jsxs)("li",{children:[(0,De.jsxs)("div",{children:[(0,De.jsx)("strong",{children:R.screen.label}),R.element&&(0,De.jsxs)("span",{className:"meta",children:[" \xB7 ",R.element]})]}),(0,De.jsx)("p",{children:R.text}),(0,De.jsx)("button",{type:"button",onClick:()=>I(R.id),children:"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430"})]},R.id))}),w.requiresPaste&&(0,De.jsxs)(De.Fragment,{children:[(0,De.jsx)("p",{children:"\u0421\u043F\u0438\u0441\u043E\u043A \u043D\u0435 \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0441\u044B\u043B\u043A\u0443. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0433\u043E \u0438 \u0432\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0432 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0430 GitHub."}),(0,De.jsx)("textarea",{"aria-label":"\u041F\u043E\u043B\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u0430\u0432\u043E\u043A",readOnly:!0,ref:_,value:w.body}),(0,De.jsx)("button",{type:"button",onClick:K,children:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0441\u0435 \u043F\u0440\u0430\u0432\u043A\u0438"}),(0,De.jsx)("p",{role:"status",children:d})]}),(0,De.jsx)("p",{children:"\u0412 GitHub \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043F\u0438\u0441\u043E\u043A \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xABCreate issue\xBB. \u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u044B \u0441\u0442\u0430\u043D\u0443\u0442 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u043C\u0438."})]}):(0,De.jsxs)("p",{children:["\u041D\u0430 \u043D\u0443\u0436\u043D\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435\xBB.",e&&" \u0427\u0442\u043E\u0431\u044B \u043E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u0443\u044E \u043A\u043D\u043E\u043F\u043A\u0443 \u0438\u043B\u0438 \u043D\u0430\u0434\u043F\u0438\u0441\u044C, \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 Agentation \u0441\u043F\u0440\u0430\u0432\u0430 \u0432\u043D\u0438\u0437\u0443."]}),(0,De.jsxs)("div",{className:"feedback-actions",children:[t.length>0&&(0,De.jsx)("a",{className:"button strong",href:w.url,target:"_blank",rel:"noopener noreferrer",children:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u0432 GitHub"}),(0,De.jsx)("button",{type:"button",onClick:()=>h.current.close(),children:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C"})]})]})]})]})}if(new URLSearchParams(location.search).get("review")==="1"&&!document.getElementById("checkout-feedback-root")){let e=document.createElement("div");e.id="checkout-feedback-root",e.className="wrap",e.setAttribute("data-feedback-toolbar","");let t=document.querySelector("main");t?t.before(e):document.body.prepend(e);let n=document.createElement("style");n.textContent=`
    #checkout-feedback-root {position:sticky;top:0;z-index:10}
    .feedback-bar {display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;padding:5px 0;background:white}
    .feedback-bar button {font-size:.84rem;padding:6px 10px}
    .feedback-send {font-weight:650}
    .feedback-dialog {width:min(calc(100% - 24px),560px);max-height:88vh;overflow:auto;box-sizing:border-box;border:1px solid #444;color:#171717;background:white;padding:18px;border-radius:12px}
    .feedback-dialog::backdrop {background:rgb(0 0 0 / 35%)}
    .feedback-dialog h2,.feedback-dialog p,.feedback-dialog label {margin:0 0 9px}
    .feedback-dialog textarea {display:block;width:100%;min-height:5rem;margin:0 0 9px}
    .feedback-actions {display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
    .feedback-list {list-style:none;padding:0;max-height:40vh;overflow:auto;overscroll-behavior:contain}
    .feedback-list li {border-bottom:1px solid #ccc;padding:8px 0;overflow-wrap:anywhere}
    .feedback-list p {white-space:pre-wrap;margin:4px 0}
    .feedback-list button {font-size:.83rem;min-height:36px}
    @media (max-width:680px) {.feedback-bar {justify-content:start}.feedback-bar button {min-height:44px}}
  `,document.head.appendChild(n);let l=matchMedia("(min-width: 681px) and (any-hover: hover) and (any-pointer: fine)").matches;(0,Bb.createRoot)(e).render((0,De.jsx)(p7,{desktop:l}))}})();

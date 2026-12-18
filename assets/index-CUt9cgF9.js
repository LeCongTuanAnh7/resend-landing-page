(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=t(o);fetch(o.href,c)}})();function vm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Xu={exports:{}},eo={},qu={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n_;function J0(){if(n_)return xt;n_=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),S=Symbol.iterator;function v(D){return D===null||typeof D!="object"?null:(D=S&&D[S]||D["@@iterator"],typeof D=="function"?D:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,R={};function y(D,q,ve){this.props=D,this.context=q,this.refs=R,this.updater=ve||M}y.prototype.isReactComponent={},y.prototype.setState=function(D,q){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,q,"setState")},y.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function x(){}x.prototype=y.prototype;function N(D,q,ve){this.props=D,this.context=q,this.refs=R,this.updater=ve||M}var k=N.prototype=new x;k.constructor=N,A(k,y.prototype),k.isPureReactComponent=!0;var L=Array.isArray,O=Object.prototype.hasOwnProperty,U={current:null},E={key:!0,ref:!0,__self:!0,__source:!0};function C(D,q,ve){var K,me={},ye=null,Ne=null;if(q!=null)for(K in q.ref!==void 0&&(Ne=q.ref),q.key!==void 0&&(ye=""+q.key),q)O.call(q,K)&&!E.hasOwnProperty(K)&&(me[K]=q[K]);var ge=arguments.length-2;if(ge===1)me.children=ve;else if(1<ge){for(var ze=Array(ge),Tt=0;Tt<ge;Tt++)ze[Tt]=arguments[Tt+2];me.children=ze}if(D&&D.defaultProps)for(K in ge=D.defaultProps,ge)me[K]===void 0&&(me[K]=ge[K]);return{$$typeof:s,type:D,key:ye,ref:Ne,props:me,_owner:U.current}}function ne(D,q){return{$$typeof:s,type:D.type,key:q,ref:D.ref,props:D.props,_owner:D._owner}}function V(D){return typeof D=="object"&&D!==null&&D.$$typeof===s}function B(D){var q={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(ve){return q[ve]})}var ie=/\/+/g;function ce(D,q){return typeof D=="object"&&D!==null&&D.key!=null?B(""+D.key):q.toString(36)}function G(D,q,ve,K,me){var ye=typeof D;(ye==="undefined"||ye==="boolean")&&(D=null);var Ne=!1;if(D===null)Ne=!0;else switch(ye){case"string":case"number":Ne=!0;break;case"object":switch(D.$$typeof){case s:case e:Ne=!0}}if(Ne)return Ne=D,me=me(Ne),D=K===""?"."+ce(Ne,0):K,L(me)?(ve="",D!=null&&(ve=D.replace(ie,"$&/")+"/"),G(me,q,ve,"",function(Tt){return Tt})):me!=null&&(V(me)&&(me=ne(me,ve+(!me.key||Ne&&Ne.key===me.key?"":(""+me.key).replace(ie,"$&/")+"/")+D)),q.push(me)),1;if(Ne=0,K=K===""?".":K+":",L(D))for(var ge=0;ge<D.length;ge++){ye=D[ge];var ze=K+ce(ye,ge);Ne+=G(ye,q,ve,ze,me)}else if(ze=v(D),typeof ze=="function")for(D=ze.call(D),ge=0;!(ye=D.next()).done;)ye=ye.value,ze=K+ce(ye,ge++),Ne+=G(ye,q,ve,ze,me);else if(ye==="object")throw q=String(D),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.");return Ne}function ae(D,q,ve){if(D==null)return D;var K=[],me=0;return G(D,K,"","",function(ye){return q.call(ve,ye,me++)}),K}function de(D){if(D._status===-1){var q=D._result;q=q(),q.then(function(ve){(D._status===0||D._status===-1)&&(D._status=1,D._result=ve)},function(ve){(D._status===0||D._status===-1)&&(D._status=2,D._result=ve)}),D._status===-1&&(D._status=0,D._result=q)}if(D._status===1)return D._result.default;throw D._result}var Y={current:null},J={transition:null},X={ReactCurrentDispatcher:Y,ReactCurrentBatchConfig:J,ReactCurrentOwner:U};function $(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:ae,forEach:function(D,q,ve){ae(D,function(){q.apply(this,arguments)},ve)},count:function(D){var q=0;return ae(D,function(){q++}),q},toArray:function(D){return ae(D,function(q){return q})||[]},only:function(D){if(!V(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},xt.Component=y,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=N,xt.StrictMode=r,xt.Suspense=m,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X,xt.act=$,xt.cloneElement=function(D,q,ve){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var K=A({},D.props),me=D.key,ye=D.ref,Ne=D._owner;if(q!=null){if(q.ref!==void 0&&(ye=q.ref,Ne=U.current),q.key!==void 0&&(me=""+q.key),D.type&&D.type.defaultProps)var ge=D.type.defaultProps;for(ze in q)O.call(q,ze)&&!E.hasOwnProperty(ze)&&(K[ze]=q[ze]===void 0&&ge!==void 0?ge[ze]:q[ze])}var ze=arguments.length-2;if(ze===1)K.children=ve;else if(1<ze){ge=Array(ze);for(var Tt=0;Tt<ze;Tt++)ge[Tt]=arguments[Tt+2];K.children=ge}return{$$typeof:s,type:D.type,key:me,ref:ye,props:K,_owner:Ne}},xt.createContext=function(D){return D={$$typeof:u,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:c,_context:D},D.Consumer=D},xt.createElement=C,xt.createFactory=function(D){var q=C.bind(null,D);return q.type=D,q},xt.createRef=function(){return{current:null}},xt.forwardRef=function(D){return{$$typeof:h,render:D}},xt.isValidElement=V,xt.lazy=function(D){return{$$typeof:g,_payload:{_status:-1,_result:D},_init:de}},xt.memo=function(D,q){return{$$typeof:p,type:D,compare:q===void 0?null:q}},xt.startTransition=function(D){var q=J.transition;J.transition={};try{D()}finally{J.transition=q}},xt.unstable_act=$,xt.useCallback=function(D,q){return Y.current.useCallback(D,q)},xt.useContext=function(D){return Y.current.useContext(D)},xt.useDebugValue=function(){},xt.useDeferredValue=function(D){return Y.current.useDeferredValue(D)},xt.useEffect=function(D,q){return Y.current.useEffect(D,q)},xt.useId=function(){return Y.current.useId()},xt.useImperativeHandle=function(D,q,ve){return Y.current.useImperativeHandle(D,q,ve)},xt.useInsertionEffect=function(D,q){return Y.current.useInsertionEffect(D,q)},xt.useLayoutEffect=function(D,q){return Y.current.useLayoutEffect(D,q)},xt.useMemo=function(D,q){return Y.current.useMemo(D,q)},xt.useReducer=function(D,q,ve){return Y.current.useReducer(D,q,ve)},xt.useRef=function(D){return Y.current.useRef(D)},xt.useState=function(D){return Y.current.useState(D)},xt.useSyncExternalStore=function(D,q,ve){return Y.current.useSyncExternalStore(D,q,ve)},xt.useTransition=function(){return Y.current.useTransition()},xt.version="18.3.1",xt}var i_;function vf(){return i_||(i_=1,qu.exports=J0()),qu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function Q0(){if(r_)return eo;r_=1;var s=vf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(h,m,p){var g,S={},v=null,M=null;p!==void 0&&(v=""+p),m.key!==void 0&&(v=""+m.key),m.ref!==void 0&&(M=m.ref);for(g in m)r.call(m,g)&&!c.hasOwnProperty(g)&&(S[g]=m[g]);if(h&&h.defaultProps)for(g in m=h.defaultProps,m)S[g]===void 0&&(S[g]=m[g]);return{$$typeof:e,type:h,key:v,ref:M,props:S,_owner:o.current}}return eo.Fragment=t,eo.jsx=u,eo.jsxs=u,eo}var s_;function ev(){return s_||(s_=1,Xu.exports=Q0()),Xu.exports}var f=ev(),Dt=vf();const xm=vm(Dt);var Tl={},$u={exports:{}},ii={},Yu={exports:{}},Ku={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a_;function tv(){return a_||(a_=1,(function(s){function e(J,X){var $=J.length;J.push(X);e:for(;0<$;){var D=$-1>>>1,q=J[D];if(0<o(q,X))J[D]=X,J[$]=q,$=D;else break e}}function t(J){return J.length===0?null:J[0]}function r(J){if(J.length===0)return null;var X=J[0],$=J.pop();if($!==X){J[0]=$;e:for(var D=0,q=J.length,ve=q>>>1;D<ve;){var K=2*(D+1)-1,me=J[K],ye=K+1,Ne=J[ye];if(0>o(me,$))ye<q&&0>o(Ne,me)?(J[D]=Ne,J[ye]=$,D=ye):(J[D]=me,J[K]=$,D=K);else if(ye<q&&0>o(Ne,$))J[D]=Ne,J[ye]=$,D=ye;else break e}}return X}function o(J,X){var $=J.sortIndex-X.sortIndex;return $!==0?$:J.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var m=[],p=[],g=1,S=null,v=3,M=!1,A=!1,R=!1,y=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(J){for(var X=t(p);X!==null;){if(X.callback===null)r(p);else if(X.startTime<=J)r(p),X.sortIndex=X.expirationTime,e(m,X);else break;X=t(p)}}function L(J){if(R=!1,k(J),!A)if(t(m)!==null)A=!0,de(O);else{var X=t(p);X!==null&&Y(L,X.startTime-J)}}function O(J,X){A=!1,R&&(R=!1,x(C),C=-1),M=!0;var $=v;try{for(k(X),S=t(m);S!==null&&(!(S.expirationTime>X)||J&&!B());){var D=S.callback;if(typeof D=="function"){S.callback=null,v=S.priorityLevel;var q=D(S.expirationTime<=X);X=s.unstable_now(),typeof q=="function"?S.callback=q:S===t(m)&&r(m),k(X)}else r(m);S=t(m)}if(S!==null)var ve=!0;else{var K=t(p);K!==null&&Y(L,K.startTime-X),ve=!1}return ve}finally{S=null,v=$,M=!1}}var U=!1,E=null,C=-1,ne=5,V=-1;function B(){return!(s.unstable_now()-V<ne)}function ie(){if(E!==null){var J=s.unstable_now();V=J;var X=!0;try{X=E(!0,J)}finally{X?ce():(U=!1,E=null)}}else U=!1}var ce;if(typeof N=="function")ce=function(){N(ie)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,ae=G.port2;G.port1.onmessage=ie,ce=function(){ae.postMessage(null)}}else ce=function(){y(ie,0)};function de(J){E=J,U||(U=!0,ce())}function Y(J,X){C=y(function(){J(s.unstable_now())},X)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(J){J.callback=null},s.unstable_continueExecution=function(){A||M||(A=!0,de(O))},s.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ne=0<J?Math.floor(1e3/J):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(m)},s.unstable_next=function(J){switch(v){case 1:case 2:case 3:var X=3;break;default:X=v}var $=v;v=X;try{return J()}finally{v=$}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(J,X){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var $=v;v=J;try{return X()}finally{v=$}},s.unstable_scheduleCallback=function(J,X,$){var D=s.unstable_now();switch(typeof $=="object"&&$!==null?($=$.delay,$=typeof $=="number"&&0<$?D+$:D):$=D,J){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=$+q,J={id:g++,callback:X,priorityLevel:J,startTime:$,expirationTime:q,sortIndex:-1},$>D?(J.sortIndex=$,e(p,J),t(m)===null&&J===t(p)&&(R?(x(C),C=-1):R=!0,Y(L,$-D))):(J.sortIndex=q,e(m,J),A||M||(A=!0,de(O))),J},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(J){var X=v;return function(){var $=v;v=X;try{return J.apply(this,arguments)}finally{v=$}}}})(Ku)),Ku}var o_;function nv(){return o_||(o_=1,Yu.exports=tv()),Yu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l_;function iv(){if(l_)return ii;l_=1;var s=vf(),e=nv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},S={};function v(n){return m.call(S,n)?!0:m.call(g,n)?!1:p.test(n)?S[n]=!0:(g[n]=!0,!1)}function M(n,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function A(n,i,a,l){if(i===null||typeof i>"u"||M(n,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function R(n,i,a,l,d,_,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=b}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new R(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new R(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new R(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new R(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new R(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new R(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new R(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new R(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new R(n,5,!1,n.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function N(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(x,N);y[i]=new R(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(x,N);y[i]=new R(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(x,N);y[i]=new R(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new R(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new R("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new R(n,1,!1,n.toLowerCase(),null,!0,!0)});function k(n,i,a,l){var d=y.hasOwnProperty(i)?y[i]:null;(d!==null?d.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(A(i,a,d,l)&&(a=null),l||d===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,l=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,l?n.setAttributeNS(l,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),U=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),ne=Symbol.for("react.profiler"),V=Symbol.for("react.provider"),B=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),ce=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Y=Symbol.for("react.offscreen"),J=Symbol.iterator;function X(n){return n===null||typeof n!="object"?null:(n=J&&n[J]||n["@@iterator"],typeof n=="function"?n:null)}var $=Object.assign,D;function q(n){if(D===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+n}var ve=!1;function K(n,i){if(!n||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(le){var l=le}Reflect.construct(n,[],i)}else{try{i.call()}catch(le){l=le}n.call(i.prototype)}else{try{throw Error()}catch(le){l=le}n()}}catch(le){if(le&&l&&typeof le.stack=="string"){for(var d=le.stack.split(`
`),_=l.stack.split(`
`),b=d.length-1,I=_.length-1;1<=b&&0<=I&&d[b]!==_[I];)I--;for(;1<=b&&0<=I;b--,I--)if(d[b]!==_[I]){if(b!==1||I!==1)do if(b--,I--,0>I||d[b]!==_[I]){var H=`
`+d[b].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=b&&0<=I);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?q(n):""}function me(n){switch(n.tag){case 5:return q(n.type);case 16:return q("Lazy");case 13:return q("Suspense");case 19:return q("SuspenseList");case 0:case 2:case 15:return n=K(n.type,!1),n;case 11:return n=K(n.type.render,!1),n;case 1:return n=K(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case E:return"Fragment";case U:return"Portal";case ne:return"Profiler";case C:return"StrictMode";case ce:return"Suspense";case G:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case V:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:ye(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return ye(n(i))}catch{}}return null}function Ne(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ge(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Tt(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),l=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(b){l=""+b,_.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(b){l=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function et(n){n._valueTracker||(n._valueTracker=Tt(n))}function Ct(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return n&&(l=ze(n)?n.checked?"true":"false":n.value),n=l,n!==a?(i.setValue(n),!0):!1}function Nt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function mt(n,i){var a=i.checked;return $({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function fn(n,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=ge(i.value!=null?i.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function an(n,i){i=i.checked,i!=null&&k(n,"checked",i,!1)}function Mn(n,i){an(n,i);var a=ge(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Zn(n,i.type,a):i.hasOwnProperty("defaultValue")&&Zn(n,i.type,ge(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Gt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Zn(n,i,a){(i!=="number"||Nt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var qt=Array.isArray;function _n(n,i,a,l){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&l&&(n[a].defaultSelected=!0)}else{for(a=""+ge(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,l&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Un(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return $({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Vn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(qt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ge(a)}}function j(n,i){var a=ge(i.value),l=ge(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function Wn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Bt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ot(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Bt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ie,on=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,l,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Qe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var it={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},P=["Webkit","ms","Moz","O"];Object.keys(it).forEach(function(n){P.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),it[i]=it[n]})});function w(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||it.hasOwnProperty(n)&&it[n]?(""+i).trim():i+"px"}function ee(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,d=w(a,i[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,d):n[a]=d}}var Ee=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _e(n,i){if(i){if(Ee[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Re(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Le=null;function fe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var he=null,Te=null,F=null;function pe(n){if(n=Ba(n)){if(typeof he!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ho(i),he(n.stateNode,n.type,i))}}function ue(n){Te?F?F.push(n):F=[n]:Te=n}function Pe(){if(Te){var n=Te,i=F;if(F=Te=null,pe(n),i)for(n=0;n<i.length;n++)pe(i[n])}}function we(n,i){return n(i)}function Ce(){}var $e=!1;function ht(n,i,a){if($e)return n(i,a);$e=!0;try{return we(n,i,a)}finally{$e=!1,(Te!==null||F!==null)&&(Ce(),Pe())}}function Me(n,i){var a=n.stateNode;if(a===null)return null;var l=Ho(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Je=!1;if(h)try{var st={};Object.defineProperty(st,"passive",{get:function(){Je=!0}}),window.addEventListener("test",st,st),window.removeEventListener("test",st,st)}catch{Je=!1}function ke(n,i,a,l,d,_,b,I,H){var le=Array.prototype.slice.call(arguments,3);try{i.apply(a,le)}catch(Se){this.onError(Se)}}var bt=!1,Qt=null,si=!1,Ss=null,xa={onError:function(n){bt=!0,Qt=n}};function mc(n,i,a,l,d,_,b,I,H){bt=!1,Qt=null,ke.apply(xa,arguments)}function Mo(n,i,a,l,d,_,b,I,H){if(mc.apply(this,arguments),bt){if(bt){var le=Qt;bt=!1,Qt=null}else throw Error(t(198));si||(si=!0,Ss=le)}}function ki(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Oi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ms(n){if(ki(n)!==n)throw Error(t(188))}function Eo(n){var i=n.alternate;if(!i){if(i=ki(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,l=i;;){var d=a.return;if(d===null)break;var _=d.alternate;if(_===null){if(l=d.return,l!==null){a=l;continue}break}if(d.child===_.child){for(_=d.child;_;){if(_===a)return Ms(d),n;if(_===l)return Ms(d),i;_=_.sibling}throw Error(t(188))}if(a.return!==l.return)a=d,l=_;else{for(var b=!1,I=d.child;I;){if(I===a){b=!0,a=d,l=_;break}if(I===l){b=!0,l=d,a=_;break}I=I.sibling}if(!b){for(I=_.child;I;){if(I===a){b=!0,a=_,l=d;break}if(I===l){b=!0,l=_,a=d;break}I=I.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==l)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ya(n){return n=Eo(n),n!==null?Yr(n):null}function Yr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Yr(n);if(i!==null)return i;n=n.sibling}return null}var Sa=e.unstable_scheduleCallback,Ma=e.unstable_cancelCallback,Kr=e.unstable_shouldYield,gc=e.unstable_requestPaint,$t=e.unstable_now,bo=e.unstable_getCurrentPriorityLevel,Ea=e.unstable_ImmediatePriority,wo=e.unstable_UserBlockingPriority,Es=e.unstable_NormalPriority,To=e.unstable_LowPriority,T=e.unstable_IdlePriority,z=null,re=null;function Q(n){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var Z=Math.clz32?Math.clz32:De,Ue=Math.log,He=Math.LN2;function De(n){return n>>>=0,n===0?32:31-(Ue(n)/He|0)|0}var Fe=64,Ve=4194304;function rt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _t(n,i){var a=n.pendingLanes;if(a===0)return 0;var l=0,d=n.suspendedLanes,_=n.pingedLanes,b=a&268435455;if(b!==0){var I=b&~d;I!==0?l=rt(I):(_&=b,_!==0&&(l=rt(_)))}else b=a&~d,b!==0?l=rt(b):_!==0&&(l=rt(_));if(l===0)return 0;if(i!==0&&i!==l&&(i&d)===0&&(d=l&-l,_=i&-i,d>=_||d===16&&(_&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=l;0<i;)a=31-Z(i),d=1<<a,l|=n[a],i&=~d;return l}function We(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vt(n,i){for(var a=n.suspendedLanes,l=n.pingedLanes,d=n.expirationTimes,_=n.pendingLanes;0<_;){var b=31-Z(_),I=1<<b,H=d[b];H===-1?((I&a)===0||(I&l)!==0)&&(d[b]=We(I,i)):H<=i&&(n.expiredLanes|=I),_&=~I}}function Yt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ft(){var n=Fe;return Fe<<=1,(Fe&4194240)===0&&(Fe=64),n}function It(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function ln(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Z(i),n[i]=a}function je(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Z(a),_=1<<d;i[d]=0,l[d]=-1,n[d]=-1,a&=~_}}function mn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var l=31-Z(a),d=1<<l;d&i|n[l]&i&&(n[l]|=i),a&=~d}}var Ye=0;function Bi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var gn,yr,bi,zi,St,un=!1,Fn=[],Pt=null,zt=null,En=null,Sr=new Map,ba=new Map,Mr=[],yg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bf(n,i){switch(n){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":En=null;break;case"pointerover":case"pointerout":Sr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ba.delete(i.pointerId)}}function wa(n,i,a,l,d,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:_,targetContainers:[d]},i!==null&&(i=Ba(i),i!==null&&yr(i)),n):(n.eventSystemFlags|=l,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Sg(n,i,a,l,d){switch(i){case"focusin":return Pt=wa(Pt,n,i,a,l,d),!0;case"dragenter":return zt=wa(zt,n,i,a,l,d),!0;case"mouseover":return En=wa(En,n,i,a,l,d),!0;case"pointerover":var _=d.pointerId;return Sr.set(_,wa(Sr.get(_)||null,n,i,a,l,d)),!0;case"gotpointercapture":return _=d.pointerId,ba.set(_,wa(ba.get(_)||null,n,i,a,l,d)),!0}return!1}function zf(n){var i=Zr(n.target);if(i!==null){var a=ki(i);if(a!==null){if(i=a.tag,i===13){if(i=Oi(a),i!==null){n.blockedOn=i,St(n.priority,function(){bi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ao(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=xc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Le=l,a.target.dispatchEvent(l),Le=null}else return i=Ba(a),i!==null&&yr(i),n.blockedOn=a,!1;i.shift()}return!0}function Hf(n,i,a){Ao(n)&&a.delete(i)}function Mg(){un=!1,Pt!==null&&Ao(Pt)&&(Pt=null),zt!==null&&Ao(zt)&&(zt=null),En!==null&&Ao(En)&&(En=null),Sr.forEach(Hf),ba.forEach(Hf)}function Ta(n,i){n.blockedOn===i&&(n.blockedOn=null,un||(un=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Mg)))}function Aa(n){function i(d){return Ta(d,n)}if(0<Fn.length){Ta(Fn[0],n);for(var a=1;a<Fn.length;a++){var l=Fn[a];l.blockedOn===n&&(l.blockedOn=null)}}for(Pt!==null&&Ta(Pt,n),zt!==null&&Ta(zt,n),En!==null&&Ta(En,n),Sr.forEach(i),ba.forEach(i),a=0;a<Mr.length;a++)l=Mr[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<Mr.length&&(a=Mr[0],a.blockedOn===null);)zf(a),a.blockedOn===null&&Mr.shift()}var bs=L.ReactCurrentBatchConfig,Ro=!0;function Eg(n,i,a,l){var d=Ye,_=bs.transition;bs.transition=null;try{Ye=1,vc(n,i,a,l)}finally{Ye=d,bs.transition=_}}function bg(n,i,a,l){var d=Ye,_=bs.transition;bs.transition=null;try{Ye=4,vc(n,i,a,l)}finally{Ye=d,bs.transition=_}}function vc(n,i,a,l){if(Ro){var d=xc(n,i,a,l);if(d===null)Fc(n,i,l,Co,a),Bf(n,l);else if(Sg(d,n,i,a,l))l.stopPropagation();else if(Bf(n,l),i&4&&-1<yg.indexOf(n)){for(;d!==null;){var _=Ba(d);if(_!==null&&gn(_),_=xc(n,i,a,l),_===null&&Fc(n,i,l,Co,a),_===d)break;d=_}d!==null&&l.stopPropagation()}else Fc(n,i,l,null,a)}}var Co=null;function xc(n,i,a,l){if(Co=null,n=fe(l),n=Zr(n),n!==null)if(i=ki(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Oi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Co=n,null}function Gf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(bo()){case Ea:return 1;case wo:return 4;case Es:case To:return 16;case T:return 536870912;default:return 16}default:return 16}}var Er=null,yc=null,No=null;function Vf(){if(No)return No;var n,i=yc,a=i.length,l,d="value"in Er?Er.value:Er.textContent,_=d.length;for(n=0;n<a&&i[n]===d[n];n++);var b=a-n;for(l=1;l<=b&&i[a-l]===d[_-l];l++);return No=d.slice(n,1<l?1-l:void 0)}function Po(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Lo(){return!0}function Wf(){return!1}function ai(n){function i(a,l,d,_,b){this._reactName=a,this._targetInst=d,this.type=l,this.nativeEvent=_,this.target=b,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(a=n[I],this[I]=a?a(_):_[I]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Lo:Wf,this.isPropagationStopped=Wf,this}return $(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Lo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Lo)},persist:function(){},isPersistent:Lo}),i}var ws={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sc=ai(ws),Ra=$({},ws,{view:0,detail:0}),wg=ai(Ra),Mc,Ec,Ca,Do=$({},Ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ca&&(Ca&&n.type==="mousemove"?(Mc=n.screenX-Ca.screenX,Ec=n.screenY-Ca.screenY):Ec=Mc=0,Ca=n),Mc)},movementY:function(n){return"movementY"in n?n.movementY:Ec}}),jf=ai(Do),Tg=$({},Do,{dataTransfer:0}),Ag=ai(Tg),Rg=$({},Ra,{relatedTarget:0}),bc=ai(Rg),Cg=$({},ws,{animationName:0,elapsedTime:0,pseudoElement:0}),Ng=ai(Cg),Pg=$({},ws,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Lg=ai(Pg),Dg=$({},ws,{data:0}),Xf=ai(Dg),Ig={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ug={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Fg[n])?!!i[n]:!1}function wc(){return kg}var Og=$({},Ra,{key:function(n){if(n.key){var i=Ig[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Po(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Ug[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wc,charCode:function(n){return n.type==="keypress"?Po(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Po(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Bg=ai(Og),zg=$({},Do,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qf=ai(zg),Hg=$({},Ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wc}),Gg=ai(Hg),Vg=$({},ws,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wg=ai(Vg),jg=$({},Do,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Xg=ai(jg),qg=[9,13,27,32],Tc=h&&"CompositionEvent"in window,Na=null;h&&"documentMode"in document&&(Na=document.documentMode);var $g=h&&"TextEvent"in window&&!Na,$f=h&&(!Tc||Na&&8<Na&&11>=Na),Yf=" ",Kf=!1;function Zf(n,i){switch(n){case"keyup":return qg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ts=!1;function Yg(n,i){switch(n){case"compositionend":return Jf(i);case"keypress":return i.which!==32?null:(Kf=!0,Yf);case"textInput":return n=i.data,n===Yf&&Kf?null:n;default:return null}}function Kg(n,i){if(Ts)return n==="compositionend"||!Tc&&Zf(n,i)?(n=Vf(),No=yc=Er=null,Ts=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return $f&&i.locale!=="ko"?null:i.data;default:return null}}var Zg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Zg[n.type]:i==="textarea"}function eh(n,i,a,l){ue(l),i=Oo(i,"onChange"),0<i.length&&(a=new Sc("onChange","change",null,a,l),n.push({event:a,listeners:i}))}var Pa=null,La=null;function Jg(n){vh(n,0)}function Io(n){var i=Ps(n);if(Ct(i))return n}function Qg(n,i){if(n==="change")return i}var th=!1;if(h){var Ac;if(h){var Rc="oninput"in document;if(!Rc){var nh=document.createElement("div");nh.setAttribute("oninput","return;"),Rc=typeof nh.oninput=="function"}Ac=Rc}else Ac=!1;th=Ac&&(!document.documentMode||9<document.documentMode)}function ih(){Pa&&(Pa.detachEvent("onpropertychange",rh),La=Pa=null)}function rh(n){if(n.propertyName==="value"&&Io(La)){var i=[];eh(i,La,n,fe(n)),ht(Jg,i)}}function e0(n,i,a){n==="focusin"?(ih(),Pa=i,La=a,Pa.attachEvent("onpropertychange",rh)):n==="focusout"&&ih()}function t0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Io(La)}function n0(n,i){if(n==="click")return Io(i)}function i0(n,i){if(n==="input"||n==="change")return Io(i)}function r0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var wi=typeof Object.is=="function"?Object.is:r0;function Da(n,i){if(wi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var d=a[l];if(!m.call(i,d)||!wi(n[d],i[d]))return!1}return!0}function sh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ah(n,i){var a=sh(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=i&&l>=i)return{node:a,offset:i-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=sh(a)}}function oh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?oh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function lh(){for(var n=window,i=Nt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Nt(n.document)}return i}function Cc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function s0(n){var i=lh(),a=n.focusedElem,l=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&oh(a.ownerDocument.documentElement,a)){if(l!==null&&Cc(a)){if(i=l.start,n=l.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,_=Math.min(l.start,d);l=l.end===void 0?_:Math.min(l.end,d),!n.extend&&_>l&&(d=l,l=_,_=d),d=ah(a,_);var b=ah(a,l);d&&b&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),_>l?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var a0=h&&"documentMode"in document&&11>=document.documentMode,As=null,Nc=null,Ia=null,Pc=!1;function ch(n,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Pc||As==null||As!==Nt(l)||(l=As,"selectionStart"in l&&Cc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ia&&Da(Ia,l)||(Ia=l,l=Oo(Nc,"onSelect"),0<l.length&&(i=new Sc("onSelect","select",null,i,a),n.push({event:i,listeners:l}),i.target=As)))}function Uo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Rs={animationend:Uo("Animation","AnimationEnd"),animationiteration:Uo("Animation","AnimationIteration"),animationstart:Uo("Animation","AnimationStart"),transitionend:Uo("Transition","TransitionEnd")},Lc={},uh={};h&&(uh=document.createElement("div").style,"AnimationEvent"in window||(delete Rs.animationend.animation,delete Rs.animationiteration.animation,delete Rs.animationstart.animation),"TransitionEvent"in window||delete Rs.transitionend.transition);function Fo(n){if(Lc[n])return Lc[n];if(!Rs[n])return n;var i=Rs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in uh)return Lc[n]=i[a];return n}var dh=Fo("animationend"),fh=Fo("animationiteration"),hh=Fo("animationstart"),ph=Fo("transitionend"),_h=new Map,mh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function br(n,i){_h.set(n,i),c(i,[n])}for(var Dc=0;Dc<mh.length;Dc++){var Ic=mh[Dc],o0=Ic.toLowerCase(),l0=Ic[0].toUpperCase()+Ic.slice(1);br(o0,"on"+l0)}br(dh,"onAnimationEnd"),br(fh,"onAnimationIteration"),br(hh,"onAnimationStart"),br("dblclick","onDoubleClick"),br("focusin","onFocus"),br("focusout","onBlur"),br(ph,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function gh(n,i,a){var l=n.type||"unknown-event";n.currentTarget=a,Mo(l,i,void 0,n),n.currentTarget=null}function vh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],d=l.event;l=l.listeners;e:{var _=void 0;if(i)for(var b=l.length-1;0<=b;b--){var I=l[b],H=I.instance,le=I.currentTarget;if(I=I.listener,H!==_&&d.isPropagationStopped())break e;gh(d,I,le),_=H}else for(b=0;b<l.length;b++){if(I=l[b],H=I.instance,le=I.currentTarget,I=I.listener,H!==_&&d.isPropagationStopped())break e;gh(d,I,le),_=H}}}if(si)throw n=Ss,si=!1,Ss=null,n}function jt(n,i){var a=i[Gc];a===void 0&&(a=i[Gc]=new Set);var l=n+"__bubble";a.has(l)||(xh(i,n,2,!1),a.add(l))}function Uc(n,i,a){var l=0;i&&(l|=4),xh(a,n,l,i)}var ko="_reactListening"+Math.random().toString(36).slice(2);function Fa(n){if(!n[ko]){n[ko]=!0,r.forEach(function(a){a!=="selectionchange"&&(c0.has(a)||Uc(a,!1,n),Uc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[ko]||(i[ko]=!0,Uc("selectionchange",!1,i))}}function xh(n,i,a,l){switch(Gf(i)){case 1:var d=Eg;break;case 4:d=bg;break;default:d=vc}a=d.bind(null,i,a,n),d=void 0,!Je||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),l?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Fc(n,i,a,l,d){var _=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var b=l.tag;if(b===3||b===4){var I=l.stateNode.containerInfo;if(I===d||I.nodeType===8&&I.parentNode===d)break;if(b===4)for(b=l.return;b!==null;){var H=b.tag;if((H===3||H===4)&&(H=b.stateNode.containerInfo,H===d||H.nodeType===8&&H.parentNode===d))return;b=b.return}for(;I!==null;){if(b=Zr(I),b===null)return;if(H=b.tag,H===5||H===6){l=_=b;continue e}I=I.parentNode}}l=l.return}ht(function(){var le=_,Se=fe(a),be=[];e:{var xe=_h.get(n);if(xe!==void 0){var Be=Sc,Xe=n;switch(n){case"keypress":if(Po(a)===0)break e;case"keydown":case"keyup":Be=Bg;break;case"focusin":Xe="focus",Be=bc;break;case"focusout":Xe="blur",Be=bc;break;case"beforeblur":case"afterblur":Be=bc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=Ag;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=Gg;break;case dh:case fh:case hh:Be=Ng;break;case ph:Be=Wg;break;case"scroll":Be=wg;break;case"wheel":Be=Xg;break;case"copy":case"cut":case"paste":Be=Lg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=qf}var qe=(i&4)!==0,dn=!qe&&n==="scroll",te=qe?xe!==null?xe+"Capture":null:xe;qe=[];for(var W=le,se;W!==null;){se=W;var Ae=se.stateNode;if(se.tag===5&&Ae!==null&&(se=Ae,te!==null&&(Ae=Me(W,te),Ae!=null&&qe.push(ka(W,Ae,se)))),dn)break;W=W.return}0<qe.length&&(xe=new Be(xe,Xe,null,a,Se),be.push({event:xe,listeners:qe}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",xe&&a!==Le&&(Xe=a.relatedTarget||a.fromElement)&&(Zr(Xe)||Xe[tr]))break e;if((Be||xe)&&(xe=Se.window===Se?Se:(xe=Se.ownerDocument)?xe.defaultView||xe.parentWindow:window,Be?(Xe=a.relatedTarget||a.toElement,Be=le,Xe=Xe?Zr(Xe):null,Xe!==null&&(dn=ki(Xe),Xe!==dn||Xe.tag!==5&&Xe.tag!==6)&&(Xe=null)):(Be=null,Xe=le),Be!==Xe)){if(qe=jf,Ae="onMouseLeave",te="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(qe=qf,Ae="onPointerLeave",te="onPointerEnter",W="pointer"),dn=Be==null?xe:Ps(Be),se=Xe==null?xe:Ps(Xe),xe=new qe(Ae,W+"leave",Be,a,Se),xe.target=dn,xe.relatedTarget=se,Ae=null,Zr(Se)===le&&(qe=new qe(te,W+"enter",Xe,a,Se),qe.target=se,qe.relatedTarget=dn,Ae=qe),dn=Ae,Be&&Xe)t:{for(qe=Be,te=Xe,W=0,se=qe;se;se=Cs(se))W++;for(se=0,Ae=te;Ae;Ae=Cs(Ae))se++;for(;0<W-se;)qe=Cs(qe),W--;for(;0<se-W;)te=Cs(te),se--;for(;W--;){if(qe===te||te!==null&&qe===te.alternate)break t;qe=Cs(qe),te=Cs(te)}qe=null}else qe=null;Be!==null&&yh(be,xe,Be,qe,!1),Xe!==null&&dn!==null&&yh(be,dn,Xe,qe,!0)}}e:{if(xe=le?Ps(le):window,Be=xe.nodeName&&xe.nodeName.toLowerCase(),Be==="select"||Be==="input"&&xe.type==="file")var Ke=Qg;else if(Qf(xe))if(th)Ke=i0;else{Ke=t0;var tt=e0}else(Be=xe.nodeName)&&Be.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Ke=n0);if(Ke&&(Ke=Ke(n,le))){eh(be,Ke,a,Se);break e}tt&&tt(n,xe,le),n==="focusout"&&(tt=xe._wrapperState)&&tt.controlled&&xe.type==="number"&&Zn(xe,"number",xe.value)}switch(tt=le?Ps(le):window,n){case"focusin":(Qf(tt)||tt.contentEditable==="true")&&(As=tt,Nc=le,Ia=null);break;case"focusout":Ia=Nc=As=null;break;case"mousedown":Pc=!0;break;case"contextmenu":case"mouseup":case"dragend":Pc=!1,ch(be,a,Se);break;case"selectionchange":if(a0)break;case"keydown":case"keyup":ch(be,a,Se)}var nt;if(Tc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Ts?Zf(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&($f&&a.locale!=="ko"&&(Ts||at!=="onCompositionStart"?at==="onCompositionEnd"&&Ts&&(nt=Vf()):(Er=Se,yc="value"in Er?Er.value:Er.textContent,Ts=!0)),tt=Oo(le,at),0<tt.length&&(at=new Xf(at,n,null,a,Se),be.push({event:at,listeners:tt}),nt?at.data=nt:(nt=Jf(a),nt!==null&&(at.data=nt)))),(nt=$g?Yg(n,a):Kg(n,a))&&(le=Oo(le,"onBeforeInput"),0<le.length&&(Se=new Xf("onBeforeInput","beforeinput",null,a,Se),be.push({event:Se,listeners:le}),Se.data=nt))}vh(be,i)})}function ka(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Oo(n,i){for(var a=i+"Capture",l=[];n!==null;){var d=n,_=d.stateNode;d.tag===5&&_!==null&&(d=_,_=Me(n,a),_!=null&&l.unshift(ka(n,_,d)),_=Me(n,i),_!=null&&l.push(ka(n,_,d))),n=n.return}return l}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function yh(n,i,a,l,d){for(var _=i._reactName,b=[];a!==null&&a!==l;){var I=a,H=I.alternate,le=I.stateNode;if(H!==null&&H===l)break;I.tag===5&&le!==null&&(I=le,d?(H=Me(a,_),H!=null&&b.unshift(ka(a,H,I))):d||(H=Me(a,_),H!=null&&b.push(ka(a,H,I)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var u0=/\r\n?/g,d0=/\u0000|\uFFFD/g;function Sh(n){return(typeof n=="string"?n:""+n).replace(u0,`
`).replace(d0,"")}function Bo(n,i,a){if(i=Sh(i),Sh(n)!==i&&a)throw Error(t(425))}function zo(){}var kc=null,Oc=null;function Bc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var zc=typeof setTimeout=="function"?setTimeout:void 0,f0=typeof clearTimeout=="function"?clearTimeout:void 0,Mh=typeof Promise=="function"?Promise:void 0,h0=typeof queueMicrotask=="function"?queueMicrotask:typeof Mh<"u"?function(n){return Mh.resolve(null).then(n).catch(p0)}:zc;function p0(n){setTimeout(function(){throw n})}function Hc(n,i){var a=i,l=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(l===0){n.removeChild(d),Aa(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=d}while(a);Aa(i)}function wr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Eh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ns=Math.random().toString(36).slice(2),Hi="__reactFiber$"+Ns,Oa="__reactProps$"+Ns,tr="__reactContainer$"+Ns,Gc="__reactEvents$"+Ns,_0="__reactListeners$"+Ns,m0="__reactHandles$"+Ns;function Zr(n){var i=n[Hi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[tr]||a[Hi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Eh(n);n!==null;){if(a=n[Hi])return a;n=Eh(n)}return i}n=a,a=n.parentNode}return null}function Ba(n){return n=n[Hi]||n[tr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ps(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ho(n){return n[Oa]||null}var Vc=[],Ls=-1;function Tr(n){return{current:n}}function Xt(n){0>Ls||(n.current=Vc[Ls],Vc[Ls]=null,Ls--)}function Vt(n,i){Ls++,Vc[Ls]=n.current,n.current=i}var Ar={},kn=Tr(Ar),Jn=Tr(!1),Jr=Ar;function Ds(n,i){var a=n.type.contextTypes;if(!a)return Ar;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var d={},_;for(_ in a)d[_]=i[_];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Qn(n){return n=n.childContextTypes,n!=null}function Go(){Xt(Jn),Xt(kn)}function bh(n,i,a){if(kn.current!==Ar)throw Error(t(168));Vt(kn,i),Vt(Jn,a)}function wh(n,i,a){var l=n.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var d in l)if(!(d in i))throw Error(t(108,Ne(n)||"Unknown",d));return $({},a,l)}function Vo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ar,Jr=kn.current,Vt(kn,n),Vt(Jn,Jn.current),!0}function Th(n,i,a){var l=n.stateNode;if(!l)throw Error(t(169));a?(n=wh(n,i,Jr),l.__reactInternalMemoizedMergedChildContext=n,Xt(Jn),Xt(kn),Vt(kn,n)):Xt(Jn),Vt(Jn,a)}var nr=null,Wo=!1,Wc=!1;function Ah(n){nr===null?nr=[n]:nr.push(n)}function g0(n){Wo=!0,Ah(n)}function Rr(){if(!Wc&&nr!==null){Wc=!0;var n=0,i=Ye;try{var a=nr;for(Ye=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}nr=null,Wo=!1}catch(d){throw nr!==null&&(nr=nr.slice(n+1)),Sa(Ea,Rr),d}finally{Ye=i,Wc=!1}}return null}var Is=[],Us=0,jo=null,Xo=0,hi=[],pi=0,Qr=null,ir=1,rr="";function es(n,i){Is[Us++]=Xo,Is[Us++]=jo,jo=n,Xo=i}function Rh(n,i,a){hi[pi++]=ir,hi[pi++]=rr,hi[pi++]=Qr,Qr=n;var l=ir;n=rr;var d=32-Z(l)-1;l&=~(1<<d),a+=1;var _=32-Z(i)+d;if(30<_){var b=d-d%5;_=(l&(1<<b)-1).toString(32),l>>=b,d-=b,ir=1<<32-Z(i)+d|a<<d|l,rr=_+n}else ir=1<<_|a<<d|l,rr=n}function jc(n){n.return!==null&&(es(n,1),Rh(n,1,0))}function Xc(n){for(;n===jo;)jo=Is[--Us],Is[Us]=null,Xo=Is[--Us],Is[Us]=null;for(;n===Qr;)Qr=hi[--pi],hi[pi]=null,rr=hi[--pi],hi[pi]=null,ir=hi[--pi],hi[pi]=null}var oi=null,li=null,Kt=!1,Ti=null;function Ch(n,i){var a=vi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Nh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,oi=n,li=wr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,oi=n,li=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Qr!==null?{id:ir,overflow:rr}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=vi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,oi=n,li=null,!0):!1;default:return!1}}function qc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function $c(n){if(Kt){var i=li;if(i){var a=i;if(!Nh(n,i)){if(qc(n))throw Error(t(418));i=wr(a.nextSibling);var l=oi;i&&Nh(n,i)?Ch(l,a):(n.flags=n.flags&-4097|2,Kt=!1,oi=n)}}else{if(qc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Kt=!1,oi=n}}}function Ph(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;oi=n}function qo(n){if(n!==oi)return!1;if(!Kt)return Ph(n),Kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Bc(n.type,n.memoizedProps)),i&&(i=li)){if(qc(n))throw Lh(),Error(t(418));for(;i;)Ch(n,i),i=wr(i.nextSibling)}if(Ph(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){li=wr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}li=null}}else li=oi?wr(n.stateNode.nextSibling):null;return!0}function Lh(){for(var n=li;n;)n=wr(n.nextSibling)}function Fs(){li=oi=null,Kt=!1}function Yc(n){Ti===null?Ti=[n]:Ti.push(n)}var v0=L.ReactCurrentBatchConfig;function za(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var l=a.stateNode}if(!l)throw Error(t(147,n));var d=l,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(b){var I=d.refs;b===null?delete I[_]:I[_]=b},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function $o(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Dh(n){var i=n._init;return i(n._payload)}function Ih(n){function i(te,W){if(n){var se=te.deletions;se===null?(te.deletions=[W],te.flags|=16):se.push(W)}}function a(te,W){if(!n)return null;for(;W!==null;)i(te,W),W=W.sibling;return null}function l(te,W){for(te=new Map;W!==null;)W.key!==null?te.set(W.key,W):te.set(W.index,W),W=W.sibling;return te}function d(te,W){return te=Fr(te,W),te.index=0,te.sibling=null,te}function _(te,W,se){return te.index=se,n?(se=te.alternate,se!==null?(se=se.index,se<W?(te.flags|=2,W):se):(te.flags|=2,W)):(te.flags|=1048576,W)}function b(te){return n&&te.alternate===null&&(te.flags|=2),te}function I(te,W,se,Ae){return W===null||W.tag!==6?(W=zu(se,te.mode,Ae),W.return=te,W):(W=d(W,se),W.return=te,W)}function H(te,W,se,Ae){var Ke=se.type;return Ke===E?Se(te,W,se.props.children,Ae,se.key):W!==null&&(W.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===de&&Dh(Ke)===W.type)?(Ae=d(W,se.props),Ae.ref=za(te,W,se),Ae.return=te,Ae):(Ae=vl(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=za(te,W,se),Ae.return=te,Ae)}function le(te,W,se,Ae){return W===null||W.tag!==4||W.stateNode.containerInfo!==se.containerInfo||W.stateNode.implementation!==se.implementation?(W=Hu(se,te.mode,Ae),W.return=te,W):(W=d(W,se.children||[]),W.return=te,W)}function Se(te,W,se,Ae,Ke){return W===null||W.tag!==7?(W=ls(se,te.mode,Ae,Ke),W.return=te,W):(W=d(W,se),W.return=te,W)}function be(te,W,se){if(typeof W=="string"&&W!==""||typeof W=="number")return W=zu(""+W,te.mode,se),W.return=te,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case O:return se=vl(W.type,W.key,W.props,null,te.mode,se),se.ref=za(te,null,W),se.return=te,se;case U:return W=Hu(W,te.mode,se),W.return=te,W;case de:var Ae=W._init;return be(te,Ae(W._payload),se)}if(qt(W)||X(W))return W=ls(W,te.mode,se,null),W.return=te,W;$o(te,W)}return null}function xe(te,W,se,Ae){var Ke=W!==null?W.key:null;if(typeof se=="string"&&se!==""||typeof se=="number")return Ke!==null?null:I(te,W,""+se,Ae);if(typeof se=="object"&&se!==null){switch(se.$$typeof){case O:return se.key===Ke?H(te,W,se,Ae):null;case U:return se.key===Ke?le(te,W,se,Ae):null;case de:return Ke=se._init,xe(te,W,Ke(se._payload),Ae)}if(qt(se)||X(se))return Ke!==null?null:Se(te,W,se,Ae,null);$o(te,se)}return null}function Be(te,W,se,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return te=te.get(se)||null,I(W,te,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case O:return te=te.get(Ae.key===null?se:Ae.key)||null,H(W,te,Ae,Ke);case U:return te=te.get(Ae.key===null?se:Ae.key)||null,le(W,te,Ae,Ke);case de:var tt=Ae._init;return Be(te,W,se,tt(Ae._payload),Ke)}if(qt(Ae)||X(Ae))return te=te.get(se)||null,Se(W,te,Ae,Ke,null);$o(W,Ae)}return null}function Xe(te,W,se,Ae){for(var Ke=null,tt=null,nt=W,at=W=0,Tn=null;nt!==null&&at<se.length;at++){nt.index>at?(Tn=nt,nt=null):Tn=nt.sibling;var Lt=xe(te,nt,se[at],Ae);if(Lt===null){nt===null&&(nt=Tn);break}n&&nt&&Lt.alternate===null&&i(te,nt),W=_(Lt,W,at),tt===null?Ke=Lt:tt.sibling=Lt,tt=Lt,nt=Tn}if(at===se.length)return a(te,nt),Kt&&es(te,at),Ke;if(nt===null){for(;at<se.length;at++)nt=be(te,se[at],Ae),nt!==null&&(W=_(nt,W,at),tt===null?Ke=nt:tt.sibling=nt,tt=nt);return Kt&&es(te,at),Ke}for(nt=l(te,nt);at<se.length;at++)Tn=Be(nt,te,at,se[at],Ae),Tn!==null&&(n&&Tn.alternate!==null&&nt.delete(Tn.key===null?at:Tn.key),W=_(Tn,W,at),tt===null?Ke=Tn:tt.sibling=Tn,tt=Tn);return n&&nt.forEach(function(kr){return i(te,kr)}),Kt&&es(te,at),Ke}function qe(te,W,se,Ae){var Ke=X(se);if(typeof Ke!="function")throw Error(t(150));if(se=Ke.call(se),se==null)throw Error(t(151));for(var tt=Ke=null,nt=W,at=W=0,Tn=null,Lt=se.next();nt!==null&&!Lt.done;at++,Lt=se.next()){nt.index>at?(Tn=nt,nt=null):Tn=nt.sibling;var kr=xe(te,nt,Lt.value,Ae);if(kr===null){nt===null&&(nt=Tn);break}n&&nt&&kr.alternate===null&&i(te,nt),W=_(kr,W,at),tt===null?Ke=kr:tt.sibling=kr,tt=kr,nt=Tn}if(Lt.done)return a(te,nt),Kt&&es(te,at),Ke;if(nt===null){for(;!Lt.done;at++,Lt=se.next())Lt=be(te,Lt.value,Ae),Lt!==null&&(W=_(Lt,W,at),tt===null?Ke=Lt:tt.sibling=Lt,tt=Lt);return Kt&&es(te,at),Ke}for(nt=l(te,nt);!Lt.done;at++,Lt=se.next())Lt=Be(nt,te,at,Lt.value,Ae),Lt!==null&&(n&&Lt.alternate!==null&&nt.delete(Lt.key===null?at:Lt.key),W=_(Lt,W,at),tt===null?Ke=Lt:tt.sibling=Lt,tt=Lt);return n&&nt.forEach(function(Z0){return i(te,Z0)}),Kt&&es(te,at),Ke}function dn(te,W,se,Ae){if(typeof se=="object"&&se!==null&&se.type===E&&se.key===null&&(se=se.props.children),typeof se=="object"&&se!==null){switch(se.$$typeof){case O:e:{for(var Ke=se.key,tt=W;tt!==null;){if(tt.key===Ke){if(Ke=se.type,Ke===E){if(tt.tag===7){a(te,tt.sibling),W=d(tt,se.props.children),W.return=te,te=W;break e}}else if(tt.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===de&&Dh(Ke)===tt.type){a(te,tt.sibling),W=d(tt,se.props),W.ref=za(te,tt,se),W.return=te,te=W;break e}a(te,tt);break}else i(te,tt);tt=tt.sibling}se.type===E?(W=ls(se.props.children,te.mode,Ae,se.key),W.return=te,te=W):(Ae=vl(se.type,se.key,se.props,null,te.mode,Ae),Ae.ref=za(te,W,se),Ae.return=te,te=Ae)}return b(te);case U:e:{for(tt=se.key;W!==null;){if(W.key===tt)if(W.tag===4&&W.stateNode.containerInfo===se.containerInfo&&W.stateNode.implementation===se.implementation){a(te,W.sibling),W=d(W,se.children||[]),W.return=te,te=W;break e}else{a(te,W);break}else i(te,W);W=W.sibling}W=Hu(se,te.mode,Ae),W.return=te,te=W}return b(te);case de:return tt=se._init,dn(te,W,tt(se._payload),Ae)}if(qt(se))return Xe(te,W,se,Ae);if(X(se))return qe(te,W,se,Ae);$o(te,se)}return typeof se=="string"&&se!==""||typeof se=="number"?(se=""+se,W!==null&&W.tag===6?(a(te,W.sibling),W=d(W,se),W.return=te,te=W):(a(te,W),W=zu(se,te.mode,Ae),W.return=te,te=W),b(te)):a(te,W)}return dn}var ks=Ih(!0),Uh=Ih(!1),Yo=Tr(null),Ko=null,Os=null,Kc=null;function Zc(){Kc=Os=Ko=null}function Jc(n){var i=Yo.current;Xt(Yo),n._currentValue=i}function Qc(n,i,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),n===a)break;n=n.return}}function Bs(n,i){Ko=n,Kc=Os=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ei=!0),n.firstContext=null)}function _i(n){var i=n._currentValue;if(Kc!==n)if(n={context:n,memoizedValue:i,next:null},Os===null){if(Ko===null)throw Error(t(308));Os=n,Ko.dependencies={lanes:0,firstContext:n}}else Os=Os.next=n;return i}var ts=null;function eu(n){ts===null?ts=[n]:ts.push(n)}function Fh(n,i,a,l){var d=i.interleaved;return d===null?(a.next=a,eu(i)):(a.next=d.next,d.next=a),i.interleaved=a,sr(n,l)}function sr(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Cr=!1;function tu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ar(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Nr(n,i,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(At&2)!==0){var d=l.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),l.pending=i,sr(n,a)}return d=l.interleaved,d===null?(i.next=i,eu(l)):(i.next=d.next,d.next=i),l.interleaved=i,sr(n,a)}function Zo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,mn(n,a)}}function Oh(n,i){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var d=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?d=_=b:_=_.next=b,a=a.next}while(a!==null);_===null?d=_=i:_=_.next=i}else d=_=i;a={baseState:l.baseState,firstBaseUpdate:d,lastBaseUpdate:_,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Jo(n,i,a,l){var d=n.updateQueue;Cr=!1;var _=d.firstBaseUpdate,b=d.lastBaseUpdate,I=d.shared.pending;if(I!==null){d.shared.pending=null;var H=I,le=H.next;H.next=null,b===null?_=le:b.next=le,b=H;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,I=Se.lastBaseUpdate,I!==b&&(I===null?Se.firstBaseUpdate=le:I.next=le,Se.lastBaseUpdate=H))}if(_!==null){var be=d.baseState;b=0,Se=le=H=null,I=_;do{var xe=I.lane,Be=I.eventTime;if((l&xe)===xe){Se!==null&&(Se=Se.next={eventTime:Be,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var Xe=n,qe=I;switch(xe=i,Be=a,qe.tag){case 1:if(Xe=qe.payload,typeof Xe=="function"){be=Xe.call(Be,be,xe);break e}be=Xe;break e;case 3:Xe.flags=Xe.flags&-65537|128;case 0:if(Xe=qe.payload,xe=typeof Xe=="function"?Xe.call(Be,be,xe):Xe,xe==null)break e;be=$({},be,xe);break e;case 2:Cr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,xe=d.effects,xe===null?d.effects=[I]:xe.push(I))}else Be={eventTime:Be,lane:xe,tag:I.tag,payload:I.payload,callback:I.callback,next:null},Se===null?(le=Se=Be,H=be):Se=Se.next=Be,b|=xe;if(I=I.next,I===null){if(I=d.shared.pending,I===null)break;xe=I,I=xe.next,xe.next=null,d.lastBaseUpdate=xe,d.shared.pending=null}}while(!0);if(Se===null&&(H=be),d.baseState=H,d.firstBaseUpdate=le,d.lastBaseUpdate=Se,i=d.shared.interleaved,i!==null){d=i;do b|=d.lane,d=d.next;while(d!==i)}else _===null&&(d.shared.lanes=0);rs|=b,n.lanes=b,n.memoizedState=be}}function Bh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var l=n[i],d=l.callback;if(d!==null){if(l.callback=null,l=a,typeof d!="function")throw Error(t(191,d));d.call(l)}}}var Ha={},Gi=Tr(Ha),Ga=Tr(Ha),Va=Tr(Ha);function ns(n){if(n===Ha)throw Error(t(174));return n}function nu(n,i){switch(Vt(Va,i),Vt(Ga,n),Vt(Gi,Ha),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ot(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ot(i,n)}Xt(Gi),Vt(Gi,i)}function zs(){Xt(Gi),Xt(Ga),Xt(Va)}function zh(n){ns(Va.current);var i=ns(Gi.current),a=Ot(i,n.type);i!==a&&(Vt(Ga,n),Vt(Gi,a))}function iu(n){Ga.current===n&&(Xt(Gi),Xt(Ga))}var en=Tr(0);function Qo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ru=[];function su(){for(var n=0;n<ru.length;n++)ru[n]._workInProgressVersionPrimary=null;ru.length=0}var el=L.ReactCurrentDispatcher,au=L.ReactCurrentBatchConfig,is=0,tn=null,vn=null,bn=null,tl=!1,Wa=!1,ja=0,x0=0;function On(){throw Error(t(321))}function ou(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!wi(n[a],i[a]))return!1;return!0}function lu(n,i,a,l,d,_){if(is=_,tn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,el.current=n===null||n.memoizedState===null?E0:b0,n=a(l,d),Wa){_=0;do{if(Wa=!1,ja=0,25<=_)throw Error(t(301));_+=1,bn=vn=null,i.updateQueue=null,el.current=w0,n=a(l,d)}while(Wa)}if(el.current=rl,i=vn!==null&&vn.next!==null,is=0,bn=vn=tn=null,tl=!1,i)throw Error(t(300));return n}function cu(){var n=ja!==0;return ja=0,n}function Vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bn===null?tn.memoizedState=bn=n:bn=bn.next=n,bn}function mi(){if(vn===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var i=bn===null?tn.memoizedState:bn.next;if(i!==null)bn=i,vn=n;else{if(n===null)throw Error(t(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},bn===null?tn.memoizedState=bn=n:bn=bn.next=n}return bn}function Xa(n,i){return typeof i=="function"?i(n):i}function uu(n){var i=mi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=vn,d=l.baseQueue,_=a.pending;if(_!==null){if(d!==null){var b=d.next;d.next=_.next,_.next=b}l.baseQueue=d=_,a.pending=null}if(d!==null){_=d.next,l=l.baseState;var I=b=null,H=null,le=_;do{var Se=le.lane;if((is&Se)===Se)H!==null&&(H=H.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),l=le.hasEagerState?le.eagerState:n(l,le.action);else{var be={lane:Se,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};H===null?(I=H=be,b=l):H=H.next=be,tn.lanes|=Se,rs|=Se}le=le.next}while(le!==null&&le!==_);H===null?b=l:H.next=I,wi(l,i.memoizedState)||(ei=!0),i.memoizedState=l,i.baseState=b,i.baseQueue=H,a.lastRenderedState=l}if(n=a.interleaved,n!==null){d=n;do _=d.lane,tn.lanes|=_,rs|=_,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function du(n){var i=mi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var l=a.dispatch,d=a.pending,_=i.memoizedState;if(d!==null){a.pending=null;var b=d=d.next;do _=n(_,b.action),b=b.next;while(b!==d);wi(_,i.memoizedState)||(ei=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,l]}function Hh(){}function Gh(n,i){var a=tn,l=mi(),d=i(),_=!wi(l.memoizedState,d);if(_&&(l.memoizedState=d,ei=!0),l=l.queue,fu(jh.bind(null,a,l,n),[n]),l.getSnapshot!==i||_||bn!==null&&bn.memoizedState.tag&1){if(a.flags|=2048,qa(9,Wh.bind(null,a,l,d,i),void 0,null),wn===null)throw Error(t(349));(is&30)!==0||Vh(a,i,d)}return d}function Vh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=tn.updateQueue,i===null?(i={lastEffect:null,stores:null},tn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Wh(n,i,a,l){i.value=a,i.getSnapshot=l,Xh(i)&&qh(n)}function jh(n,i,a){return a(function(){Xh(i)&&qh(n)})}function Xh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!wi(n,a)}catch{return!0}}function qh(n){var i=sr(n,1);i!==null&&Ni(i,n,1,-1)}function $h(n){var i=Vi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},i.queue=n,n=n.dispatch=M0.bind(null,tn,n),[i.memoizedState,n]}function qa(n,i,a,l){return n={tag:n,create:i,destroy:a,deps:l,next:null},i=tn.updateQueue,i===null?(i={lastEffect:null,stores:null},tn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,i.lastEffect=n)),n}function Yh(){return mi().memoizedState}function nl(n,i,a,l){var d=Vi();tn.flags|=n,d.memoizedState=qa(1|i,a,void 0,l===void 0?null:l)}function il(n,i,a,l){var d=mi();l=l===void 0?null:l;var _=void 0;if(vn!==null){var b=vn.memoizedState;if(_=b.destroy,l!==null&&ou(l,b.deps)){d.memoizedState=qa(i,a,_,l);return}}tn.flags|=n,d.memoizedState=qa(1|i,a,_,l)}function Kh(n,i){return nl(8390656,8,n,i)}function fu(n,i){return il(2048,8,n,i)}function Zh(n,i){return il(4,2,n,i)}function Jh(n,i){return il(4,4,n,i)}function Qh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function ep(n,i,a){return a=a!=null?a.concat([n]):null,il(4,4,Qh.bind(null,i,n),a)}function hu(){}function tp(n,i){var a=mi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&ou(i,l[1])?l[0]:(a.memoizedState=[n,i],n)}function np(n,i){var a=mi();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&ou(i,l[1])?l[0]:(n=n(),a.memoizedState=[n,i],n)}function ip(n,i,a){return(is&21)===0?(n.baseState&&(n.baseState=!1,ei=!0),n.memoizedState=a):(wi(a,i)||(a=Ft(),tn.lanes|=a,rs|=a,n.baseState=!0),i)}function y0(n,i){var a=Ye;Ye=a!==0&&4>a?a:4,n(!0);var l=au.transition;au.transition={};try{n(!1),i()}finally{Ye=a,au.transition=l}}function rp(){return mi().memoizedState}function S0(n,i,a){var l=Ir(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},sp(n))ap(i,a);else if(a=Fh(n,i,a,l),a!==null){var d=Xn();Ni(a,n,l,d),op(a,i,l)}}function M0(n,i,a){var l=Ir(n),d={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(sp(n))ap(i,d);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var b=i.lastRenderedState,I=_(b,a);if(d.hasEagerState=!0,d.eagerState=I,wi(I,b)){var H=i.interleaved;H===null?(d.next=d,eu(i)):(d.next=H.next,H.next=d),i.interleaved=d;return}}catch{}finally{}a=Fh(n,i,d,l),a!==null&&(d=Xn(),Ni(a,n,l,d),op(a,i,l))}}function sp(n){var i=n.alternate;return n===tn||i!==null&&i===tn}function ap(n,i){Wa=tl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function op(n,i,a){if((a&4194240)!==0){var l=i.lanes;l&=n.pendingLanes,a|=l,i.lanes=a,mn(n,a)}}var rl={readContext:_i,useCallback:On,useContext:On,useEffect:On,useImperativeHandle:On,useInsertionEffect:On,useLayoutEffect:On,useMemo:On,useReducer:On,useRef:On,useState:On,useDebugValue:On,useDeferredValue:On,useTransition:On,useMutableSource:On,useSyncExternalStore:On,useId:On,unstable_isNewReconciler:!1},E0={readContext:_i,useCallback:function(n,i){return Vi().memoizedState=[n,i===void 0?null:i],n},useContext:_i,useEffect:Kh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,nl(4194308,4,Qh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return nl(4194308,4,n,i)},useInsertionEffect:function(n,i){return nl(4,2,n,i)},useMemo:function(n,i){var a=Vi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var l=Vi();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},l.queue=n,n=n.dispatch=S0.bind(null,tn,n),[l.memoizedState,n]},useRef:function(n){var i=Vi();return n={current:n},i.memoizedState=n},useState:$h,useDebugValue:hu,useDeferredValue:function(n){return Vi().memoizedState=n},useTransition:function(){var n=$h(!1),i=n[0];return n=y0.bind(null,n[1]),Vi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var l=tn,d=Vi();if(Kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),wn===null)throw Error(t(349));(is&30)!==0||Vh(l,i,a)}d.memoizedState=a;var _={value:a,getSnapshot:i};return d.queue=_,Kh(jh.bind(null,l,_,n),[n]),l.flags|=2048,qa(9,Wh.bind(null,l,_,a,i),void 0,null),a},useId:function(){var n=Vi(),i=wn.identifierPrefix;if(Kt){var a=rr,l=ir;a=(l&~(1<<32-Z(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=ja++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=x0++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},b0={readContext:_i,useCallback:tp,useContext:_i,useEffect:fu,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Jh,useMemo:np,useReducer:uu,useRef:Yh,useState:function(){return uu(Xa)},useDebugValue:hu,useDeferredValue:function(n){var i=mi();return ip(i,vn.memoizedState,n)},useTransition:function(){var n=uu(Xa)[0],i=mi().memoizedState;return[n,i]},useMutableSource:Hh,useSyncExternalStore:Gh,useId:rp,unstable_isNewReconciler:!1},w0={readContext:_i,useCallback:tp,useContext:_i,useEffect:fu,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Jh,useMemo:np,useReducer:du,useRef:Yh,useState:function(){return du(Xa)},useDebugValue:hu,useDeferredValue:function(n){var i=mi();return vn===null?i.memoizedState=n:ip(i,vn.memoizedState,n)},useTransition:function(){var n=du(Xa)[0],i=mi().memoizedState;return[n,i]},useMutableSource:Hh,useSyncExternalStore:Gh,useId:rp,unstable_isNewReconciler:!1};function Ai(n,i){if(n&&n.defaultProps){i=$({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function pu(n,i,a,l){i=n.memoizedState,a=a(l,i),a=a==null?i:$({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var sl={isMounted:function(n){return(n=n._reactInternals)?ki(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var l=Xn(),d=Ir(n),_=ar(l,d);_.payload=i,a!=null&&(_.callback=a),i=Nr(n,_,d),i!==null&&(Ni(i,n,d,l),Zo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var l=Xn(),d=Ir(n),_=ar(l,d);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=Nr(n,_,d),i!==null&&(Ni(i,n,d,l),Zo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Xn(),l=Ir(n),d=ar(a,l);d.tag=2,i!=null&&(d.callback=i),i=Nr(n,d,l),i!==null&&(Ni(i,n,l,a),Zo(i,n,l))}};function lp(n,i,a,l,d,_,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,_,b):i.prototype&&i.prototype.isPureReactComponent?!Da(a,l)||!Da(d,_):!0}function cp(n,i,a){var l=!1,d=Ar,_=i.contextType;return typeof _=="object"&&_!==null?_=_i(_):(d=Qn(i)?Jr:kn.current,l=i.contextTypes,_=(l=l!=null)?Ds(n,d):Ar),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=sl,n.stateNode=i,i._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=_),i}function up(n,i,a,l){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==n&&sl.enqueueReplaceState(i,i.state,null)}function _u(n,i,a,l){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},tu(n);var _=i.contextType;typeof _=="object"&&_!==null?d.context=_i(_):(_=Qn(i)?Jr:kn.current,d.context=Ds(n,_)),d.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(pu(n,i,_,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&sl.enqueueReplaceState(d,d.state,null),Jo(n,a,d,l),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Hs(n,i){try{var a="",l=i;do a+=me(l),l=l.return;while(l);var d=a}catch(_){d=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:d,digest:null}}function mu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function gu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var T0=typeof WeakMap=="function"?WeakMap:Map;function dp(n,i,a){a=ar(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){fl||(fl=!0,Lu=l),gu(n,i)},a}function fp(n,i,a){a=ar(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var d=i.value;a.payload=function(){return l(d)},a.callback=function(){gu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){gu(n,i),typeof l!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function hp(n,i,a){var l=n.pingCache;if(l===null){l=n.pingCache=new T0;var d=new Set;l.set(i,d)}else d=l.get(i),d===void 0&&(d=new Set,l.set(i,d));d.has(a)||(d.add(a),n=z0.bind(null,n,i,a),i.then(n,n))}function pp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function _p(n,i,a,l,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ar(-1,1),i.tag=2,Nr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var A0=L.ReactCurrentOwner,ei=!1;function jn(n,i,a,l){i.child=n===null?Uh(i,null,a,l):ks(i,n.child,a,l)}function mp(n,i,a,l,d){a=a.render;var _=i.ref;return Bs(i,d),l=lu(n,i,a,l,_,d),a=cu(),n!==null&&!ei?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,or(n,i,d)):(Kt&&a&&jc(i),i.flags|=1,jn(n,i,l,d),i.child)}function gp(n,i,a,l,d){if(n===null){var _=a.type;return typeof _=="function"&&!Bu(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,vp(n,i,_,l,d)):(n=vl(a.type,null,l,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&d)===0){var b=_.memoizedProps;if(a=a.compare,a=a!==null?a:Da,a(b,l)&&n.ref===i.ref)return or(n,i,d)}return i.flags|=1,n=Fr(_,l),n.ref=i.ref,n.return=i,i.child=n}function vp(n,i,a,l,d){if(n!==null){var _=n.memoizedProps;if(Da(_,l)&&n.ref===i.ref)if(ei=!1,i.pendingProps=l=_,(n.lanes&d)!==0)(n.flags&131072)!==0&&(ei=!0);else return i.lanes=n.lanes,or(n,i,d)}return vu(n,i,a,l,d)}function xp(n,i,a){var l=i.pendingProps,d=l.children,_=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Vs,ci),ci|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Vt(Vs,ci),ci|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=_!==null?_.baseLanes:a,Vt(Vs,ci),ci|=l}else _!==null?(l=_.baseLanes|a,i.memoizedState=null):l=a,Vt(Vs,ci),ci|=l;return jn(n,i,d,a),i.child}function yp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function vu(n,i,a,l,d){var _=Qn(a)?Jr:kn.current;return _=Ds(i,_),Bs(i,d),a=lu(n,i,a,l,_,d),l=cu(),n!==null&&!ei?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,or(n,i,d)):(Kt&&l&&jc(i),i.flags|=1,jn(n,i,a,d),i.child)}function Sp(n,i,a,l,d){if(Qn(a)){var _=!0;Vo(i)}else _=!1;if(Bs(i,d),i.stateNode===null)ol(n,i),cp(i,a,l),_u(i,a,l,d),l=!0;else if(n===null){var b=i.stateNode,I=i.memoizedProps;b.props=I;var H=b.context,le=a.contextType;typeof le=="object"&&le!==null?le=_i(le):(le=Qn(a)?Jr:kn.current,le=Ds(i,le));var Se=a.getDerivedStateFromProps,be=typeof Se=="function"||typeof b.getSnapshotBeforeUpdate=="function";be||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(I!==l||H!==le)&&up(i,b,l,le),Cr=!1;var xe=i.memoizedState;b.state=xe,Jo(i,l,b,d),H=i.memoizedState,I!==l||xe!==H||Jn.current||Cr?(typeof Se=="function"&&(pu(i,a,Se,l),H=i.memoizedState),(I=Cr||lp(i,a,I,l,xe,H,le))?(be||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=H),b.props=l,b.state=H,b.context=le,l=I):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{b=i.stateNode,kh(n,i),I=i.memoizedProps,le=i.type===i.elementType?I:Ai(i.type,I),b.props=le,be=i.pendingProps,xe=b.context,H=a.contextType,typeof H=="object"&&H!==null?H=_i(H):(H=Qn(a)?Jr:kn.current,H=Ds(i,H));var Be=a.getDerivedStateFromProps;(Se=typeof Be=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(I!==be||xe!==H)&&up(i,b,l,H),Cr=!1,xe=i.memoizedState,b.state=xe,Jo(i,l,b,d);var Xe=i.memoizedState;I!==be||xe!==Xe||Jn.current||Cr?(typeof Be=="function"&&(pu(i,a,Be,l),Xe=i.memoizedState),(le=Cr||lp(i,a,le,l,xe,Xe,H)||!1)?(Se||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(l,Xe,H),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(l,Xe,H)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||I===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=Xe),b.props=l,b.state=Xe,b.context=H,l=le):(typeof b.componentDidUpdate!="function"||I===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),l=!1)}return xu(n,i,a,l,_,d)}function xu(n,i,a,l,d,_){yp(n,i);var b=(i.flags&128)!==0;if(!l&&!b)return d&&Th(i,a,!1),or(n,i,_);l=i.stateNode,A0.current=i;var I=b&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,n!==null&&b?(i.child=ks(i,n.child,null,_),i.child=ks(i,null,I,_)):jn(n,i,I,_),i.memoizedState=l.state,d&&Th(i,a,!0),i.child}function Mp(n){var i=n.stateNode;i.pendingContext?bh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&bh(n,i.context,!1),nu(n,i.containerInfo)}function Ep(n,i,a,l,d){return Fs(),Yc(d),i.flags|=256,jn(n,i,a,l),i.child}var yu={dehydrated:null,treeContext:null,retryLane:0};function Su(n){return{baseLanes:n,cachePool:null,transitions:null}}function bp(n,i,a){var l=i.pendingProps,d=en.current,_=!1,b=(i.flags&128)!==0,I;if((I=b)||(I=n!==null&&n.memoizedState===null?!1:(d&2)!==0),I?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Vt(en,d&1),n===null)return $c(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=l.children,n=l.fallback,_?(l=i.mode,_=i.child,b={mode:"hidden",children:b},(l&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=b):_=xl(b,l,0,null),n=ls(n,l,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Su(a),i.memoizedState=yu,n):Mu(i,b));if(d=n.memoizedState,d!==null&&(I=d.dehydrated,I!==null))return R0(n,i,b,l,I,d,a);if(_){_=l.fallback,b=i.mode,d=n.child,I=d.sibling;var H={mode:"hidden",children:l.children};return(b&1)===0&&i.child!==d?(l=i.child,l.childLanes=0,l.pendingProps=H,i.deletions=null):(l=Fr(d,H),l.subtreeFlags=d.subtreeFlags&14680064),I!==null?_=Fr(I,_):(_=ls(_,b,a,null),_.flags|=2),_.return=i,l.return=i,l.sibling=_,i.child=l,l=_,_=i.child,b=n.child.memoizedState,b=b===null?Su(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},_.memoizedState=b,_.childLanes=n.childLanes&~a,i.memoizedState=yu,l}return _=n.child,n=_.sibling,l=Fr(_,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=l,i.memoizedState=null,l}function Mu(n,i){return i=xl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function al(n,i,a,l){return l!==null&&Yc(l),ks(i,n.child,null,a),n=Mu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function R0(n,i,a,l,d,_,b){if(a)return i.flags&256?(i.flags&=-257,l=mu(Error(t(422))),al(n,i,b,l)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=l.fallback,d=i.mode,l=xl({mode:"visible",children:l.children},d,0,null),_=ls(_,d,b,null),_.flags|=2,l.return=i,_.return=i,l.sibling=_,i.child=l,(i.mode&1)!==0&&ks(i,n.child,null,b),i.child.memoizedState=Su(b),i.memoizedState=yu,_);if((i.mode&1)===0)return al(n,i,b,null);if(d.data==="$!"){if(l=d.nextSibling&&d.nextSibling.dataset,l)var I=l.dgst;return l=I,_=Error(t(419)),l=mu(_,l,void 0),al(n,i,b,l)}if(I=(b&n.childLanes)!==0,ei||I){if(l=wn,l!==null){switch(b&-b){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(l.suspendedLanes|b))!==0?0:d,d!==0&&d!==_.retryLane&&(_.retryLane=d,sr(n,d),Ni(l,n,d,-1))}return Ou(),l=mu(Error(t(421))),al(n,i,b,l)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=H0.bind(null,n),d._reactRetry=i,null):(n=_.treeContext,li=wr(d.nextSibling),oi=i,Kt=!0,Ti=null,n!==null&&(hi[pi++]=ir,hi[pi++]=rr,hi[pi++]=Qr,ir=n.id,rr=n.overflow,Qr=i),i=Mu(i,l.children),i.flags|=4096,i)}function wp(n,i,a){n.lanes|=i;var l=n.alternate;l!==null&&(l.lanes|=i),Qc(n.return,i,a)}function Eu(n,i,a,l,d){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:d}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=l,_.tail=a,_.tailMode=d)}function Tp(n,i,a){var l=i.pendingProps,d=l.revealOrder,_=l.tail;if(jn(n,i,l.children,a),l=en.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&wp(n,a,i);else if(n.tag===19)wp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Vt(en,l),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Qo(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Eu(i,!1,d,a,_);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Qo(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Eu(i,!0,a,null,_);break;case"together":Eu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ol(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function or(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),rs|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Fr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Fr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function C0(n,i,a){switch(i.tag){case 3:Mp(i),Fs();break;case 5:zh(i);break;case 1:Qn(i.type)&&Vo(i);break;case 4:nu(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,d=i.memoizedProps.value;Vt(Yo,l._currentValue),l._currentValue=d;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Vt(en,en.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?bp(n,i,a):(Vt(en,en.current&1),n=or(n,i,a),n!==null?n.sibling:null);Vt(en,en.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(n.flags&128)!==0){if(l)return Tp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Vt(en,en.current),l)break;return null;case 22:case 23:return i.lanes=0,xp(n,i,a)}return or(n,i,a)}var Ap,bu,Rp,Cp;Ap=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},bu=function(){},Rp=function(n,i,a,l){var d=n.memoizedProps;if(d!==l){n=i.stateNode,ns(Gi.current);var _=null;switch(a){case"input":d=mt(n,d),l=mt(n,l),_=[];break;case"select":d=$({},d,{value:void 0}),l=$({},l,{value:void 0}),_=[];break;case"textarea":d=Un(n,d),l=Un(n,l),_=[];break;default:typeof d.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=zo)}_e(a,l);var b;a=null;for(le in d)if(!l.hasOwnProperty(le)&&d.hasOwnProperty(le)&&d[le]!=null)if(le==="style"){var I=d[le];for(b in I)I.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(o.hasOwnProperty(le)?_||(_=[]):(_=_||[]).push(le,null));for(le in l){var H=l[le];if(I=d!=null?d[le]:void 0,l.hasOwnProperty(le)&&H!==I&&(H!=null||I!=null))if(le==="style")if(I){for(b in I)!I.hasOwnProperty(b)||H&&H.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in H)H.hasOwnProperty(b)&&I[b]!==H[b]&&(a||(a={}),a[b]=H[b])}else a||(_||(_=[]),_.push(le,a)),a=H;else le==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,I=I?I.__html:void 0,H!=null&&I!==H&&(_=_||[]).push(le,H)):le==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(le,""+H):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(o.hasOwnProperty(le)?(H!=null&&le==="onScroll"&&jt("scroll",n),_||I===H||(_=[])):(_=_||[]).push(le,H))}a&&(_=_||[]).push("style",a);var le=_;(i.updateQueue=le)&&(i.flags|=4)}},Cp=function(n,i,a,l){a!==l&&(i.flags|=4)};function $a(n,i){if(!Kt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags&14680064,l|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags,l|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=l,n.childLanes=a,i}function N0(n,i,a){var l=i.pendingProps;switch(Xc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(i),null;case 1:return Qn(i.type)&&Go(),Bn(i),null;case 3:return l=i.stateNode,zs(),Xt(Jn),Xt(kn),su(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(qo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Ti!==null&&(Uu(Ti),Ti=null))),bu(n,i),Bn(i),null;case 5:iu(i);var d=ns(Va.current);if(a=i.type,n!==null&&i.stateNode!=null)Rp(n,i,a,l,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(t(166));return Bn(i),null}if(n=ns(Gi.current),qo(i)){l=i.stateNode,a=i.type;var _=i.memoizedProps;switch(l[Hi]=i,l[Oa]=_,n=(i.mode&1)!==0,a){case"dialog":jt("cancel",l),jt("close",l);break;case"iframe":case"object":case"embed":jt("load",l);break;case"video":case"audio":for(d=0;d<Ua.length;d++)jt(Ua[d],l);break;case"source":jt("error",l);break;case"img":case"image":case"link":jt("error",l),jt("load",l);break;case"details":jt("toggle",l);break;case"input":fn(l,_),jt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!_.multiple},jt("invalid",l);break;case"textarea":Vn(l,_),jt("invalid",l)}_e(a,_),d=null;for(var b in _)if(_.hasOwnProperty(b)){var I=_[b];b==="children"?typeof I=="string"?l.textContent!==I&&(_.suppressHydrationWarning!==!0&&Bo(l.textContent,I,n),d=["children",I]):typeof I=="number"&&l.textContent!==""+I&&(_.suppressHydrationWarning!==!0&&Bo(l.textContent,I,n),d=["children",""+I]):o.hasOwnProperty(b)&&I!=null&&b==="onScroll"&&jt("scroll",l)}switch(a){case"input":et(l),Gt(l,_,!0);break;case"textarea":et(l),Wn(l);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(l.onclick=zo)}l=d,i.updateQueue=l,l!==null&&(i.flags|=4)}else{b=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Bt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=b.createElement(a,{is:l.is}):(n=b.createElement(a),a==="select"&&(b=n,l.multiple?b.multiple=!0:l.size&&(b.size=l.size))):n=b.createElementNS(n,a),n[Hi]=i,n[Oa]=l,Ap(n,i,!1,!1),i.stateNode=n;e:{switch(b=Re(a,l),a){case"dialog":jt("cancel",n),jt("close",n),d=l;break;case"iframe":case"object":case"embed":jt("load",n),d=l;break;case"video":case"audio":for(d=0;d<Ua.length;d++)jt(Ua[d],n);d=l;break;case"source":jt("error",n),d=l;break;case"img":case"image":case"link":jt("error",n),jt("load",n),d=l;break;case"details":jt("toggle",n),d=l;break;case"input":fn(n,l),d=mt(n,l),jt("invalid",n);break;case"option":d=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},d=$({},l,{value:void 0}),jt("invalid",n);break;case"textarea":Vn(n,l),d=Un(n,l),jt("invalid",n);break;default:d=l}_e(a,d),I=d;for(_ in I)if(I.hasOwnProperty(_)){var H=I[_];_==="style"?ee(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&on(n,H)):_==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&Qe(n,H):typeof H=="number"&&Qe(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&jt("scroll",n):H!=null&&k(n,_,H,b))}switch(a){case"input":et(n),Gt(n,l,!1);break;case"textarea":et(n),Wn(n);break;case"option":l.value!=null&&n.setAttribute("value",""+ge(l.value));break;case"select":n.multiple=!!l.multiple,_=l.value,_!=null?_n(n,!!l.multiple,_,!1):l.defaultValue!=null&&_n(n,!!l.multiple,l.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=zo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Bn(i),null;case 6:if(n&&i.stateNode!=null)Cp(n,i,n.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(t(166));if(a=ns(Va.current),ns(Gi.current),qo(i)){if(l=i.stateNode,a=i.memoizedProps,l[Hi]=i,(_=l.nodeValue!==a)&&(n=oi,n!==null))switch(n.tag){case 3:Bo(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Bo(l.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[Hi]=i,i.stateNode=l}return Bn(i),null;case 13:if(Xt(en),l=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Kt&&li!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Lh(),Fs(),i.flags|=98560,_=!1;else if(_=qo(i),l!==null&&l.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Hi]=i}else Fs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Bn(i),_=!1}else Ti!==null&&(Uu(Ti),Ti=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(en.current&1)!==0?xn===0&&(xn=3):Ou())),i.updateQueue!==null&&(i.flags|=4),Bn(i),null);case 4:return zs(),bu(n,i),n===null&&Fa(i.stateNode.containerInfo),Bn(i),null;case 10:return Jc(i.type._context),Bn(i),null;case 17:return Qn(i.type)&&Go(),Bn(i),null;case 19:if(Xt(en),_=i.memoizedState,_===null)return Bn(i),null;if(l=(i.flags&128)!==0,b=_.rendering,b===null)if(l)$a(_,!1);else{if(xn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Qo(n),b!==null){for(i.flags|=128,$a(_,!1),l=b.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)_=a,n=l,_.flags&=14680066,b=_.alternate,b===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=b.childLanes,_.lanes=b.lanes,_.child=b.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=b.memoizedProps,_.memoizedState=b.memoizedState,_.updateQueue=b.updateQueue,_.type=b.type,n=b.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Vt(en,en.current&1|2),i.child}n=n.sibling}_.tail!==null&&$t()>Ws&&(i.flags|=128,l=!0,$a(_,!1),i.lanes=4194304)}else{if(!l)if(n=Qo(b),n!==null){if(i.flags|=128,l=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),$a(_,!0),_.tail===null&&_.tailMode==="hidden"&&!b.alternate&&!Kt)return Bn(i),null}else 2*$t()-_.renderingStartTime>Ws&&a!==1073741824&&(i.flags|=128,l=!0,$a(_,!1),i.lanes=4194304);_.isBackwards?(b.sibling=i.child,i.child=b):(a=_.last,a!==null?a.sibling=b:i.child=b,_.last=b)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=$t(),i.sibling=null,a=en.current,Vt(en,l?a&1|2:a&1),i):(Bn(i),null);case 22:case 23:return ku(),l=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(ci&1073741824)!==0&&(Bn(i),i.subtreeFlags&6&&(i.flags|=8192)):Bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function P0(n,i){switch(Xc(i),i.tag){case 1:return Qn(i.type)&&Go(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return zs(),Xt(Jn),Xt(kn),su(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return iu(i),null;case 13:if(Xt(en),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Fs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(en),null;case 4:return zs(),null;case 10:return Jc(i.type._context),null;case 22:case 23:return ku(),null;case 24:return null;default:return null}}var ll=!1,zn=!1,L0=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function Gs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){cn(n,i,l)}else a.current=null}function wu(n,i,a){try{a()}catch(l){cn(n,i,l)}}var Np=!1;function D0(n,i){if(kc=Ro,n=lh(),Cc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var d=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var b=0,I=-1,H=-1,le=0,Se=0,be=n,xe=null;t:for(;;){for(var Be;be!==a||d!==0&&be.nodeType!==3||(I=b+d),be!==_||l!==0&&be.nodeType!==3||(H=b+l),be.nodeType===3&&(b+=be.nodeValue.length),(Be=be.firstChild)!==null;)xe=be,be=Be;for(;;){if(be===n)break t;if(xe===a&&++le===d&&(I=b),xe===_&&++Se===l&&(H=b),(Be=be.nextSibling)!==null)break;be=xe,xe=be.parentNode}be=Be}a=I===-1||H===-1?null:{start:I,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Oc={focusedElem:n,selectionRange:a},Ro=!1,Ge=i;Ge!==null;)if(i=Ge,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ge=n;else for(;Ge!==null;){i=Ge;try{var Xe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Xe!==null){var qe=Xe.memoizedProps,dn=Xe.memoizedState,te=i.stateNode,W=te.getSnapshotBeforeUpdate(i.elementType===i.type?qe:Ai(i.type,qe),dn);te.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var se=i.stateNode.containerInfo;se.nodeType===1?se.textContent="":se.nodeType===9&&se.documentElement&&se.removeChild(se.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){cn(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Ge=n;break}Ge=i.return}return Xe=Np,Np=!1,Xe}function Ya(n,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var d=l=l.next;do{if((d.tag&n)===n){var _=d.destroy;d.destroy=void 0,_!==void 0&&wu(i,a,_)}d=d.next}while(d!==l)}}function cl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function Tu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Pp(n){var i=n.alternate;i!==null&&(n.alternate=null,Pp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Hi],delete i[Oa],delete i[Gc],delete i[_0],delete i[m0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Lp(n){return n.tag===5||n.tag===3||n.tag===4}function Dp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Lp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Au(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=zo));else if(l!==4&&(n=n.child,n!==null))for(Au(n,i,a),n=n.sibling;n!==null;)Au(n,i,a),n=n.sibling}function Ru(n,i,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(Ru(n,i,a),n=n.sibling;n!==null;)Ru(n,i,a),n=n.sibling}var Nn=null,Ri=!1;function Pr(n,i,a){for(a=a.child;a!==null;)Ip(n,i,a),a=a.sibling}function Ip(n,i,a){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(z,a)}catch{}switch(a.tag){case 5:zn||Gs(a,i);case 6:var l=Nn,d=Ri;Nn=null,Pr(n,i,a),Nn=l,Ri=d,Nn!==null&&(Ri?(n=Nn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Nn.removeChild(a.stateNode));break;case 18:Nn!==null&&(Ri?(n=Nn,a=a.stateNode,n.nodeType===8?Hc(n.parentNode,a):n.nodeType===1&&Hc(n,a),Aa(n)):Hc(Nn,a.stateNode));break;case 4:l=Nn,d=Ri,Nn=a.stateNode.containerInfo,Ri=!0,Pr(n,i,a),Nn=l,Ri=d;break;case 0:case 11:case 14:case 15:if(!zn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){d=l=l.next;do{var _=d,b=_.destroy;_=_.tag,b!==void 0&&((_&2)!==0||(_&4)!==0)&&wu(a,i,b),d=d.next}while(d!==l)}Pr(n,i,a);break;case 1:if(!zn&&(Gs(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(I){cn(a,i,I)}Pr(n,i,a);break;case 21:Pr(n,i,a);break;case 22:a.mode&1?(zn=(l=zn)||a.memoizedState!==null,Pr(n,i,a),zn=l):Pr(n,i,a);break;default:Pr(n,i,a)}}function Up(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new L0),i.forEach(function(l){var d=G0.bind(null,n,l);a.has(l)||(a.add(l),l.then(d,d))})}}function Ci(n,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var d=a[l];try{var _=n,b=i,I=b;e:for(;I!==null;){switch(I.tag){case 5:Nn=I.stateNode,Ri=!1;break e;case 3:Nn=I.stateNode.containerInfo,Ri=!0;break e;case 4:Nn=I.stateNode.containerInfo,Ri=!0;break e}I=I.return}if(Nn===null)throw Error(t(160));Ip(_,b,d),Nn=null,Ri=!1;var H=d.alternate;H!==null&&(H.return=null),d.return=null}catch(le){cn(d,i,le)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Fp(i,n),i=i.sibling}function Fp(n,i){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ci(i,n),Wi(n),l&4){try{Ya(3,n,n.return),cl(3,n)}catch(qe){cn(n,n.return,qe)}try{Ya(5,n,n.return)}catch(qe){cn(n,n.return,qe)}}break;case 1:Ci(i,n),Wi(n),l&512&&a!==null&&Gs(a,a.return);break;case 5:if(Ci(i,n),Wi(n),l&512&&a!==null&&Gs(a,a.return),n.flags&32){var d=n.stateNode;try{Qe(d,"")}catch(qe){cn(n,n.return,qe)}}if(l&4&&(d=n.stateNode,d!=null)){var _=n.memoizedProps,b=a!==null?a.memoizedProps:_,I=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{I==="input"&&_.type==="radio"&&_.name!=null&&an(d,_),Re(I,b);var le=Re(I,_);for(b=0;b<H.length;b+=2){var Se=H[b],be=H[b+1];Se==="style"?ee(d,be):Se==="dangerouslySetInnerHTML"?on(d,be):Se==="children"?Qe(d,be):k(d,Se,be,le)}switch(I){case"input":Mn(d,_);break;case"textarea":j(d,_);break;case"select":var xe=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!_.multiple;var Be=_.value;Be!=null?_n(d,!!_.multiple,Be,!1):xe!==!!_.multiple&&(_.defaultValue!=null?_n(d,!!_.multiple,_.defaultValue,!0):_n(d,!!_.multiple,_.multiple?[]:"",!1))}d[Oa]=_}catch(qe){cn(n,n.return,qe)}}break;case 6:if(Ci(i,n),Wi(n),l&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,_=n.memoizedProps;try{d.nodeValue=_}catch(qe){cn(n,n.return,qe)}}break;case 3:if(Ci(i,n),Wi(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Aa(i.containerInfo)}catch(qe){cn(n,n.return,qe)}break;case 4:Ci(i,n),Wi(n);break;case 13:Ci(i,n),Wi(n),d=n.child,d.flags&8192&&(_=d.memoizedState!==null,d.stateNode.isHidden=_,!_||d.alternate!==null&&d.alternate.memoizedState!==null||(Pu=$t())),l&4&&Up(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(zn=(le=zn)||Se,Ci(i,n),zn=le):Ci(i,n),Wi(n),l&8192){if(le=n.memoizedState!==null,(n.stateNode.isHidden=le)&&!Se&&(n.mode&1)!==0)for(Ge=n,Se=n.child;Se!==null;){for(be=Ge=Se;Ge!==null;){switch(xe=Ge,Be=xe.child,xe.tag){case 0:case 11:case 14:case 15:Ya(4,xe,xe.return);break;case 1:Gs(xe,xe.return);var Xe=xe.stateNode;if(typeof Xe.componentWillUnmount=="function"){l=xe,a=xe.return;try{i=l,Xe.props=i.memoizedProps,Xe.state=i.memoizedState,Xe.componentWillUnmount()}catch(qe){cn(l,a,qe)}}break;case 5:Gs(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Bp(be);continue}}Be!==null?(Be.return=xe,Ge=Be):Bp(be)}Se=Se.sibling}e:for(Se=null,be=n;;){if(be.tag===5){if(Se===null){Se=be;try{d=be.stateNode,le?(_=d.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(I=be.stateNode,H=be.memoizedProps.style,b=H!=null&&H.hasOwnProperty("display")?H.display:null,I.style.display=w("display",b))}catch(qe){cn(n,n.return,qe)}}}else if(be.tag===6){if(Se===null)try{be.stateNode.nodeValue=le?"":be.memoizedProps}catch(qe){cn(n,n.return,qe)}}else if((be.tag!==22&&be.tag!==23||be.memoizedState===null||be===n)&&be.child!==null){be.child.return=be,be=be.child;continue}if(be===n)break e;for(;be.sibling===null;){if(be.return===null||be.return===n)break e;Se===be&&(Se=null),be=be.return}Se===be&&(Se=null),be.sibling.return=be.return,be=be.sibling}}break;case 19:Ci(i,n),Wi(n),l&4&&Up(n);break;case 21:break;default:Ci(i,n),Wi(n)}}function Wi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Lp(a)){var l=a;break e}a=a.return}throw Error(t(160))}switch(l.tag){case 5:var d=l.stateNode;l.flags&32&&(Qe(d,""),l.flags&=-33);var _=Dp(n);Ru(n,_,d);break;case 3:case 4:var b=l.stateNode.containerInfo,I=Dp(n);Au(n,I,b);break;default:throw Error(t(161))}}catch(H){cn(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function I0(n,i,a){Ge=n,kp(n)}function kp(n,i,a){for(var l=(n.mode&1)!==0;Ge!==null;){var d=Ge,_=d.child;if(d.tag===22&&l){var b=d.memoizedState!==null||ll;if(!b){var I=d.alternate,H=I!==null&&I.memoizedState!==null||zn;I=ll;var le=zn;if(ll=b,(zn=H)&&!le)for(Ge=d;Ge!==null;)b=Ge,H=b.child,b.tag===22&&b.memoizedState!==null?zp(d):H!==null?(H.return=b,Ge=H):zp(d);for(;_!==null;)Ge=_,kp(_),_=_.sibling;Ge=d,ll=I,zn=le}Op(n)}else(d.subtreeFlags&8772)!==0&&_!==null?(_.return=d,Ge=_):Op(n)}}function Op(n){for(;Ge!==null;){var i=Ge;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:zn||cl(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!zn)if(a===null)l.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:Ai(i.type,a.memoizedProps);l.componentDidUpdate(d,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&Bh(i,_,l);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Bh(i,b,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var le=i.alternate;if(le!==null){var Se=le.memoizedState;if(Se!==null){var be=Se.dehydrated;be!==null&&Aa(be)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}zn||i.flags&512&&Tu(i)}catch(xe){cn(i,i.return,xe)}}if(i===n){Ge=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function Bp(n){for(;Ge!==null;){var i=Ge;if(i===n){Ge=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ge=a;break}Ge=i.return}}function zp(n){for(;Ge!==null;){var i=Ge;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{cl(4,i)}catch(H){cn(i,a,H)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var d=i.return;try{l.componentDidMount()}catch(H){cn(i,d,H)}}var _=i.return;try{Tu(i)}catch(H){cn(i,_,H)}break;case 5:var b=i.return;try{Tu(i)}catch(H){cn(i,b,H)}}}catch(H){cn(i,i.return,H)}if(i===n){Ge=null;break}var I=i.sibling;if(I!==null){I.return=i.return,Ge=I;break}Ge=i.return}}var U0=Math.ceil,ul=L.ReactCurrentDispatcher,Cu=L.ReactCurrentOwner,gi=L.ReactCurrentBatchConfig,At=0,wn=null,hn=null,Pn=0,ci=0,Vs=Tr(0),xn=0,Ka=null,rs=0,dl=0,Nu=0,Za=null,ti=null,Pu=0,Ws=1/0,lr=null,fl=!1,Lu=null,Lr=null,hl=!1,Dr=null,pl=0,Ja=0,Du=null,_l=-1,ml=0;function Xn(){return(At&6)!==0?$t():_l!==-1?_l:_l=$t()}function Ir(n){return(n.mode&1)===0?1:(At&2)!==0&&Pn!==0?Pn&-Pn:v0.transition!==null?(ml===0&&(ml=Ft()),ml):(n=Ye,n!==0||(n=window.event,n=n===void 0?16:Gf(n.type)),n)}function Ni(n,i,a,l){if(50<Ja)throw Ja=0,Du=null,Error(t(185));ln(n,a,l),((At&2)===0||n!==wn)&&(n===wn&&((At&2)===0&&(dl|=a),xn===4&&Ur(n,Pn)),ni(n,l),a===1&&At===0&&(i.mode&1)===0&&(Ws=$t()+500,Wo&&Rr()))}function ni(n,i){var a=n.callbackNode;vt(n,i);var l=_t(n,n===wn?Pn:0);if(l===0)a!==null&&Ma(a),n.callbackNode=null,n.callbackPriority=0;else if(i=l&-l,n.callbackPriority!==i){if(a!=null&&Ma(a),i===1)n.tag===0?g0(Gp.bind(null,n)):Ah(Gp.bind(null,n)),h0(function(){(At&6)===0&&Rr()}),a=null;else{switch(Bi(l)){case 1:a=Ea;break;case 4:a=wo;break;case 16:a=Es;break;case 536870912:a=T;break;default:a=Es}a=Kp(a,Hp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Hp(n,i){if(_l=-1,ml=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var l=_t(n,n===wn?Pn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||i)i=gl(n,l);else{i=l;var d=At;At|=2;var _=Wp();(wn!==n||Pn!==i)&&(lr=null,Ws=$t()+500,as(n,i));do try{O0();break}catch(I){Vp(n,I)}while(!0);Zc(),ul.current=_,At=d,hn!==null?i=0:(wn=null,Pn=0,i=xn)}if(i!==0){if(i===2&&(d=Yt(n),d!==0&&(l=d,i=Iu(n,d))),i===1)throw a=Ka,as(n,0),Ur(n,l),ni(n,$t()),a;if(i===6)Ur(n,l);else{if(d=n.current.alternate,(l&30)===0&&!F0(d)&&(i=gl(n,l),i===2&&(_=Yt(n),_!==0&&(l=_,i=Iu(n,_))),i===1))throw a=Ka,as(n,0),Ur(n,l),ni(n,$t()),a;switch(n.finishedWork=d,n.finishedLanes=l,i){case 0:case 1:throw Error(t(345));case 2:os(n,ti,lr);break;case 3:if(Ur(n,l),(l&130023424)===l&&(i=Pu+500-$t(),10<i)){if(_t(n,0)!==0)break;if(d=n.suspendedLanes,(d&l)!==l){Xn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=zc(os.bind(null,n,ti,lr),i);break}os(n,ti,lr);break;case 4:if(Ur(n,l),(l&4194240)===l)break;for(i=n.eventTimes,d=-1;0<l;){var b=31-Z(l);_=1<<b,b=i[b],b>d&&(d=b),l&=~_}if(l=d,l=$t()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*U0(l/1960))-l,10<l){n.timeoutHandle=zc(os.bind(null,n,ti,lr),l);break}os(n,ti,lr);break;case 5:os(n,ti,lr);break;default:throw Error(t(329))}}}return ni(n,$t()),n.callbackNode===a?Hp.bind(null,n):null}function Iu(n,i){var a=Za;return n.current.memoizedState.isDehydrated&&(as(n,i).flags|=256),n=gl(n,i),n!==2&&(i=ti,ti=a,i!==null&&Uu(i)),n}function Uu(n){ti===null?ti=n:ti.push.apply(ti,n)}function F0(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var d=a[l],_=d.getSnapshot;d=d.value;try{if(!wi(_(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Ur(n,i){for(i&=~Nu,i&=~dl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Z(i),l=1<<a;n[a]=-1,i&=~l}}function Gp(n){if((At&6)!==0)throw Error(t(327));js();var i=_t(n,0);if((i&1)===0)return ni(n,$t()),null;var a=gl(n,i);if(n.tag!==0&&a===2){var l=Yt(n);l!==0&&(i=l,a=Iu(n,l))}if(a===1)throw a=Ka,as(n,0),Ur(n,i),ni(n,$t()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,os(n,ti,lr),ni(n,$t()),null}function Fu(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(Ws=$t()+500,Wo&&Rr())}}function ss(n){Dr!==null&&Dr.tag===0&&(At&6)===0&&js();var i=At;At|=1;var a=gi.transition,l=Ye;try{if(gi.transition=null,Ye=1,n)return n()}finally{Ye=l,gi.transition=a,At=i,(At&6)===0&&Rr()}}function ku(){ci=Vs.current,Xt(Vs)}function as(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,f0(a)),hn!==null)for(a=hn.return;a!==null;){var l=a;switch(Xc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Go();break;case 3:zs(),Xt(Jn),Xt(kn),su();break;case 5:iu(l);break;case 4:zs();break;case 13:Xt(en);break;case 19:Xt(en);break;case 10:Jc(l.type._context);break;case 22:case 23:ku()}a=a.return}if(wn=n,hn=n=Fr(n.current,null),Pn=ci=i,xn=0,Ka=null,Nu=dl=rs=0,ti=Za=null,ts!==null){for(i=0;i<ts.length;i++)if(a=ts[i],l=a.interleaved,l!==null){a.interleaved=null;var d=l.next,_=a.pending;if(_!==null){var b=_.next;_.next=d,l.next=b}a.pending=l}ts=null}return n}function Vp(n,i){do{var a=hn;try{if(Zc(),el.current=rl,tl){for(var l=tn.memoizedState;l!==null;){var d=l.queue;d!==null&&(d.pending=null),l=l.next}tl=!1}if(is=0,bn=vn=tn=null,Wa=!1,ja=0,Cu.current=null,a===null||a.return===null){xn=1,Ka=i,hn=null;break}e:{var _=n,b=a.return,I=a,H=i;if(i=Pn,I.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var le=H,Se=I,be=Se.tag;if((Se.mode&1)===0&&(be===0||be===11||be===15)){var xe=Se.alternate;xe?(Se.updateQueue=xe.updateQueue,Se.memoizedState=xe.memoizedState,Se.lanes=xe.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Be=pp(b);if(Be!==null){Be.flags&=-257,_p(Be,b,I,_,i),Be.mode&1&&hp(_,le,i),i=Be,H=le;var Xe=i.updateQueue;if(Xe===null){var qe=new Set;qe.add(H),i.updateQueue=qe}else Xe.add(H);break e}else{if((i&1)===0){hp(_,le,i),Ou();break e}H=Error(t(426))}}else if(Kt&&I.mode&1){var dn=pp(b);if(dn!==null){(dn.flags&65536)===0&&(dn.flags|=256),_p(dn,b,I,_,i),Yc(Hs(H,I));break e}}_=H=Hs(H,I),xn!==4&&(xn=2),Za===null?Za=[_]:Za.push(_),_=b;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var te=dp(_,H,i);Oh(_,te);break e;case 1:I=H;var W=_.type,se=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||se!==null&&typeof se.componentDidCatch=="function"&&(Lr===null||!Lr.has(se)))){_.flags|=65536,i&=-i,_.lanes|=i;var Ae=fp(_,I,i);Oh(_,Ae);break e}}_=_.return}while(_!==null)}Xp(a)}catch(Ke){i=Ke,hn===a&&a!==null&&(hn=a=a.return);continue}break}while(!0)}function Wp(){var n=ul.current;return ul.current=rl,n===null?rl:n}function Ou(){(xn===0||xn===3||xn===2)&&(xn=4),wn===null||(rs&268435455)===0&&(dl&268435455)===0||Ur(wn,Pn)}function gl(n,i){var a=At;At|=2;var l=Wp();(wn!==n||Pn!==i)&&(lr=null,as(n,i));do try{k0();break}catch(d){Vp(n,d)}while(!0);if(Zc(),At=a,ul.current=l,hn!==null)throw Error(t(261));return wn=null,Pn=0,xn}function k0(){for(;hn!==null;)jp(hn)}function O0(){for(;hn!==null&&!Kr();)jp(hn)}function jp(n){var i=Yp(n.alternate,n,ci);n.memoizedProps=n.pendingProps,i===null?Xp(n):hn=i,Cu.current=null}function Xp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=N0(a,i,ci),a!==null){hn=a;return}}else{if(a=P0(a,i),a!==null){a.flags&=32767,hn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{xn=6,hn=null;return}}if(i=i.sibling,i!==null){hn=i;return}hn=i=n}while(i!==null);xn===0&&(xn=5)}function os(n,i,a){var l=Ye,d=gi.transition;try{gi.transition=null,Ye=1,B0(n,i,a,l)}finally{gi.transition=d,Ye=l}return null}function B0(n,i,a,l){do js();while(Dr!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(je(n,_),n===wn&&(hn=wn=null,Pn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||hl||(hl=!0,Kp(Es,function(){return js(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=gi.transition,gi.transition=null;var b=Ye;Ye=1;var I=At;At|=4,Cu.current=null,D0(n,a),Fp(a,n),s0(Oc),Ro=!!kc,Oc=kc=null,n.current=a,I0(a),gc(),At=I,Ye=b,gi.transition=_}else n.current=a;if(hl&&(hl=!1,Dr=n,pl=d),_=n.pendingLanes,_===0&&(Lr=null),Q(a.stateNode),ni(n,$t()),i!==null)for(l=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],l(d.value,{componentStack:d.stack,digest:d.digest});if(fl)throw fl=!1,n=Lu,Lu=null,n;return(pl&1)!==0&&n.tag!==0&&js(),_=n.pendingLanes,(_&1)!==0?n===Du?Ja++:(Ja=0,Du=n):Ja=0,Rr(),null}function js(){if(Dr!==null){var n=Bi(pl),i=gi.transition,a=Ye;try{if(gi.transition=null,Ye=16>n?16:n,Dr===null)var l=!1;else{if(n=Dr,Dr=null,pl=0,(At&6)!==0)throw Error(t(331));var d=At;for(At|=4,Ge=n.current;Ge!==null;){var _=Ge,b=_.child;if((Ge.flags&16)!==0){var I=_.deletions;if(I!==null){for(var H=0;H<I.length;H++){var le=I[H];for(Ge=le;Ge!==null;){var Se=Ge;switch(Se.tag){case 0:case 11:case 15:Ya(8,Se,_)}var be=Se.child;if(be!==null)be.return=Se,Ge=be;else for(;Ge!==null;){Se=Ge;var xe=Se.sibling,Be=Se.return;if(Pp(Se),Se===le){Ge=null;break}if(xe!==null){xe.return=Be,Ge=xe;break}Ge=Be}}}var Xe=_.alternate;if(Xe!==null){var qe=Xe.child;if(qe!==null){Xe.child=null;do{var dn=qe.sibling;qe.sibling=null,qe=dn}while(qe!==null)}}Ge=_}}if((_.subtreeFlags&2064)!==0&&b!==null)b.return=_,Ge=b;else e:for(;Ge!==null;){if(_=Ge,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Ya(9,_,_.return)}var te=_.sibling;if(te!==null){te.return=_.return,Ge=te;break e}Ge=_.return}}var W=n.current;for(Ge=W;Ge!==null;){b=Ge;var se=b.child;if((b.subtreeFlags&2064)!==0&&se!==null)se.return=b,Ge=se;else e:for(b=W;Ge!==null;){if(I=Ge,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:cl(9,I)}}catch(Ke){cn(I,I.return,Ke)}if(I===b){Ge=null;break e}var Ae=I.sibling;if(Ae!==null){Ae.return=I.return,Ge=Ae;break e}Ge=I.return}}if(At=d,Rr(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(z,n)}catch{}l=!0}return l}finally{Ye=a,gi.transition=i}}return!1}function qp(n,i,a){i=Hs(a,i),i=dp(n,i,1),n=Nr(n,i,1),i=Xn(),n!==null&&(ln(n,1,i),ni(n,i))}function cn(n,i,a){if(n.tag===3)qp(n,n,a);else for(;i!==null;){if(i.tag===3){qp(i,n,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Lr===null||!Lr.has(l))){n=Hs(a,n),n=fp(i,n,1),i=Nr(i,n,1),n=Xn(),i!==null&&(ln(i,1,n),ni(i,n));break}}i=i.return}}function z0(n,i,a){var l=n.pingCache;l!==null&&l.delete(i),i=Xn(),n.pingedLanes|=n.suspendedLanes&a,wn===n&&(Pn&a)===a&&(xn===4||xn===3&&(Pn&130023424)===Pn&&500>$t()-Pu?as(n,0):Nu|=a),ni(n,i)}function $p(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ve,Ve<<=1,(Ve&130023424)===0&&(Ve=4194304)));var a=Xn();n=sr(n,i),n!==null&&(ln(n,i,a),ni(n,a))}function H0(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),$p(n,a)}function G0(n,i){var a=0;switch(n.tag){case 13:var l=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(t(314))}l!==null&&l.delete(i),$p(n,a)}var Yp;Yp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Jn.current)ei=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return ei=!1,C0(n,i,a);ei=(n.flags&131072)!==0}else ei=!1,Kt&&(i.flags&1048576)!==0&&Rh(i,Xo,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;ol(n,i),n=i.pendingProps;var d=Ds(i,kn.current);Bs(i,a),d=lu(null,i,l,n,d,a);var _=cu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Qn(l)?(_=!0,Vo(i)):_=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,tu(i),d.updater=sl,i.stateNode=d,d._reactInternals=i,_u(i,l,n,a),i=xu(null,i,l,!0,_,a)):(i.tag=0,Kt&&_&&jc(i),jn(null,i,d,a),i=i.child),i;case 16:l=i.elementType;e:{switch(ol(n,i),n=i.pendingProps,d=l._init,l=d(l._payload),i.type=l,d=i.tag=W0(l),n=Ai(l,n),d){case 0:i=vu(null,i,l,n,a);break e;case 1:i=Sp(null,i,l,n,a);break e;case 11:i=mp(null,i,l,n,a);break e;case 14:i=gp(null,i,l,Ai(l.type,n),a);break e}throw Error(t(306,l,""))}return i;case 0:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:Ai(l,d),vu(n,i,l,d,a);case 1:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:Ai(l,d),Sp(n,i,l,d,a);case 3:e:{if(Mp(i),n===null)throw Error(t(387));l=i.pendingProps,_=i.memoizedState,d=_.element,kh(n,i),Jo(i,l,null,a);var b=i.memoizedState;if(l=b.element,_.isDehydrated)if(_={element:l,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){d=Hs(Error(t(423)),i),i=Ep(n,i,l,a,d);break e}else if(l!==d){d=Hs(Error(t(424)),i),i=Ep(n,i,l,a,d);break e}else for(li=wr(i.stateNode.containerInfo.firstChild),oi=i,Kt=!0,Ti=null,a=Uh(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Fs(),l===d){i=or(n,i,a);break e}jn(n,i,l,a)}i=i.child}return i;case 5:return zh(i),n===null&&$c(i),l=i.type,d=i.pendingProps,_=n!==null?n.memoizedProps:null,b=d.children,Bc(l,d)?b=null:_!==null&&Bc(l,_)&&(i.flags|=32),yp(n,i),jn(n,i,b,a),i.child;case 6:return n===null&&$c(i),null;case 13:return bp(n,i,a);case 4:return nu(i,i.stateNode.containerInfo),l=i.pendingProps,n===null?i.child=ks(i,null,l,a):jn(n,i,l,a),i.child;case 11:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:Ai(l,d),mp(n,i,l,d,a);case 7:return jn(n,i,i.pendingProps,a),i.child;case 8:return jn(n,i,i.pendingProps.children,a),i.child;case 12:return jn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,d=i.pendingProps,_=i.memoizedProps,b=d.value,Vt(Yo,l._currentValue),l._currentValue=b,_!==null)if(wi(_.value,b)){if(_.children===d.children&&!Jn.current){i=or(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var I=_.dependencies;if(I!==null){b=_.child;for(var H=I.firstContext;H!==null;){if(H.context===l){if(_.tag===1){H=ar(-1,a&-a),H.tag=2;var le=_.updateQueue;if(le!==null){le=le.shared;var Se=le.pending;Se===null?H.next=H:(H.next=Se.next,Se.next=H),le.pending=H}}_.lanes|=a,H=_.alternate,H!==null&&(H.lanes|=a),Qc(_.return,a,i),I.lanes|=a;break}H=H.next}}else if(_.tag===10)b=_.type===i.type?null:_.child;else if(_.tag===18){if(b=_.return,b===null)throw Error(t(341));b.lanes|=a,I=b.alternate,I!==null&&(I.lanes|=a),Qc(b,a,i),b=_.sibling}else b=_.child;if(b!==null)b.return=_;else for(b=_;b!==null;){if(b===i){b=null;break}if(_=b.sibling,_!==null){_.return=b.return,b=_;break}b=b.return}_=b}jn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,l=i.pendingProps.children,Bs(i,a),d=_i(d),l=l(d),i.flags|=1,jn(n,i,l,a),i.child;case 14:return l=i.type,d=Ai(l,i.pendingProps),d=Ai(l.type,d),gp(n,i,l,d,a);case 15:return vp(n,i,i.type,i.pendingProps,a);case 17:return l=i.type,d=i.pendingProps,d=i.elementType===l?d:Ai(l,d),ol(n,i),i.tag=1,Qn(l)?(n=!0,Vo(i)):n=!1,Bs(i,a),cp(i,l,d),_u(i,l,d,a),xu(null,i,l,!0,n,a);case 19:return Tp(n,i,a);case 22:return xp(n,i,a)}throw Error(t(156,i.tag))};function Kp(n,i){return Sa(n,i)}function V0(n,i,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,i,a,l){return new V0(n,i,a,l)}function Bu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function W0(n){if(typeof n=="function")return Bu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===ae)return 14}return 2}function Fr(n,i){var a=n.alternate;return a===null?(a=vi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function vl(n,i,a,l,d,_){var b=2;if(l=n,typeof n=="function")Bu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case E:return ls(a.children,d,_,i);case C:b=8,d|=8;break;case ne:return n=vi(12,a,i,d|2),n.elementType=ne,n.lanes=_,n;case ce:return n=vi(13,a,i,d),n.elementType=ce,n.lanes=_,n;case G:return n=vi(19,a,i,d),n.elementType=G,n.lanes=_,n;case Y:return xl(a,d,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case V:b=10;break e;case B:b=9;break e;case ie:b=11;break e;case ae:b=14;break e;case de:b=16,l=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=vi(b,a,i,d),i.elementType=n,i.type=l,i.lanes=_,i}function ls(n,i,a,l){return n=vi(7,n,l,i),n.lanes=a,n}function xl(n,i,a,l){return n=vi(22,n,l,i),n.elementType=Y,n.lanes=a,n.stateNode={isHidden:!1},n}function zu(n,i,a){return n=vi(6,n,null,i),n.lanes=a,n}function Hu(n,i,a){return i=vi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function j0(n,i,a,l,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=It(0),this.expirationTimes=It(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=It(0),this.identifierPrefix=l,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Gu(n,i,a,l,d,_,b,I,H){return n=new j0(n,i,a,I,H),i===1?(i=1,_===!0&&(i|=8)):i=0,_=vi(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},tu(_),n}function X0(n,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:l==null?null:""+l,children:n,containerInfo:i,implementation:a}}function Zp(n){if(!n)return Ar;n=n._reactInternals;e:{if(ki(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Qn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Qn(a))return wh(n,a,i)}return i}function Jp(n,i,a,l,d,_,b,I,H){return n=Gu(a,l,!0,n,d,_,b,I,H),n.context=Zp(null),a=n.current,l=Xn(),d=Ir(a),_=ar(l,d),_.callback=i??null,Nr(a,_,d),n.current.lanes=d,ln(n,d,l),ni(n,l),n}function yl(n,i,a,l){var d=i.current,_=Xn(),b=Ir(d);return a=Zp(a),i.context===null?i.context=a:i.pendingContext=a,i=ar(_,b),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=Nr(d,i,b),n!==null&&(Ni(n,d,b,_),Zo(n,d,b)),b}function Sl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Qp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Vu(n,i){Qp(n,i),(n=n.alternate)&&Qp(n,i)}function q0(){return null}var e_=typeof reportError=="function"?reportError:function(n){console.error(n)};function Wu(n){this._internalRoot=n}Ml.prototype.render=Wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));yl(n,i,null,null)},Ml.prototype.unmount=Wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ss(function(){yl(null,n,null,null)}),i[tr]=null}};function Ml(n){this._internalRoot=n}Ml.prototype.unstable_scheduleHydration=function(n){if(n){var i=zi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Mr.length&&i!==0&&i<Mr[a].priority;a++);Mr.splice(a,0,n),a===0&&zf(n)}};function ju(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function El(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function t_(){}function $0(n,i,a,l,d){if(d){if(typeof l=="function"){var _=l;l=function(){var le=Sl(b);_.call(le)}}var b=Jp(i,l,n,0,null,!1,!1,"",t_);return n._reactRootContainer=b,n[tr]=b.current,Fa(n.nodeType===8?n.parentNode:n),ss(),b}for(;d=n.lastChild;)n.removeChild(d);if(typeof l=="function"){var I=l;l=function(){var le=Sl(H);I.call(le)}}var H=Gu(n,0,!1,null,null,!1,!1,"",t_);return n._reactRootContainer=H,n[tr]=H.current,Fa(n.nodeType===8?n.parentNode:n),ss(function(){yl(i,H,a,l)}),H}function bl(n,i,a,l,d){var _=a._reactRootContainer;if(_){var b=_;if(typeof d=="function"){var I=d;d=function(){var H=Sl(b);I.call(H)}}yl(i,b,n,d)}else b=$0(a,i,n,d,l);return Sl(b)}gn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rt(i.pendingLanes);a!==0&&(mn(i,a|1),ni(i,$t()),(At&6)===0&&(Ws=$t()+500,Rr()))}break;case 13:ss(function(){var l=sr(n,1);if(l!==null){var d=Xn();Ni(l,n,1,d)}}),Vu(n,1)}},yr=function(n){if(n.tag===13){var i=sr(n,134217728);if(i!==null){var a=Xn();Ni(i,n,134217728,a)}Vu(n,134217728)}},bi=function(n){if(n.tag===13){var i=Ir(n),a=sr(n,i);if(a!==null){var l=Xn();Ni(a,n,i,l)}Vu(n,i)}},zi=function(){return Ye},St=function(n,i){var a=Ye;try{return Ye=n,i()}finally{Ye=a}},he=function(n,i,a){switch(i){case"input":if(Mn(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==n&&l.form===n.form){var d=Ho(l);if(!d)throw Error(t(90));Ct(l),Mn(l,d)}}}break;case"textarea":j(n,a);break;case"select":i=a.value,i!=null&&_n(n,!!a.multiple,i,!1)}},we=Fu,Ce=ss;var Y0={usingClientEntryPoint:!1,Events:[Ba,Ps,Ho,ue,Pe,Fu]},Qa={findFiberByHostInstance:Zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},K0={bundleType:Qa.bundleType,version:Qa.version,rendererPackageName:Qa.rendererPackageName,rendererConfig:Qa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ya(n),n===null?null:n.stateNode},findFiberByHostInstance:Qa.findFiberByHostInstance||q0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{z=wl.inject(K0),re=wl}catch{}}return ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y0,ii.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ju(i))throw Error(t(200));return X0(n,i,null,a)},ii.createRoot=function(n,i){if(!ju(n))throw Error(t(299));var a=!1,l="",d=e_;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Gu(n,1,!1,null,null,a,!1,l,d),n[tr]=i.current,Fa(n.nodeType===8?n.parentNode:n),new Wu(i)},ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ya(i),n=n===null?null:n.stateNode,n},ii.flushSync=function(n){return ss(n)},ii.hydrate=function(n,i,a){if(!El(i))throw Error(t(200));return bl(null,n,i,!0,a)},ii.hydrateRoot=function(n,i,a){if(!ju(n))throw Error(t(405));var l=a!=null&&a.hydratedSources||null,d=!1,_="",b=e_;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=Jp(i,null,n,1,a??null,d,!1,_,b),n[tr]=i.current,Fa(n),l)for(n=0;n<l.length;n++)a=l[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new Ml(i)},ii.render=function(n,i,a){if(!El(i))throw Error(t(200));return bl(null,n,i,!1,a)},ii.unmountComponentAtNode=function(n){if(!El(n))throw Error(t(40));return n._reactRootContainer?(ss(function(){bl(null,null,n,!1,function(){n._reactRootContainer=null,n[tr]=null})}),!0):!1},ii.unstable_batchedUpdates=Fu,ii.unstable_renderSubtreeIntoContainer=function(n,i,a,l){if(!El(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return bl(n,i,a,!1,l)},ii.version="18.3.1-next-f1338f8080-20240426",ii}var c_;function rv(){if(c_)return $u.exports;c_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),$u.exports=iv(),$u.exports}var u_;function sv(){if(u_)return Tl;u_=1;var s=rv();return Tl.createRoot=s.createRoot,Tl.hydrateRoot=s.hydrateRoot,Tl}var av=sv();const ov=vm(av);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),cv=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase()),d_=s=>{const e=cv(s);return e.charAt(0).toUpperCase()+e.slice(1)},ym=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim(),uv=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=Dt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:u,...h},m)=>Dt.createElement("svg",{ref:m,...dv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:ym("lucide",o),...!c&&!uv(h)&&{"aria-hidden":"true"},...h},[...u.map(([p,g])=>Dt.createElement(p,g)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=(s,e)=>{const t=Dt.forwardRef(({className:r,...o},c)=>Dt.createElement(fv,{ref:c,iconNode:e,className:ym(`lucide-${lv(d_(s))}`,`lucide-${s}`,r),...o}));return t.displayName=d_(s),t};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],pv=pt("activity",hv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],mv=pt("atom",_v);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],vv=pt("badge-check",gv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],yv=pt("bot",xv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],Sm=pt("chart-column",Sv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],_a=pt("check",Mv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],bv=pt("chevron-down",Ev);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Ei=pt("chevron-right",wv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],rc=pt("circle-check",Tv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Rv=pt("clock",Av);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],xf=pt("copy",Cv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Pv=pt("download",Nv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Dv=pt("eye",Lv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]],Uv=pt("flask-conical",Iv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fv=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],kv=pt("funnel",Fv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ov=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Mm=pt("github",Ov);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Em=pt("globe",Bv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zv=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Hv=pt("layers",zv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],Vv=pt("linkedin",Gv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wv=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],jv=pt("lock",Wv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],fc=pt("mail",Xv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],$v=pt("menu",qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]],Kv=pt("message-square",Yv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Jv=pt("monitor",Zv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],ex=pt("moon",Qv);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],nx=pt("mouse-pointer-click",tx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ix=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],rx=pt("palette",ix);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sx=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],ax=pt("pen-tool",sx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ox=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],lx=pt("radio",ox);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cx=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ux=pt("send",cx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dx=[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]],fx=pt("server",dx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hx=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],bm=pt("shield-alert",hx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const px=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],_x=pt("shield-check",px);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mx=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],gx=pt("smartphone",mx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vx=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],wm=pt("sparkles",vx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xx=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],yx=pt("sun",xx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sx=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Mx=pt("triangle-alert",Sx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],bx=pt("twitter",Ex);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wx=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Tm=pt("users",wx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Am=pt("x",Tx);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ax=[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]],Rx=pt("youtube",Ax);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cx=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Nx=pt("zap",Cx),f_=[{label:"Features",href:"#integrate",dropdown:[{title:"Email API",desc:"Send transactional emails at scale"},{title:"Broadcasts",desc:"Design and send marketing campaigns"},{title:"Audiences",desc:"Manage contacts and attributes"},{title:"Webhooks",desc:"Real-time event notifications"}]},{label:"Company",href:"#testimonials",dropdown:[{title:"About",desc:"Our mission and engineering team"},{title:"Customers",desc:"How teams scale with Resend"},{title:"Blog",desc:"Engineering deep dives and updates"}]},{label:"Enterprise",href:"#deliverability",dropdown:[{title:"Dedicated IPs",desc:"Isolated reputation for high volume"},{title:"SOC 2 & GDPR",desc:"Enterprise-grade compliance"}]},{label:"Help",href:"#footer",dropdown:[{title:"Support",desc:"24/7 developer support team"},{title:"System Status",desc:"99.99% uptime across regions"}]},{label:"Docs",href:"#react-email",dropdown:[{title:"Quickstart",desc:"Send your first email in 5 minutes"},{title:"React Email",desc:"Open source email components"}]},{label:"AI",href:"#mcp",dropdown:[{title:"MCP Server",desc:"Control Resend from any AI agent"},{title:"Agent Prompt",desc:"Drop-in instructions for LLMs"}]},{label:"Pricing",href:"#pricing",dropdown:null}],Px=`Integrate Resend into this project using the official SDK.
Set RESEND_API_KEY in .env, send transactional emails from onboarding@resend.dev, and verify DNS records (DKIM/SPF/DMARC) before production.`,Lx=[{name:"Warner Bros.",key:"warner"},{name:"Max",key:"max"},{name:"Raycast",key:"raycast"},{name:"Mistral AI",key:"mistral"},{name:"Replit",key:"replit"},{name:"Anghami",key:"anghami"},{name:"Gumroad",key:"gumroad"},{name:"Decathlon",key:"decathlon"},{name:"Supabase",key:"supabase"},{name:"Leap",key:"leap"},{name:"Payload",key:"payload"},{name:"Paper",key:"paper"}],h_=[{id:"nodejs",label:"Node.js",badge:"JS",accent:"#FACC15"},{id:"serverless",label:"Serverless",badge:"λ",accent:"#38BDF8"},{id:"ruby",label:"Ruby",badge:"Rb",accent:"#FB7185"},{id:"python",label:"Python",badge:"Py",accent:"#60A5FA"},{id:"php",label:"PHP",badge:"PHP",accent:"#A78BFA"},{id:"cli",label:"CLI",badge:"$_",accent:"#34D399"},{id:"go",label:"Go",badge:"Go",accent:"#22D3EE"},{id:"rust",label:"Rust",badge:"Rs",accent:"#F97316"},{id:"java",label:"Java",badge:"Jv",accent:"#F59E0B"},{id:"elixir",label:"Elixir",badge:"Ex",accent:"#C084FC"},{id:"dotnet",label:".NET",badge:".N",accent:"#818CF8"},{id:"rest",label:"REST",badge:"{}",accent:"#94A3B8"},{id:"smtp",label:"SMTP",badge:"@",accent:"#CBD5E1"}],Dx=["Node.js","Next.js","Remix","Nuxt","Express","Hono","Redwood","Bun","Astro"],p_={nodejs:{"Node.js":`import { Resend } from 'resend';

const resend = new Resend('re_xxxxxxxxx');

(async function () {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'hello world',
    html: '<strong>it works!</strong>',
  });

  if (error) {
    return console.error({ error });
  }

  console.log({ data });
})();`,"Next.js":`import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Next.js',
    react: EmailTemplate({ firstName: 'John' }),
  });

  if (error) {
    return Response.json({ error }, { status: 500 });
  }

  return Response.json(data);
}`,Remix:`import { json } from '@remix-run/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const action = async () => {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Remix welcome email',
    html: '<p>Welcome aboard with Remix!</p>',
  });

  if (error) return json({ error }, 400);
  return json(data, 200);
};`,Nuxt:`import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default defineEventHandler(async () => {
  return await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Nuxt',
    html: '<strong>Sent via Nitro server route</strong>',
  });
});`,Express:`import express from 'express';
import { Resend } from 'resend';

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.post('/send', async (req, res) => {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Express transactional mail',
    html: '<strong>it works!</strong>',
  });
  if (error) return res.status(400).json({ error });
  res.status(200).json({ data });
});`,Hono:`import { Hono } from 'hono';
import { Resend } from 'resend';

const app = new Hono();
const resend = new Resend(process.env.RESEND_API_KEY);

app.get('/', async (c) => {
  const data = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Hono',
    html: '<strong>Edge fast email delivery</strong>',
  });
  return c.json(data);
});`,Redwood:`import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendWelcome = async ({ email }) => {
  return resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: [email],
    subject: 'Welcome to Redwood',
    html: '<p>Your account is ready.</p>',
  });
};`,Bun:`import { Resend } from 'resend';

const resend = new Resend(Bun.env.RESEND_API_KEY);

const { data } = await resend.emails.send({
  from: 'Acme <onboarding@resend.dev>',
  to: ['delivered@resend.dev'],
  subject: 'Fast send from Bun',
  html: '<strong>it works!</strong>',
});

console.log(data);`,Astro:`import type { APIRoute } from 'astro';
import { Resend } from 'resend';

const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST: APIRoute = async () => {
  const data = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: ['delivered@resend.dev'],
    subject: 'Hello from Astro',
    html: '<strong>Static site, dynamic email</strong>',
  });
  return new Response(JSON.stringify(data), { status: 200 });
};`},serverless:`import { Resend } from 'resend';

export default {
  async fetch(request, env) {
    const resend = new Resend(env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: ['delivered@resend.dev'],
      subject: 'Cloudflare Worker email',
      html: '<strong>Zero cold-start delivery!</strong>',
    });

    return Response.json(error ?? data);
  },
};`,ruby:`require "resend"

Resend.api_key = ENV["RESEND_API_KEY"]

params = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<strong>it works!</strong>"
}

sent = Resend::Emails.send(params)
puts sent`,python:`import resend

resend.api_key = "re_xxxxxxxxx"

params: resend.Emails.SendParams = {
  "from": "Acme <onboarding@resend.dev>",
  "to": ["delivered@resend.dev"],
  "subject": "hello world",
  "html": "<strong>it works!</strong>",
}

email = resend.Emails.send(params)
print(email)`,php:`<?php
require __DIR__ . '/vendor/autoload.php';

$resend = Resend::client('re_xxxxxxxxx');

$resend->emails->send([
  'from' => 'Acme <onboarding@resend.dev>',
  'to' => ['delivered@resend.dev'],
  'subject' => 'hello world',
  'html' => '<strong>it works!</strong>',
]);`,cli:`resend emails send \\
  --from "Acme <onboarding@resend.dev>" \\
  --to "delivered@resend.dev" \\
  --subject "hello world" \\
  --html "<strong>it works!</strong>"`,go:`package main

import (
  "fmt"
  "github.com/resend/resend-go/v2"
)

func main() {
  client := resend.NewClient("re_xxxxxxxxx")

  params := &resend.SendEmailRequest{
    From:    "Acme <onboarding@resend.dev>",
    To:      []string{"delivered@resend.dev"},
    Subject: "hello world",
    Html:    "<strong>it works!</strong>",
  }

  sent, err := client.Emails.Send(params)
  if err != nil { panic(err) }
  fmt.Println(sent.Id)
}`,rust:`use resend_rs::types::CreateEmailBaseOptions;
use resend_rs::{Resend, Result};

#[tokio::main]
async fn main() -> Result<()> {
  let resend = Resend::new("re_xxxxxxxxx");

  let email = CreateEmailBaseOptions::new(
    "Acme <onboarding@resend.dev>",
    ["delivered@resend.dev"],
    "hello world",
  )
  .with_html("<strong>it works!</strong>");

  let _email = resend.emails.send(email).await?;
  Ok(())
}`,java:`import com.resend.*;
import com.resend.services.emails.model.*;

public class Main {
  public static void main(String[] args) throws ResendException {
    Resend resend = new Resend("re_xxxxxxxxx");

    CreateEmailOptions params = CreateEmailOptions.builder()
      .from("Acme <onboarding@resend.dev>")
      .to("delivered@resend.dev")
      .subject("hello world")
      .html("<strong>it works!</strong>")
      .build();

    CreateEmailResponse data = resend.emails().send(params);
    System.out.println(data.getId());
  }
}`,elixir:`Resend.Emails.send(%{
  from: "Acme <onboarding@resend.dev>",
  to: ["delivered@resend.dev"],
  subject: "hello world",
  html: "<strong>it works!</strong>"
})`,dotnet:`using Resend;

IResend resend = ResendClient.Create("re_xxxxxxxxx");

var message = new EmailMessage
{
    From = "Acme <onboarding@resend.dev>",
    To = "delivered@resend.dev",
    Subject = "hello world",
    HtmlBody = "<strong>it works!</strong>",
};

await resend.EmailSendAsync(message);`,rest:`curl -X POST 'https://api.resend.com/emails' \\
  -H 'Authorization: Bearer re_xxxxxxxxx' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "from": "Acme <onboarding@resend.dev>",
    "to": ["delivered@resend.dev"],
    "subject": "hello world",
    "html": "<strong>it works!</strong>"
  }'`,smtp:`Host: smtp.resend.com
Port: 465 (SSL) or 587 (TLS)
Username: resend
Password: re_xxxxxxxxx`},Zu=[{id:"delivered",label:"Delivered · delivered@resend.dev",address:"delivered@resend.dev",status:"Delivered",variant:"emerald",code:"HTTP 200"},{id:"bounced",label:"Bounced · bounced@resend.dev",address:"bounced@resend.dev",status:"Bounced",variant:"crimson",code:"HTTP 200"},{id:"complained",label:"Complained · complained@resend.dev",address:"complained@resend.dev",status:"Complained",variant:"amber",code:"HTTP 200"}],Ix=[{id:"re_49a8f102_91bc_4d7a",status:"Delivered",variant:"emerald",code:"HTTP 200",to:"delivered@resend.dev",time:"08:04:12"},{id:"re_82c10e44_2b90_4e11",status:"Bounced",variant:"crimson",code:"HTTP 200",to:"bounced@resend.dev",time:"08:03:49"},{id:"re_19fd03ab_77a1_4c09",status:"Complained",variant:"amber",code:"HTTP 200",to:"complained@resend.dev",time:"08:02:18"}],Ux=[{id:1,event:"Delivered",variant:"emerald",time:"Aug 24 14:12:08",to:"sarah@acme.com",subject:"Welcome to Acme",client:"Gmail",os:"macOS"},{id:2,event:"Opened",variant:"sky",time:"Aug 24 14:12:41",to:"liam@figma.com",subject:"Your API key is ready",client:"Spark",os:"macOS"},{id:3,event:"Clicked",variant:"violet",time:"Aug 24 14:13:05",to:"noah@linear.app",subject:"Weekly product digest",client:"Outlook",os:"Windows"},{id:4,event:"Bounced",variant:"crimson",time:"Aug 24 14:13:29",to:"ava@yahoo.com",subject:"550 5.1.1 User Unknown",client:"Yahoo Mail",os:"Windows"},{id:5,event:"Complained",variant:"amber",time:"Aug 24 14:14:02",to:"mark@proton.me",subject:"Feedback loop report",client:"ProtonMail",os:"macOS"}],Fx={sending:[{to:"anna@acme.com",status:"Delivered",variant:"emerald",subject:"Welcome to Acme — Getting Started",sent:"just now"},{to:"liam@figma.com",status:"Opened",variant:"sky",subject:"Design system tokens v3.2",sent:"4 minutes ago"},{to:"emma@gmail.com",status:"Delivered",variant:"emerald",subject:"Your invoice #1048 is paid",sent:"12 minutes ago"},{to:"noah@xerox.com",status:"Clicked",variant:"violet",subject:"Q4 Security report ready",sent:"38 minutes ago"},{to:"ava@yahoo.com",status:"Bounced",variant:"crimson",subject:"Reset your password",sent:"1 hour ago"}],receiving:[{to:"support@acme.dev",status:"Delivered",variant:"emerald",subject:"Re: Enterprise onboarding timeline",sent:"2 minutes ago"},{to:"billing@acme.dev",status:"Opened",variant:"sky",subject:"Updated VAT receipt request",sent:"19 minutes ago"},{to:"hello@acme.dev",status:"Delivered",variant:"emerald",subject:"Partnership inquiry from Vercel",sent:"45 minutes ago"},{to:"security@acme.dev",status:"Clicked",variant:"violet",subject:"DMARC aggregate report",sent:"2 hours ago"}]},kx=["Claude Code","Cursor","Codex","Grok","Gemini"],__={all:[{email:"elena@raycast.com",name:"Elena Rostova",status:"Subscribed",plan:"Pro"},{email:"marcus@supabase.io",name:"Marcus Chen",status:"Subscribed",plan:"Team"},{email:"sofia@vercel.com",name:"Sofia Alvarez",status:"Subscribed",plan:"Enterprise"},{email:"daniel@linear.app",name:"Daniel Park",status:"Subscribed",plan:"Pro"}],unsubscribed:[{email:"alex.old@example.com",name:"Alex Morgan",status:"Unsubscribed",plan:"Free"},{email:"legacy@agency.co",name:"Chris Taylor",status:"Unsubscribed",plan:"Pro"}]},Al=[{id:"user-welcome.tsx",label:"user-welcome.tsx",code:`import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from '@react-email/components';

export const WelcomeEmail = ({ username = 'Steve' }) => (
  <Html>
    <Head />
    <Preview>Welcome to ACME, {username}!</Preview>
    <Tailwind>
      <Body className="bg-white font-sans">
        <Container className="mx-auto py-8 px-6">
          <Heading className="text-2xl font-bold">
            Welcome to ACME, user!
          </Heading>
          <Text className="text-sm leading-6">
            Hello {username}, thanks for joining Acme.
            Your workspace is ready to deploy.
          </Text>
          <Section className="mt-6">
            <Button
              href="https://acme.com/start"
              className="bg-[#00A3FF] text-white px-5 py-3 rounded-lg"
            >
              Get Started
            </Button>
          </Section>
        </Container>
      </Body>
    </Tailwind>
  </Html>
);`,preview:{brand:"ACME",heading:"Welcome to ACME, user!",greeting:"Hello Steve,",body:"Thanks for joining Acme. Everything in your developer workspace is provisioned and ready to ship.",cta:"Get Started",footnote:"Sent with ♥ via Resend & React Email"}},{id:"reset-password.tsx",label:"reset-password.tsx",code:`import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const ResetPasswordEmail = ({ name = 'Steve' }) => (
  <Html>
    <Head />
    <Body style={{ fontFamily: 'Inter, sans-serif' }}>
      <Container style={{ padding: '32px 24px' }}>
        <Heading>Reset your Acme password</Heading>
        <Text>
          Hi {name}, someone recently requested a password
          change for your Acme account.
        </Text>
        <Button
          href="https://acme.com/reset"
          style={{ background: '#00A3FF', color: '#fff' }}
        >
          Reset Password
        </Button>
      </Container>
    </Body>
  </Html>
);`,preview:{brand:"ACME SECURITY",heading:"Reset your Acme password",greeting:"Hi Steve,",body:"Someone recently requested a password change for your Acme account. If this was you, set a new password below.",cta:"Reset Password",footnote:"This link expires in 15 minutes."}},{id:"user-invite.tsx",label:"user-invite.tsx",code:`import {
  Body,
  Button,
  Container,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const InviteEmail = ({ team = 'Frontend Core' }) => (
  <Html>
    <Body>
      <Container>
        <Heading>Join {team} on Acme</Heading>
        <Text>
          Guillermo invited you to collaborate on the
          Frontend Core workspace.
        </Text>
        <Button href="https://acme.com/invite">
          Accept Invitation
        </Button>
      </Container>
    </Body>
  </Html>
);`,preview:{brand:"ACME TEAMS",heading:"Join Frontend Core on Acme",greeting:"Hey there,",body:"Guillermo invited you to collaborate on the Frontend Core workspace and review upcoming deployments.",cta:"Accept Invitation",footnote:"Invitation sent to steve@acme.com"}},{id:"weekly-digest.tsx",label:"weekly-digest.tsx",code:`import {
  Body,
  Button,
  Container,
  Heading,
  Html,
  Text,
} from '@react-email/components';

export const WeeklyDigest = () => (
  <Html>
    <Body>
      <Container>
        <Heading>Your Weekly Digest</Heading>
        <Text>
          99.94% deliverability across 142,800 emails
          sent this week — up 4.2% from last week.
        </Text>
        <Button href="https://acme.com/analytics">
          View Full Report
        </Button>
      </Container>
    </Body>
  </Html>
);`,preview:{brand:"ACME ANALYTICS",heading:"Your Weekly Digest",greeting:"Weekly Summary:",body:"99.94% deliverability across 142,800 emails sent this week — up 4.2% compared to last week.",cta:"View Full Report",footnote:"Delivered every Monday at 09:00 UTC"}}],Ox=[{icon:"shield",title:"Proactive blocklist tracking",desc:"Be the first to know if your domain is added to a DNSBL such as Spamhaus, with instant alerts.",terms:["DNSBLs","Spamhaus"]},{icon:"zap",title:"Faster time to inbox",desc:"Send emails from the region closest to your users to reduce latency and improve delivery speed.",terms:[]},{icon:"badge",title:"Build confidence with BIMI",desc:"Showcase your verified brand logo next to your emails in supported inboxes with BIMI and VMC.",terms:["BIMI","VMC"]},{icon:"server",title:"Managed dedicated IPs",desc:"Fully managed dedicated IPs with automated warmup so your sending reputation stays spotless.",terms:[]},{icon:"filter",title:"Dynamic suppression list",desc:"Automatically stop sending to hard bounces and unsubscribes to stay compliant with CAN-SPAM Act.",terms:["CAN-SPAM Act"]},{icon:"activity",title:"IP and domain monitoring",desc:"Continuously track sender score, bounce rates, and ISP feedback loops in real time.",terms:[]},{icon:"check",title:"Verify DNS records",desc:"Automatic verification for DKIM and SPF records so mailbox providers authenticate every message.",terms:["DKIM","SPF"]},{icon:"layers",title:"Battle-tested infrastructure",desc:"Multi-region redundant queues engineered to deliver millions of transactional emails reliably.",terms:[]},{icon:"lock",title:"Prevent spoofing with DMARC",desc:"Enforce strict DMARC policies and receive actionable reports to protect your brand.",terms:["DMARC"]}],Bx=[{id:"analytics",title:"Intuitive analytics",desc:"Unlock the metrics that matter most for deliverability, engagement, and domain reputation."},{id:"visibility",title:"Full visibility",desc:"Inspect every email payload, header, and webhook trace with millisecond precision."},{id:"authentication",title:"Domain authentication",desc:"Verify DKIM, SPF, and DMARC records automatically across all your sending domains."}],m_=[{company:"Infisical",quote:"Resend made our transactional email pipeline rock solid. Setup took under 10 minutes and deliverability jumped immediately.",author:"Vlad Matsiiako",role:"Co-founder at Infisical",initials:"VM"},{company:"Mintlify",quote:"We switched all product notifications and onboarding flows to Resend. The React Email integration is miles ahead of anything else.",author:"Han Wang",role:"Co-founder at Mintlify",initials:"HW"},{company:"MrBeast",quote:"When we send massive creator updates at scale, Resend handles the spike effortlessly without dropping a single message.",author:"Tyler Rivera",role:"Engineering Lead",initials:"TR"},{company:"Gumroad",quote:"Creator payouts and purchase receipts need 100% reliability. Resend gives us full observability over every single send.",author:"Sahil Lavingia",role:"Founder at Gumroad",initials:"SL"},{company:"Raycast",quote:"Our team cares deeply about craft. Resend feels like a tool built by engineers who actually obsess over developer experience.",author:"Thomas Paul Mann",role:"CEO at Raycast",initials:"TP"},{company:"Replit",quote:"Clean APIs, predictable webhooks, and instant test mode made migrating our authentication emails completely painless.",author:"Amjad Masad",role:"CEO at Replit",initials:"AM"},{company:"Tailwind",quote:"Building responsive HTML emails used to be miserable. React Email plus Resend turned it into a joy.",author:"Adam Wathan",role:"Creator of Tailwind CSS",initials:"AW"},{company:"Braintrust",quote:"The webhook traces and live logs help us debug notification workflows in seconds instead of digging through raw SMTP dumps.",author:"Ankur Goyal",role:"CEO at Braintrust",initials:"AG"},{company:"Turso",quote:"Integrating Resend with our edge functions took twenty lines of TypeScript and worked reliably on the very first deploy.",author:"Glauber Costa",role:"CEO at Turso",initials:"GC"},{company:"Inngest",quote:"Pairing durable event workflows with Resend webhooks is our favorite stack for reliable customer messaging.",author:"Tony Holdstock-Brown",role:"CEO at Inngest",initials:"TH"}],zx=[{title:"Features",links:["Automations","Audiences","Broadcasts","Inbound","Inboxes","Templates","Webhooks","Dedicated IPs"]},{title:"Resources",links:["Changelog","Pricing","Enterprise","Security","SOC 2","GDPR","Brand"]},{title:"Company",links:["About","Blog","Careers","Clubs","Customers","Humans","Philosophy"]},{title:"Help",links:["Support","Status","Migrate","Knowledge base","Legal policies"]},{title:"Community",links:["Events","Insiders","Open source","Wallpapers"]}],Hx="_navbar_1nq8q_1",Gx="_navbar__inner_1nq8q_12",Vx="_navbar__brand_1nq8q_40",Wx="_navbar__nav_1nq8q_57",jx="_navbar__list_1nq8q_66",Xx="_navbar__item_1nq8q_76",qx="_navbar__link_1nq8q_79",$x="_navbar__chevron_1nq8q_98",Yx="_navbar__dropdown_1nq8q_105",Kx="_navbar__actions_1nq8q_142",Zx="_navbar__hamburger_1nq8q_211",Zt={navbar:Hx,navbar__inner:Gx,navbar__brand:Vx,navbar__nav:Wx,navbar__list:jx,navbar__item:Xx,navbar__link:qx,navbar__chevron:$x,"navbar__chevron--rotated":"_navbar__chevron--rotated_1nq8q_102",navbar__dropdown:Yx,"navbar__dropdown-item":"_navbar__dropdown-item_1nq8q_122","navbar__dropdown-title":"_navbar__dropdown-title_1nq8q_133","navbar__dropdown-desc":"_navbar__dropdown-desc_1nq8q_138",navbar__actions:Kx,"navbar__login-btn":"_navbar__login-btn_1nq8q_152","navbar__cta-btn":"_navbar__cta-btn_1nq8q_171",navbar__hamburger:Zx,"navbar__mobile-drawer":"_navbar__mobile-drawer_1nq8q_228","navbar__mobile-list":"_navbar__mobile-list_1nq8q_242","navbar__mobile-item":"_navbar__mobile-item_1nq8q_247","navbar__mobile-link":"_navbar__mobile-link_1nq8q_250","navbar__mobile-actions":"_navbar__mobile-actions_1nq8q_260","navbar__mobile-login":"_navbar__mobile-login_1nq8q_266"};function Jx({onOpenAuth:s}){const[e,t]=Dt.useState(!1),[r,o]=Dt.useState(null),c=()=>{t(!1),o(null)};return f.jsxs("header",{className:Zt.navbar,children:[f.jsxs("div",{className:Zt.navbar__inner,children:[f.jsx("a",{href:"#top",className:Zt.navbar__brand,"aria-label":"Resend home",children:f.jsxs("svg",{width:"82",height:"20",viewBox:"0 0 96 24",fill:"none","aria-hidden":"true",children:[f.jsx("path",{d:"M3 4.5H11.5C14.7 4.5 16.6 6.2 16.6 8.9C16.6 11.2 15.1 12.8 12.8 13.2L17 19.5H13.4L9.7 13.7H6.2V19.5H3V4.5ZM6.2 11.1H11.1C12.5 11.1 13.4 10.3 13.4 9C13.4 7.7 12.5 7 11.1 7H6.2V11.1Z",fill:"currentColor"}),f.jsx("line",{x1:"1",y1:"13",x2:"10",y2:"4",stroke:"#000000",strokeWidth:"1.4"}),f.jsx("text",{x:"18.5",y:"19.3",fill:"currentColor",fontFamily:"Plus Jakarta Sans, Inter, sans-serif",fontSize:"16.5",fontWeight:"700",letterSpacing:"-0.5",children:"esend"})]})}),f.jsx("nav",{className:Zt.navbar__nav,"aria-label":"Primary navigation",children:f.jsx("ul",{className:Zt.navbar__list,children:f_.map(u=>{const h=!!u.dropdown,m=r===u.label;return f.jsxs("li",{className:Zt.navbar__item,onMouseEnter:()=>h&&o(u.label),onMouseLeave:()=>h&&o(null),children:[f.jsxs("a",{href:u.href,className:Zt.navbar__link,onClick:()=>o(null),children:[f.jsx("span",{children:u.label}),h&&f.jsx(bv,{size:13,className:`${Zt.navbar__chevron} ${m?Zt["navbar__chevron--rotated"]:""}`})]}),h&&m&&f.jsx("div",{className:Zt.navbar__dropdown,children:u.dropdown.map(p=>f.jsxs("a",{href:u.href,className:Zt["navbar__dropdown-item"],onClick:c,children:[f.jsx("span",{className:Zt["navbar__dropdown-title"],children:p.title}),f.jsx("span",{className:Zt["navbar__dropdown-desc"],children:p.desc})]},p.title))})]},u.label)})})}),f.jsxs("div",{className:Zt.navbar__actions,children:[f.jsx("button",{type:"button",className:Zt["navbar__login-btn"],onClick:()=>s("login"),children:"Log in"}),f.jsx("button",{type:"button",className:Zt["navbar__cta-btn"],onClick:()=>s("signup"),children:f.jsx("span",{children:"Get started"})})]}),f.jsx("button",{type:"button",className:Zt.navbar__hamburger,"aria-label":e?"Close navigation menu":"Open navigation menu","aria-expanded":e,onClick:()=>t(u=>!u),children:e?f.jsx(Am,{size:20}):f.jsx($v,{size:20})})]}),e&&f.jsxs("div",{className:Zt["navbar__mobile-drawer"],children:[f.jsx("ul",{className:Zt["navbar__mobile-list"],children:f_.map(u=>f.jsx("li",{className:Zt["navbar__mobile-item"],children:f.jsx("a",{href:u.href,className:Zt["navbar__mobile-link"],onClick:c,children:u.label})},u.label))}),f.jsxs("div",{className:Zt["navbar__mobile-actions"],children:[f.jsx("button",{type:"button",className:Zt["navbar__mobile-login"],onClick:()=>{t(!1),s("login")},children:"Log in"}),f.jsxs("button",{type:"button",className:Zt["navbar__cta-btn"],onClick:()=>{t(!1),s("signup")},children:[f.jsx("span",{children:"Get started"}),f.jsx(Ei,{size:14})]})]})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yf="187",Qx=0,g_=1,ey=2,Jl=1,ty=2,co=3,ps=0,Yn=1,_r=2,la=0,fo=1,v_=2,x_=3,y_=4,ny=5,oa=100,iy=101,ry=102,sy=103,ay=104,oy=200,ly=201,cy=202,uy=203,Rm=204,Cm=205,dy=206,fy=207,hy=208,py=209,_y=210,my=211,gy=212,vy=213,xy=214,Rd=0,Cd=1,Nd=2,ho=3,Pd=4,Ld=5,Dd=6,Id=7,Sf=0,yy=1,Sy=2,gr=0,Nm=1,Pm=2,Lm=3,Mf=4,Dm=5,Im=6,Um=7,Fm=300,da=301,po=302,Ju=303,Qu=304,Ud=1e3,mr=1001,Fd=1002,Dn=1003,My=1004,Rl=1005,ri=1006,ed=1007,jr=1008,fi=1009,km=1010,Om=1011,_o=1012,Ef=1013,Ji=1014,Ui=1015,Qi=1016,bf=1017,wf=1018,fa=1020,Bm=35902,zm=35899,Hm=1021,Gm=1022,Ki=1023,$r=1026,Xr=1027,Tf=1028,Af=1029,_s=1030,Rf=1031,Cf=1033,Ql=33776,ec=33777,tc=33778,nc=33779,kd=35840,Od=35841,Bd=35842,zd=35843,Hd=36196,Gd=37492,Vd=37496,Wd=37488,jd=37489,sc=37490,Xd=37491,qd=37808,$d=37809,Yd=37810,Kd=37811,Zd=37812,Jd=37813,Qd=37814,ef=37815,tf=37816,nf=37817,rf=37818,sf=37819,af=37820,of=37821,lf=36492,cf=36494,uf=36495,df=36283,ff=36284,ac=36285,hf=36286,Ey=3200,oc=0,by=1,Wr="",Si="srgb",lc="srgb-linear",cc="linear",kt="srgb",td=7680,wy=519,Ty=512,Ay=513,Ry=514,Vm=515,Cy=516,Ny=517,Wm=518,jm=519,Py=35044,S_="300 es",Fi=2e3,mo=2001;function Ly(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function uc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dy(){const s=uc("canvas");return s.style.display="block",s}const M_={};function E_(...s){const e="THREE."+s.shift();console.log(e,...s)}function Xm(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ct(...s){s=Xm(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ut(...s){s=Xm(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ca(...s){const e=s.join(" ");e in M_||(M_[e]=!0,ct(...s))}function Iy(s,e,t){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,t);break;default:r()}}setTimeout(c,t)})}const Uy={[Rd]:Rd,[Nd]:Dd,[Pd]:Pd,[ho]:Ld,[Cd]:Cd,[Dd]:Nd,[Id]:Id,[Ld]:ho};class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(t);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=Math.PI/180,pf=180/Math.PI;function xo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]).toLowerCase()}function Mt(s,e,t){return Math.max(e,Math.min(t,s))}function Fy(s,e){return(s%e+e)%e}function id(s,e,t){return(1-t)*s+t*e}function ky(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oy(s,e){if(e.constructor===Float32Array)return s;const t=Nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function By(s,e){if(e.constructor===Float32Array)return s;const t=Nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Uf=class Uf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),c=this.x-e.x,u=this.y-e.y;return this.x=c*r-u*o+e.x,this.y=c*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uf.prototype.isVector2=!0;let Et=Uf;class ma{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,c,u,h){let m=r[o+0],p=r[o+1],g=r[o+2],S=r[o+3],v=c[u+0],M=c[u+1],A=c[u+2],R=c[u+3];if(S!==R||m!==v||p!==M||g!==A){let y=m*v+p*M+g*A+S*R;y<0&&(v=-v,M=-M,A=-A,R=-R,y=-y);let x=1-h;if(y<.9995){const N=Math.acos(y),k=Math.sin(N);x=Math.sin(x*N)/k,h=Math.sin(h*N)/k,m=m*x+v*h,p=p*x+M*h,g=g*x+A*h,S=S*x+R*h}else{m=m*x+v*h,p=p*x+M*h,g=g*x+A*h,S=S*x+R*h;const N=1/Math.sqrt(m*m+p*p+g*g+S*S);m*=N,p*=N,g*=N,S*=N}}e[t]=m,e[t+1]=p,e[t+2]=g,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,c,u){const h=r[o],m=r[o+1],p=r[o+2],g=r[o+3],S=c[u],v=c[u+1],M=c[u+2],A=c[u+3];return e[t]=h*A+g*S+m*M-p*v,e[t+1]=m*A+g*v+p*S-h*M,e[t+2]=p*A+g*M+h*v-m*S,e[t+3]=g*A-h*S-m*v-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,c=e._z,u=e._order,h=Math.cos,m=Math.sin,p=h(r/2),g=h(o/2),S=h(c/2),v=m(r/2),M=m(o/2),A=m(c/2);switch(u){case"XYZ":this._x=v*g*S+p*M*A,this._y=p*M*S-v*g*A,this._z=p*g*A+v*M*S,this._w=p*g*S-v*M*A;break;case"YXZ":this._x=v*g*S+p*M*A,this._y=p*M*S-v*g*A,this._z=p*g*A-v*M*S,this._w=p*g*S+v*M*A;break;case"ZXY":this._x=v*g*S-p*M*A,this._y=p*M*S+v*g*A,this._z=p*g*A+v*M*S,this._w=p*g*S-v*M*A;break;case"ZYX":this._x=v*g*S-p*M*A,this._y=p*M*S+v*g*A,this._z=p*g*A-v*M*S,this._w=p*g*S+v*M*A;break;case"YZX":this._x=v*g*S+p*M*A,this._y=p*M*S+v*g*A,this._z=p*g*A-v*M*S,this._w=p*g*S-v*M*A;break;case"XZY":this._x=v*g*S-p*M*A,this._y=p*M*S-v*g*A,this._z=p*g*A+v*M*S,this._w=p*g*S+v*M*A;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],c=t[8],u=t[1],h=t[5],m=t[9],p=t[2],g=t[6],S=t[10],v=r+h+S;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(g-m)*M,this._y=(c-p)*M,this._z=(u-o)*M}else if(r>h&&r>S){const M=2*Math.sqrt(1+r-h-S);this._w=(g-m)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(c+p)/M}else if(h>S){const M=2*Math.sqrt(1+h-r-S);this._w=(c-p)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(m+g)/M}else{const M=2*Math.sqrt(1+S-r-h);this._w=(u-o)/M,this._x=(c+p)/M,this._y=(m+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,c=e._z,u=e._w,h=t._x,m=t._y,p=t._z,g=t._w;return this._x=r*g+u*h+o*p-c*m,this._y=o*g+u*m+c*h-r*p,this._z=c*g+u*p+r*m-o*h,this._w=u*g-r*h-o*m-c*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,c=e._z,u=e._w,h=this.dot(e);h<0&&(r=-r,o=-o,c=-c,u=-u,h=-h);let m=1-t;if(h<.9995){const p=Math.acos(h),g=Math.sin(p);m=Math.sin(m*p)/g,t=Math.sin(t*p)/g,this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this._onChangeCallback()}else this._x=this._x*m+r*t,this._y=this._y*m+o*t,this._z=this._z*m+c*t,this._w=this._w*m+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(t),c*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ff=class Ff{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b_.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[3]*r+c[6]*o,this.y=c[1]*t+c[4]*r+c[7]*o,this.z=c[2]*t+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=e.elements,u=1/(c[3]*t+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*t+c[4]*r+c[8]*o+c[12])*u,this.y=(c[1]*t+c[5]*r+c[9]*o+c[13])*u,this.z=(c[2]*t+c[6]*r+c[10]*o+c[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,c=e.x,u=e.y,h=e.z,m=e.w,p=2*(u*o-h*r),g=2*(h*t-c*o),S=2*(c*r-u*t);return this.x=t+m*p+u*S-h*g,this.y=r+m*g+h*p-c*S,this.z=o+m*S+c*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o,this.y=c[1]*t+c[5]*r+c[9]*o,this.z=c[2]*t+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,c=e.z,u=t.x,h=t.y,m=t.z;return this.x=o*m-c*h,this.y=c*u-r*m,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return rd.copy(this).projectOnVector(e),this.sub(rd)}reflect(e){return this.sub(rd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ff.prototype.isVector3=!0;let oe=Ff;const rd=new oe,b_=new ma,kf=class kf{constructor(e,t,r,o,c,u,h,m,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,h,m,p)}set(e,t,r,o,c,u,h,m,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=h,g[3]=t,g[4]=c,g[5]=m,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],h=r[3],m=r[6],p=r[1],g=r[4],S=r[7],v=r[2],M=r[5],A=r[8],R=o[0],y=o[3],x=o[6],N=o[1],k=o[4],L=o[7],O=o[2],U=o[5],E=o[8];return c[0]=u*R+h*N+m*O,c[3]=u*y+h*k+m*U,c[6]=u*x+h*L+m*E,c[1]=p*R+g*N+S*O,c[4]=p*y+g*k+S*U,c[7]=p*x+g*L+S*E,c[2]=v*R+M*N+A*O,c[5]=v*y+M*k+A*U,c[8]=v*x+M*L+A*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],h=e[5],m=e[6],p=e[7],g=e[8];return t*u*g-t*h*p-r*c*g+r*h*m+o*c*p-o*u*m}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],h=e[5],m=e[6],p=e[7],g=e[8],S=g*u-h*p,v=h*m-g*c,M=p*c-u*m,A=t*S+r*v+o*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=S*R,e[1]=(o*p-g*r)*R,e[2]=(h*r-o*u)*R,e[3]=v*R,e[4]=(g*t-o*m)*R,e[5]=(o*c-h*t)*R,e[6]=M*R,e[7]=(r*m-p*t)*R,e[8]=(u*t-r*c)*R,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,c,u,h){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*u+p*h)+u+e,-o*p,o*m,-o*(-p*u+m*h)+h+t,0,0,1),this}scale(e,t){return ca("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sd.makeScale(e,t)),this}rotate(e){return ca("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sd.makeRotation(-e)),this}translate(e,t){return ca("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kf.prototype.isMatrix3=!0;let ft=kf;const sd=new ft,w_=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zy(){const s={enabled:!0,workingColorSpace:lc,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===kt&&(o.r=vr(o.r),o.g=vr(o.g),o.b=vr(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===kt&&(o.r=ua(o.r),o.g=ua(o.g),o.b=ua(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Wr?cc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[lc]:{primaries:e,whitePoint:r,transfer:cc,toXYZ:w_,fromXYZ:T_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:r,transfer:kt,toXYZ:w_,fromXYZ:T_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),s}const wt=zy();function vr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ua(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xs;class Hy{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Xs===void 0&&(Xs=uc("canvas")),Xs.width=e.width,Xs.height=e.height;const o=Xs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Xs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=vr(c[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(vr(t[r]/255)*255):t[r]=vr(t[r]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gy=0;class Pf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?c.push(ad(o[u].image)):c.push(ad(o[u]))}else c=ad(o);r.url=c}return t||(e.images[this.uuid]=r),r}}function ad(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let Vy=0;const od=new oe;class Kn extends gs{constructor(e=Kn.DEFAULT_IMAGE,t=Kn.DEFAULT_MAPPING,r=mr,o=mr,c=ri,u=jr,h=Ki,m=fi,p=Kn.DEFAULT_ANISOTROPY,g=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=xo(),this.name="",this.source=new Pf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ud:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case Fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ud:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case Fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Fm;Kn.DEFAULT_ANISOTROPY=1;const Of=class Of{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,c=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*c,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*c,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*c,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,c;const m=e.elements,p=m[0],g=m[4],S=m[8],v=m[1],M=m[5],A=m[9],R=m[2],y=m[6],x=m[10];if(Math.abs(g-v)<.01&&Math.abs(S-R)<.01&&Math.abs(A-y)<.01){if(Math.abs(g+v)<.1&&Math.abs(S+R)<.1&&Math.abs(A+y)<.1&&Math.abs(p+M+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(p+1)/2,L=(M+1)/2,O=(x+1)/2,U=(g+v)/4,E=(S+R)/4,C=(A+y)/4;return k>L&&k>O?k<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(k),o=U/r,c=E/r):L>O?L<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(L),r=U/o,c=C/o):O<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(O),r=E/c,o=C/c),this.set(r,o,c,t),this}let N=Math.sqrt((y-A)*(y-A)+(S-R)*(S-R)+(v-g)*(v-g));return Math.abs(N)<.001&&(N=1),this.x=(y-A)/N,this.y=(S-R)/N,this.z=(v-g)/N,this.w=Math.acos((p+M+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Of.prototype.isVector4=!0;let sn=Of;class Wy extends gs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const o=r.count;for(let c=0;c<o;c++)this.textures[c]=new Kn({width:e,height:t,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Pf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends Wy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class qm extends Kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jy extends Kn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const dc=class dc{constructor(e,t,r,o,c,u,h,m,p,g,S,v,M,A,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,c,u,h,m,p,g,S,v,M,A,R,y)}set(e,t,r,o,c,u,h,m,p,g,S,v,M,A,R,y){const x=this.elements;return x[0]=e,x[4]=t,x[8]=r,x[12]=o,x[1]=c,x[5]=u,x[9]=h,x[13]=m,x[2]=p,x[6]=g,x[10]=S,x[14]=v,x[3]=M,x[7]=A,x[11]=R,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/qs.setFromMatrixColumn(e,0).length(),c=1/qs.setFromMatrixColumn(e,1).length(),u=1/qs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*c,t[5]=r[5]*c,t[6]=r[6]*c,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,c=e.z,u=Math.cos(r),h=Math.sin(r),m=Math.cos(o),p=Math.sin(o),g=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const v=u*g,M=u*S,A=h*g,R=h*S;t[0]=m*g,t[4]=-m*S,t[8]=p,t[1]=M+A*p,t[5]=v-R*p,t[9]=-h*m,t[2]=R-v*p,t[6]=A+M*p,t[10]=u*m}else if(e.order==="YXZ"){const v=m*g,M=m*S,A=p*g,R=p*S;t[0]=v+R*h,t[4]=A*h-M,t[8]=u*p,t[1]=u*S,t[5]=u*g,t[9]=-h,t[2]=M*h-A,t[6]=R+v*h,t[10]=u*m}else if(e.order==="ZXY"){const v=m*g,M=m*S,A=p*g,R=p*S;t[0]=v-R*h,t[4]=-u*S,t[8]=A+M*h,t[1]=M+A*h,t[5]=u*g,t[9]=R-v*h,t[2]=-u*p,t[6]=h,t[10]=u*m}else if(e.order==="ZYX"){const v=u*g,M=u*S,A=h*g,R=h*S;t[0]=m*g,t[4]=A*p-M,t[8]=v*p+R,t[1]=m*S,t[5]=R*p+v,t[9]=M*p-A,t[2]=-p,t[6]=h*m,t[10]=u*m}else if(e.order==="YZX"){const v=u*m,M=u*p,A=h*m,R=h*p;t[0]=m*g,t[4]=R-v*S,t[8]=A*S+M,t[1]=S,t[5]=u*g,t[9]=-h*g,t[2]=-p*g,t[6]=M*S+A,t[10]=v-R*S}else if(e.order==="XZY"){const v=u*m,M=u*p,A=h*m,R=h*p;t[0]=m*g,t[4]=-S,t[8]=p*g,t[1]=v*S+R,t[5]=u*g,t[9]=M*S-A,t[2]=A*S-M,t[6]=h*g,t[10]=R*S+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xy,e,qy)}lookAt(e,t,r){const o=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Or.crossVectors(r,ui),Or.lengthSq()===0&&(Math.abs(r.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Or.crossVectors(r,ui)),Or.normalize(),Cl.crossVectors(ui,Or),o[0]=Or.x,o[4]=Cl.x,o[8]=ui.x,o[1]=Or.y,o[5]=Cl.y,o[9]=ui.y,o[2]=Or.z,o[6]=Cl.z,o[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,c=this.elements,u=r[0],h=r[4],m=r[8],p=r[12],g=r[1],S=r[5],v=r[9],M=r[13],A=r[2],R=r[6],y=r[10],x=r[14],N=r[3],k=r[7],L=r[11],O=r[15],U=o[0],E=o[4],C=o[8],ne=o[12],V=o[1],B=o[5],ie=o[9],ce=o[13],G=o[2],ae=o[6],de=o[10],Y=o[14],J=o[3],X=o[7],$=o[11],D=o[15];return c[0]=u*U+h*V+m*G+p*J,c[4]=u*E+h*B+m*ae+p*X,c[8]=u*C+h*ie+m*de+p*$,c[12]=u*ne+h*ce+m*Y+p*D,c[1]=g*U+S*V+v*G+M*J,c[5]=g*E+S*B+v*ae+M*X,c[9]=g*C+S*ie+v*de+M*$,c[13]=g*ne+S*ce+v*Y+M*D,c[2]=A*U+R*V+y*G+x*J,c[6]=A*E+R*B+y*ae+x*X,c[10]=A*C+R*ie+y*de+x*$,c[14]=A*ne+R*ce+y*Y+x*D,c[3]=N*U+k*V+L*G+O*J,c[7]=N*E+k*B+L*ae+O*X,c[11]=N*C+k*ie+L*de+O*$,c[15]=N*ne+k*ce+L*Y+O*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[12],u=e[1],h=e[5],m=e[9],p=e[13],g=e[2],S=e[6],v=e[10],M=e[14],A=e[3],R=e[7],y=e[11],x=e[15],N=m*M-p*v,k=h*M-p*S,L=h*v-m*S,O=u*M-p*g,U=u*v-m*g,E=u*S-h*g;return t*(R*N-y*k+x*L)-r*(A*N-y*O+x*U)+o*(A*k-R*O+x*E)-c*(A*L-R*U+y*E)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],c=e[1],u=e[5],h=e[9],m=e[2],p=e[6],g=e[10];return t*(u*g-h*p)-r*(c*g-h*m)+o*(c*p-u*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],c=e[3],u=e[4],h=e[5],m=e[6],p=e[7],g=e[8],S=e[9],v=e[10],M=e[11],A=e[12],R=e[13],y=e[14],x=e[15],N=t*h-r*u,k=t*m-o*u,L=t*p-c*u,O=r*m-o*h,U=r*p-c*h,E=o*p-c*m,C=g*R-S*A,ne=g*y-v*A,V=g*x-M*A,B=S*y-v*R,ie=S*x-M*R,ce=v*x-M*y,G=N*ce-k*ie+L*B+O*V-U*ne+E*C;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/G;return e[0]=(h*ce-m*ie+p*B)*ae,e[1]=(o*ie-r*ce-c*B)*ae,e[2]=(R*E-y*U+x*O)*ae,e[3]=(v*U-S*E-M*O)*ae,e[4]=(m*V-u*ce-p*ne)*ae,e[5]=(t*ce-o*V+c*ne)*ae,e[6]=(y*L-A*E-x*k)*ae,e[7]=(g*E-v*L+M*k)*ae,e[8]=(u*ie-h*V+p*C)*ae,e[9]=(r*V-t*ie-c*C)*ae,e[10]=(A*U-R*L+x*N)*ae,e[11]=(S*L-g*U-M*N)*ae,e[12]=(h*ne-u*B-m*C)*ae,e[13]=(t*B-r*ne+o*C)*ae,e[14]=(R*k-A*O-y*N)*ae,e[15]=(g*O-S*k+v*N)*ae,this}scale(e){const t=this.elements,r=e.x,o=e.y,c=e.z;return t[0]*=r,t[4]*=o,t[8]*=c,t[1]*=r,t[5]*=o,t[9]*=c,t[2]*=r,t[6]*=o,t[10]*=c,t[3]*=r,t[7]*=o,t[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),c=1-r,u=e.x,h=e.y,m=e.z,p=c*u,g=c*h;return this.set(p*u+r,p*h-o*m,p*m+o*h,0,p*h+o*m,g*h+r,g*m-o*u,0,p*m-o*h,g*m+o*u,c*m*m+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,c,u){return this.set(1,r,c,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,c=t._x,u=t._y,h=t._z,m=t._w,p=c+c,g=u+u,S=h+h,v=c*p,M=c*g,A=c*S,R=u*g,y=u*S,x=h*S,N=m*p,k=m*g,L=m*S,O=r.x,U=r.y,E=r.z;return o[0]=(1-(R+x))*O,o[1]=(M+L)*O,o[2]=(A-k)*O,o[3]=0,o[4]=(M-L)*U,o[5]=(1-(v+x))*U,o[6]=(y+N)*U,o[7]=0,o[8]=(A+k)*E,o[9]=(y-N)*E,o[10]=(1-(v+R))*E,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),t.identity(),this;let u=qs.set(o[0],o[1],o[2]).length();const h=qs.set(o[4],o[5],o[6]).length(),m=qs.set(o[8],o[9],o[10]).length();c<0&&(u=-u),Pi.copy(this);const p=1/u,g=1/h,S=1/m;return Pi.elements[0]*=p,Pi.elements[1]*=p,Pi.elements[2]*=p,Pi.elements[4]*=g,Pi.elements[5]*=g,Pi.elements[6]*=g,Pi.elements[8]*=S,Pi.elements[9]*=S,Pi.elements[10]*=S,t.setFromRotationMatrix(Pi),r.x=u,r.y=h,r.z=m,this}makePerspective(e,t,r,o,c,u,h=Fi,m=!1){const p=this.elements,g=2*c/(t-e),S=2*c/(r-o),v=(t+e)/(t-e),M=(r+o)/(r-o);let A,R;if(m)A=c/(u-c),R=u*c/(u-c);else if(h===Fi)A=-(u+c)/(u-c),R=-2*u*c/(u-c);else if(h===mo)A=-u/(u-c),R=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,c,u,h=Fi,m=!1){const p=this.elements,g=2/(t-e),S=2/(r-o),v=-(t+e)/(t-e),M=-(r+o)/(r-o);let A,R;if(m)A=1/(u-c),R=u/(u-c);else if(h===Fi)A=-2/(u-c),R=-(u+c)/(u-c);else if(h===mo)A=-1/(u-c),R=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=A,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};dc.prototype.isMatrix4=!0;let Wt=dc;const qs=new oe,Pi=new Wt,Xy=new oe(0,0,0),qy=new oe(1,1,1),Or=new oe,Cl=new oe,ui=new oe,A_=new Wt,R_=new ma;class er{constructor(e=0,t=0,r=0,o=er.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,c=o[0],u=o[4],h=o[8],m=o[1],p=o[5],g=o[9],S=o[2],v=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Mt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Mt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return A_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(A_,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return R_.setFromEuler(this),this.setFromQuaternion(R_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}er.DEFAULT_ORDER="XYZ";class $m{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $y=0;const C_=new oe,$s=new ma,cr=new Wt,Nl=new oe,to=new oe,Yy=new oe,Ky=new ma,N_=new oe(1,0,0),P_=new oe(0,1,0),L_=new oe(0,0,1),D_={type:"added"},Zy={type:"removed"},Ys={type:"childadded",child:null},ld={type:"childremoved",child:null};class In extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new oe,t=new er,r=new ma,o=new oe(1,1,1);function c(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(c),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ft}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $m,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(N_,e)}rotateY(e){return this.rotateOnAxis(P_,e)}rotateZ(e){return this.rotateOnAxis(L_,e)}translateOnAxis(e,t){return C_.copy(e).applyQuaternion(this.quaternion),this.position.add(C_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(N_,e)}translateY(e){return this.translateOnAxis(P_,e)}translateZ(e){return this.translateOnAxis(L_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Nl.copy(e):Nl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(to,Nl,this.up):cr.lookAt(Nl,to,this.up),this.quaternion.setFromRotationMatrix(cr),o&&(cr.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(cr),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D_),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zy),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D_),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,c=this.matrix.elements;c[12]+=t-c[0]*t-c[4]*r-c[8]*o,c[13]+=r-c[1]*t-c[5]*r-c[9]*o,c[14]+=o-c[2]*t-c[6]*r-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const c=this.children;for(let u=0,h=c.length;u<h;u++)c[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const S=m[p];c(e.shapes,S)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(e.materials,this.material[m]));o.material=h}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(c(e.animations,m))}}if(t){const h=u(e.geometries),m=u(e.materials),p=u(e.textures),g=u(e.images),S=u(e.shapes),v=u(e.skeletons),M=u(e.animations),A=u(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),S.length>0&&(r.shapes=S),v.length>0&&(r.skeletons=v),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=o,r;function u(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new oe(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class hs extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jy={type:"move"};class cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,c=null,u=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const R of e.hand.values()){const y=t.getJointPose(R,r),x=this._getHandJoint(p,R);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const g=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],v=g.position.distanceTo(S.position),M=.02,A=.005;p.inputState.pinching&&v>M+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=M-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=t.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Jy)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new hs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Ym={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Br={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function ud(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=wt.workingColorSpace){return this.r=e,this.g=t,this.b=r,wt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=wt.workingColorSpace){if(e=Fy(e,1),t=Mt(t,0,1),r=Mt(r,0,1),t===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+t):r+t-r*t,u=2*r-c;this.r=ud(u,c,e+1/3),this.g=ud(u,c,e),this.b=ud(u,c,e-1/3)}return wt.colorSpaceToWorking(this,o),this}setStyle(e,t=Si){function r(c){c!==void 0&&parseFloat(c)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,t);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,t);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(c,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Si){const r=Ym[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return wt.workingToColorSpace(Gn.copy(this),e),Math.round(Mt(Gn.r*255,0,255))*65536+Math.round(Mt(Gn.g*255,0,255))*256+Math.round(Mt(Gn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Gn.copy(this),t);const r=Gn.r,o=Gn.g,c=Gn.b,u=Math.max(r,o,c),h=Math.min(r,o,c);let m,p;const g=(h+u)/2;if(h===u)m=0,p=0;else{const S=u-h;switch(p=g<=.5?S/(u+h):S/(2-u-h),u){case r:m=(o-c)/S+(o<c?6:0);break;case o:m=(c-r)/S+2;break;case c:m=(r-o)/S+4;break}m/=6}return e.h=m,e.s=p,e.l=g,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Si){wt.workingToColorSpace(Gn.copy(this),e);const t=Gn.r,r=Gn.g,o=Gn.b;return e!==Si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Br),this.setHSL(Br.h+e,Br.s+t,Br.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Br),e.getHSL(Pl);const r=id(Br.h,Pl.h,t),o=id(Br.s,Pl.s,t),c=id(Br.l,Pl.l,t);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*t+c[3]*r+c[6]*o,this.g=c[1]*t+c[4]*r+c[7]*o,this.b=c[2]*t+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new yt;yt.NAMES=Ym;class Km extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new er,this.environmentIntensity=1,this.environmentRotation=new er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new oe,ur=new oe,dd=new oe,dr=new oe,Ks=new oe,Zs=new oe,I_=new oe,fd=new oe,hd=new oe,pd=new oe,_d=new sn,md=new sn,gd=new sn;class Ii{constructor(e=new oe,t=new oe,r=new oe){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Li.subVectors(e,t),o.cross(Li);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,t,r,o,c){Li.subVectors(o,t),ur.subVectors(r,t),dd.subVectors(e,t);const u=Li.dot(Li),h=Li.dot(ur),m=Li.dot(dd),p=ur.dot(ur),g=ur.dot(dd),S=u*p-h*h;if(S===0)return c.set(0,0,0),null;const v=1/S,M=(p*m-h*g)*v,A=(u*g-h*m)*v;return c.set(1-M-A,A,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,t,r,o,c,u,h,m){return this.getBarycoord(e,t,r,o,dr)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,dr.x),m.addScaledVector(u,dr.y),m.addScaledVector(h,dr.z),m)}static getInterpolatedAttribute(e,t,r,o,c,u){return _d.setScalar(0),md.setScalar(0),gd.setScalar(0),_d.fromBufferAttribute(e,t),md.fromBufferAttribute(e,r),gd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(_d,c.x),u.addScaledVector(md,c.y),u.addScaledVector(gd,c.z),u}static isFrontFacing(e,t,r,o){return Li.subVectors(r,t),ur.subVectors(e,t),Li.cross(ur).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Li.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,c){return Ii.getInterpolation(e,this.a,this.b,this.c,t,r,o,c)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,c=this.c;let u,h;Ks.subVectors(o,r),Zs.subVectors(c,r),fd.subVectors(e,r);const m=Ks.dot(fd),p=Zs.dot(fd);if(m<=0&&p<=0)return t.copy(r);hd.subVectors(e,o);const g=Ks.dot(hd),S=Zs.dot(hd);if(g>=0&&S<=g)return t.copy(o);const v=m*S-g*p;if(v<=0&&m>=0&&g<=0&&m-g>0)return u=m/(m-g),t.copy(r).addScaledVector(Ks,u);pd.subVectors(e,c);const M=Ks.dot(pd),A=Zs.dot(pd);if(A>=0&&M<=A)return t.copy(c);const R=M*p-m*A;if(R<=0&&p>=0&&A<=0)return h=p/(p-A),t.copy(r).addScaledVector(Zs,h);const y=g*A-M*S;if(y<=0&&S-g>=0&&M-A>=0)return I_.subVectors(c,o),h=(S-g)/(S-g+(M-A)),t.copy(o).addScaledVector(I_,h);const x=1/(y+R+v);return u=R*x,h=v*x,t.copy(r).addScaledVector(Ks,u).addScaledVector(Zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vs{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(t===!0&&c!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,h=c.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,Di):Di.fromBufferAttribute(c,u),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ll.copy(r.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}const o=e.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),Dl.subVectors(this.max,no),Js.subVectors(e.a,no),Qs.subVectors(e.b,no),ea.subVectors(e.c,no),zr.subVectors(Qs,Js),Hr.subVectors(ea,Qs),cs.subVectors(Js,ea);let t=[0,-zr.z,zr.y,0,-Hr.z,Hr.y,0,-cs.z,cs.y,zr.z,0,-zr.x,Hr.z,0,-Hr.x,cs.z,0,-cs.x,-zr.y,zr.x,0,-Hr.y,Hr.x,0,-cs.y,cs.x,0];return!vd(t,Js,Qs,ea,Dl)||(t=[1,0,0,0,1,0,0,0,1],!vd(t,Js,Qs,ea,Dl))?!1:(Il.crossVectors(zr,Hr),t=[Il.x,Il.y,Il.z],vd(t,Js,Qs,ea,Dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const fr=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Di=new oe,Ll=new vs,Js=new oe,Qs=new oe,ea=new oe,zr=new oe,Hr=new oe,cs=new oe,no=new oe,Dl=new oe,Il=new oe,us=new oe;function vd(s,e,t,r,o){for(let c=0,u=s.length-3;c<=u;c+=3){us.fromArray(s,c);const h=o.x*Math.abs(us.x)+o.y*Math.abs(us.y)+o.z*Math.abs(us.z),m=e.dot(us),p=t.dot(us),g=r.dot(us);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const pn=new oe,Ul=new Et;let Qy=0;class qr extends gs{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Py,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?Nf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,c){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),c=this._normalize(c)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):By(e,this.array)}}class Zm extends qr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Jm extends qr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class xr extends qr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const eS=new vs,io=new oe,xd=new oe;class yo{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):eS.setFromPoints(e).getCenter(r);let o=0;for(let c=0,u=e.length;c<u;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(io,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(xd)),this.expandByPoint(io.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let tS=0;const xi=new Wt,yd=new In,ta=new oe,di=new vs,ro=new vs,An=new oe;class xs extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ly(e)?Jm:Zm)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ft().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,r){return xi.makeTranslation(e,t,r),this.applyMatrix4(xi),this}scale(e,t,r){return xi.makeScale(e,t,r),this.applyMatrix4(xi),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new xr(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const c=e[o];t.setXYZ(o,c.x,c.y,c.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const c=t[r];di.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const r=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let c=0,u=t.length;c<u;c++){const h=t[c];ro.setFromBufferAttribute(h),this.morphTargetsRelative?(An.addVectors(di.min,ro.min),di.expandByPoint(An),An.addVectors(di.max,ro.max),di.expandByPoint(An)):(di.expandByPoint(ro.min),di.expandByPoint(ro.max))}di.getCenter(r);let o=0;for(let c=0,u=e.count;c<u;c++)An.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(An));if(t)for(let c=0,u=t.length;c<u;c++){const h=t[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)An.fromBufferAttribute(h,p),m&&(ta.fromBufferAttribute(e,p),An.add(ta)),o=Math.max(o,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,c=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new qr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const h=[],m=[],p=new Uint8Array(r.count);for(let ne=0;ne<r.count;ne++)h[ne]=new oe,m[ne]=new oe;const g=new oe,S=new oe,v=new oe,M=new Et,A=new Et,R=new Et,y=new oe,x=new oe;function N(ne,V,B){p[ne]=p[V]=p[B]=1,g.fromBufferAttribute(r,ne),S.fromBufferAttribute(r,V),v.fromBufferAttribute(r,B),M.fromBufferAttribute(c,ne),A.fromBufferAttribute(c,V),R.fromBufferAttribute(c,B),S.sub(g),v.sub(g),A.sub(M),R.sub(M);const ie=1/(A.x*R.y-R.x*A.y);isFinite(ie)&&(y.copy(S).multiplyScalar(R.y).addScaledVector(v,-A.y).multiplyScalar(ie),x.copy(v).multiplyScalar(A.x).addScaledVector(S,-R.x).multiplyScalar(ie),h[ne].add(y),h[V].add(y),h[B].add(y),m[ne].add(x),m[V].add(x),m[B].add(x))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let ne=0,V=k.length;ne<V;++ne){const B=k[ne],ie=B.start,ce=B.count;for(let G=ie,ae=ie+ce;G<ae;G+=3)N(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const L=new oe,O=new oe,U=new oe,E=new oe;function C(ne){U.fromBufferAttribute(o,ne),E.copy(U);const V=h[ne];L.copy(V),L.sub(U.multiplyScalar(U.dot(V))).normalize(),O.crossVectors(E,V);const ie=O.dot(m[ne])<0?-1:1;u.setXYZW(ne,L.x,L.y,L.z,ie)}for(let ne=0,V=r.count;ne<V;++ne)p[ne]&&C(ne);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new qr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,M=r.count;v<M;v++)r.setXYZ(v,0,0,0);const o=new oe,c=new oe,u=new oe,h=new oe,m=new oe,p=new oe,g=new oe,S=new oe;if(e)for(let v=0,M=e.count;v<M;v+=3){const A=e.getX(v+0),R=e.getX(v+1),y=e.getX(v+2);o.fromBufferAttribute(t,A),c.fromBufferAttribute(t,R),u.fromBufferAttribute(t,y),g.subVectors(u,c),S.subVectors(o,c),g.cross(S),h.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),h.add(g),m.add(g),p.add(g),r.setXYZ(A,h.x,h.y,h.z),r.setXYZ(R,m.x,m.y,m.z),r.setXYZ(y,p.x,p.y,p.z)}else for(let v=0,M=t.count;v<M;v+=3)o.fromBufferAttribute(t,v+0),c.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),g.subVectors(u,c),S.subVectors(o,c),g.cross(S),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(h,m){const p=h.array,g=h.itemSize,S=h.normalized,v=new p.constructor(m.length*g);let M=0,A=0;for(let R=0,y=m.length;R<y;R++){h.isInterleavedBufferAttribute?M=m[R]*h.data.stride+h.offset:M=m[R]*g;for(let x=0;x<g;x++)v[A++]=p[M++]}return new qr(v,g,S)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xs,r=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=e(m,r);t.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,S=p.length;g<S;g++){const v=p[g],M=e(v,r);m.push(M)}t.morphAttributes[h]=m}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,m=u.length;h<m;h++){const p=u[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let S=0,v=p.length;S<v;S++){const M=p[S];g.push(M.toJSON(e.data))}g.length>0&&(o[m]=g,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const c=e.morphAttributes;for(const p in c){const g=[],S=c[p];for(let v=0,M=S.length;v<M;v++)g.push(S[v].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const S=u[p];this.addGroup(S.start,S.count,S.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sd=new oe,nS=new oe,iS=new ft;class Vr{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Sd.subVectors(r,t).cross(nS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Sd),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/c;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||iS.getNormalMatrix(e),o=this.coplanarPoint(Sd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rS=0;class ga extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rS++}),this.uuid=xo(),this.name="",this.type="Material",this.blending=fo,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rm,this.blendDst=Cm,this.blendEquation=oa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=td,this.stencilZFail=td,this.stencilZPass=td,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const u=[];for(const h in c){const m=c[h];delete m.metadata,u.push(m)}return u}if(t){const c=o(e.textures),u=o(e.images);c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Vr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Et().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=t[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const hr=new oe,Md=new oe,Fl=new oe,kl=new oe;class sS{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hr.copy(this.origin).addScaledVector(this.direction,t),hr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Md.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Md);const c=e.distanceTo(t)*.5,u=-this.direction.dot(Fl),h=kl.dot(this.direction),m=-kl.dot(Fl),p=kl.lengthSq(),g=Math.abs(1-u*u);let S,v,M,A;if(g>0)if(S=u*m-h,v=u*h-m,A=c*g,S>=0)if(v>=-A)if(v<=A){const R=1/g;S*=R,v*=R,M=S*(S+u*v+2*h)+v*(u*S+v+2*m)+p}else v=c,S=Math.max(0,-(u*v+h)),M=-S*S+v*(v+2*m)+p;else v=-c,S=Math.max(0,-(u*v+h)),M=-S*S+v*(v+2*m)+p;else v<=-A?(S=Math.max(0,-(-u*c+h)),v=S>0?-c:Math.min(Math.max(-c,-m),c),M=-S*S+v*(v+2*m)+p):v<=A?(S=0,v=Math.min(Math.max(-c,-m),c),M=v*(v+2*m)+p):(S=Math.max(0,-(u*c+h)),v=S>0?c:Math.min(Math.max(-c,-m),c),M=-S*S+v*(v+2*m)+p);else v=u>0?-c:c,S=Math.max(0,-(u*v+h)),M=-S*S+v*(v+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(Md).addScaledVector(Fl,v),M}intersectSphere(e,t){if(e.radius<0)return null;hr.subVectors(e.center,this.origin);const r=hr.dot(this.direction),o=hr.dot(hr)-r*r,c=e.radius*e.radius;if(o>c)return null;const u=Math.sqrt(c-o),h=r-u,m=r+u;return m<0?null:h<0?this.at(m,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,c,u,h,m;const p=1/this.direction.x,g=1/this.direction.y,S=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,o=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,o=(e.min.x-v.x)*p),g>=0?(c=(e.min.y-v.y)*g,u=(e.max.y-v.y)*g):(c=(e.max.y-v.y)*g,u=(e.min.y-v.y)*g),r>u||c>o||((c>r||isNaN(r))&&(r=c),(u<o||isNaN(o))&&(o=u),S>=0?(h=(e.min.z-v.z)*S,m=(e.max.z-v.z)*S):(h=(e.max.z-v.z)*S,m=(e.min.z-v.z)*S),r>m||h>o)||((h>r||r!==r)&&(r=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,hr)!==null}intersectTriangle(e,t,r,o,c){const u=this.origin,h=this.direction,m=h.x,p=h.y,g=h.z,S=e.x-u.x,v=e.y-u.y,M=e.z-u.z,A=t.x-u.x,R=t.y-u.y,y=t.z-u.z,x=r.x-u.x,N=r.y-u.y,k=r.z-u.z,L=Math.abs(m),O=Math.abs(p),U=Math.abs(g);let E,C,ne,V,B,ie,ce,G,ae,de,Y,J;if(L>=O&&L>=U?(ne=m,ie=S,ae=A,J=x,m>=0?(E=p,C=g,V=v,B=M,ce=R,G=y,de=N,Y=k):(E=g,C=p,V=M,B=v,ce=y,G=R,de=k,Y=N)):O>=U?(ne=p,ie=v,ae=R,J=N,p>=0?(E=g,C=m,V=M,B=S,ce=y,G=A,de=k,Y=x):(E=m,C=g,V=S,B=M,ce=A,G=y,de=x,Y=k)):(ne=g,ie=M,ae=y,J=k,g>=0?(E=m,C=p,V=S,B=v,ce=A,G=R,de=x,Y=N):(E=p,C=m,V=v,B=S,ce=R,G=A,de=N,Y=x)),ne===0)return null;const X=E/ne,$=C/ne,D=1/ne,q=V-X*ie,ve=B-$*ie,K=ce-X*ae,me=G-$*ae,ye=de-X*J,Ne=Y-$*J,ge=ye*me-Ne*K,ze=q*Ne-ve*ye,Tt=K*ve-me*q;if(o){if(ge<0||ze<0||Tt<0)return null}else if((ge<0||ze<0||Tt<0)&&(ge>0||ze>0||Tt>0))return null;const et=ge+ze+Tt;if(et===0)return null;const Ct=D*(ge*ie+ze*ae+Tt*J);return(et>0?Ct<0:Ct>0)?null:this.at(Ct/et,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class aS extends ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const U_=new Wt,ds=new sS,Ol=new yo,F_=new oe,Bl=new oe,zl=new oe,Hl=new oe,Ed=new oe,Gl=new oe,k_=new oe,Vl=new oe;class Ln extends In{constructor(e=new xs,t=new aS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(c&&h){Gl.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],S=c[m];g!==0&&(Ed.fromBufferAttribute(S,e),u?Gl.addScaledVector(Ed,g):Gl.addScaledVector(Ed.sub(t),g))}t.add(Gl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ol.copy(r.boundingSphere),Ol.applyMatrix4(c),ds.copy(e.ray).recast(e.near),!(Ol.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ol,F_)===null||ds.origin.distanceToSquared(F_)>(e.far-e.near)**2))&&(U_.copy(c).invert(),ds.copy(e.ray).applyMatrix4(U_),!(r.boundingBox!==null&&ds.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,r){let o;const c=this.geometry,u=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,S=c.attributes.normal,v=c.groups,M=c.drawRange;if(h!==null)if(Array.isArray(u))for(let A=0,R=v.length;A<R;A++){const y=v[A],x=u[y.materialIndex],N=Math.max(y.start,M.start),k=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let L=N,O=k;L<O;L+=3){const U=h.getX(L),E=h.getX(L+1),C=h.getX(L+2);o=Wl(this,x,e,r,p,g,S,U,E,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const A=Math.max(0,M.start),R=Math.min(h.count,M.start+M.count);for(let y=A,x=R;y<x;y+=3){const N=h.getX(y),k=h.getX(y+1),L=h.getX(y+2);o=Wl(this,u,e,r,p,g,S,N,k,L),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let A=0,R=v.length;A<R;A++){const y=v[A],x=u[y.materialIndex],N=Math.max(y.start,M.start),k=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let L=N,O=k;L<O;L+=3){const U=L,E=L+1,C=L+2;o=Wl(this,x,e,r,p,g,S,U,E,C),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=y.materialIndex,t.push(o))}}else{const A=Math.max(0,M.start),R=Math.min(m.count,M.start+M.count);for(let y=A,x=R;y<x;y+=3){const N=y,k=y+1,L=y+2;o=Wl(this,u,e,r,p,g,S,N,k,L),o&&(o.faceIndex=Math.floor(y/3),t.push(o))}}}}function oS(s,e,t,r,o,c,u,h){let m;if(e.side===Yn?m=r.intersectTriangle(u,c,o,!0,h):m=r.intersectTriangle(o,c,u,e.side===ps,h),m===null)return null;Vl.copy(h),Vl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Vl);return p<t.near||p>t.far?null:{distance:p,point:Vl.clone(),object:s}}function Wl(s,e,t,r,o,c,u,h,m,p){s.getVertexPosition(h,Bl),s.getVertexPosition(m,zl),s.getVertexPosition(p,Hl);const g=oS(s,e,t,r,Bl,zl,Hl,k_);if(g){const S=new oe;Ii.getBarycoord(k_,Bl,zl,Hl,S),o&&(g.uv=Ii.getInterpolatedAttribute(o,h,m,p,S,new Et)),c&&(g.uv1=Ii.getInterpolatedAttribute(c,h,m,p,S,new Et)),u&&(g.normal=Ii.getInterpolatedAttribute(u,h,m,p,S,new oe),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:m,c:p,normal:new oe,materialIndex:0};Ii.getNormal(Bl,zl,Hl,v.normal),g.face=v,g.barycoord=S}return g}class Qm extends Kn{constructor(e=null,t=1,r=1,o,c,u,h,m,p=Dn,g=Dn,S,v){super(null,u,h,m,p,g,o,c,S,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O_ extends qr{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const na=new Wt,B_=new Wt,jl=[],z_=new vs,lS=new Wt,so=new Ln,ao=new yo;class cS extends Ln{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new O_(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,lS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,na),z_.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(z_)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,na),ao.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,c=r.length+1,u=e*c+1;for(let h=0;h<r.length;h++)r[h]=o[u+h]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(r),e.ray.intersectsSphere(ao)!==!1))for(let c=0;c<o;c++){this.getMatrixAt(c,na),B_.multiplyMatrices(r,na),so.matrixWorld=B_,so.raycast(e,jl);for(let u=0,h=jl.length;u<h;u++){const m=jl[u];m.instanceId=c,m.object=this,t.push(m)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new O_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(o*this.count),o,this.count,Tf,Ui));const c=this.morphTexture.source.data.data;let u=0;for(let p=0;p<r.length;p++)u+=r[p];const h=this.geometry.morphTargetsRelative?1:1-u,m=o*e;return c[m]=h,c.set(r,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const fs=new yo,uS=new Et(.5,.5),Xl=new oe;class go{constructor(e=new Vr,t=new Vr,r=new Vr,o=new Vr,c=new Vr,u=new Vr){this.planes=[e,t,r,o,c,u]}set(e,t,r,o,c,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(c),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Fi,r=!1){const o=this.planes,c=e.elements,u=c[0],h=c[1],m=c[2],p=c[3],g=c[4],S=c[5],v=c[6],M=c[7],A=c[8],R=c[9],y=c[10],x=c[11],N=c[12],k=c[13],L=c[14],O=c[15];if(o[0].setComponents(p-u,M-g,x-A,O-N).normalize(),o[1].setComponents(p+u,M+g,x+A,O+N).normalize(),o[2].setComponents(p+h,M+S,x+R,O+k).normalize(),o[3].setComponents(p-h,M-S,x-R,O-k).normalize(),r)o[4].setComponents(m,v,y,L).normalize(),o[5].setComponents(p-m,M-v,x-y,O-L).normalize();else if(o[4].setComponents(p-m,M-v,x-y,O-L).normalize(),t===Fi)o[5].setComponents(p+m,M+v,x+y,O+L).normalize();else if(t===mo)o[5].setComponents(m,v,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);const t=uS.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(t[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Xl.x=o.normal.x>0?e.max.x:e.min.x,Xl.y=o.normal.y>0?e.max.y:e.min.y,Xl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const H_=new Wt;class Lf{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const c=t[o];H_.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[o]===void 0&&(r[o]=new go),r[o].setFromProjectionMatrix(H_,c.coordinateSystem,c.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new go),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Lf().copy(this)}}class eg extends Kn{constructor(e=[],t=da,r,o,c,u,h,m,p,g){super(e,t,r,o,c,u,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends Kn{constructor(e,t,r=Ji,o,c,u,h=Dn,m=Dn,p,g=$r,S=1){if(g!==$r&&g!==Xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:S};super(v,o,c,u,h,m,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tg extends ha{constructor(e,t=Ji,r=da,o,c,u=Dn,h=Dn,m,p=$r){const g={width:e,height:e,depth:1},S=[g,g,g,g,g,g];super(e,e,t,r,o,c,u,h,m,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ng extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ys extends xs{constructor(e=1,t=1,r=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:c,depthSegments:u};const h=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],g=[],S=[];let v=0,M=0;A("z","y","x",-1,-1,r,t,e,u,c,0),A("z","y","x",1,-1,r,t,-e,u,c,1),A("x","z","y",1,1,e,r,t,o,u,2),A("x","z","y",1,-1,e,r,-t,o,u,3),A("x","y","z",1,-1,e,t,r,o,c,4),A("x","y","z",-1,-1,e,t,-r,o,c,5),this.setIndex(m),this.setAttribute("position",new xr(p,3)),this.setAttribute("normal",new xr(g,3)),this.setAttribute("uv",new xr(S,2));function A(R,y,x,N,k,L,O,U,E,C,ne){const V=L/E,B=O/C,ie=L/2,ce=O/2,G=U/2,ae=E+1,de=C+1;let Y=0,J=0;const X=new oe;for(let $=0;$<de;$++){const D=$*B-ce;for(let q=0;q<ae;q++){const ve=q*V-ie;X[R]=ve*N,X[y]=D*k,X[x]=G,p.push(X.x,X.y,X.z),X[R]=0,X[y]=0,X[x]=U>0?1:-1,g.push(X.x,X.y,X.z),S.push(q/E),S.push(1-$/C),Y+=1}}for(let $=0;$<C;$++)for(let D=0;D<E;D++){const q=v+D+ae*$,ve=v+D+ae*($+1),K=v+(D+1)+ae*($+1),me=v+(D+1)+ae*$;m.push(q,ve,me),m.push(ve,K,me),J+=6}h.addGroup(M,J,ne),M+=J,v+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hc extends xs{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const c=e/2,u=t/2,h=Math.floor(r),m=Math.floor(o),p=h+1,g=m+1,S=e/h,v=t/m,M=[],A=[],R=[],y=[];for(let x=0;x<g;x++){const N=x*v-u;for(let k=0;k<p;k++){const L=k*S-c;A.push(L,-N,0),R.push(0,0,1),y.push(k/h),y.push(1-x/m)}}for(let x=0;x<m;x++)for(let N=0;N<h;N++){const k=N+p*x,L=N+p*(x+1),O=N+1+p*(x+1),U=N+1+p*x;M.push(k,L,U),M.push(L,O,U)}this.setIndex(M),this.setAttribute("position",new xr(A,3)),this.setAttribute("normal",new xr(R,3)),this.setAttribute("uv",new xr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.width,e.height,e.widthSegments,e.heightSegments)}}function pa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(G_(o))o.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(G_(o[0])){const c=[];for(let u=0,h=o.length;u<h;u++)c[u]=o[u].clone();e[t][r]=c}else e[t][r]=o.slice();else e[t][r]=o}}return e}function $n(s){const e={};for(let t=0;t<s.length;t++){const r=pa(s[t]);for(const o in r)e[o]=r[o]}return e}function G_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ig(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const fS={clone:pa,merge:$n};var hS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends ga{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hS,this.fragmentShader=pS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=dS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new yt().setHex(o.value);break;case"v2":this.uniforms[r].value=new Et().fromArray(o.value);break;case"v3":this.uniforms[r].value=new oe().fromArray(o.value);break;case"v4":this.uniforms[r].value=new sn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ft().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class _S extends ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _f extends ga{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mS extends _f{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ca('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ca('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class gS extends ga{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new er,this.combine=Sf,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vS extends ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ey,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xS extends ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rg extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const bd=new Wt,V_=new oe,W_=new oe;class sg{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;V_.setFromMatrixPosition(e.matrixWorld),t.position.copy(V_),W_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(bd,e.coordinateSystem,e.reversedDepth);const c=this._frameExtents,u=o?o.z/c.x:1,h=o?o.w/c.y:1,m=o?o.x/c.x:0,p=o?o.y/c.y:0;e.coordinateSystem===mo||e.reversedDepth?t.set(.5*u,0,0,.5*u+m,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+m,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),t.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ql=new oe,$l=new ma,ji=new oe;class ag extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,$l,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,$l,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(ql,$l,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,$l,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new oe,j_=new Et,X_=new Et;class Mi extends ag{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pf*2*Math.atan(Math.tan(nd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,j_,X_),t.subVectors(X_,j_)}setViewOffset(e,t,r,o,c,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(nd*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,t-=u.offsetY*r/p,o*=u.width/m,r*=u.height/p}const h=this.filmOffset;h!==0&&(c+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yS extends sg{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0}}class SS extends rg{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new yS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class og extends ag{constructor(e=-1,t=1,r=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,u=r+e,h=o+t,m=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class MS extends sg{constructor(){super(new og(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wd extends rg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new MS}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ia=-90,ra=1;class mf extends In{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Mi(ia,ra,e,t);o.layers=this.layers,this.add(o);const c=new Mi(ia,ra,e,t);c.layers=this.layers,this.add(c);const u=new Mi(ia,ra,e,t);u.layers=this.layers,this.add(u);const h=new Mi(ia,ra,e,t);h.layers=this.layers,this.add(h);const m=new Mi(ia,ra,e,t);m.layers=this.layers,this.add(m);const p=new Mi(ia,ra,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,c,u,h,m]=t;for(const p of t)this.remove(p);if(e===Fi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===mo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,m,p,g]=this.children,S=e.getRenderTarget(),v=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,1,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,3,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(r,4,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=R,e.setRenderTarget(r,5,o),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(S,v,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class ES extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function q_(s,e,t,r){const o=bS(r);switch(t){case Hm:return s*e;case Tf:return s*e/o.components*o.byteLength;case Af:return s*e/o.components*o.byteLength;case _s:return s*e*2/o.components*o.byteLength;case Rf:return s*e*2/o.components*o.byteLength;case Gm:return s*e*3/o.components*o.byteLength;case Ki:return s*e*4/o.components*o.byteLength;case Cf:return s*e*4/o.components*o.byteLength;case Ql:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Od:case zd:return Math.max(s,16)*Math.max(e,8)/4;case kd:case Bd:return Math.max(s,8)*Math.max(e,8)/2;case Hd:case Gd:case Wd:case jd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vd:case sc:case Xd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $d:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ef:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case sf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case of:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case lf:case cf:case uf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case df:case ff:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ac:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bS(s){switch(s){case fi:case km:return{byteLength:1,components:1};case _o:case Om:case Qi:return{byteLength:2,components:1};case bf:case wf:return{byteLength:2,components:4};case Ji:case Ef:case Ui:return{byteLength:4,components:1};case Bm:case zm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yf}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lg(){let s=null,e=!1,t=null,r=null;function o(c,u){r=s.requestAnimationFrame(o),t(c,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){t=c},setContext:function(c){s=c}}}function wS(s){const e=new WeakMap;function t(h,m){const p=h.array,g=h.usage,S=p.byteLength,v=s.createBuffer();s.bindBuffer(m,v),s.bufferData(m,p,g),h.onUploadCallback();let M;if(p instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=s.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=s.SHORT;else if(p instanceof Uint32Array)M=s.UNSIGNED_INT;else if(p instanceof Int32Array)M=s.INT;else if(p instanceof Int8Array)M=s.BYTE;else if(p instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:S}}function r(h,m,p){const g=m.array,S=m.updateRanges;if(s.bindBuffer(p,h),S.length===0)s.bufferSubData(p,0,g);else{S.sort((M,A)=>M.start-A.start);let v=0;for(let M=1;M<S.length;M++){const A=S[v],R=S[M];R.start<=A.start+A.count+1?A.count=Math.max(A.count,R.start+R.count-A.start):(++v,S[v]=R)}S.length=v+1;for(let M=0,A=S.length;M<A;M++){const R=S[M];s.bufferSubData(p,R.start*g.BYTES_PER_ELEMENT,g,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(s.deleteBuffer(m.buffer),e.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=e.get(h);if(p===void 0)e.set(h,t(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,m),p.version=h.version}}return{get:o,remove:c,update:u}}var TS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,RS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,DS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,US=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,BS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,HS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,XS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,YS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,KS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ZS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,QS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,g1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,E1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,b1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,w1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,LM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,DM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,IM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,OM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,XM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$M=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,KM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:TS,alphahash_pars_fragment:AS,alphamap_fragment:RS,alphamap_pars_fragment:CS,alphatest_fragment:NS,alphatest_pars_fragment:PS,aomap_fragment:LS,aomap_pars_fragment:DS,batching_pars_vertex:IS,batching_vertex:US,begin_vertex:FS,beginnormal_vertex:kS,bsdfs:OS,iridescence_fragment:BS,bumpmap_pars_fragment:zS,clipping_planes_fragment:HS,clipping_planes_pars_fragment:GS,clipping_planes_pars_vertex:VS,clipping_planes_vertex:WS,color_fragment:jS,color_pars_fragment:XS,color_pars_vertex:qS,color_vertex:$S,common:YS,defaultnormal_vertex:KS,displacementmap_pars_vertex:ZS,displacementmap_vertex:JS,emissivemap_fragment:QS,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:r1,envmap_pars_fragment:s1,envmap_pars_vertex:a1,envmap_physical_pars_fragment:g1,envmap_vertex:o1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:u1,fog_pars_fragment:d1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:h1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:_1,lights_pars_begin:m1,lights_toon_fragment:v1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:S1,lights_physical_fragment:M1,lights_physical_pars_fragment:E1,lights_fragment_begin:b1,lights_fragment_maps:w1,lights_fragment_end:T1,lightprobes_pars_fragment:A1,logdepthbuf_fragment:R1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:N1,logdepthbuf_vertex:P1,map_fragment:L1,map_pars_fragment:D1,map_particle_fragment:I1,map_particle_pars_fragment:U1,metalnessmap_fragment:F1,metalnessmap_pars_fragment:k1,morphinstance_vertex:O1,morphcolor_vertex:B1,morphnormal_vertex:z1,morphtarget_pars_vertex:H1,morphtarget_vertex:G1,normal_fragment_begin:V1,normal_fragment_maps:W1,normal_pars_fragment:j1,normal_pars_vertex:X1,normal_vertex:q1,normalmap_pars_fragment:$1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:K1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:J1,opaque_fragment:Q1,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:rM,roughnessmap_fragment:sM,roughnessmap_pars_fragment:aM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:uM,skinbase_vertex:dM,skinning_pars_vertex:fM,skinning_vertex:hM,skinnormal_vertex:pM,specularmap_fragment:_M,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:vM,transmission_fragment:xM,transmission_pars_fragment:yM,uv_pars_fragment:SM,uv_pars_vertex:MM,uv_vertex:EM,worldpos_vertex:bM,background_vert:wM,background_frag:TM,backgroundCube_vert:AM,backgroundCube_frag:RM,cube_vert:CM,cube_frag:NM,depth_vert:PM,depth_frag:LM,distance_vert:DM,distance_frag:IM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:kM,linedashed_frag:OM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:HM,meshlambert_frag:GM,meshmatcap_vert:VM,meshmatcap_frag:WM,meshnormal_vert:jM,meshnormal_frag:XM,meshphong_vert:qM,meshphong_frag:$M,meshphysical_vert:YM,meshphysical_frag:KM,meshtoon_vert:ZM,meshtoon_frag:JM,points_vert:QM,points_frag:eE,shadow_vert:tE,shadow_frag:nE,sprite_vert:iE,sprite_frag:rE},Oe={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},$i={basic:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:$n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:$n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new yt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:$n([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:$n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:$n([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:$n([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:$n([Oe.common,Oe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:$n([Oe.lights,Oe.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};$i.physical={uniforms:$n([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Yl={r:0,b:0,g:0},sE=new Wt,cg=new ft;cg.set(-1,0,0,0,1,0,0,0,1);function aE(s,e,t,r,o,c){const u=new yt(0);let h=o===!0?0:1,m,p,g=null,S=0,v=null;function M(N){let k=N.isScene===!0?N.background:null;if(k&&k.isTexture){const L=N.backgroundBlurriness>0;k=e.get(k,L)}return k}function A(N){let k=!1;const L=M(N);L===null?y(u,h):L&&L.isColor&&(y(L,1),k=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,c):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,c),(s.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function R(N,k){const L=M(k);L&&L.isCubeTexture?(p===void 0&&(p=new Ln(new ys(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:pa($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,U,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=L,p.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(sE.makeRotationFromEuler(k.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(cg),p.material.toneMapped=wt.getTransfer(L.colorSpace)!==kt,(g!==L||S!==L.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=L,S=L.version,v=s.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new Ln(new hc(2,2),new ms({name:"BackgroundMaterial",uniforms:pa($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,m.material.toneMapped=wt.getTransfer(L.colorSpace)!==kt,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(g!==L||S!==L.version||v!==s.toneMapping)&&(m.material.needsUpdate=!0,g=L,S=L.version,v=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function y(N,k){N.getRGB(Yl,ig(s)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,k,c)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(N,k=1){u.set(N),h=k,y(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,y(u,h)},render:A,addToRenderList:R,dispose:x}}function oE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let c=o,u=!1;function h(B,ie,ce,G,ae){let de=!1;const Y=S(B,G,ce,ie);c!==Y&&(c=Y,p(c.object)),de=M(B,G,ce,ae),de&&A(B,G,ce,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,L(B,ie,ce,G),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function m(){return s.createVertexArray()}function p(B){return s.bindVertexArray(B)}function g(B){return s.deleteVertexArray(B)}function S(B,ie,ce,G){const ae=G.wireframe===!0;let de=r[ie.id];de===void 0&&(de={},r[ie.id]=de);const Y=B.isInstancedMesh===!0?B.id:0;let J=de[Y];J===void 0&&(J={},de[Y]=J);let X=J[ce.id];X===void 0&&(X={},J[ce.id]=X);let $=X[ae];return $===void 0&&($=v(m()),X[ae]=$),$}function v(B){const ie=[],ce=[],G=[];for(let ae=0;ae<t;ae++)ie[ae]=0,ce[ae]=0,G[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ie,enabledAttributes:ce,attributeDivisors:G,object:B,attributes:{},index:null}}function M(B,ie,ce,G){const ae=c.attributes,de=ie.attributes;let Y=0;const J=ce.getAttributes();for(const X in J)if(J[X].location>=0){const D=ae[X];let q=de[X];if(q===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),D===void 0||D.attribute!==q||q&&D.data!==q.data)return!0;Y++}return c.attributesNum!==Y||c.index!==G}function A(B,ie,ce,G){const ae={},de=ie.attributes;let Y=0;const J=ce.getAttributes();for(const X in J)if(J[X].location>=0){let D=de[X];D===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(D=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(D=B.instanceColor));const q={};q.attribute=D,D&&D.data&&(q.data=D.data),ae[X]=q,Y++}c.attributes=ae,c.attributesNum=Y,c.index=G}function R(){const B=c.newAttributes;for(let ie=0,ce=B.length;ie<ce;ie++)B[ie]=0}function y(B){x(B,0)}function x(B,ie){const ce=c.newAttributes,G=c.enabledAttributes,ae=c.attributeDivisors;ce[B]=1,G[B]===0&&(s.enableVertexAttribArray(B),G[B]=1),ae[B]!==ie&&(s.vertexAttribDivisor(B,ie),ae[B]=ie)}function N(){const B=c.newAttributes,ie=c.enabledAttributes;for(let ce=0,G=ie.length;ce<G;ce++)ie[ce]!==B[ce]&&(s.disableVertexAttribArray(ce),ie[ce]=0)}function k(B,ie,ce,G,ae,de,Y){Y===!0?s.vertexAttribIPointer(B,ie,ce,ae,de):s.vertexAttribPointer(B,ie,ce,G,ae,de)}function L(B,ie,ce,G){R();const ae=G.attributes,de=ce.getAttributes(),Y=ie.defaultAttributeValues;for(const J in de){const X=de[J];if(X.location>=0){let $=ae[J];if($===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),$!==void 0){const D=$.normalized,q=$.itemSize,ve=e.get($);if(ve===void 0)continue;const K=ve.buffer,me=ve.type,ye=ve.bytesPerElement,Ne=me===s.INT||me===s.UNSIGNED_INT||$.gpuType===Ef;if($.isInterleavedBufferAttribute){const ge=$.data,ze=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Tt=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)x(X.location+et,ge.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let et=0;et<X.locationSize;et++)y(X.location+et);s.bindBuffer(s.ARRAY_BUFFER,K);for(let et=0;et<X.locationSize;et++)k(X.location+et,q/X.locationSize,me,D,ze*ye,(Tt+q/X.locationSize*et)*ye,Ne)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)x(X.location+ge,$.meshPerAttribute);B.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<X.locationSize;ge++)y(X.location+ge);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ge=0;ge<X.locationSize;ge++)k(X.location+ge,q/X.locationSize,me,D,q*ye,q/X.locationSize*ge*ye,Ne)}}else if(Y!==void 0){const D=Y[J];if(D!==void 0)switch(D.length){case 2:s.vertexAttrib2fv(X.location,D);break;case 3:s.vertexAttrib3fv(X.location,D);break;case 4:s.vertexAttrib4fv(X.location,D);break;default:s.vertexAttrib1fv(X.location,D)}}}}N()}function O(){ne();for(const B in r){const ie=r[B];for(const ce in ie){const G=ie[ce];for(const ae in G){const de=G[ae];for(const Y in de)g(de[Y].object),delete de[Y];delete G[ae]}}delete r[B]}}function U(B){if(r[B.id]===void 0)return;const ie=r[B.id];for(const ce in ie){const G=ie[ce];for(const ae in G){const de=G[ae];for(const Y in de)g(de[Y].object),delete de[Y];delete G[ae]}}delete r[B.id]}function E(B){for(const ie in r){const ce=r[ie];for(const G in ce){const ae=ce[G];if(ae[B.id]===void 0)continue;const de=ae[B.id];for(const Y in de)g(de[Y].object),delete de[Y];delete ae[B.id]}}}function C(B){for(const ie in r){const ce=r[ie],G=B.isInstancedMesh===!0?B.id:0,ae=ce[G];if(ae!==void 0){for(const de in ae){const Y=ae[de];for(const J in Y)g(Y[J].object),delete Y[J];delete ae[de]}delete ce[G],Object.keys(ce).length===0&&delete r[ie]}}}function ne(){V(),u=!0,c!==o&&(c=o,p(c.object))}function V(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:ne,resetDefaultState:V,dispose:O,releaseStatesOfGeometry:U,releaseStatesOfObject:C,releaseStatesOfProgram:E,initAttributes:R,enableAttribute:y,disableUnusedAttributes:N}}function lE(s,e,t){let r;function o(m){r=m}function c(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function u(m,p,g){g!==0&&(s.drawArraysInstanced(r,m,p,g),t.update(p,r,g))}function h(m,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,g);let v=0;for(let M=0;M<g;M++)v+=p[M];t.update(v,r,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function cE(s,e,t,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(E){return!(E!==Ki&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(E){const C=E===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fi&&E!==Ui&&!C&&r.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=m(p);g!==p&&(ct("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),k=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=s.getParameter(s.MAX_SAMPLES),U=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:A,maxTextureSize:R,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:N,maxVaryings:k,maxFragmentUniforms:L,maxSamples:O,samples:U}}function uE(s){const e=this;let t=null,r=0,o=!1,c=!1;const u=new Vr,h=new ft,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,v){const M=S.length!==0||v||r!==0||o;return o=v,r=S.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,v){t=g(S,v,0)},this.setState=function(S,v,M){const A=S.clippingPlanes,R=S.clipIntersection,y=S.clipShadows,x=s.get(S);if(!o||A===null||A.length===0||c&&!y)c?g(null):p();else{const N=c?0:r,k=N*4;let L=x.clippingState||null;m.value=L,L=g(A,v,k,M);for(let O=0;O!==k;++O)L[O]=t[O];x.clippingState=L,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function p(){m.value!==t&&(m.value=t,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(S,v,M,A){const R=S!==null?S.length:0;let y=null;if(R!==0){if(y=m.value,A!==!0||y===null){const x=M+R*4,N=v.matrixWorldInverse;h.getNormalMatrix(N),(y===null||y.length<x)&&(y=new Float32Array(x));for(let k=0,L=M;k!==R;++k,L+=4)u.copy(S[k]).applyMatrix4(N,h),u.normal.toArray(y,L),y[L+3]=u.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}class Df extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new eg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new ys(5,5,5),c=new ms({name:"CubemapFromEquirect",uniforms:pa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:la});c.uniforms.tEquirect.value=t;const u=new Ln(o,c),h=t.minFilter;return t.minFilter===jr&&(t.minFilter=ri),new mf(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(c)}}const $_=256,dE=3,fE=20,ug=256,dg=16,hE=3,pE=new oe,_E=new yt;class vo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mf(1,10,null),this._boxMesh=new Ln(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,c={}){const{size:u=256,position:h=pE}=c,m=this._renderer;this._setSize(u);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const S=m.autoClear,v=m.autoClearColor,M=m.autoClearDepth,A=m.autoClearStencil,R=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,R===null&&(e.background=m.getClearColor(_E));const y=new mf(r,o,g);return y.position.copy(h),y.update(m,e),m.autoClear=S,m.autoClearColor=v,m.autoClearDepth=M,m.autoClearStencil=A,e.background=R,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($_,ky(e))}_fromTexture(e,t){e.mapping===da||e.mapping===po?this._setSize(e.image.length===0?$_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=Y_(e,!1,!1),r=Math.log2(e)-dE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Y_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,c=this._cubeCamera;o.material=r,c.renderTarget=e,c.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),c.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===da||e.mapping===po?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mE(),this._integrationMaterial=gE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(t/dg);for(let u=0;u<=r;u++){const h=vo.lodToRoughness(u,r);if(u>r-hE)c.roughness.value=h,this._renderCube(e,u,this._integrationMaterial);else{const m=h>0?Math.log2(t)+.5*Math.log2(6/(ug*Math.pow(h,4)))+.5:0;o.roughness.value=h,o.lodBias.value=m,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vE());const r=this._blurMaterial,o=r.uniforms,c=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=c.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(c,0,r)}}function Y_(s,e,t){return new Df(s,{minFilter:jr,generateMipmaps:e,type:Qi,colorSpace:lc,depthBuffer:t})}function So(s,e,t){return new ms({name:s,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Yn,blending:la,depthTest:!1,depthWrite:!1})}function mE(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ug}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gE(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vE(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fE}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function K_(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Z_(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,M=!1){return v==null?null:M?u(v):c(v)}function c(v){if(v&&v.isTexture){const M=v.mapping;if(M===Ju||M===Qu)if(e.has(v)){const A=e.get(v).texture;return h(A,v.mapping)}else{const A=v.image;if(A&&A.height>0){const R=new Df(A.height);return R.fromEquirectangularTexture(s,v),e.set(v,R),v.addEventListener("dispose",p),h(R.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const M=v.mapping,A=M===Ju||M===Qu,R=M===da||M===po;if(A||R){let y=t.get(v);const x=y!==void 0?y.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==x)return r===null&&(r=new vo(s)),y=A?r.fromEquirectangular(v,y):r.fromCubemap(v,y),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),y.texture;if(y!==void 0)return y.texture;{const N=v.image;return A&&N&&N.height>0||R&&N&&m(N)?(r===null&&(r=new vo(s)),y=A?r.fromEquirectangular(v):r.fromCubemap(v),y.texture.pmremVersion=v.pmremVersion,t.set(v,y),v.addEventListener("dispose",g),y.texture):null}}}return v}function h(v,M){return M===Ju?v.mapping=da:M===Qu&&(v.mapping=po),v}function m(v){let M=0;const A=6;for(let R=0;R<A;R++)v[R]!==void 0&&M++;return M===A}function p(v){const M=v.target;M.removeEventListener("dispose",p);const A=e.get(M);A!==void 0&&(e.delete(M),A.dispose())}function g(v){const M=v.target;M.removeEventListener("dispose",g);const A=t.get(M);A!==void 0&&(t.delete(M),A.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function yE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ca("WebGLRenderer: "+r+" extension not supported."),o}}}function SE(s,e,t,r){const o={},c=new WeakMap,u=new FinalizationRegistry(A=>delete o[A]);function h(A){m(A.target)}function m(A){A.index!==null&&e.remove(A.index);for(const y in A.attributes)e.remove(A.attributes[y]);A.removeEventListener("dispose",h),delete o[A.id],u.unregister(A);const R=c.get(A);R&&(e.remove(R),c.delete(A)),r.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function p(A,R){return o[R.id]!==void 0||(R.addEventListener("dispose",h),o[R.id]=new WeakRef(R),u.register(R,R.id,R),t.memory.geometries++),R}function g(A){const R=A.attributes;for(const y in R)e.update(R[y],s.ARRAY_BUFFER)}function S(A){const R=A.index,y=A.attributes.position;let x=0;if(y===void 0)return;const N=R!==null?R.array.length:y.array.length/3-1,k=y.count>=65535?Jm:Zm,L=new k(Math.ceil(N/3)*6,1),O=L.array;if(R!==null){const E=R.array;x=R.version;for(let C=0,ne=0;C<N;C+=3){const V=E[C+0],B=E[C+1],ie=E[C+2];O[ne++]=V,O[ne++]=B,O[ne++]=B,O[ne++]=ie,O[ne++]=ie,O[ne++]=V}}else{x=y.version;for(let E=0,C=0;E<N;E+=3){const ne=E+0,V=E+1,B=E+2;O[C++]=ne,O[C++]=V,O[C++]=V,O[C++]=B,O[C++]=B,O[C++]=ne}}L.version=x;const U=c.get(A);U&&e.remove(U),c.set(A,L)}function v(A){const R=c.get(A);if(R){const y=A.index;y!==null&&R.version<y.version&&S(A)}else S(A);return c.get(A)}function M(){for(const A in o){const R=o[A].deref();R!==void 0&&m(R)}}return{get:p,update:g,getWireframeAttribute:v,dispose:M}}function ME(s,e,t){let r;function o(S){r=S}let c,u;function h(S){c=S.type,u=S.bytesPerElement}function m(S,v){s.drawElements(r,v,c,S*u),t.update(v,r,1)}function p(S,v,M){M!==0&&(s.drawElementsInstanced(r,v,c,S*u,M),t.update(v,r,M))}function g(S,v,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,c,S,0,M);let R=0;for(let y=0;y<M;y++)R+=v[y];t.update(R,r,1)}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g}function EE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(c/3);break;case s.LINES:t.lines+=h*(c/2);break;case s.LINE_STRIP:t.lines+=h*(c-1);break;case s.LINE_LOOP:t.lines+=h*c;break;case s.POINTS:t.points+=h*c;break;default:Ut("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function bE(s,e,t){const r=new WeakMap,o=new sn;function c(u,h,m){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,S=g!==void 0?g.length:0;let v=r.get(h);if(v===void 0||v.count!==S){let V=function(){C.dispose(),r.delete(h),h.removeEventListener("dispose",V)};var M=V;v!==void 0&&v.texture.dispose();const A=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],k=h.morphAttributes.color||[];let L=0;A===!0&&(L=1),R===!0&&(L=2),y===!0&&(L=3);let O=h.attributes.position.count*L,U=1;O>e.maxTextureSize&&(U=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const E=new Float32Array(O*U*4*S),C=new qm(E,O,U,S);C.type=Ui,C.needsUpdate=!0;const ne=L*4;for(let B=0;B<S;B++){const ie=x[B],ce=N[B],G=k[B],ae=O*U*4*B;for(let de=0;de<ie.count;de++){const Y=de*ne;A===!0&&(o.fromBufferAttribute(ie,de),E[ae+Y+0]=o.x,E[ae+Y+1]=o.y,E[ae+Y+2]=o.z,E[ae+Y+3]=0),R===!0&&(o.fromBufferAttribute(ce,de),E[ae+Y+4]=o.x,E[ae+Y+5]=o.y,E[ae+Y+6]=o.z,E[ae+Y+7]=0),y===!0&&(o.fromBufferAttribute(G,de),E[ae+Y+8]=o.x,E[ae+Y+9]=o.y,E[ae+Y+10]=o.z,E[ae+Y+11]=G.itemSize===4?o.w:1)}}v={count:S,texture:C,size:new Et(O,U)},r.set(h,v),h.addEventListener("dispose",V)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let A=0;for(let y=0;y<p.length;y++)A+=p[y];const R=h.morphTargetsRelative?1:1-A;m.getUniforms().setValue(s,"morphTargetBaseInfluence",R),m.getUniforms().setValue(s,"morphTargetInfluences",p)}m.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),m.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:c}}function wE(s,e,t,r,o){let c=new WeakMap;function u(p){const g=o.render.frame,S=p.geometry,v=e.get(p,S);if(c.get(v)!==g&&(e.update(v),c.set(v,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),c.set(p,g))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==g&&(M.update(),c.set(M,g))}return v}function h(){c=new WeakMap}function m(p){const g=p.target;g.removeEventListener("dispose",m),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:h}}const TE={[Nm]:"LINEAR_TONE_MAPPING",[Pm]:"REINHARD_TONE_MAPPING",[Lm]:"CINEON_TONE_MAPPING",[Mf]:"ACES_FILMIC_TONE_MAPPING",[Im]:"AGX_TONE_MAPPING",[Um]:"NEUTRAL_TONE_MAPPING",[Dm]:"CUSTOM_TONE_MAPPING"};function AE(s,e,t,r,o,c){const u=new Zi(e,t,{type:s,depthBuffer:o,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,m=null,p=null;const g=new xs;g.setAttribute("position",new xr([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new xr([0,2,0,0,2,0],2));const S=new _S({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Ln(g,S),M=new og(-1,1,1,-1,0,1);let A=null,R=null,y=!1,x,N=null,k=[],L=!1;this.setSize=function(O,U){u.setSize(O,U),h!==null&&h.setSize(O,U),m!==null&&m.setSize(O,U);for(let E=0;E<k.length;E++){const C=k[E];C.setSize&&C.setSize(O,U)}},this.setEffects=function(O){k=O,L=k.length>0&&k[0].isRenderPass===!0;const U=u.width,E=u.height;k.length>0&&h===null&&(h=new Zi(U,E,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),m=new Zi(U,E,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const C=o===!0&&k.some(ne=>ne.needsDepthTexture===!0);C!==(u.depthTexture!==null)&&(C===!0&&p===null&&(p=new ha(U,E),c===!0&&(p.format=Xr,p.type=fa)),u.dispose(),u.depthTexture=C?p:null,u.resolveDepthBuffer=C,u.storeMultisampledDepthBuffer=C);for(let ne=0;ne<k.length;ne++){const V=k[ne];V.setSize&&V.setSize(U,E),C&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(p)}},this.begin=function(O,U){if(y||O.toneMapping===gr&&k.length===0)return!1;if(N=U,U!==null){const E=U.width,C=U.height;(u.width!==E||u.height!==C)&&this.setSize(E,C)}return L===!1&&O.setRenderTarget(u),x=O.toneMapping,O.toneMapping=gr,!0},this.hasRenderPass=function(){return L},this.end=function(O,U){O.toneMapping=x,y=!0;let E=u,C=h;for(let ne=0;ne<k.length;ne++){const V=k[ne];V.enabled!==!1&&(V.render(O,C,E,U),V.needsSwap!==!1&&(E=C,C=C===h?m:h))}if(A!==O.outputColorSpace||R!==O.toneMapping){A=O.outputColorSpace,R=O.toneMapping,S.defines={},wt.getTransfer(A)===kt&&(S.defines.SRGB_TRANSFER="");const ne=TE[R];ne&&(S.defines[ne]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=E.texture,O.setRenderTarget(N),O.render(v,M),N=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){u.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),g.dispose(),S.dispose()}}const fg=new Kn,hg=new ha(1,1),pg=new tg(1),_g=new qm,mg=new jy,gg=new eg,J_=[],Q_=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function va(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let c=J_[o];if(c===void 0&&(c=new Float32Array(o),J_[o]=c),e!==0){r.toArray(c,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(c,h)}return c}function yn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function pc(s,e){let t=Q_[e];t===void 0&&(t=new Int32Array(e),Q_[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function RE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function CE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function NE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function PE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function LE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;nm.set(r),s.uniformMatrix2fv(this.addr,!1,nm),Sn(t,r)}}function DE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;tm.set(r),s.uniformMatrix3fv(this.addr,!1,tm),Sn(t,r)}}function IE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(yn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(yn(t,r))return;em.set(r),s.uniformMatrix4fv(this.addr,!1,em),Sn(t,r)}}function UE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function FE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function kE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function OE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function BE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function zE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function HE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function GE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function _c(s){return s.version===0&&(s.compareFunction=jm,s.needsUpdate=!0),s}function VE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?c=_c(hg):c=fg,t.setTexture2D(e||c,o)}function WE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||mg,o)}function jE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_CUBE_SHADOW?c=_c(pg):c=gg,t.setTextureCube(e||c,o)}function XE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||_g,o)}function qE(s){switch(s){case 5126:return RE;case 35664:return CE;case 35665:return NE;case 35666:return PE;case 35674:return LE;case 35675:return DE;case 35676:return IE;case 5124:case 35670:return UE;case 35667:case 35671:return FE;case 35668:case 35672:return kE;case 35669:case 35673:return OE;case 5125:return BE;case 36294:return zE;case 36295:return HE;case 36296:return GE;case 35678:case 36198:case 36298:case 36306:case 35682:return VE;case 35679:case 36299:case 36307:return WE;case 35680:case 36300:case 36308:case 36293:return jE;case 36289:case 36303:case 36311:case 36292:return XE}}function $E(s,e){s.uniform1fv(this.addr,e)}function YE(s,e){const t=va(e,this.size,2);s.uniform2fv(this.addr,t)}function KE(s,e){const t=va(e,this.size,3);s.uniform3fv(this.addr,t)}function ZE(s,e){const t=va(e,this.size,4);s.uniform4fv(this.addr,t)}function JE(s,e){const t=va(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function QE(s,e){const t=va(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function eb(s,e){const t=va(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tb(s,e){s.uniform1iv(this.addr,e)}function nb(s,e){s.uniform2iv(this.addr,e)}function ib(s,e){s.uniform3iv(this.addr,e)}function rb(s,e){s.uniform4iv(this.addr,e)}function sb(s,e){s.uniform1uiv(this.addr,e)}function ab(s,e){s.uniform2uiv(this.addr,e)}function ob(s,e){s.uniform3uiv(this.addr,e)}function lb(s,e){s.uniform4uiv(this.addr,e)}function cb(s,e,t){const r=this.cache,o=e.length,c=pc(t,o);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));let u;this.type===s.SAMPLER_2D_SHADOW?u=_c(hg):u=fg;for(let h=0;h!==o;++h)t.setTexture2D(e[h]||u,c[h])}function ub(s,e,t){const r=this.cache,o=e.length,c=pc(t,o);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||mg,c[u])}function db(s,e,t){const r=this.cache,o=e.length,c=pc(t,o);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=_c(pg):u=gg;for(let h=0;h!==o;++h)t.setTextureCube(e[h]||u,c[h])}function fb(s,e,t){const r=this.cache,o=e.length,c=pc(t,o);yn(r,c)||(s.uniform1iv(this.addr,c),Sn(r,c));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||_g,c[u])}function hb(s){switch(s){case 5126:return $E;case 35664:return YE;case 35665:return KE;case 35666:return ZE;case 35674:return JE;case 35675:return QE;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ab;case 36295:return ob;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return fb}}class pb{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=qE(t.type)}}class _b{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}}class mb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const h=o[c];h.setValue(e,t[h.id],r)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function im(s,e){s.seq.push(e),s.map[e.id]=e}function gb(s,e,t){const r=s.name,o=r.length;for(Td.lastIndex=0;;){const c=Td.exec(r),u=Td.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&u+2===o){im(t,p===void 0?new pb(h,s,e):new _b(h,s,e));break}else{let S=t.map[h];S===void 0&&(S=new mb(h),im(t,S)),t=S}}}class ic{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const h=e.getActiveUniform(t,u),m=e.getUniformLocation(t,h.name);gb(h,m,this)}const o=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(e,t,r,o){const c=this.map[t];c!==void 0&&c.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let c=0,u=t.length;c!==u;++c){const h=t[c],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,c=e.length;o!==c;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function rm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const vb=37297;let xb=0;function yb(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,t.length);for(let u=o;u<c;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}const sm=new ft;function Sb(s){wt._getMatrix(sm,wt.workingColorSpace,s);const e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(s)){case cc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function am(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),c=(s.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return t.toUpperCase()+`

`+c+`

`+yb(s.getShaderSource(e),h)}else return c}function Mb(s,e){const t=Sb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Eb={[Nm]:"Linear",[Pm]:"Reinhard",[Lm]:"Cineon",[Mf]:"ACESFilmic",[Im]:"AgX",[Um]:"Neutral",[Dm]:"Custom"};function bb(s,e){const t=Eb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kl=new oe;function wb(){wt.getLuminanceCoefficients(Kl);const s=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Ab(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Rb(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),u=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),t[u]={type:c.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function uo(s){return s!==""}function om(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(s){return s.replace(Cb,Nb)}function Nb(s,e){const t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gf(t)}const Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(s){return s.replace(Pb,Lb)}function Lb(s,e,t,r){let o="";for(let c=parseInt(e);c<parseInt(t);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function um(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Db={[Jl]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function Ib(s){return Db[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ub={[po]:"ENVMAP_MODE_REFRACTION"};function Fb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ub[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kb={[Sf]:"ENVMAP_BLENDING_MULTIPLY",[yy]:"ENVMAP_BLENDING_MIX",[Sy]:"ENVMAP_BLENDING_ADD"};function Ob(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kb[s.combine]||"ENVMAP_BLENDING_NONE"}function Bb(s,e,t,r){const o=s.getContext(),c=t.defines;let u=t.vertexShader,h=t.fragmentShader;const m=Ib(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Fb(t),S=Ob(t),v=Tb(t),M=Ab(c),A=o.createProgram();let R,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(uo).join(`
`),R.length>0&&(R+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(uo).join(`
`),y.length>0&&(y+=`
`)):(R=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),y=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?gt.tonemapping_pars_fragment:"",t.toneMapping!==gr?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Mb("linearToOutputTexel",t.outputColorSpace),wb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),u=gf(u),u=om(u,t),u=lm(u,t),h=gf(h),h=om(h,t),h=lm(h,t),u=cm(u),h=cm(h),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,R=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,y=["#define varying in",t.glslVersion===S_?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===S_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=x+R+u,k=x+y+h,L=rm(o,o.VERTEX_SHADER,N),O=rm(o,o.FRAGMENT_SHADER,k);o.attachShader(A,L),o.attachShader(A,O),t.index0AttributeName!==void 0?o.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(A,0,"position"),o.linkProgram(A);function U(V){if(s.debug.checkShaderErrors){const B=o.getProgramInfoLog(A)||"",ie=o.getShaderInfoLog(L)||"",ce=o.getShaderInfoLog(O)||"",G=B.trim(),ae=ie.trim(),de=ce.trim();let Y=!0,J=!0;if(o.getProgramParameter(A,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,A,L,O);else{const X=am(o,L,"vertex"),$=am(o,O,"fragment");Ut("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(A,o.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+G+`
`+X+`
`+$)}else G!==""?ct("WebGLProgram: Program Info Log:",G):(ae===""||de==="")&&(J=!1);J&&(V.diagnostics={runnable:Y,programLog:G,vertexShader:{log:ae,prefix:R},fragmentShader:{log:de,prefix:y}})}o.deleteShader(L),o.deleteShader(O),E=new ic(o,A),C=Rb(o,A)}let E;this.getUniforms=function(){return E===void 0&&U(this),E};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let ne=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ne===!1&&(ne=o.getProgramParameter(A,vb)),ne},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=L,this.fragmentShader=O,this}let zb=0;class Hb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Gb(e),t.set(e,r)),r}}class Gb{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}}function Vb(s){return s===_s||s===sc||s===ac}function Wb(s,e,t,r,o,c){const u=new $m,h=new Hb,m=new Set,p=[],g=new Map,S=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return m.add(E),E===0?"uv":`uv${E}`}function A(E,C,ne,V,B,ie){const ce=V.fog,G=B.geometry,ae=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,de=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,Y=e.get(E.envMap||ae,de),J=v[E.type];let X=r.precision;E.precision!==null&&(X=r.getMaxPrecision(E.precision),X!==E.precision&&ct("WebGLProgram.getParameters:",E.precision,"not supported, using",X,"instead."));const $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,D=$!==void 0?$.length:0;let q=0;G.morphAttributes.position!==void 0&&(q=1),G.morphAttributes.normal!==void 0&&(q=2),G.morphAttributes.color!==void 0&&(q=3);let ve,K,me,ye;if(J){const ke=$i[J];ve=ke.vertexShader,K=ke.fragmentShader}else{ve=E.vertexShader,K=E.fragmentShader;const ke=h.getVertexShaderStage(E),bt=h.getFragmentShaderStage(E);h.update(E,ke,bt),me=ke.id,ye=bt.id}const Ne=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),ze=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,et=!!E.map,Ct=!!E.matcap,Nt=!!Y,mt=Nt&&Y.isPMREMTexture===!0,fn=!!E.aoMap,an=!!E.lightMap,Mn=!!E.bumpMap&&E.wireframe===!1,Gt=!!E.normalMap,Zn=!!E.displacementMap,qt=!!E.emissiveMap,_n=!!E.metalnessMap,Un=!!E.roughnessMap,Vn=E.anisotropy>0,j=E.clearcoat>0,Wn=E.diffuseRoughness>0,Bt=E.dispersion>0,Ot=E.retroreflectivity>0,Ie=E.iridescence>0,on=E.sheen>0,Qe=E.transmission>0,it=Vn&&!!E.anisotropyMap,P=j&&!!E.clearcoatMap,w=j&&!!E.clearcoatNormalMap,ee=j&&!!E.clearcoatRoughnessMap,Ee=Wn&&!!E.diffuseRoughnessMap,_e=Ie&&!!E.iridescenceMap,Re=Ie&&!!E.iridescenceThicknessMap,Le=on&&!!E.sheenColorMap,fe=on&&!!E.sheenRoughnessMap,he=!!E.specularMap,Te=!!E.specularColorMap,F=!!E.specularIntensityMap,pe=Qe&&!!E.transmissionMap,ue=Qe&&!!E.thicknessMap,Pe=!!E.gradientMap,we=!!E.alphaMap,Ce=E.alphaTest>0,$e=!!E.alphaHash,ht=!!E.extensions;let Me=gr;E.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Me=s.toneMapping);const Je=mt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,st={shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:ve,fragmentShader:K,defines:E.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:X,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:ze,instancingColor:ze&&B.instanceColor!==null,instancingMorph:ze&&B.morphTexture!==null,outputColorSpace:Ne===null?s.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:et,matcap:Ct,envMap:Nt,envMapMode:Nt&&Y.mapping,envMapPMREM:mt,envMapMaxLod:mt?Je.length-1:null,envMapSize:mt?Je[0].width:null,aoMap:fn,lightMap:an,bumpMap:Mn,normalMap:Gt,displacementMap:Zn,emissiveMap:qt,normalMapObjectSpace:Gt&&E.normalMapType===by,normalMapTangentSpace:Gt&&E.normalMapType===oc,packedNormalMap:Gt&&E.normalMapType===oc&&Vb(E.normalMap.format),metalnessMap:_n,roughnessMap:Un,anisotropy:Vn,anisotropyMap:it,clearcoat:j,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:ee,diffuseRoughness:Wn,diffuseRoughnessMap:Ee,dispersion:Bt,retroreflection:Ot,iridescence:Ie,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:on,sheenColorMap:Le,sheenRoughnessMap:fe,specularMap:he,specularColorMap:Te,specularIntensityMap:F,transmission:Qe,transmissionMap:pe,thicknessMap:ue,gradientMap:Pe,opaque:E.transparent===!1&&E.blending===fo&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:Ce,alphaHash:$e,combine:E.combine,mapUv:et&&M(E.map.channel),aoMapUv:fn&&M(E.aoMap.channel),lightMapUv:an&&M(E.lightMap.channel),bumpMapUv:Mn&&M(E.bumpMap.channel),normalMapUv:Gt&&M(E.normalMap.channel),displacementMapUv:Zn&&M(E.displacementMap.channel),emissiveMapUv:qt&&M(E.emissiveMap.channel),metalnessMapUv:_n&&M(E.metalnessMap.channel),roughnessMapUv:Un&&M(E.roughnessMap.channel),anisotropyMapUv:it&&M(E.anisotropyMap.channel),clearcoatMapUv:P&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:w&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&M(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&M(E.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:fe&&M(E.sheenRoughnessMap.channel),specularMapUv:he&&M(E.specularMap.channel),specularColorMapUv:Te&&M(E.specularColorMap.channel),specularIntensityMapUv:F&&M(E.specularIntensityMap.channel),transmissionMapUv:pe&&M(E.transmissionMap.channel),thicknessMapUv:ue&&M(E.thicknessMap.channel),alphaMapUv:we&&M(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Gt||Vn),vertexNormals:!!G.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(et||we),fog:!!ce,useFog:E.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||G.attributes.normal===void 0&&Gt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:ge,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:q,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:ie.filter(ke=>ke.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&ne.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:et&&E.map.isVideoTexture===!0&&wt.getTransfer(E.map.colorSpace)===kt,decodeVideoTextureEmissive:qt&&E.emissiveMap.isVideoTexture===!0&&wt.getTransfer(E.emissiveMap.colorSpace)===kt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_r,flipSided:E.side===Yn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ht&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&E.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return st.vertexUv1s=m.has(1),st.vertexUv2s=m.has(2),st.vertexUv3s=m.has(3),m.clear(),st}function R(E){const C=[];if(E.shaderID?C.push(E.shaderID):(C.push(E.customVertexShaderID),C.push(E.customFragmentShaderID)),E.defines!==void 0)for(const ne in E.defines)C.push(ne),C.push(E.defines[ne]);return E.isRawShaderMaterial===!1&&(y(C,E),x(C,E),C.push(s.outputColorSpace)),C.push(E.customProgramCacheKey),C.join()}function y(E,C){E.push(C.precision),E.push(C.outputColorSpace),E.push(C.envMapMode),E.push(C.envMapPMREM),E.push(C.envMapMaxLod),E.push(C.envMapSize),E.push(C.mapUv),E.push(C.alphaMapUv),E.push(C.lightMapUv),E.push(C.aoMapUv),E.push(C.bumpMapUv),E.push(C.normalMapUv),E.push(C.displacementMapUv),E.push(C.emissiveMapUv),E.push(C.metalnessMapUv),E.push(C.roughnessMapUv),E.push(C.anisotropyMapUv),E.push(C.clearcoatMapUv),E.push(C.clearcoatNormalMapUv),E.push(C.clearcoatRoughnessMapUv),E.push(C.diffuseRoughnessMapUv),E.push(C.iridescenceMapUv),E.push(C.iridescenceThicknessMapUv),E.push(C.sheenColorMapUv),E.push(C.sheenRoughnessMapUv),E.push(C.specularMapUv),E.push(C.specularColorMapUv),E.push(C.specularIntensityMapUv),E.push(C.transmissionMapUv),E.push(C.thicknessMapUv),E.push(C.combine),E.push(C.fogExp2),E.push(C.sizeAttenuation),E.push(C.morphTargetsCount),E.push(C.numSunLights),E.push(C.numDirLights),E.push(C.numPointLights),E.push(C.numSpotLights),E.push(C.numSpotLightMaps),E.push(C.numHemiLights),E.push(C.numRectAreaLights),E.push(C.numSunLightShadows),E.push(C.numDirLightShadows),E.push(C.numPointLightShadows),E.push(C.numSpotLightShadows),E.push(C.numSpotLightShadowsWithMaps),E.push(C.numLightProbes),E.push(C.numLightProbeGrids),E.push(C.shadowMapType),E.push(C.toneMapping),E.push(C.numClippingPlanes),E.push(C.numClipIntersection),E.push(C.depthPacking)}function x(E,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),E.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),E.push(u.mask)}function N(E){const C=v[E.type];let ne;if(C){const V=$i[C];ne=fS.clone(V.uniforms)}else ne=E.uniforms;return ne}function k(E,C){let ne=g.get(C);return ne!==void 0?++ne.usedTimes:(ne=new Bb(s,C,E,o),p.push(ne),g.set(C,ne)),ne}function L(E){if(--E.usedTimes===0){const C=p.indexOf(E);p[C]=p[p.length-1],p.pop(),g.delete(E.cacheKey),E.destroy()}}function O(E){h.remove(E)}function U(){h.dispose()}return{getParameters:A,getProgramCacheKey:R,getUniforms:N,acquireProgram:k,releaseProgram:L,releaseShaderCache:O,programs:p,dispose:U}}function jb(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,m){s.get(u)[h]=m}function c(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:c}}function Xb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function fm(){const s=[];let e=0;const t=[],r=[],o=[];function c(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let M=0;return v.isInstancedMesh&&(M+=2),v.isSkinnedMesh&&(M+=1),M}function h(v,M,A,R,y,x){let N=s[e];return N===void 0?(N={id:v.id,object:v,geometry:M,material:A,materialVariant:u(v),groupOrder:R,renderOrder:v.renderOrder,z:y,group:x},s[e]=N):(N.id=v.id,N.object=v,N.geometry=M,N.material=A,N.materialVariant=u(v),N.groupOrder=R,N.renderOrder=v.renderOrder,N.z=y,N.group=x),e++,N}function m(v,M,A,R,y,x,N){N.reversedDepth===!0&&(y=-y);const k=h(v,M,A,R,y,x);A.transmission>0?r.push(k):A.transparent===!0?o.push(k):t.push(k)}function p(v,M,A,R,y,x){const N=h(v,M,A,R,y,x);A.transmission>0?r.unshift(N):A.transparent===!0?o.unshift(N):t.unshift(N)}function g(v,M){t.length>1&&t.sort(v||Xb),r.length>1&&r.sort(M||dm),o.length>1&&o.sort(M||dm)}function S(){for(let v=e,M=s.length;v<M;v++){const A=s[v];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:r,transparent:o,init:c,push:m,unshift:p,finish:S,sort:g}}function qb(){let s=new WeakMap;function e(r,o){const c=s.get(r);let u;return c===void 0?(u=new fm,s.set(r,[u])):o>=c.length?(u=new fm,c.push(u)):u=c[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function $b(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new yt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return s[e.id]=t,t}}}function Yb(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Kb=0;function Zb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Jb(s){const e=new $b,t=Yb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new oe);const o=new oe,c=new Wt,u=new Wt;function h(p){let g=0,S=0,v=0;for(let ie=0;ie<9;ie++)r.probe[ie].set(0,0,0);let M=0,A=0,R=0,y=0,x=0,N=0,k=0,L=0,O=0,U=0,E=0,C=0,ne=0,V=0;p.sort(Zb);for(let ie=0,ce=p.length;ie<ce;ie++){const G=p[ie],ae=G.color,de=G.intensity,Y=G.distance;let J=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===_s?J=G.shadow.map.texture:J=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=ae.r*de,S+=ae.g*de,v+=ae.b*de;else if(G.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(G.sh.coefficients[X],de);V++}else if(G.isSunLight){const X=e.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const $=G.shadow,D=t.get(G);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),r.sunShadow[A]=D,r.sunShadowMap[A]=J;const q=$.getViewportCount();for(let ve=0;ve<q;ve++)r.sunShadowMatrix[R+ve]=$.getMatrix(ve),r.sunShadowCascade[R+ve]=$._cascadeData[ve];R+=q,A++}r.sun[M]=X,M++}else if(G.isDirectionalLight){const X=e.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const $=G.shadow,D=t.get(G);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,r.directionalShadow[y]=D,r.directionalShadowMap[y]=J,r.directionalShadowMatrix[y]=G.shadow.matrix,O++}r.directional[y]=X,y++}else if(G.isSpotLight){const X=e.get(G);X.position.setFromMatrixPosition(G.matrixWorld),X.color.copy(ae).multiplyScalar(de),X.distance=Y,X.coneCos=Math.cos(G.angle),X.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),X.decay=G.decay,r.spot[N]=X;const $=G.shadow;if(G.map&&(r.spotLightMap[C]=G.map,C++,$.updateMatrices(G),G.castShadow&&ne++),r.spotLightMatrix[N]=$.matrix,G.castShadow){const D=t.get(G);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,r.spotShadow[N]=D,r.spotShadowMap[N]=J,E++}N++}else if(G.isRectAreaLight){const X=e.get(G);X.color.copy(ae).multiplyScalar(de),X.halfWidth.set(G.width*.5,0,0),X.halfHeight.set(0,G.height*.5,0),r.rectArea[k]=X,k++}else if(G.isPointLight){const X=e.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),X.distance=G.distance,X.decay=G.decay,G.castShadow){const $=G.shadow,D=t.get(G);D.shadowIntensity=$.intensity,D.shadowBias=$.bias,D.shadowNormalBias=$.normalBias,D.shadowRadius=$.radius,D.shadowMapSize=$.mapSize,D.shadowCameraNear=$.camera.near,D.shadowCameraFar=$.camera.far,r.pointShadow[x]=D,r.pointShadowMap[x]=J,r.pointShadowMatrix[x]=G.shadow.matrix,U++}r.point[x]=X,x++}else if(G.isHemisphereLight){const X=e.get(G);X.skyColor.copy(G.color).multiplyScalar(de),X.groundColor.copy(G.groundColor).multiplyScalar(de),r.hemi[L]=X,L++}}k>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=S,r.ambient[2]=v;const B=r.hash;(B.sunLength!==M||B.directionalLength!==y||B.pointLength!==x||B.spotLength!==N||B.rectAreaLength!==k||B.hemiLength!==L||B.numSunShadows!==A||B.numDirectionalShadows!==O||B.numPointShadows!==U||B.numSpotShadows!==E||B.numSpotMaps!==C||B.numLightProbes!==V)&&(r.sun.length=M,r.directional.length=y,r.spot.length=N,r.rectArea.length=k,r.point.length=x,r.hemi.length=L,r.sunShadow.length=A,r.sunShadowMap.length=A,r.sunShadowMatrix.length=R,r.sunShadowCascade.length=R,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.directionalShadowMatrix.length=O,r.pointShadow.length=U,r.pointShadowMap.length=U,r.pointShadowMatrix.length=U,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+C-ne,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=ne,r.numLightProbes=V,B.sunLength=M,B.directionalLength=y,B.pointLength=x,B.spotLength=N,B.rectAreaLength=k,B.hemiLength=L,B.numSunShadows=A,B.numDirectionalShadows=O,B.numPointShadows=U,B.numSpotShadows=E,B.numSpotMaps=C,B.numLightProbes=V,r.version=Kb++)}function m(p,g){let S=0,v=0,M=0,A=0,R=0,y=0;const x=g.matrixWorldInverse;for(let N=0,k=p.length;N<k;N++){const L=p[N];if(L.isSunLight){const O=r.sun[S];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(x),S++}else if(L.isDirectionalLight){const O=r.directional[v];O.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(x),v++}else if(L.isSpotLight){const O=r.spot[A];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(x),O.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(x),A++}else if(L.isRectAreaLight){const O=r.rectArea[R];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(x),u.identity(),c.copy(L.matrixWorld),c.premultiply(x),u.extractRotation(c),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(u),O.halfHeight.applyMatrix4(u),R++}else if(L.isPointLight){const O=r.point[M];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(x),M++}else if(L.isHemisphereLight){const O=r.hemi[y];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(x),y++}}}return{setup:h,setupView:m,state:r}}function hm(s){const e=new Jb(s),t=[],r=[],o=[];function c(S){g.camera=S,t.length=0,r.length=0,o.length=0}function u(S){S.isLightProbeGrid?o.push(S):t.push(S)}function h(S){r.push(S)}function m(){e.setup(t),o.sort((S,v)=>S.priority-v.priority||S.id-v.id)}function p(S){e.setupView(t,S)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:g,setupLights:m,setupLightsView:p,pushLight:u,pushShadow:h}}function Qb(s){let e=new WeakMap;function t(o,c=0){const u=e.get(o);let h;return u===void 0?(h=new hm(s),e.set(o,[h])):c>=u.length?(h=new hm(s),u.push(h)):h=u[c],h}function r(){e=new WeakMap}return{get:t,dispose:r}}const ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nw=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],iw=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],pm=new Wt,oo=new oe,Ad=new oe;function rw(s,e,t){let r=new go;const o=new Et,c=new Et,u=new sn,h=new vS,m=new xS,p={},g=t.maxTextureSize,S={[ps]:Yn,[Yn]:ps,[_r]:_r},v=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:ew,fragmentShader:tw}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const A=new xs;A.setAttribute("position",new qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ln(A,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let x=this.type;this.render=function(U,E,C){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;this.type===ty&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jl);const ne=s.getRenderTarget(),V=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(la),ie.buffers.depth.getReversed()===!0?ie.buffers.color.setClear(0,0,0,0):ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const ce=x!==this.type;ce&&E.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(ae=>ae.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,ae=U.length;G<ae;G++){const de=U[G],Y=de.shadow;if(Y===void 0){ct("WebGLShadowMap:",de,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;o.copy(Y.mapSize);const J=Y.getFrameExtents();o.multiply(J),c.copy(Y.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/J.x),o.x=c.x*J.x,Y.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/J.y),o.y=c.y*J.y,Y.mapSize.y=c.y));const X=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=X,Y.map===null||ce===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===co){if(de.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Zi(o.x,o.y,{format:_s,type:Qi,minFilter:ri,magFilter:ri,generateMipmaps:!1}),Y.map.texture.name=de.name+".shadowMap",Y.map.depthTexture=new ha(o.x,o.y,Ui),Y.map.depthTexture.name=de.name+".shadowMapDepth",Y.map.depthTexture.format=$r,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Dn,Y.map.depthTexture.magFilter=Dn}else de.isPointLight?(Y.map=new Df(o.x),Y.map.depthTexture=new tg(o.x,Ji)):(Y.map=new Zi(o.x,o.y),Y.map.depthTexture=new ha(o.x,o.y,Ji)),Y.map.depthTexture.name=de.name+".shadowMap",Y.map.depthTexture.format=$r,this.type===Jl?(Y.map.depthTexture.compareFunction=X?Wm:Vm,Y.map.depthTexture.minFilter=ri,Y.map.depthTexture.magFilter=ri):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Dn,Y.map.depthTexture.magFilter=Dn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==o.x||Y.map.height!==o.y)&&Y.map.setSize(o.x,o.y);const $=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();de.isPointLight!==!0&&Y.updateMatrices(de,C);const D=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:C.layers;for(let q=0;q<$;q++){const ve=Y.getCamera(q);if(de.isPointLight){const K=Y.camera,me=Y.matrix,ye=de.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),oo.setFromMatrixPosition(de.matrixWorld),K.position.copy(oo),Ad.copy(K.position),Ad.add(nw[q]),K.up.copy(iw[q]),K.lookAt(Ad),K.updateMatrixWorld(),me.makeTranslation(-oo.x,-oo.y,-oo.z),pm.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(pm,K.coordinateSystem,K.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,q),s.clear();else{q===0&&(s.setRenderTarget(Y.map),s.clear());const K=Y.getViewport(q);u.set(c.x*K.x,c.y*K.y,c.x*K.z,c.y*K.w),ie.viewport(u)}r=Y.getFrustum(q),L(E,C,ve,de,D,this.type)}Y.isPointLightShadow!==!0&&this.type===co&&N(Y,C),Y.needsUpdate=!1}x=this.type,y.needsUpdate=!1,s.setRenderTarget(ne,V,B)};function N(U,E){const C=e.update(R);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null?U.mapPass=new Zi(o.x,o.y,{format:_s,type:Qi}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),v.uniforms.shadow_pass.value=U.map.depthTexture,v.uniforms.resolution.value.set(U.map.width,U.map.height),v.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(E,null,C,v,R,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value.set(U.map.width,U.map.height),M.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(E,null,C,M,R,null)}function k(U,E,C,ne){let V=null;const B=C.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)V=B;else if(V=C.isPointLight===!0?m:h,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const ie=V.uuid,ce=E.uuid;let G=p[ie];G===void 0&&(G={},p[ie]=G);let ae=G[ce];ae===void 0&&(ae=V.clone(),G[ce]=ae,E.addEventListener("dispose",O)),V=ae}if(V.visible=E.visible,V.wireframe=E.wireframe,ne===co?V.side=E.shadowSide!==null?E.shadowSide:E.side:V.side=E.shadowSide!==null?E.shadowSide:S[E.side],V.alphaMap=E.alphaMap,V.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,V.map=E.map,V.clipShadows=E.clipShadows,V.clippingPlanes=E.clippingPlanes,V.clipIntersection=E.clipIntersection,V.displacementMap=E.displacementMap,V.displacementScale=E.displacementScale,V.displacementBias=E.displacementBias,V.wireframeLinewidth=E.wireframeLinewidth,V.linewidth=E.linewidth,C.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const ie=s.properties.get(V);ie.light=C}return V}function L(U,E,C,ne,V,B){if(U.visible===!1)return;if(U.layers.test(V)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&B===co)&&(!U.frustumCulled||U.intersectsFrustum(r))){U.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,U.matrixWorld);const G=e.update(U),ae=U.material;if(Array.isArray(ae)){const de=G.groups;for(let Y=0,J=de.length;Y<J;Y++){const X=de[Y],$=ae[X.materialIndex];if($&&$.visible){const D=k(U,$,ne,B);U.onBeforeShadow(s,U,E,C,G,D,X),s.renderBufferDirect(C,null,G,D,U,X),U.onAfterShadow(s,U,E,C,G,D,X)}}}else if(ae.visible){const de=k(U,ae,ne,B);U.onBeforeShadow(s,U,E,C,G,de,null),s.renderBufferDirect(C,null,G,de,U,null),U.onAfterShadow(s,U,E,C,G,de,null)}}const ce=U.children;for(let G=0,ae=ce.length;G<ae;G++)L(ce[G],E,C,ne,V,B)}function O(U){U.target.removeEventListener("dispose",O);for(const C in p){const ne=p[C],V=U.target.uuid;V in ne&&(ne[V].dispose(),delete ne[V])}}}function sw(s,e){function t(){let F=!1;const pe=new sn;let ue=null;const Pe=new sn(0,0,0,0);return{setMask:function(we){ue!==we&&!F&&(s.colorMask(we,we,we,we),ue=we)},setLocked:function(we){F=we},setClear:function(we,Ce,$e,ht,Me){Me===!0&&(we*=ht,Ce*=ht,$e*=ht),pe.set(we,Ce,$e,ht),Pe.equals(pe)===!1&&(s.clearColor(we,Ce,$e,ht),Pe.copy(pe))},reset:function(){F=!1,ue=null,Pe.set(-1,0,0,0)}}}function r(){let F=!1,pe=!1,ue=null,Pe=null,we=null;return{setReversed:function(Ce){if(pe!==Ce){const $e=e.get("EXT_clip_control");Ce?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),pe=Ce;const ht=we;we=null,this.setClear(ht)}},getReversed:function(){return pe},setTest:function(Ce){Ce?ge(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!F&&(s.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(pe&&(Ce=Uy[Ce]),Pe!==Ce){switch(Ce){case Rd:s.depthFunc(s.NEVER);break;case Cd:s.depthFunc(s.ALWAYS);break;case Nd:s.depthFunc(s.LESS);break;case ho:s.depthFunc(s.LEQUAL);break;case Pd:s.depthFunc(s.EQUAL);break;case Ld:s.depthFunc(s.GEQUAL);break;case Dd:s.depthFunc(s.GREATER);break;case Id:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=Ce}},setLocked:function(Ce){F=Ce},setClear:function(Ce){we!==Ce&&(we=Ce,pe&&(Ce=1-Ce),s.clearDepth(Ce))},reset:function(){F=!1,ue=null,Pe=null,we=null,pe=!1}}}function o(){let F=!1,pe=null,ue=null,Pe=null,we=null,Ce=null,$e=null,ht=null,Me=null;return{setTest:function(Je){F||(Je?ge(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Je){pe!==Je&&!F&&(s.stencilMask(Je),pe=Je)},setFunc:function(Je,st,ke){(ue!==Je||Pe!==st||we!==ke)&&(s.stencilFunc(Je,st,ke),ue=Je,Pe=st,we=ke)},setOp:function(Je,st,ke){(Ce!==Je||$e!==st||ht!==ke)&&(s.stencilOp(Je,st,ke),Ce=Je,$e=st,ht=ke)},setLocked:function(Je){F=Je},setClear:function(Je){Me!==Je&&(s.clearStencil(Je),Me=Je)},reset:function(){F=!1,pe=null,ue=null,Pe=null,we=null,Ce=null,$e=null,ht=null,Me=null}}}const c=new t,u=new r,h=new o;let m={};const p=new WeakMap;let g={},S={},v={},M=new WeakMap,A=[],R=null,y=!1,x=null,N=null,k=null,L=null,O=null,U=null,E=null,C=new yt(0,0,0),ne=0,V=!1,B=null,ie=null,ce=null,G=null,ae=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,J=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=J>=2);let $=null,D={};const q=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),K=new sn().fromArray(q),me=new sn().fromArray(ve);function ye(F,pe,ue,Pe){const we=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(F,Ce),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<ue;$e++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(pe+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return Ce}const Ne={};Ne[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),Ne[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ne[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),ge(s.DEPTH_TEST),u.setFunc(ho),Mn(!1),Gt(g_),ge(s.CULL_FACE),fn(la);function ge(F){g[F]!==!0&&(s.enable(F),g[F]=!0)}function ze(F){g[F]!==!1&&(s.disable(F),g[F]=!1)}function Tt(F,pe){return v[F]!==pe?(s.bindFramebuffer(F,pe),v[F]=pe,F===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=pe),F===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function et(F,pe){let ue=A,Pe=!1;if(F){ue=M.get(pe),ue===void 0&&(ue=[],M.set(pe,ue));const we=F.textures;if(ue.length!==we.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let Ce=0,$e=we.length;Ce<$e;Ce++)ue[Ce]=s.COLOR_ATTACHMENT0+Ce;ue.length=we.length,Pe=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(ue)}function Ct(F){return R!==F?(s.useProgram(F),R=F,!0):!1}const Nt={[oa]:s.FUNC_ADD,[iy]:s.FUNC_SUBTRACT,[ry]:s.FUNC_REVERSE_SUBTRACT};Nt[sy]=s.MIN,Nt[ay]=s.MAX;const mt={[oy]:s.ZERO,[ly]:s.ONE,[cy]:s.SRC_COLOR,[Rm]:s.SRC_ALPHA,[_y]:s.SRC_ALPHA_SATURATE,[hy]:s.DST_COLOR,[dy]:s.DST_ALPHA,[uy]:s.ONE_MINUS_SRC_COLOR,[Cm]:s.ONE_MINUS_SRC_ALPHA,[py]:s.ONE_MINUS_DST_COLOR,[fy]:s.ONE_MINUS_DST_ALPHA,[my]:s.CONSTANT_COLOR,[gy]:s.ONE_MINUS_CONSTANT_COLOR,[vy]:s.CONSTANT_ALPHA,[xy]:s.ONE_MINUS_CONSTANT_ALPHA};function fn(F,pe,ue,Pe,we,Ce,$e,ht,Me,Je){if(F===la){y===!0&&(ze(s.BLEND),y=!1);return}if(y===!1&&(ge(s.BLEND),y=!0),F!==ny){if(F!==x||Je!==V){if((N!==oa||O!==oa)&&(s.blendEquation(s.FUNC_ADD),N=oa,O=oa),Je)switch(F){case fo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case v_:s.blendFunc(s.ONE,s.ONE);break;case x_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case y_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",F);break}else switch(F){case fo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case v_:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case x_:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y_:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",F);break}k=null,L=null,U=null,E=null,C.set(0,0,0),ne=0,x=F,V=Je}return}we=we||pe,Ce=Ce||ue,$e=$e||Pe,(pe!==N||we!==O)&&(s.blendEquationSeparate(Nt[pe],Nt[we]),N=pe,O=we),(ue!==k||Pe!==L||Ce!==U||$e!==E)&&(s.blendFuncSeparate(mt[ue],mt[Pe],mt[Ce],mt[$e]),k=ue,L=Pe,U=Ce,E=$e),(ht.equals(C)===!1||Me!==ne)&&(s.blendColor(ht.r,ht.g,ht.b,Me),C.copy(ht),ne=Me),x=F,V=!1}function an(F,pe){F.side===_r?ze(s.CULL_FACE):ge(s.CULL_FACE);let ue=F.side===Yn;pe&&(ue=!ue),Mn(ue),F.blending===fo&&F.transparent===!1?fn(la):fn(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),u.setFunc(F.depthFunc),u.setTest(F.depthTest),u.setMask(F.depthWrite),c.setMask(F.colorWrite);const Pe=F.stencilWrite;h.setTest(Pe),Pe&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mn(F){B!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),B=F)}function Gt(F){F!==Qx?(ge(s.CULL_FACE),F!==ie&&(F===g_?s.cullFace(s.BACK):F===ey?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),ie=F}function Zn(F){F!==ce&&(Y&&s.lineWidth(F),ce=F)}function qt(F,pe,ue){F?(ge(s.POLYGON_OFFSET_FILL),(G!==pe||ae!==ue)&&(G=pe,ae=ue,u.getReversed()&&(pe=-pe,ue=-ue),s.polygonOffset(pe,ue))):ze(s.POLYGON_OFFSET_FILL)}function _n(F){F?ge(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Un(F){F===void 0&&(F=s.TEXTURE0+de-1),$!==F&&(s.activeTexture(F),$=F)}function Vn(F,pe,ue){ue===void 0&&($===null?ue=s.TEXTURE0+de-1:ue=$);let Pe=D[ue];Pe===void 0&&(Pe={type:void 0,texture:void 0},D[ue]=Pe),(Pe.type!==F||Pe.texture!==pe)&&($!==ue&&(s.activeTexture(ue),$=ue),s.bindTexture(F,pe||Ne[F]),Pe.type=F,Pe.texture=pe)}function j(){const F=D[$];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Wn(){try{s.compressedTexImage2D(...arguments)}catch(F){Ut("WebGLState:",F)}}function Bt(){try{s.compressedTexImage3D(...arguments)}catch(F){Ut("WebGLState:",F)}}function Ot(){try{s.texSubImage2D(...arguments)}catch(F){Ut("WebGLState:",F)}}function Ie(){try{s.texSubImage3D(...arguments)}catch(F){Ut("WebGLState:",F)}}function on(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Ut("WebGLState:",F)}}function Qe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Ut("WebGLState:",F)}}function it(){try{s.texStorage2D(...arguments)}catch(F){Ut("WebGLState:",F)}}function P(){try{s.texStorage3D(...arguments)}catch(F){Ut("WebGLState:",F)}}function w(){try{s.texImage2D(...arguments)}catch(F){Ut("WebGLState:",F)}}function ee(){try{s.texImage3D(...arguments)}catch(F){Ut("WebGLState:",F)}}function Ee(F){return S[F]!==void 0?S[F]:s.getParameter(F)}function _e(F,pe){S[F]!==pe&&(s.pixelStorei(F,pe),S[F]=pe)}function Re(F){K.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Le(F){me.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function fe(F,pe){let ue=p.get(pe);ue===void 0&&(ue=new WeakMap,p.set(pe,ue));let Pe=ue.get(F);Pe===void 0&&(Pe=s.getUniformBlockIndex(pe,F.name),s.uniformBlockBinding(pe,Pe,Pe),ue.set(F,Pe))}function he(F,pe,ue){const we=p.get(pe).get(F);m[we]!==ue&&(s.bindBufferBase(s.UNIFORM_BUFFER,we,ue),m[we]=ue)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},S={},$=null,D={},v={},m={},M=new WeakMap,A=[],R=null,y=!1,x=null,N=null,k=null,L=null,O=null,U=null,E=null,C=new yt(0,0,0),ne=0,V=!1,B=null,ie=null,ce=null,G=null,ae=null,K.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:ge,disable:ze,bindFramebuffer:Tt,drawBuffers:et,useProgram:Ct,setBlending:fn,setMaterial:an,setFlipSided:Mn,setCullFace:Gt,setLineWidth:Zn,setPolygonOffset:qt,setScissorTest:_n,activeTexture:Un,bindTexture:Vn,unbindTexture:j,compressedTexImage2D:Wn,compressedTexImage3D:Bt,texImage2D:w,texImage3D:ee,pixelStorei:_e,getParameter:Ee,updateUBOMapping:fe,uniformBlockBinding:he,texStorage2D:it,texStorage3D:P,texSubImage2D:Ot,texSubImage3D:Ie,compressedTexSubImage2D:on,compressedTexSubImage3D:Qe,scissor:Re,viewport:Le,reset:Te}}function aw(s,e,t,r,o,c,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Et,g=new WeakMap,S=new Set;let v;const M=new WeakMap,A=new Set,R=new FinalizationRegistry(P=>A.delete(P));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return y?new OffscreenCanvas(P,w):uc("canvas")}function N(P,w,ee){let Ee=1;const _e=it(P);if((_e.width>ee||_e.height>ee)&&(Ee=ee/Math.max(_e.width,_e.height)),Ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Re=Math.floor(Ee*_e.width),Le=Math.floor(Ee*_e.height);v===void 0&&(v=x(Re,Le));const fe=w?x(Re,Le):v;return fe.width=Re,fe.height=Le,fe.getContext("2d").drawImage(P,0,0,Re,Le),ct("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Re+"x"+Le+")."),fe}else return"data"in P&&ct("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),P;return P}function k(P){return P.generateMipmaps}function L(P){s.generateMipmap(P)}function O(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(P,w,ee,Ee,_e,Re=!1){if(P!==null){if(s[P]!==void 0)return s[P];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Le;Ee&&(Le=e.get("EXT_texture_norm16"),Le||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===s.RED&&(ee===s.FLOAT&&(fe=s.R32F),ee===s.HALF_FLOAT&&(fe=s.R16F),ee===s.UNSIGNED_BYTE&&(fe=s.R8),ee===s.UNSIGNED_SHORT&&Le&&(fe=Le.R16_EXT),ee===s.SHORT&&Le&&(fe=Le.R16_SNORM_EXT)),w===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.R8UI),ee===s.UNSIGNED_SHORT&&(fe=s.R16UI),ee===s.UNSIGNED_INT&&(fe=s.R32UI),ee===s.BYTE&&(fe=s.R8I),ee===s.SHORT&&(fe=s.R16I),ee===s.INT&&(fe=s.R32I)),w===s.RG&&(ee===s.FLOAT&&(fe=s.RG32F),ee===s.HALF_FLOAT&&(fe=s.RG16F),ee===s.UNSIGNED_BYTE&&(fe=s.RG8),ee===s.UNSIGNED_SHORT&&Le&&(fe=Le.RG16_EXT),ee===s.SHORT&&Le&&(fe=Le.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ee===s.UNSIGNED_INT&&(fe=s.RG32UI),ee===s.BYTE&&(fe=s.RG8I),ee===s.SHORT&&(fe=s.RG16I),ee===s.INT&&(fe=s.RG32I)),w===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ee===s.UNSIGNED_INT&&(fe=s.RGB32UI),ee===s.BYTE&&(fe=s.RGB8I),ee===s.SHORT&&(fe=s.RGB16I),ee===s.INT&&(fe=s.RGB32I)),w===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ee===s.BYTE&&(fe=s.RGBA8I),ee===s.SHORT&&(fe=s.RGBA16I),ee===s.INT&&(fe=s.RGBA32I)),w===s.RGB&&(ee===s.UNSIGNED_SHORT&&Le&&(fe=Le.RGB16_EXT),ee===s.SHORT&&Le&&(fe=Le.RGB16_SNORM_EXT),ee===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),ee===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),w===s.RGBA){const he=Re?cc:wt.getTransfer(_e);ee===s.FLOAT&&(fe=s.RGBA32F),ee===s.HALF_FLOAT&&(fe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(fe=he===kt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT&&Le&&(fe=Le.RGBA16_EXT),ee===s.SHORT&&Le&&(fe=Le.RGBA16_SNORM_EXT),ee===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function E(P,w){let ee;return P?w===null||w===Ji||w===fa?ee=s.DEPTH24_STENCIL8:w===Ui?ee=s.DEPTH32F_STENCIL8:w===_o&&(ee=s.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===fa?ee=s.DEPTH_COMPONENT24:w===Ui?ee=s.DEPTH_COMPONENT32F:w===_o&&(ee=s.DEPTH_COMPONENT16),ee}function C(P,w){return k(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function ne(P){const w=new WeakRef(P);r.get(P).__ref=w,A.add(w),R.register(P,w,w)}function V(P){const w=r.get(P).__ref;w!==void 0&&(A.delete(w),R.unregister(w))}function B(P){ce(P.target)}function ie(P){G(P.target)}function ce(P){P.removeEventListener("dispose",B),V(P),de(P),P.isVideoTexture&&g.delete(P),P.isHTMLTexture&&S.delete(P)}function G(P){P.removeEventListener("dispose",ie),V(P),J(P)}function ae(){for(const P of A){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?G(w):ce(w))}A.clear(),S.clear()}function de(P){const w=r.get(P);if(w.__webglInit===void 0)return;const ee=P.source,Ee=M.get(ee);if(Ee){const _e=Ee[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&Y(P),Object.keys(Ee).length===0&&M.delete(ee)}r.remove(P)}function Y(P){const w=r.get(P);s.deleteTexture(w.__webglTexture);const ee=P.source,Ee=M.get(ee);delete Ee[w.__cacheKey],u.memory.textures--}function J(P){const w=r.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const ee=P.depthTexture;if(ee&&ee.renderTarget===P&&ce(ee),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let Re=0;Re<w.__webglFramebuffer[_e].length;Re++)s.deleteFramebuffer(w.__webglFramebuffer[_e][Re]);else s.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)s.deleteFramebuffer(w.__webglFramebuffer[_e]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Ee=P.textures;for(let _e=0,Re=Ee.length;_e<Re;_e++){const Le=r.get(Ee[_e]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),u.memory.textures--),r.remove(Ee[_e])}r.remove(P)}let X=0;function $(){X=0}function D(){return X}function q(P){X=P}function ve(){const P=X;return P>=o.maxTextures&&ct("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+o.maxTextures),X+=1,P}function K(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function me(P,w){const ee=r.get(P);if(P.isVideoTexture&&on(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ee.__version!==P.version){const Ee=P.image;if(Ee===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{an(ee,P,w);return}}else P.isExternalTexture&&(ee.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+w)}function ye(P,w){const ee=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ee.__version!==P.version){an(ee,P,w);return}else P.isExternalTexture&&(ee.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+w)}function Ne(P,w){const ee=r.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ee.__version!==P.version){an(ee,P,w);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+w)}function ge(P,w){const ee=r.get(P);if(P.version>0&&ee.__version!==P.version){Mn(ee,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+w)}const ze={[Ud]:s.REPEAT,[mr]:s.CLAMP_TO_EDGE,[Fd]:s.MIRRORED_REPEAT},Tt={[Dn]:s.NEAREST,[My]:s.NEAREST_MIPMAP_NEAREST,[Rl]:s.NEAREST_MIPMAP_LINEAR,[ri]:s.LINEAR,[ed]:s.LINEAR_MIPMAP_NEAREST,[jr]:s.LINEAR_MIPMAP_LINEAR},et={[Ty]:s.NEVER,[jm]:s.ALWAYS,[Ay]:s.LESS,[Vm]:s.LEQUAL,[Ry]:s.EQUAL,[Wm]:s.GEQUAL,[Cy]:s.GREATER,[Ny]:s.NOTEQUAL};function Ct(P,w){if(w.type===Ui&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ri||w.magFilter===ed||w.magFilter===Rl||w.magFilter===jr||w.minFilter===ri||w.minFilter===ed||w.minFilter===Rl||w.minFilter===jr)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ze[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ze[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ze[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Tt[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Rl&&w.minFilter!==jr||w.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function Nt(P,w){let ee=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",B),ne(w));const Ee=w.source;let _e=M.get(Ee);_e===void 0&&(_e={},M.set(Ee,_e));const Re=K(w);if(Re!==P.__cacheKey){_e[Re]===void 0&&(_e[Re]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),_e[Re].usedTimes++;const Le=_e[P.__cacheKey];Le!==void 0&&(_e[P.__cacheKey].usedTimes--,Le.usedTimes===0&&Y(w)),P.__cacheKey=Re,P.__webglTexture=_e[Re].texture}return ee}function mt(P,w,ee){return Math.floor(Math.floor(P/ee)/w)}function fn(P,w,ee,Ee){const Re=P.updateRanges;if(Re.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,ee,Ee,w.data);else{Re.sort((F,pe)=>F.start-pe.start);let Le=0;for(let F=1;F<Re.length;F++){const pe=Re[Le],ue=Re[F],Pe=pe.start+pe.count,we=mt(ue.start,w.width,4),Ce=mt(pe.start,w.width,4);ue.start<=Pe+1&&we===Ce&&mt(ue.start+ue.count-1,w.width,4)===we?pe.count=Math.max(pe.count,ue.start+ue.count-pe.start):(++Le,Re[Le]=ue)}Re.length=Le+1;const fe=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let F=0,pe=Re.length;F<pe;F++){const ue=Re[F],Pe=Math.floor(ue.start/4),we=Math.ceil(ue.count/4),Ce=Pe%w.width,$e=Math.floor(Pe/w.width),ht=we,Me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(s.TEXTURE_2D,0,Ce,$e,ht,Me,ee,Ee,w.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function an(P,w,ee){let Ee=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ee=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ee=s.TEXTURE_3D);const _e=Nt(P,w),Re=w.source;t.bindTexture(Ee,P.__webglTexture,s.TEXTURE0+ee);const Le=r.get(Re);if(Re.version!==Le.__version||_e===!0){if(t.activeTexture(s.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Me=wt.getPrimaries(wt.workingColorSpace),Je=w.colorSpace===Wr?null:wt.getPrimaries(w.colorSpace),st=w.colorSpace===Wr||Me===Je?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let he=N(w.image,!1,o.maxTextureSize);he=Qe(w,he);const Te=c.convert(w.format,w.colorSpace),F=c.convert(w.type);let pe=U(w.internalFormat,Te,F,w.normalized,w.colorSpace,w.isVideoTexture);Ct(Ee,w);let ue;const Pe=w.mipmaps,we=w.isVideoTexture!==!0,Ce=Le.__version===void 0||_e===!0,$e=Re.dataReady,ht=C(w,he);if(w.isDepthTexture)pe=E(w.format===Xr,w.type),Ce&&(we?t.texStorage2D(s.TEXTURE_2D,1,pe,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,pe,he.width,he.height,0,Te,F,null));else if(w.isDataTexture)if(Pe.length>0){we&&Ce&&t.texStorage2D(s.TEXTURE_2D,ht,pe,Pe[0].width,Pe[0].height);for(let Me=0,Je=Pe.length;Me<Je;Me++)ue=Pe[Me],we?$e&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,ue.width,ue.height,Te,F,ue.data):t.texImage2D(s.TEXTURE_2D,Me,pe,ue.width,ue.height,0,Te,F,ue.data);w.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(s.TEXTURE_2D,ht,pe,he.width,he.height),$e&&fn(w,he,Te,F)):t.texImage2D(s.TEXTURE_2D,0,pe,he.width,he.height,0,Te,F,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,pe,Pe[0].width,Pe[0].height,he.depth);for(let Me=0,Je=Pe.length;Me<Je;Me++)if(ue=Pe[Me],w.format!==Ki)if(Te!==null)if(we){if($e)if(w.layerUpdates.size>0){const st=q_(ue.width,ue.height,w.format,w.type);for(const ke of w.layerUpdates){const bt=ue.data.subarray(ke*st/ue.data.BYTES_PER_ELEMENT,(ke+1)*st/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,ke,ue.width,ue.height,1,Te,bt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,he.depth,Te,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,pe,ue.width,ue.height,he.depth,0,ue.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?$e&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,he.depth,Te,F,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,pe,ue.width,ue.height,he.depth,0,Te,F,ue.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(s.TEXTURE_2D,ht,pe,Pe[0].width,Pe[0].height);for(let Me=0,Je=Pe.length;Me<Je;Me++)ue=Pe[Me],w.format!==Ki?Te!==null?we?$e&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,ue.width,ue.height,Te,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,pe,ue.width,ue.height,0,ue.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?$e&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,ue.width,ue.height,Te,F,ue.data):t.texImage2D(s.TEXTURE_2D,Me,pe,ue.width,ue.height,0,Te,F,ue.data)}else if(w.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ht,pe,he.width,he.height,he.depth),$e)if(w.layerUpdates.size>0){const Me=q_(he.width,he.height,w.format,w.type);for(const Je of w.layerUpdates){const st=he.data.subarray(Je*Me/he.data.BYTES_PER_ELEMENT,(Je+1)*Me/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Je,he.width,he.height,1,Te,F,st)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,F,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,he.width,he.height,he.depth,0,Te,F,he.data);else if(w.isData3DTexture)we?(Ce&&t.texStorage3D(s.TEXTURE_3D,ht,pe,he.width,he.height,he.depth),$e&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,F,he.data)):t.texImage3D(s.TEXTURE_3D,0,pe,he.width,he.height,he.depth,0,Te,F,he.data);else if(w.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(s.TEXTURE_2D,ht,pe,he.width,he.height);else{let Me=he.width,Je=he.height;for(let st=0;st<ht;st++)t.texImage2D(s.TEXTURE_2D,st,pe,Me,Je,0,Te,F,null),Me>>=1,Je>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){const Me=s.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),he.parentNode!==Me){Me.appendChild(he),S.add(w),Me.onpaint=Je=>{const st=Je.changedElements;for(const ke of S)st.includes(ke.image)&&(ke.needsUpdate=!0)},Me.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,he);else{const st=s.RGBA,ke=s.RGBA,bt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,st,ke,bt,he)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(we&&Ce){const Me=it(Pe[0]);t.texStorage2D(s.TEXTURE_2D,ht,pe,Me.width,Me.height)}for(let Me=0,Je=Pe.length;Me<Je;Me++)ue=Pe[Me],we?$e&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Te,F,ue):t.texImage2D(s.TEXTURE_2D,Me,pe,Te,F,ue);w.generateMipmaps=!1}else if(we){if(Ce){const Me=it(he);t.texStorage2D(s.TEXTURE_2D,ht,pe,Me.width,Me.height)}$e&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,F,he)}else t.texImage2D(s.TEXTURE_2D,0,pe,Te,F,he);k(w)&&w.mipmapsAutoUpdate===!0&&L(Ee),Le.__version=Re.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Mn(P,w,ee){if(w.image.length!==6)return;const Ee=Nt(P,w),_e=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+ee);const Re=r.get(_e);if(_e.version!==Re.__version||Ee===!0){t.activeTexture(s.TEXTURE0+ee);const Le=wt.getPrimaries(wt.workingColorSpace),fe=w.colorSpace===Wr?null:wt.getPrimaries(w.colorSpace),he=w.colorSpace===Wr||Le===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Te=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let ke=0;ke<6;ke++)!Te&&!F?pe[ke]=N(w.image[ke],!0,o.maxCubemapSize):pe[ke]=F?w.image[ke].image:w.image[ke],pe[ke]=Qe(w,pe[ke]);const ue=pe[0],Pe=c.convert(w.format,w.colorSpace),we=c.convert(w.type);let Ce=U(w.internalFormat,Pe,we,w.normalized,w.colorSpace);const $e=w.isVideoTexture!==!0,ht=Re.__version===void 0||Ee===!0,Me=_e.dataReady;let Je=C(w,ue);Ct(s.TEXTURE_CUBE_MAP,w);let st;if(w.isDepthTexture){if(Ce=E(w.format===Xr,w.type),ht)if($e)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,ue.width,ue.height);else for(let ke=0;ke<6;ke++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,ue.width,ue.height,0,Pe,we,null)}else if(Te){$e&&ht&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,Ce,ue.width,ue.height);for(let ke=0;ke<6;ke++){st=pe[ke].mipmaps;for(let bt=0;bt<st.length;bt++){const Qt=st[bt];w.format!==Ki?Pe!==null?$e?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,Qt.width,Qt.height,Pe,Qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,Ce,Qt.width,Qt.height,0,Qt.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,0,0,Qt.width,Qt.height,Pe,we,Qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt,Ce,Qt.width,Qt.height,0,Pe,we,Qt.data)}}}else{if(st=w.mipmaps,$e&&ht){st.length>0&&Je++;const ke=it(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,Ce,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(F){$e?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,pe[ke].width,pe[ke].height,Pe,we,pe[ke].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,pe[ke].width,pe[ke].height,0,Pe,we,pe[ke].data);for(let bt=0;bt<st.length;bt++){const si=st[bt].image[ke].image;$e?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,si.width,si.height,Pe,we,si.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,Ce,si.width,si.height,0,Pe,we,si.data)}}else{$e?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Pe,we,pe[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ce,Pe,we,pe[ke]);for(let bt=0;bt<st.length;bt++){const Qt=st[bt];$e?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,0,0,Pe,we,Qt.image[ke]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,bt+1,Ce,Pe,we,Qt.image[ke])}}}k(w)&&w.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),Re.__version=_e.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Gt(P,w,ee,Ee,_e,Re){const Le=c.convert(ee.format,ee.colorSpace),fe=c.convert(ee.type),he=U(ee.internalFormat,Le,fe,ee.normalized,ee.colorSpace),Te=r.get(w),F=r.get(ee);if(F.__renderTarget=w,!Te.__hasExternalTextures){const pe=Math.max(1,w.width>>Re),ue=Math.max(1,w.height>>Re);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,Re,he,pe,ue,w.depth,0,Le,fe,null):t.texImage2D(_e,Re,he,pe,ue,0,Le,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ie(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,_e,F.__webglTexture,0,Ot(w)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ee,_e,F.__webglTexture,Re),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Zn(P,w,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const Ee=w.depthTexture,_e=Ee&&Ee.isDepthTexture?Ee.type:null,Re=E(w.stencilBuffer,_e),Le=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ie(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot(w),Re,w.width,w.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot(w),Re,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Re,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,P)}else{const Ee=w.textures;for(let _e=0;_e<Ee.length;_e++){const Re=Ee[_e],Le=c.convert(Re.format,Re.colorSpace),fe=c.convert(Re.type),he=U(Re.internalFormat,Le,fe,Re.normalized,Re.colorSpace);Ie(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot(w),he,w.width,w.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot(w),he,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,he,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qt(P,w,ee){const Ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=r.get(w.depthTexture);_e.__renderTarget=w;const Re=Ee?w.depthTexture.image[0]:w.depthTexture.image;(!_e.__webglTexture||Re.width!==w.width||Re.height!==w.height)&&(Re.width=w.width,Re.height=w.height,w.depthTexture.needsUpdate=!0),Ee?ge(w.depthTexture,0):me(w.depthTexture,0);const Le=_e.__webglTexture,fe=Ot(w),he=Ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+ee:s.TEXTURE_2D,Te=w.depthTexture.format===Xr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===$r)Ie(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,he,Le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Te,he,Le,0);else if(w.depthTexture.format===Xr)Ie(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,he,Le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Te,he,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _n(P){const w=r.get(P),ee=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const Ee=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ee){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ee.removeEventListener("dispose",_e)};Ee.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=Ee}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let Ee=0;Ee<6;Ee++)qt(w.__webglFramebuffer[Ee],P,Ee);else P.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],P,0):qt(w.__webglFramebuffer,P,0);else if(ee){w.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Ee]),w.__webglDepthbuffer[Ee]===void 0)w.__webglDepthbuffer[Ee]=s.createRenderbuffer(),Zn(w.__webglDepthbuffer[Ee],P,!1);else{const _e=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer[Ee];s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,Re)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Zn(w.__webglDepthbuffer,P,!1);else{const _e=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Un(P,w,ee){const Ee=r.get(P);w!==void 0&&Gt(Ee.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&_n(P)}function Vn(P){const w=P.texture,ee=r.get(P),Ee=r.get(w);P.addEventListener("dispose",ie),ne(P);const _e=P.textures,Re=P.isWebGLCubeRenderTarget===!0,Le=_e.length>1;if(Le||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture()),Ee.__version=w.version,u.memory.textures++),Re){ee.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0){ee.__webglFramebuffer[fe]=[];for(let he=0;he<w.mipmaps.length;he++)ee.__webglFramebuffer[fe][he]=s.createFramebuffer()}else ee.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)ee.__webglFramebuffer[fe]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Le)for(let fe=0,he=_e.length;fe<he;fe++){const Te=r.get(_e[fe]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),u.memory.textures++)}if(P.samples>0&&Ie(P)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let fe=0;fe<_e.length;fe++){const he=_e[fe];ee.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe]);const Te=c.convert(he.format,he.colorSpace),F=c.convert(he.type),pe=U(he.internalFormat,Te,F,he.normalized,he.colorSpace,P.isXRRenderTarget===!0),ue=Ot(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,pe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ee.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Zn(ee.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Re){t.bindTexture(s.TEXTURE_CUBE_MAP,Ee.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Gt(ee.__webglFramebuffer[fe][he],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,he);else Gt(ee.__webglFramebuffer[fe],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);k(w)?L(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let fe=0,he=_e.length;fe<he;fe++){const Te=_e[fe],F=r.get(Te);let pe=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,F.__webglTexture),Ct(pe,Te),Gt(ee.__webglFramebuffer,P,Te,s.COLOR_ATTACHMENT0+fe,pe,0),k(Te)&&L(pe)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,Ee.__webglTexture),Ct(fe,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Gt(ee.__webglFramebuffer[he],P,w,s.COLOR_ATTACHMENT0,fe,he);else Gt(ee.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,fe,0);k(w)?L(fe):w.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&_n(P)}function j(P){const w=P.textures;for(let ee=0,Ee=w.length;ee<Ee;ee++){const _e=w[ee];if(k(_e)&&_e.mipmapsAutoUpdate===!0){const Re=O(P),Le=r.get(_e).__webglTexture;t.bindTexture(Re,Le),L(Re),t.unbindTexture()}}}const Wn=[];function Bt(P){if(P.samples>0){if(Ie(P)===!1){const w=P.textures,ee=P.width,Ee=P.height;let _e=s.COLOR_BUFFER_BIT;const Re=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=r.get(P),fe=w.length>1;if(fe)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);const F=r.get(w[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,ee,Ee,0,0,ee,Ee,_e,s.NEAREST),m===!0&&(Wn.length=0,Wn.push(s.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Wn.push(Re),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Wn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);const F=r.get(w[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&m){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ot(P){return Math.min(o.maxSamples,P.samples)}function Ie(P){const w=r.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function on(P){const w=u.render.frame;g.get(P)!==w&&(g.set(P,w),P.update())}function Qe(P,w){const ee=P.colorSpace,Ee=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ee!==lc&&ee!==Wr&&(wt.getTransfer(ee)===kt?(Ee!==Ki||_e!==fi)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",ee)),w}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=ve,this.resetTextureUnits=$,this.getTextureUnits=D,this.setTextureUnits=q,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Ne,this.setTextureCube=ge,this.rebindTextures=Un,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=_n,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Ie,this.dispose=ae}function ow(s,e){function t(r,o=Wr){let c;const u=wt.getTransfer(o);if(r===fi)return s.UNSIGNED_BYTE;if(r===bf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===wf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Bm)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===zm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===km)return s.BYTE;if(r===Om)return s.SHORT;if(r===_o)return s.UNSIGNED_SHORT;if(r===Ef)return s.INT;if(r===Ji)return s.UNSIGNED_INT;if(r===Ui)return s.FLOAT;if(r===Qi)return s.HALF_FLOAT;if(r===Hm)return s.ALPHA;if(r===Gm)return s.RGB;if(r===Ki)return s.RGBA;if(r===$r)return s.DEPTH_COMPONENT;if(r===Xr)return s.DEPTH_STENCIL;if(r===Tf)return s.RED;if(r===Af)return s.RED_INTEGER;if(r===_s)return s.RG;if(r===Rf)return s.RG_INTEGER;if(r===Cf)return s.RGBA_INTEGER;if(r===Ql||r===ec||r===tc||r===nc)if(u===kt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Ql)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Ql)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ec)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===nc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kd||r===Od||r===Bd||r===zd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===kd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Od)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hd||r===Gd||r===Vd||r===Wd||r===jd||r===sc||r===Xd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Hd||r===Gd)return u===kt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Vd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Wd)return c.COMPRESSED_R11_EAC;if(r===jd)return c.COMPRESSED_SIGNED_R11_EAC;if(r===sc)return c.COMPRESSED_RG11_EAC;if(r===Xd)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===qd||r===$d||r===Yd||r===Kd||r===Zd||r===Jd||r===Qd||r===ef||r===tf||r===nf||r===rf||r===sf||r===af||r===of)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===qd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$d)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Kd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qd)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ef)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===tf)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nf)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rf)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sf)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===af)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===of)return u===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lf||r===cf||r===uf)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===lf)return u===kt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===cf)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uf)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===df||r===ff||r===ac||r===hf)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===df)return c.COMPRESSED_RED_RGTC1_EXT;if(r===ff)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ac)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===hf)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fa?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class uw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new ng(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ms({vertexShader:lw,fragmentShader:cw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new hc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dw extends gs{constructor(e,t){super();const r=this;let o=null,c=1,u=null,h="local-floor",m=1,p=null,g=null,S=null,v=null,M=null,A=null;const R=typeof XRWebGLBinding<"u",y=new uw,x={},N=t.getContextAttributes();let k=null,L=null;const O=[],U=[],E=new Et;let C=null,ne=null;const V=new Mi;V.viewport=new sn;const B=new Mi;B.viewport=new sn;const ie=[V,B],ce=new ES;let G=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=O[K];return me===void 0&&(me=new cd,O[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=O[K];return me===void 0&&(me=new cd,O[K]=me),me.getGripSpace()},this.getHand=function(K){let me=O[K];return me===void 0&&(me=new cd,O[K]=me),me.getHandSpace()};function de(K){const me=U.indexOf(K.inputSource);if(me===-1)return;const ye=O[me];ye!==void 0&&(ye.update(K.inputSource,K.frame,p||u),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",J);for(let K=0;K<O.length;K++){const me=U[K];me!==null&&(U[K]=null,O[K].disconnect(me))}G=null,ae=null,y.reset();for(const K in x)delete x[K];if(e.setRenderTarget(k),M=null,v=null,S=null,o=null,L=null,ve.stop(),r.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),ne!==null){const K=ne.camera;K.fov=ne.fov,K.zoom=ne.zoom,K.updateProjectionMatrix(),ne=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,r.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){h=K,r.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(K){p=K},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return S===null&&R&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return A},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(k=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",J),N.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ne=null,ge=null;N.depth&&(ge=N.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=N.stencil?Xr:$r,Ne=N.stencil?fa:Ji);const ze={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:c};S=this.getBinding(),v=S.createProjectionLayer(ze),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new Zi(v.textureWidth,v.textureHeight,{format:Ki,type:fi,depthTexture:new ha(v.textureWidth,v.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const ye={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,t,ye),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Zi(M.framebufferWidth,M.framebufferHeight,{format:Ki,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(h),ve.setContext(o),ve.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(K){for(let me=0;me<K.removed.length;me++){const ye=K.removed[me],Ne=U.indexOf(ye);Ne>=0&&(U[Ne]=null,O[Ne].disconnect(ye))}for(let me=0;me<K.added.length;me++){const ye=K.added[me];let Ne=U.indexOf(ye);if(Ne===-1){for(let ze=0;ze<O.length;ze++)if(ze>=U.length){U.push(ye),Ne=ze;break}else if(U[ze]===null){U[ze]=ye,Ne=ze;break}if(Ne===-1)break}const ge=O[Ne];ge&&ge.connect(ye)}}function X(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let me=K.near,ye=K.far;y.texture!==null&&(y.depthNear>0&&(me=y.depthNear),y.depthFar>0&&(ye=y.depthFar)),ce.near=B.near=V.near=me,ce.far=B.far=V.far=ye,(G!==ce.near||ae!==ce.far)&&(o.updateRenderState({depthNear:ce.near,depthFar:ce.far}),G=ce.near,ae=ce.far),ce.layers.mask=K.layers.mask|6,V.layers.mask=ce.layers.mask&-5,B.layers.mask=ce.layers.mask&-3;const Ne=K.parent,ge=ce.cameras;X(ce,Ne);for(let ze=0;ze<ge.length;ze++)X(ge[ze],Ne);ce.projectionMatrix.copy(V.projectionMatrix),ce.projectionMatrixInverse.copy(V.projectionMatrixInverse),ne===null&&K.isPerspectiveCamera&&(ne={camera:K,fov:K.fov,zoom:K.zoom}),$(K,ce,Ne)};function $(K,me,ye){ye===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=pf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return ce},this.getFoveation=function(){if(!(v===null&&M===null))return m},this.setFoveation=function(K){m=K,v!==null&&(v.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ce)},this.getCameraTexture=function(K){return x[K]};let D=null;function q(K,me){if(g=me.getViewerPose(p||u),A=me,g!==null){const ye=g.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let Ne=!1;ye.length!==ce.cameras.length&&(ce.cameras.length=0,Ne=!0);for(let et=0;et<ye.length;et++){const Ct=ye[et];let Nt=null;if(M!==null)Nt=M.getViewport(Ct);else{const fn=S.getViewSubImage(v,Ct);Nt=fn.viewport,et===0&&(e.setRenderTargetTextures(L,fn.colorTexture,fn.depthStencilTexture),e.setRenderTarget(L))}let mt=ie[et];mt===void 0&&(mt=new Mi,mt.layers.enable(et),mt.viewport=new sn,ie[et]=mt),mt.matrix.fromArray(Ct.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Ct.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),et===0&&(ce.matrix.copy(mt.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale)),Ne===!0&&ce.cameras.push(mt)}const ge=o.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){S=r.getBinding();const et=S.getDepthInformation(ye[0]);et&&et.isValid&&et.texture&&y.init(et,o.renderState)}if(ge&&ge.includes("camera-access")&&R){e.state.unbindTexture(),S=r.getBinding();for(let et=0;et<ye.length;et++){const Ct=ye[et].camera;if(Ct){let Nt=x[Ct];Nt||(Nt=new ng,x[Ct]=Nt);const mt=S.getCameraImage(Ct);Nt.sourceTexture=mt}}}}for(let ye=0;ye<O.length;ye++){const Ne=U[ye],ge=O[ye];Ne!==null&&ge!==void 0&&ge.update(Ne,me,p||u)}D&&D(K,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),A=null}const ve=new lg;ve.setAnimationLoop(q),this.setAnimationLoop=function(K){D=K},this.dispose=function(){}}}const fw=new Wt,vg=new ft;vg.set(-1,0,0,0,1,0,0,0,1);function hw(s,e){function t(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,ig(s)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function o(y,x,N,k,L){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?c(y,x):x.isMeshLambertMaterial?(c(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(c(y,x),S(y,x)):x.isMeshPhongMaterial?(c(y,x),g(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(c(y,x),v(y,x),x.isMeshPhysicalMaterial&&M(y,x,L)):x.isMeshMatcapMaterial?(c(y,x),A(y,x)):x.isMeshDepthMaterial?c(y,x):x.isMeshDistanceMaterial?(c(y,x),R(y,x)):x.isMeshNormalMaterial?c(y,x):x.isLineBasicMaterial?(u(y,x),x.isLineDashedMaterial&&h(y,x)):x.isPointsMaterial?m(y,x,N,k):x.isSpriteMaterial?p(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,t(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Yn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,t(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Yn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,t(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,t(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const N=e.get(x),k=N.envMap,L=N.envMapRotation;k&&(y.envMap.value=k,y.envMapRotation.value.setFromMatrix4(fw.makeRotationFromEuler(L)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(vg),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,y.aoMapTransform))}function u(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform))}function h(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function m(y,x,N,k){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*N,y.scale.value=k*.5,x.map&&(y.map.value=x.map,t(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function p(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,t(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,t(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function g(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function S(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function v(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,N){y.ior.value=x.ior,x.diffuseRoughness>0&&(y.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Yn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.retroreflectivity>0&&(y.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,x){x.matcap&&(y.matcap.value=x.matcap)}function R(y,x){const N=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function pw(s,e,t,r){let o={},c={};function u(N,k){const L=k.program;r.uniformBlockBinding(N,L,o[N.id])}function h(N,k){let L=o[N.id];L===void 0&&(A(N),L=m(N),o[N.id]=L,N.addEventListener("dispose",y));const O=k.program;r.updateUBOMapping(N,O);const U=e.render.frame;c[N.id]!==U&&(p(N),c[N.id]=U)}function m(N){const k=s.createBuffer(),L=N.__size,O=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,k),s.bufferData(s.UNIFORM_BUFFER,L,O),s.bindBuffer(s.UNIFORM_BUFFER,null),k}function p(N){const k=o[N.id],L=N.uniforms,O=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,k);for(let U=0,E=L.length;U<E;U++){const C=L[U];if(Array.isArray(C))for(let ne=0,V=C.length;ne<V;ne++)g(C[ne],U,ne,O);else g(C,U,0,O)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(N,k,L,O){if(v(N,k,L,O)===!0){const U=N.__offset,E=N.value;if(Array.isArray(E)){let C=0;for(let ne=0;ne<E.length;ne++){const V=E[ne],B=R(V,!0);S(V,N.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else S(E,N.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,U,N.__data)}}function S(N,k,L){typeof N=="number"||typeof N=="boolean"?k[L]=N:N.isMatrix3?(k[L]=N.elements[0],k[L+1]=N.elements[1],k[L+2]=N.elements[2],k[L+3]=0,k[L+4]=N.elements[3],k[L+5]=N.elements[4],k[L+6]=N.elements[5],k[L+7]=0,k[L+8]=N.elements[6],k[L+9]=N.elements[7],k[L+10]=N.elements[8],k[L+11]=0):ArrayBuffer.isView(N)?k.set(N.subarray(0,k.length-L),L):N.toArray(k,L)}function v(N,k,L,O){const U=N.value,E=k+"_"+L;if(Array.isArray(U)){O[E]===void 0&&(O[E]=[]);const C=O[E];let ne=!1;for(let V=0;V<U.length;V++)M(U[V],C,V)===!0&&(ne=!0);return ne}return M(U,O,E)}function M(N,k,L){if(k[L]===void 0)return typeof N=="number"||typeof N=="boolean"?k[L]=N:ArrayBuffer.isView(N)?k[L]=N.slice():k[L]=N.clone(),!0;{const O=k[L];if(typeof N=="number"||typeof N=="boolean"){if(O!==N)return k[L]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(O.equals(N)===!1)return O.copy(N),!0}}return!1}function A(N){const k=N.uniforms;let L=0;const O=16;for(let E=0,C=k.length;E<C;E++){const ne=Array.isArray(k[E])?k[E]:[k[E]];for(let V=0,B=ne.length;V<B;V++){const ie=ne[V],ce=Array.isArray(ie.value)?ie.value:[ie.value],G=Array.isArray(k[E])||Array.isArray(ie.value);let ae=L;for(let Y=0,J=ce.length;Y<J;Y++){const X=ce[Y],$=R(X,G),D=L%O,q=D%$.boundary,ve=D+q;L+=q,ve!==0&&O-ve<$.storage&&(L+=O-ve),Y===0&&(ae=L),L+=$.storage}const de=ie.type==="int"?Int32Array:ie.type==="uint"?Uint32Array:Float32Array;ie.__data=new de((L-ae)/Float32Array.BYTES_PER_ELEMENT),ie.__offset=ae}}const U=L%O;return U>0&&(L+=O-U),N.__size=L,N.__cache={},this}function R(N,k){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=16,L.storage=48):N.isMatrix4?(L.boundary=16,L.storage=64):N.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(L.boundary=16,L.storage=N.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",N),k===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function y(N){const k=N.target;k.removeEventListener("dispose",y),s.deleteBuffer(o[k.id]),delete o[k.id],delete c[k.id]}function x(){for(const N in o)s.deleteBuffer(o[N]);o={},c={}}return{bind:u,update:h,dispose:x}}const _w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function mw(){return Xi===null&&(Xi=new Qm(_w,16,16,_s,Qi),Xi.name="DFG_LUT",Xi.minFilter=ri,Xi.magFilter=ri,Xi.wrapS=mr,Xi.wrapT=mr,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class gw{constructor(e={}){const{canvas:t=Dy(),context:r=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:v=!1,outputBufferType:M=fi}=e;this.isWebGLRenderer=!0;let A;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=r.getContextAttributes().alpha}else A=u;const R=M,y=new Set([Cf,Rf,Af]),x=new Set([fi,Ji,_o,fa,bf,wf]),N=new Uint32Array(4),k=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let O=null,U=null;const E=[],C=[];let ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let B=!1,ie=null,ce=null,G=null,ae=null;this._outputColorSpace=Si;let de=0,Y=0,J=null,X=-1,$=null;const D=new sn,q=new sn;let ve=null;const K=new yt(0);let me=0,ye=t.width,Ne=t.height,ge=1,ze=null,Tt=null;const et=new sn(0,0,ye,Ne),Ct=new sn(0,0,ye,Ne);let Nt=!1;const mt=new go,fn=new Lf;let an=!1,Mn=!1;const Gt=new Wt,Zn=new oe,qt=new sn,_n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Vn(){return J===null?ge:1}let j=r;function Wn(T,z){return t.getContext(T,z)}let Bt,Ot,Ie,on,Qe,it,P,w,ee,Ee,_e,Re,Le,fe,he,Te,F,pe,ue,Pe,we,Ce,$e;try{const T={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yf}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",ke,!1),j===null){const z="webgl2";if(j=Wn(z,T),j===null)throw Wn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(T){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Ut("WebGLRenderer: "+T.message),T}function ht(){Bt=new yE(j),Bt.init(),we=new ow(j,Bt),Ot=new cE(j,Bt,e,we),Ie=new sw(j,Bt),Ot.reversedDepthBuffer&&v&&Ie.buffers.depth.setReversed(!0),ce=j.createFramebuffer(),G=j.createFramebuffer(),ae=j.createFramebuffer(),on=new EE(j),Qe=new jb,it=new aw(j,Bt,Ie,Qe,Ot,we,on),P=new xE(V),w=new wS(j),Ce=new oE(j,w),ee=new SE(j,w,on,Ce),Ee=new wE(j,ee,w,Ce,on),pe=new bE(j,Ot,it),he=new uE(Qe),_e=new Wb(V,P,Bt,Ot,Ce,he),Re=new hw(V,Qe),Le=new qb,fe=new Qb(Bt),F=new aE(V,P,Ie,Ee,A,m),Te=new rw(V,Ee,Ot),$e=new pw(j,on,Ot,Ie),ue=new lE(j,Bt,on),Pe=new ME(j,Bt,on),on.programs=_e.programs,V.capabilities=Ot,V.extensions=Bt,V.properties=Qe,V.renderLists=Le,V.shadowMap=Te,V.state=Ie,V.info=on}R!==fi&&(ne=new AE(R,t.width,t.height,h,o,c));const Me=new dw(V,j);this.xr=Me,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(ye,Ne,!1))},this.getSize=function(T){return T.set(ye,Ne)},this.setSize=function(T,z,re=!0){if(Me.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Ne=z,t.width=Math.floor(T*ge),t.height=Math.floor(z*ge),re===!0&&(t.style.width=T+"px",t.style.height=z+"px"),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(ye*ge,Ne*ge).floor()},this.setDrawingBufferSize=function(T,z,re){ye=T,Ne=z,ge=re,t.width=Math.floor(T*re),t.height=Math.floor(z*re),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(R===fi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ne.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,z,re,Q){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,z,re,Q),Ie.viewport(D.copy(et).multiplyScalar(Vn()).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,z,re,Q){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,z,re,Q),Ie.scissor(q.copy(Ct).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){Ie.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){Tt=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,re=!0){let Q=0;if(T){let Z=!1;if(J!==null){const Ue=J.texture.format;Z=y.has(Ue)}if(Z){const Ue=J.texture.type,He=x.has(Ue),De=F.getClearColor(),Fe=F.getClearAlpha(),Ve=De.r,rt=De.g,_t=De.b;He?(N[0]=Ve,N[1]=rt,N[2]=_t,N[3]=Fe,j.clearBufferuiv(j.COLOR,0,N)):(k[0]=Ve,k[1]=rt,k[2]=_t,k[3]=Fe,j.clearBufferiv(j.COLOR,0,k))}else Q|=j.COLOR_BUFFER_BIT}z&&(Q|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Q|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&j.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),ie=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),F.dispose(),Le.dispose(),fe.dispose(),it.dispose(),Qe.dispose(),P.dispose(),Ee.dispose(),ee.dispose(),Ce.dispose(),$e.dispose(),_e.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Mo),Me.removeEventListener("sessionend",ki),Oi.stop()};function Je(T){T.preventDefault(),E_("WebGLRenderer: Context Lost."),B=!0}function st(){E_("WebGLRenderer: Context Restored."),B=!1;const T=on.autoReset,z=Te.enabled,re=Te.autoUpdate,Q=Te.needsUpdate,Z=Te.type;ht(),on.autoReset=T,Te.enabled=z,Te.autoUpdate=re,Te.needsUpdate=Q,Te.type=Z}function ke(T){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){const z=T.target;z.removeEventListener("dispose",bt),Qt(z)}function Qt(T){si(T),Qe.remove(T)}function si(T){const z=Qe.get(T).programs;z!==void 0&&(z.forEach(function(re){_e.releaseProgram(re)}),T.isShaderMaterial&&_e.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,re,Q,Z,Ue){z===null&&(z=_n);const He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,De=Ea(T,z,re,Q,Z);Ie.setMaterial(Q,He);let Fe=re.index,Ve=1;if(Q.wireframe===!0){if(Fe=ee.getWireframeAttribute(re),Fe===void 0)return;Ve=2}const rt=re.drawRange,_t=re.attributes.position;let We=rt.start*Ve,vt=(rt.start+rt.count)*Ve;Ue!==null&&(We=Math.max(We,Ue.start*Ve),vt=Math.min(vt,(Ue.start+Ue.count)*Ve)),Fe!==null?(We=Math.max(We,0),vt=Math.min(vt,Fe.count)):_t!=null&&(We=Math.max(We,0),vt=Math.min(vt,_t.count));const Yt=vt-We;if(Yt<0||Yt===1/0)return;Ce.setup(Z,Q,De,re,Fe);let Ft,It=ue;if(Fe!==null&&(Ft=w.get(Fe),It=Pe,It.setIndex(Ft)),Z.isMesh)Q.wireframe===!0?(Ie.setLineWidth(Q.wireframeLinewidth*Vn()),It.setMode(j.LINES)):It.setMode(j.TRIANGLES);else if(Z.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),Ie.setLineWidth(ln*Vn()),Z.isLineSegments?It.setMode(j.LINES):Z.isLineLoop?It.setMode(j.LINE_LOOP):It.setMode(j.LINE_STRIP)}else Z.isPoints?It.setMode(j.POINTS):Z.isSprite&&It.setMode(j.TRIANGLES);if(Z.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ln=Z._multiDrawStarts,je=Z._multiDrawCounts,mn=Z._multiDrawCount,Ye=Fe?w.get(Fe).bytesPerElement:1,Bi=Qe.get(Q).currentProgram.getUniforms();for(let gn=0;gn<mn;gn++)Bi.setValue(j,"_gl_DrawID",gn),It.render(ln[gn]/Ye,je[gn])}else if(Z.isInstancedMesh)It.renderInstances(We,Yt,Z.count);else if(re.isInstancedBufferGeometry){const ln=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,je=Math.min(re.instanceCount,ln);It.renderInstances(We,Yt,je)}else It.render(We,Yt)};function Ss(T,z,re,Q){ie!==null&&T.isNodeMaterial&&ie.setObject(Q,T),an===!0&&he.setState(T,re,!1),T.transparent===!0&&T.side===_r&&T.forceSinglePass===!1?(T.side=Yn,T.needsUpdate=!0,Kr(T,z,Q),T.side=ps,T.needsUpdate=!0,Kr(T,z,Q),T.side=_r):Kr(T,z,Q)}this.compile=function(T,z,re=null){re===null&&(re=T),ie!==null&&ie.renderStart(T,z,re),U=fe.get(re),U.init(z),C.push(U),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(U.pushLight(Z),Z.castShadow&&U.pushShadow(Z))}),T!==re&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(U.pushLight(Z),Z.castShadow&&U.pushShadow(Z))}),U.setupLights(),ie!==null&&ie.updateLights(U.state.lightsArray),Mn=this.localClippingEnabled,an=he.init(this.clippingPlanes,Mn),an===!0&&he.setGlobalState(this.clippingPlanes,z),ie!==null&&Te.render(U.state.shadowsArray,re,z);const Q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ue=Z.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){const De=Ue[He];Ss(De,re,z,Z),Q.add(De)}else Ss(Ue,re,z,Z),Q.add(Ue)}),U=C.pop(),ie!==null&&ie.renderEnd(),Q},this.compileAsync=function(T,z,re=null){const Q=this.compile(T,z,re);return new Promise(Z=>{function Ue(){if(Q.forEach(function(He){const Fe=Qe.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(He)}),Q.size===0){Z(T);return}setTimeout(Ue,10)}Bt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let xa=null;function mc(T){xa&&xa(T)}function Mo(){Oi.stop()}function ki(){Oi.start()}const Oi=new lg;Oi.setAnimationLoop(mc),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){xa=T,Me.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},Me.addEventListener("sessionstart",Mo),Me.addEventListener("sessionend",ki),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;ie!==null&&ie.renderStart(T,z);const re=Me.enabled===!0&&Me.isPresenting===!0,Q=ne!==null&&(J===null||re)&&ne.begin(V,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(z),z=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(V,T,z,J),U=fe.get(T,C.length),U.init(z),U.state.textureUnits=it.getTextureUnits(),C.push(U),Gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?fn.setFromArrayCamera(z):mt.setFromProjectionMatrix(Gt,Fi,z.reversedDepth),Mn=this.localClippingEnabled,an=he.init(this.clippingPlanes,Mn),O=Le.get(T,E.length),O.init(),E.push(O),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){const He=V.xr.getDepthSensingMesh();He!==null&&Ms(He,z,-1/0,V.sortObjects)}Ms(T,z,0,V.sortObjects),O.finish(),ie!==null&&ie.updateLights(U.state.lightsArray),V.sortObjects===!0&&O.sort(ze,Tt),Un=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Un&&F.addToRenderList(O,T),this.info.autoReset===!0&&this.info.reset(),an===!0&&he.beginShadows();const Z=U.state.shadowsArray;if(Te.render(Z,T,z),an===!0&&he.endShadows(),(Q&&ne.hasRenderPass())===!1){const He=O.opaque,De=O.transmissive;if(U.setupLights(),z.isArrayCamera){const Fe=z.cameras;if(De.length>0)for(let Ve=0,rt=Fe.length;Ve<rt;Ve++){const _t=Fe[Ve];ya(He,De,T,_t)}Un&&F.render(T);for(let Ve=0,rt=Fe.length;Ve<rt;Ve++){const _t=Fe[Ve];Eo(O,T,_t,_t.viewport)}}else De.length>0&&ya(He,De,T,z),Un&&F.render(T),Eo(O,T,z)}J!==null&&Y===0&&(it.updateMultisampleRenderTarget(J),it.updateRenderTargetMipmap(J)),Q&&ne.end(V),T.isScene===!0&&T.onAfterRender(V,T,z),Ce.resetDefaultState(),X=-1,$=null,C.pop(),C.length>0?(U=C[C.length-1],it.setTextureUnits(U.state.textureUnits),an===!0&&he.setGlobalState(V.clippingPlanes,U.state.camera)):U=null,E.pop(),E.length>0?O=E[E.length-1]:O=null,ie!==null&&ie.renderEnd()};function Ms(T,z,re,Q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)U.pushLight(T),T.castShadow&&U.pushShadow(T);else if(T.isSprite){const He=z.isArrayCamera?fn:mt;if(!T.frustumCulled||T.intersectsFrustum(He)){Q&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Gt);const De=Ee.update(T),Fe=T.material;Fe.visible&&O.push(T,De,Fe,re,qt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){const He=z.isArrayCamera?fn:mt;if(!T.frustumCulled||T.intersectsFrustum(He)){const De=Ee.update(T),Fe=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),qt.copy(De.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Gt)),Array.isArray(Fe)){const Ve=De.groups;for(let rt=0,_t=Ve.length;rt<_t;rt++){const We=Ve[rt],vt=Fe[We.materialIndex];vt&&vt.visible&&O.push(T,De,vt,re,qt.z,We,z)}}else Fe.visible&&O.push(T,De,Fe,re,qt.z,null,z)}}}const Ue=T.children;for(let He=0,De=Ue.length;He<De;He++)Ms(Ue[He],z,re,Q)}function Eo(T,z,re,Q){const{opaque:Z,transmissive:Ue,transparent:He}=T;U.setupLightsView(re),an===!0&&he.setGlobalState(V.clippingPlanes,re),Q&&Ie.viewport(D.copy(Q)),Z.length>0&&Yr(Z,z,re),Ue.length>0&&Yr(Ue,z,re),He.length>0&&Yr(He,z,re),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function ya(T,z,re,Q){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[Q.id]===void 0){const We=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[Q.id]=new Zi(1,1,{generateMipmaps:!0,type:We?Qi:fi,minFilter:jr,samples:Math.max(4,Ot.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const Ue=U.state.transmissionRenderTarget[Q.id],He=Q.viewport||D;Ue.setSize(He.z*V.transmissionResolutionScale,He.w*V.transmissionResolutionScale);const De=V.getRenderTarget(),Fe=V.getActiveCubeFace(),Ve=V.getActiveMipmapLevel();V.setRenderTarget(Ue),V.getClearColor(K),me=V.getClearAlpha(),me<1&&V.setClearColor(16777215,.5),V.clear(),Un&&F.render(re);const rt=V.toneMapping;V.toneMapping=gr;const _t=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),U.setupLightsView(Q),an===!0&&he.setGlobalState(V.clippingPlanes,Q),Yr(T,re,Q),it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let vt=0,Yt=z.length;vt<Yt;vt++){const Ft=z[vt],{object:It,geometry:ln,material:je,group:mn}=Ft;if(je.side===_r&&It.layers.test(Q.layers)){const Ye=je.side;je.side=Yn,je.needsUpdate=!0,Sa(It,re,Q,ln,je,mn),je.side=Ye,je.needsUpdate=!0,We=!0}}We===!0&&(it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue))}V.setRenderTarget(De,Fe,Ve),V.setClearColor(K,me),_t!==void 0&&(Q.viewport=_t),V.toneMapping=rt}function Yr(T,z,re){const Q=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Ue=T.length;Z<Ue;Z++){const He=T[Z],{object:De,geometry:Fe,group:Ve}=He;let rt=He.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),De.layers.test(re.layers)&&Sa(De,z,re,Fe,rt,Ve)}}function Sa(T,z,re,Q,Z,Ue){ie!==null&&Z.isNodeMaterial&&ie.setObject(T,Z),T.onBeforeRender(V,z,re,Q,Z,Ue),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(V,z,re,Q,T,Ue),Z.transparent===!0&&Z.side===_r&&Z.forceSinglePass===!1?(Z.side=Yn,Z.needsUpdate=!0,V.renderBufferDirect(re,z,Q,Z,T,Ue),Z.side=ps,Z.needsUpdate=!0,V.renderBufferDirect(re,z,Q,Z,T,Ue),Z.side=_r):V.renderBufferDirect(re,z,Q,Z,T,Ue),T.onAfterRender(V,z,re,Q,Z,Ue)}function Ma(T){let z=0;for(const re of T)re.texture!==null&&z++;return z}function Kr(T,z,re){z.isScene!==!0&&(z=_n);const Q=Qe.get(T),Z=U.state.lights,Ue=U.state.shadowsArray,He=Z.state.version,De=_e.getParameters(T,Z.state,Ue,z,re,U.state.lightProbeGridArray),Fe=_e.getProgramCacheKey(De);let Ve=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;const rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=P.get(T.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",bt),Ve=new Map,Q.programs=Ve,Q.programVariants=new Map);let _t=Ve.get(Fe);if(_t!==void 0){if(Q.currentProgram===_t&&Q.lightsStateVersion===He)return bo(T,De),_t}else De.uniforms=_e.getUniforms(T),ie!==null&&T.isNodeMaterial&&ie.build(T,re,De),T.onBeforeCompile(De,V),_t=_e.acquireProgram(De,Fe),Ve.set(Fe,_t),Q.uniforms=De.uniforms;const We=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=he.uniform),bo(T,De),Q.needsLights=Es(T),Q.lightsStateVersion=He,Q.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.lightProbe.value=Z.state.probe,We.sunLights.value=Z.state.sun,We.sunLightShadows.value=Z.state.sunShadow,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.sunShadowMatrix.value=Z.state.sunShadowMatrix,We.sunShadowCascade.value=Z.state.sunShadowCascade,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.numLightProbeGrids=Ma(U.state.lightProbeGridArray),Q.currentProgram=_t,Q.uniformsList=null,_t}function gc(T,z,re,Q,Z){const Ue=Qe.get(T),He=Ue.currentProgram.id+","+Q+","+Z;let De=Ue.programVariants.get(He);return De===void 0?(De=Kr(T,z,re),Ue.programVariants.set(He,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=Q,Ue.toneMapping=Z),De}function $t(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=ic.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function bo(T,z){const re=Qe.get(T);re.outputColorSpace=z.outputColorSpace,re.batching=z.batching,re.batchingColor=z.batchingColor,re.instancing=z.instancing,re.instancingColor=z.instancingColor,re.instancingMorph=z.instancingMorph,re.skinning=z.skinning,re.morphTargets=z.morphTargets,re.morphNormals=z.morphNormals,re.morphColors=z.morphColors,re.morphTargetsCount=z.morphTargetsCount,re.numClippingPlanes=z.numClippingPlanes,re.numIntersection=z.numClipIntersection,re.vertexAlphas=z.vertexAlphas,re.vertexTangents=z.vertexTangents,re.toneMapping=z.toneMapping}function Ea(T,z,re,Q,Z){z.isScene!==!0&&(z=_n),it.resetTextureUnits();const Ue=z.fog,He=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,De=J===null?V.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:wt.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ve=P.get(Q.envMap||He,Fe),rt=Q.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,_t=!!re.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),We=!!re.morphAttributes.position,vt=!!re.morphAttributes.normal,Yt=!!re.morphAttributes.color;let Ft=gr;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=V.toneMapping);const It=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ln=It!==void 0?It.length:0,je=Qe.get(Q),mn=U.state.lights;if(an===!0&&(Mn===!0||T!==$)){const Pt=T===$&&Q.id===X;he.setState(Q,T,Pt)}let Ye=!1,Bi=!1;Q.version===je.__version?je.needsLights&&je.lightsStateVersion!==mn.state.version||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==Ve||Q.fog===!0&&je.fog!==Ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==he.numPlanes||je.numIntersection!==he.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==_t||je.morphTargets!==We||je.morphNormals!==vt||je.morphColors!==Yt||je.morphTargetsCount!==ln||je.numLightProbeGrids!==Ma(U.state.lightProbeGridArray)?Ye=!0:(je.outputColorSpace!==De||je.toneMapping!==Ft)&&(Bi=!0):(Ye=!0,je.__version=Q.version);let gn=je.currentProgram;(Ye===!0||Bi===!0)&&(gn=Bi===!0?gc(Q,z,Z,De,Ft):Kr(Q,z,Z),ie&&Q.isNodeMaterial&&ie.onUpdateProgram(Q,gn,je));let yr=!1,bi=!1,zi=!1;const St=gn.getUniforms(),un=je.uniforms;if(Ie.useProgram(gn.program)&&(yr=!0,bi=!0,zi=!0),Q.id!==X&&(X=Q.id,bi=!0),yr||$!==T){Ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(j,"projectionMatrix",T.projectionMatrix),St.setValue(j,"viewMatrix",T.matrixWorldInverse);const zt=St.map.cameraPosition;zt!==void 0&&zt.setValue(j,Zn.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&St.setValue(j,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&St.setValue(j,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,bi=!0,zi=!0)}if(je.needsLights&&(mn.state.sunShadowMap.length>0&&St.setValue(j,"sunShadowMap",mn.state.sunShadowMap,it),mn.state.directionalShadowMap.length>0&&St.setValue(j,"directionalShadowMap",mn.state.directionalShadowMap,it),mn.state.spotShadowMap.length>0&&St.setValue(j,"spotShadowMap",mn.state.spotShadowMap,it),mn.state.pointShadowMap.length>0&&St.setValue(j,"pointShadowMap",mn.state.pointShadowMap,it)),Z.isSkinnedMesh){St.setOptional(j,Z,"bindMatrix"),St.setOptional(j,Z,"bindMatrixInverse");const Pt=Z.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),St.setValue(j,"boneTexture",Pt.boneTexture,it))}Z.isBatchedMesh&&(St.setOptional(j,Z,"batchingTexture"),St.setValue(j,"batchingTexture",Z._matricesTexture,it),St.setOptional(j,Z,"batchingIdTexture"),St.setValue(j,"batchingIdTexture",Z._indirectTexture,it),St.setOptional(j,Z,"batchingColorTexture"),Z._colorsTexture!==null&&St.setValue(j,"batchingColorTexture",Z._colorsTexture,it));const Fn=re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&pe.update(Z,re,gn),(bi||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,St.setValue(j,"receiveShadow",Z.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=mw()),bi){if(St.setValue(j,"toneMappingExposure",V.toneMappingExposure),je.needsLights&&wo(un,zi),Ue&&Q.fog===!0&&Re.refreshFogUniforms(un,Ue),Re.refreshMaterialUniforms(un,Q,ge,Ne,U.state.transmissionRenderTarget[T.id]),je.needsLights&&je.numLightProbeGrids>0){const Pt=L;let zt=0;for(const En of U.state.lightProbeGridArray)En.texture!==null&&(Pt.textures[zt]=En.texture,Pt.min[zt]=En.boundingBox.min,Pt.max[zt]=En.boundingBox.max,Pt.resolution[zt]=En.resolution,zt++);for(const En in Pt)Pt[En].length=zt;un.probesSH.value=Pt.textures,un.probesMin.value=Pt.min,un.probesMax.value=Pt.max,un.probesResolution.value=Pt.resolution}ic.upload(j,$t(je),un,it)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ic.upload(j,$t(je),un,it),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&St.setValue(j,"center",Z.center),St.setValue(j,"modelViewMatrix",Z.modelViewMatrix),St.setValue(j,"normalMatrix",Z.normalMatrix),St.setValue(j,"modelMatrix",Z.matrixWorld),Q.uniformsGroups!==void 0){const Pt=Q.uniformsGroups;for(let zt=0,En=Pt.length;zt<En;zt++){const Sr=Pt[zt];$e.update(Sr,gn),$e.bind(Sr,gn)}}return gn}function wo(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Es(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,z,re){const Q=Qe.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Qe.get(T.texture).__webglTexture=z,Qe.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:re,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const re=Qe.get(T);re.__webglFramebuffer=z,re.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,re=0){J=T,de=z,Y=re;let Q=null,Z=!1,Ue=!1;if(T){const De=Qe.get(T);if(De.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(j.FRAMEBUFFER,De.__webglFramebuffer),D.copy(T.viewport),q.copy(T.scissor),ve=T.scissorTest,Ie.viewport(D),Ie.scissor(q),Ie.setScissorTest(ve),X=-1;return}else if(De.__webglFramebuffer===void 0)it.setupRenderTarget(T);else if(De.__hasExternalTextures)it.rebindTextures(T,Qe.get(T.texture).__webglTexture,Qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const rt=T.depthTexture;if(De.__boundDepthTexture!==rt){if(rt!==null&&Qe.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ue=!0);const Ve=Qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?Q=Ve[z][re]:Q=Ve[z],Z=!0):T.samples>0&&it.useMultisampledRTT(T)===!1?Q=Qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?Q=Ve[re]:Q=Ve,D.copy(T.viewport),q.copy(T.scissor),ve=T.scissorTest}else D.copy(et).multiplyScalar(ge).floor(),q.copy(Ct).multiplyScalar(ge).floor(),ve=Nt;if(re!==0&&(Q=ce),Ie.bindFramebuffer(j.FRAMEBUFFER,Q)&&Ie.drawBuffers(T,Q),Ie.viewport(D),Ie.scissor(q),Ie.setScissorTest(ve),Z){const De=Qe.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,re)}else if(Ue){const De=z;for(let Fe=0;Fe<T.textures.length;Fe++){const Ve=Qe.get(T.textures[Fe]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,re,De)}}else if(T!==null&&re!==0){const De=Qe.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,De.__webglTexture,re)}X=-1};function To(T){const z=Qe.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Ot.textureFormatReadable(T.format),z.__typeReadable=Ot.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,re,Q,Z,Ue,He,De=0){if(!(T&&T.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ie.bindFramebuffer(j.FRAMEBUFFER,Fe);try{const Ve=T.textures[De],rt=Ve.format,_t=Ve.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+De);const We=To(Ve);if(We.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Q&&re>=0&&re<=T.height-Z&&j.readPixels(z,re,Q,Z,we.convert(rt),we.convert(_t),Ue)}finally{const Ve=J!==null?Qe.get(J).__webglFramebuffer:null;Ie.bindFramebuffer(j.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,z,re,Q,Z,Ue,He,De=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(z>=0&&z<=T.width-Q&&re>=0&&re<=T.height-Z){Ie.bindFramebuffer(j.FRAMEBUFFER,Fe);const Ve=T.textures[De],rt=Ve.format,_t=Ve.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+De);const We=To(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,vt),j.bufferData(j.PIXEL_PACK_BUFFER,Ue.byteLength,j.STREAM_READ),j.readPixels(z,re,Q,Z,we.convert(rt),we.convert(_t),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);const Yt=J!==null?Qe.get(J).__webglFramebuffer:null;Ie.bindFramebuffer(j.FRAMEBUFFER,Yt);const Ft=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Iy(j,Ft,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,vt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Ue),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(vt),j.deleteSync(Ft),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,re=0){const Q=Math.pow(2,-re),Z=Math.floor(T.image.width*Q),Ue=Math.floor(T.image.height*Q),He=z!==null?z.x:0,De=z!==null?z.y:0;it.setTexture2D(T,0),j.copyTexSubImage2D(j.TEXTURE_2D,re,0,0,He,De,Z,Ue),Ie.unbindTexture()},this.copyTextureToTexture=function(T,z,re=null,Q=null,Z=0,Ue=0){let He,De,Fe,Ve,rt,_t,We,vt,Yt;const Ft=T.isCompressedTexture?T.mipmaps[Ue]:T.image;if(re!==null)He=re.max.x-re.min.x,De=re.max.y-re.min.y,Fe=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,rt=re.min.y,_t=re.isBox3?re.min.z:0;else{const St=Math.pow(2,-Z);He=Math.floor(Ft.width*St),De=Math.floor(Ft.height*St),T.isDataArrayTexture?Fe=Ft.depth:T.isData3DTexture?Fe=Math.floor(Ft.depth*St):Fe=1,Ve=0,rt=0,_t=0}Q!==null?(We=Q.x,vt=Q.y,Yt=Q.z):(We=0,vt=0,Yt=0);const It=we.convert(z.format),ln=we.convert(z.type);let je;z.isData3DTexture?(it.setTexture3D(z,0),je=j.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(it.setTexture2DArray(z,0),je=j.TEXTURE_2D_ARRAY):(it.setTexture2D(z,0),je=j.TEXTURE_2D),Ie.activeTexture(j.TEXTURE0),Ie.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,z.flipY),Ie.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ie.pixelStorei(j.UNPACK_ALIGNMENT,z.unpackAlignment);const mn=Ie.getParameter(j.UNPACK_ROW_LENGTH),Ye=Ie.getParameter(j.UNPACK_IMAGE_HEIGHT),Bi=Ie.getParameter(j.UNPACK_SKIP_PIXELS),gn=Ie.getParameter(j.UNPACK_SKIP_ROWS),yr=Ie.getParameter(j.UNPACK_SKIP_IMAGES);Ie.pixelStorei(j.UNPACK_ROW_LENGTH,Ft.width),Ie.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ft.height),Ie.pixelStorei(j.UNPACK_SKIP_PIXELS,Ve),Ie.pixelStorei(j.UNPACK_SKIP_ROWS,rt),Ie.pixelStorei(j.UNPACK_SKIP_IMAGES,_t);const bi=T.isDataArrayTexture||T.isData3DTexture,zi=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const St=Qe.get(T),un=Qe.get(z),Fn=Qe.get(St.__renderTarget),Pt=Qe.get(un.__renderTarget);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let zt=0;zt<Fe;zt++)bi&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qe.get(T).__webglTexture,Z,_t+zt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qe.get(z).__webglTexture,Ue,Yt+zt)),j.blitFramebuffer(Ve,rt,Ve+He,rt+De,We,vt,We+He,vt+De,j.DEPTH_BUFFER_BIT,j.NEAREST);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Qe.has(T)){const St=Qe.get(T),un=Qe.get(z);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,G),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,ae);for(let Fn=0;Fn<Fe;Fn++)bi?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,St.__webglTexture,Z,_t+Fn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,St.__webglTexture,Z),zi?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,un.__webglTexture,Ue,Yt+Fn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,un.__webglTexture,Ue),Z!==0?j.blitFramebuffer(Ve,rt,Ve+He,rt+De,We,vt,We+He,vt+De,j.COLOR_BUFFER_BIT,j.NEAREST):zi?j.copyTexSubImage3D(je,Ue,We,vt,Yt+Fn,Ve,rt,He,De):j.copyTexSubImage2D(je,Ue,We,vt,Ve,rt,He,De);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zi?T.isDataTexture||T.isData3DTexture?j.texSubImage3D(je,Ue,We,vt,Yt,He,De,Fe,It,ln,Ft.data):z.isCompressedArrayTexture?j.compressedTexSubImage3D(je,Ue,We,vt,Yt,He,De,Fe,It,Ft.data):j.texSubImage3D(je,Ue,We,vt,Yt,He,De,Fe,It,ln,Ft):T.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Ue,We,vt,He,De,It,ln,Ft.data):T.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Ue,We,vt,Ft.width,Ft.height,It,Ft.data):j.texSubImage2D(j.TEXTURE_2D,Ue,We,vt,He,De,It,ln,Ft);Ie.pixelStorei(j.UNPACK_ROW_LENGTH,mn),Ie.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ye),Ie.pixelStorei(j.UNPACK_SKIP_PIXELS,Bi),Ie.pixelStorei(j.UNPACK_SKIP_ROWS,gn),Ie.pixelStorei(j.UNPACK_SKIP_IMAGES,yr),Ue===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&j.generateMipmap(je),Ie.unbindTexture()},this.initRenderTarget=function(T){Qe.get(T).__webglFramebuffer===void 0&&it.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?it.setTextureCube(T,0):T.isData3DTexture?it.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?it.setTexture2DArray(T,0):it.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){de=0,Y=0,J=null,Ie.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const lo=new oe;function yi(s,e,t,r,o,c){const u=2*Math.PI*o/4,h=Math.max(c-2*o,0),m=Math.PI/4;lo.copy(e),lo[r]=0,lo.normalize();const p=.5*u/(u+h),g=1-lo.angleTo(s)/m;return Math.sign(lo[t])===1?g*p:h/(u+h)+p+p*(1-g)}class If extends ys{constructor(e=1,t=1,r=1,o=2,c=.1){const u=o*2+1;if(c=Math.min(e/2,t/2,r/2,c),super(1,1,1,u,u,u),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:r,segments:o,radius:c},u===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const m=new oe,p=new oe,g=new oe(e,t,r).divideScalar(2).subScalar(c),S=this.attributes.position.array,v=this.attributes.normal.array,M=this.attributes.uv.array,A=S.length/6,R=new oe,y=.5/u;for(let x=0,N=0;x<S.length;x+=3,N+=2)switch(m.fromArray(S,x),p.copy(m),p.x-=Math.sign(p.x)*y,p.y-=Math.sign(p.y)*y,p.z-=Math.sign(p.z)*y,p.normalize(),S[x+0]=g.x*Math.sign(m.x)+p.x*c,S[x+1]=g.y*Math.sign(m.y)+p.y*c,S[x+2]=g.z*Math.sign(m.z)+p.z*c,v[x+0]=p.x,v[x+1]=p.y,v[x+2]=p.z,Math.floor(x/A)){case 0:R.set(1,0,0),M[N+0]=yi(R,p,"z","y",c,r),M[N+1]=1-yi(R,p,"y","z",c,t);break;case 1:R.set(-1,0,0),M[N+0]=1-yi(R,p,"z","y",c,r),M[N+1]=1-yi(R,p,"y","z",c,t);break;case 2:R.set(0,1,0),M[N+0]=1-yi(R,p,"x","z",c,e),M[N+1]=yi(R,p,"z","x",c,r);break;case 3:R.set(0,-1,0),M[N+0]=1-yi(R,p,"x","z",c,e),M[N+1]=1-yi(R,p,"z","x",c,r);break;case 4:R.set(0,0,1),M[N+0]=1-yi(R,p,"x","y",c,e),M[N+1]=1-yi(R,p,"y","x",c,t);break;case 5:R.set(0,0,-1),M[N+0]=yi(R,p,"x","y",c,e),M[N+1]=1-yi(R,p,"y","x",c,t);break}}static fromJSON(e){return new If(e.width,e.height,e.depth,e.segments,e.radius)}}class vw extends Km{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ys;e.deleteAttribute("uv");const t=new _f({side:Yn}),r=new _f,o=new SS(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const c=new Ln(e,t);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const u=new cS(e,r,6),h=new In;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),u.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),u.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),u.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),u.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),u.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),u.setMatrixAt(5,h.matrix),this.add(u);const m=new Ln(e,sa(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new Ln(e,sa(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Ln(e,sa(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const S=new Ln(e,sa(43));S.position.set(-.462,8.89,14.52),S.scale.set(4.38,5.441,.088),this.add(S);const v=new Ln(e,sa(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);const M=new Ln(e,sa(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function sa(s){return new gS({color:0,emissive:16777215,emissiveIntensity:s})}const xw="_hero_21zi8_1",yw="_hero__beam_21zi8_22",Sw="_hero__slash_21zi8_32",Mw="_hero__floor_21zi8_43",Ew="_hero__inner_21zi8_50",bw="_hero__content_21zi8_86",ww="_hero__title_21zi8_96",Tw="_hero__subtitle_21zi8_119",Aw="_hero__actions_21zi8_134",Rw="_hero__primary-btn_21zi8_147",Cw="_hero__secondary-btn_21zi8_184",Nw="_hero__check-icon_21zi8_210",Pw="_hero__visual_21zi8_213",Lw="_hero__cube-canvas_21zi8_233",Dw="_hero__cube-glow_21zi8_249",Iw="_hero__cube-scene_21zi8_258",Uw="_heroFloat_21zi8_1",Fw="_hero__cube_21zi8_233",kw="_hero__cube--spinning_21zi8_276",Ow="_cubeAutoSpin_21zi8_1",Bw="_hero__cube-face_21zi8_279",zw="_hero__cube-face--front_21zi8_293",Hw="_hero__cube-face--back_21zi8_301",Gw="_hero__cube-face--right_21zi8_309",Vw="_hero__cube-face--left_21zi8_317",Ww="_hero__cube-face--top_21zi8_325",jw="_hero__cube-face--bottom_21zi8_333",Xw="_hero__cube-tile_21zi8_341",qw="_hero__cube-tile--highlight_21zi8_347",$w="_hero__cube-shadow_21zi8_351",rn={hero:xw,hero__beam:yw,hero__slash:Sw,hero__floor:Mw,hero__inner:Ew,hero__content:bw,hero__title:ww,hero__subtitle:Tw,hero__actions:Aw,"hero__primary-btn":"_hero__primary-btn_21zi8_147",hero__primaryBtn:Rw,"hero__secondary-btn":"_hero__secondary-btn_21zi8_184",hero__secondaryBtn:Cw,"hero__check-icon":"_hero__check-icon_21zi8_210",hero__checkIcon:Nw,hero__visual:Pw,"hero__cube-canvas":"_hero__cube-canvas_21zi8_233",hero__cubeCanvas:Lw,"hero__cube-glow":"_hero__cube-glow_21zi8_249",hero__cubeGlow:Dw,"hero__cube-scene":"_hero__cube-scene_21zi8_258",hero__cubeScene:Iw,heroFloat:Uw,hero__cube:Fw,"hero__cube--spinning":"_hero__cube--spinning_21zi8_276",hero__cubeSpinning:kw,cubeAutoSpin:Ow,"hero__cube-face":"_hero__cube-face_21zi8_279",hero__cubeFace:Bw,"hero__cube-face--front":"_hero__cube-face--front_21zi8_293",hero__cubeFaceFront:zw,"hero__cube-face--back":"_hero__cube-face--back_21zi8_301",hero__cubeFaceBack:Hw,"hero__cube-face--right":"_hero__cube-face--right_21zi8_309",hero__cubeFaceRight:Gw,"hero__cube-face--left":"_hero__cube-face--left_21zi8_317",hero__cubeFaceLeft:Vw,"hero__cube-face--top":"_hero__cube-face--top_21zi8_325",hero__cubeFaceTop:Ww,"hero__cube-face--bottom":"_hero__cube-face--bottom_21zi8_333",hero__cubeFaceBottom:jw,"hero__cube-tile":"_hero__cube-tile_21zi8_341",hero__cubeTile:Xw,"hero__cube-tile--highlight":"_hero__cube-tile--highlight_21zi8_347",hero__cubeTileHighlight:qw,"hero__cube-shadow":"_hero__cube-shadow_21zi8_351",hero__cubeShadow:$w},Yi=.98,Yw=["front","back","right","left","top","bottom"],Kw=Array.from({length:9},(s,e)=>e);function Zw(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function Jw(s){s.position.set(Math.round(s.position.x/Yi)*Yi,Math.round(s.position.y/Yi)*Yi,Math.round(s.position.z/Yi)*Yi);const e=new er().setFromQuaternion(s.quaternion,"XYZ"),t=Math.PI/2;e.set(Math.round(e.x/t)*t,Math.round(e.y/t)*t,Math.round(e.z/t)*t),s.quaternion.setFromEuler(e),s.updateMatrix()}function Qw(){const s=Dt.useRef(null),[e,t]=Dt.useState(!1);return Dt.useEffect(()=>{const r=s.current;if(!r)return;let o,c,u,h,m,p=0;try{o=new gw({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{t(!0);return}const g=r.clientWidth||440,S=r.clientHeight||440;o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(g,S),o.toneMapping=Mf,o.toneMappingExposure=1.05,r.appendChild(o.domElement);const v=new Km,M=new Mi(34,g/S,.1,100);M.position.set(0,.25,8.6),M.lookAt(0,0,0),c=new vo(o),u=c.fromScene(new vw,.04),v.environment=u.texture;const A=new wd(16777215,1.35);A.position.set(5,7,6),v.add(A);const R=new wd(13358561,1.1);R.position.set(-6,3,-5),v.add(R);const y=new wd(9741240,.45);y.position.set(0,-6,4),v.add(y);const x=new hs;x.rotation.set(.42,.68,-.1),v.add(x);const N=new hs;x.add(N);const k=new hs;N.add(k),h=new If(.92,.92,.92,4,.12),m=new mS({color:328967,metalness:.92,roughness:.22,clearcoat:.85,clearcoatRoughness:.14,envMapIntensity:.55});const L=[];for(let q=-1;q<=1;q+=1)for(let ve=-1;ve<=1;ve+=1)for(let K=-1;K<=1;K+=1){const me=new Ln(h,m);me.position.set(q*Yi,ve*Yi,K*Yi),N.add(me),L.push(me)}const O=["x","y","z"],U=[-1,0,1];let E="",C=null,ne=.6;const V=()=>{const q=O.filter(Ne=>Ne!==E),ve=q[Math.floor(Math.random()*q.length)];E=ve;const K=U[Math.floor(Math.random()*U.length)],me=Math.random()>.5?1:-1,ye=L.filter(Ne=>Math.round(Ne.position[ve]/Yi)===K);k.rotation.set(0,0,0),k.updateMatrixWorld(),ye.forEach(Ne=>k.attach(Ne)),C={axis:ve,targetAngle:me*(Math.PI/2),elapsed:0,duration:.65,selected:ye}},B={isDragging:!1,lastX:0,lastY:0,hoverX:0,hoverY:0,dragVelX:0,dragVelY:0,dragOffsetX:0,dragOffsetY:0},ie=q=>{B.isDragging=!0,B.lastX=q.clientX,B.lastY=q.clientY},ce=q=>{const ve=r.getBoundingClientRect();if(B.hoverX=((q.clientX-ve.left)/ve.width-.5)*.35,B.hoverY=((q.clientY-ve.top)/ve.height-.5)*.25,B.isDragging){const K=q.clientX-B.lastX,me=q.clientY-B.lastY;B.dragVelY=K*.008,B.dragVelX=me*.008,B.dragOffsetY+=B.dragVelY,B.dragOffsetX+=B.dragVelX,B.lastX=q.clientX,B.lastY=q.clientY}},G=()=>{B.isDragging=!1},ae=()=>{B.isDragging=!1,B.hoverX=0,B.hoverY=0},de=o.domElement;de.addEventListener("pointerdown",ie),window.addEventListener("pointermove",ce),window.addEventListener("pointerup",G),r.addEventListener("pointerleave",ae);const Y=new ResizeObserver(q=>{for(const ve of q){const K=Math.max(ve.contentRect.width,1),me=Math.max(ve.contentRect.height,1);M.aspect=K/me,M.updateProjectionMatrix(),o.setSize(K,me)}});Y.observe(r);let J=performance.now(),X=0,$=.68;const D=q=>{p=requestAnimationFrame(D);const ve=Math.min((q-J)/1e3,.05);J=q,X+=ve,B.isDragging||(B.dragOffsetX+=B.dragVelX,B.dragOffsetY+=B.dragVelY,B.dragVelX*=.92,B.dragVelY*=.92),$+=ve*.34;const K=.42+Math.sin(X*.55)*.16+B.dragOffsetX+B.hoverY,me=$+B.dragOffsetY+B.hoverX;if(x.rotation.x+=(K-x.rotation.x)*.1,x.rotation.y+=(me-x.rotation.y)*.1,x.position.y=Math.sin(X*.9)*.12,!C&&X>=ne&&V(),C){C.elapsed+=ve;const ye=Math.min(C.elapsed/C.duration,1),Ne=Zw(ye);k.rotation[C.axis]=C.targetAngle*Ne,ye>=1&&(k.updateMatrixWorld(),C.selected.forEach(ge=>{N.attach(ge),Jw(ge)}),k.rotation.set(0,0,0),C=null,ne=X+1.45)}o.render(v,M)};return p=requestAnimationFrame(D),()=>{cancelAnimationFrame(p),Y.disconnect(),de.removeEventListener("pointerdown",ie),window.removeEventListener("pointermove",ce),window.removeEventListener("pointerup",G),r.removeEventListener("pointerleave",ae),h.dispose(),m.dispose(),u.dispose(),c.dispose(),o.dispose(),de.parentNode===r&&r.removeChild(de)}},[]),e?f.jsx("div",{className:rn["hero__cube-scene"],children:f.jsx("div",{className:`${rn.hero__cube} ${rn["hero__cube--spinning"]}`,children:Yw.map(r=>f.jsx("div",{className:`${rn["hero__cube-face"]} ${rn[`hero__cube-face--${r}`]}`,children:Kw.map(o=>f.jsx("span",{className:`${rn["hero__cube-tile"]} ${o===4?rn["hero__cube-tile--highlight"]:""}`},o))},r))})}):f.jsx("div",{ref:s,className:rn["hero__cube-canvas"]})}function eT({onOpenAuth:s}){const[e,t]=Dt.useState(!1),r=async()=>{try{await navigator.clipboard.writeText(Px)}catch{}t(!0),setTimeout(()=>t(!1),2e3)};return f.jsxs("section",{id:"top",className:rn.hero,children:[f.jsx("div",{className:rn.hero__beam,"aria-hidden":"true"}),f.jsx("div",{className:rn.hero__slash,"aria-hidden":"true"}),f.jsx("div",{className:rn.hero__floor,"aria-hidden":"true"}),f.jsxs("div",{className:rn.hero__inner,children:[f.jsxs("div",{className:rn.hero__content,children:[f.jsxs("h1",{className:rn.hero__title,children:["Email for",f.jsx("br",{}),"developers"]}),f.jsxs("p",{className:rn.hero__subtitle,children:["The best way to reach humans instead of spam folders."," ",f.jsx("br",{}),"Deliver transactional and marketing emails at scale."]}),f.jsxs("div",{className:rn.hero__actions,children:[f.jsx("button",{type:"button",className:rn["hero__primary-btn"],onClick:()=>s("signup"),children:f.jsx("span",{children:"Get started"})}),f.jsx("button",{type:"button",className:rn["hero__secondary-btn"],onClick:r,children:e?f.jsxs(f.Fragment,{children:[f.jsx(_a,{size:15,className:rn["hero__check-icon"]}),f.jsx("span",{children:"Copied prompt"})]}):f.jsxs(f.Fragment,{children:[f.jsx(xf,{size:15}),f.jsx("span",{children:"Copy agent prompt"})]})})]})]}),f.jsxs("div",{className:rn.hero__visual,"aria-hidden":"true",children:[f.jsx("div",{className:rn["hero__cube-glow"]}),f.jsx(Qw,{}),f.jsx("div",{className:rn["hero__cube-shadow"]})]})]})]})}const nn={"logo-cloud":"_logo-cloud_16kgq_1","logo-cloud__arch":"_logo-cloud__arch_16kgq_12","logo-cloud__inner":"_logo-cloud__inner_16kgq_33","logo-cloud__intro":"_logo-cloud__intro_16kgq_53","logo-cloud__grid":"_logo-cloud__grid_16kgq_59","logo-cloud__item":"_logo-cloud__item_16kgq_78","logo-cloud__wordmark":"_logo-cloud__wordmark_16kgq_95","logo-cloud__caps":"_logo-cloud__caps_16kgq_105","logo-cloud__caps-wide":"_logo-cloud__caps-wide_16kgq_110","logo-cloud__wordmark-bold":"_logo-cloud__wordmark-bold_16kgq_116","logo-cloud__cta":"_logo-cloud__cta_16kgq_122"};function tT({companyKey:s,name:e}){switch(s){case"warner":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsx("svg",{width:"22",height:"20",viewBox:"0 0 28 24",fill:"currentColor","aria-hidden":"true",children:f.jsx("path",{d:"M14 2C8 2 4 5.2 4 10.5C4 16.5 9.5 20.5 14 22C18.5 20.5 24 16.5 24 10.5C24 5.2 20 2 14 2ZM14 4.2C18.4 4.2 21.6 6.6 21.6 10.5C21.6 15.1 17.5 18.4 14 19.7C10.5 18.4 6.4 15.1 6.4 10.5C6.4 6.6 9.6 4.2 14 4.2ZM8.5 8.5L10.3 15.5H12.1L13.4 11L14.7 15.5H16.5L18.3 8.5H16.6L15.6 12.9L14.3 8.5H12.5L11.2 12.9L10.2 8.5H8.5Z"})}),f.jsx("span",{className:nn["logo-cloud__caps"],children:"WARNER BROS."})]});case"max":return f.jsx("span",{className:nn["logo-cloud__wordmark-bold"],children:"max"});case"raycast":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsx("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:f.jsx("path",{d:"M5.2 13.8L3 11.6L11.6 3L13.8 5.2L5.2 13.8ZM8.9 17.5L6.7 15.3L15.3 6.7L17.5 8.9L8.9 17.5ZM12.8 21L10.6 18.8L18.8 10.6L21 12.8L12.8 21Z"})}),f.jsx("span",{children:"Raycast"})]});case"mistral":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"20",height:"16",viewBox:"0 0 24 18",fill:"currentColor","aria-hidden":"true",children:[f.jsx("rect",{x:"2",y:"2",width:"4",height:"4"}),f.jsx("rect",{x:"18",y:"2",width:"4",height:"4"}),f.jsx("rect",{x:"2",y:"6",width:"8",height:"4"}),f.jsx("rect",{x:"14",y:"6",width:"8",height:"4"}),f.jsx("rect",{x:"2",y:"10",width:"20",height:"4"}),f.jsx("rect",{x:"2",y:"14",width:"4",height:"3"}),f.jsx("rect",{x:"10",y:"14",width:"4",height:"3"}),f.jsx("rect",{x:"18",y:"14",width:"4",height:"3"})]}),f.jsx("span",{className:nn["logo-cloud__caps"],children:"MISTRAL AI_"})]});case"replit":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"16",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:[f.jsx("rect",{x:"4",y:"3",width:"8",height:"6",rx:"1.5"}),f.jsx("rect",{x:"12",y:"9",width:"8",height:"6",rx:"1.5"}),f.jsx("rect",{x:"4",y:"15",width:"8",height:"6",rx:"1.5"})]}),f.jsx("span",{children:"replit"})]});case"anghami":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.1","aria-hidden":"true",children:[f.jsx("circle",{cx:"12",cy:"12",r:"9"}),f.jsx("circle",{cx:"12",cy:"12",r:"5"}),f.jsx("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor"})]}),f.jsx("span",{children:"anghami"})]});case"gumroad":return f.jsx("span",{className:nn["logo-cloud__caps-wide"],children:"GUMROAD"});case"decathlon":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:f.jsx("path",{d:"M3 16C3 10.5 7.5 6 13 6H21V18H13C7.5 18 3 16 3 16Z",fillOpacity:"0.88"})}),f.jsx("span",{className:nn["logo-cloud__caps"],children:"DECATHLON"})]});case"supabase":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:f.jsx("path",{d:"M13.5 3L5 14h7l-1.5 7L19 10h-7l1.5-7z"})}),f.jsx("span",{children:"supabase"})]});case"leap":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.3","aria-hidden":"true",children:[f.jsx("rect",{x:"4",y:"4",width:"10",height:"10",rx:"2"}),f.jsx("rect",{x:"10",y:"10",width:"10",height:"10",rx:"2"})]}),f.jsx("span",{children:"Leap"})]});case"payload":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:[f.jsx("polygon",{points:"12,2 21,7 21,17 12,22 3,17 3,7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),f.jsx("polygon",{points:"12,7 16,9.5 16,14.5 12,17 8,14.5 8,9.5"})]}),f.jsx("span",{children:"Payload"})]});case"paper":return f.jsxs("span",{className:nn["logo-cloud__wordmark"],children:[f.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:[f.jsx("rect",{x:"3",y:"4",width:"18",height:"16",rx:"3",fill:"none",stroke:"currentColor",strokeWidth:"2.1"}),f.jsx("rect",{x:"7",y:"8",width:"5",height:"5",rx:"1"})]}),f.jsx("span",{children:"Paper"})]});default:return f.jsx("span",{className:nn["logo-cloud__wordmark"],children:e})}}function nT(){return f.jsxs("section",{className:nn["logo-cloud"],children:[f.jsx("div",{className:nn["logo-cloud__arch"],"aria-hidden":"true"}),f.jsxs("div",{className:nn["logo-cloud__inner"],children:[f.jsxs("p",{className:nn["logo-cloud__intro"],children:["Companies of all sizes trust Resend",f.jsx("br",{}),"to deliver their most important emails."]}),f.jsx("div",{className:nn["logo-cloud__grid"],children:Lx.map(s=>f.jsx("div",{className:nn["logo-cloud__item"],children:f.jsx(tT,{companyKey:s.key,name:s.name})},s.key))}),f.jsxs("a",{href:"#deliverability",className:nn["logo-cloud__cta"],children:[f.jsx("span",{children:"Explore Enterprise"}),f.jsx(Ei,{size:14})]})]})]})}const Zl=/(\/\/.*$|#.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9.]*|\b(?:import|from|const|let|var|export|default|async|await|return|function|if|else|new|package|func|def|using|require|public|class|static|void|throws|curl)\b|\b\d+(?:\.\d+)?\b)/g,iT=new Set(["import","from","const","let","var","export","default","async","await","return","function","if","else","new","package","func","def","using","require","public","class","static","void","throws","curl"]);function xg(s){if(!s)return" ";const e=[];let t=0;Zl.lastIndex=0;let r=Zl.exec(s);for(;r!==null;){r.index>t&&e.push(s.slice(t,r.index));const o=r[0];let c="#e4e4e7";o.startsWith("//")||o.startsWith("#")?c="#6b7280":o.startsWith("'")||o.startsWith('"')||o.startsWith("`")?c="#34d399":o.startsWith("<")?c="#38bdf8":iT.has(o)?c="#c084fc":/^\d/.test(o)&&(c="#fbbf24"),e.push(f.jsx("span",{style:{color:c},children:o},`${r.index}-${o}`)),t=Zl.lastIndex,r=Zl.exec(s)}return t<s.length&&e.push(s.slice(t)),e.length>0?e:s}const rT="_integrate_dvnkx_1",sT="_integrate__inner_dvnkx_11",aT="_integrate__title_dvnkx_55",oT="_integrate__subtitle_dvnkx_73",lT="_integrate__frameworks_dvnkx_169",cT="_integrate__pre_dvnkx_226",Ht={integrate:rT,integrate__inner:sT,"integrate__icon-tile":"_integrate__icon-tile_dvnkx_31","integrate__icon-frame":"_integrate__icon-frame_dvnkx_43",integrate__title:aT,"integrate__title-accent":"_integrate__title-accent_dvnkx_67",integrate__subtitle:oT,"integrate__sdk-rail":"_integrate__sdk-rail_dvnkx_80","integrate__sdk-tab":"_integrate__sdk-tab_dvnkx_109","integrate__sdk-tab--active":"_integrate__sdk-tab--active_dvnkx_126","integrate__sdk-badge":"_integrate__sdk-badge_dvnkx_129","integrate__sdk-label":"_integrate__sdk-label_dvnkx_143","integrate__code-window":"_integrate__code-window_dvnkx_148","integrate__code-header":"_integrate__code-header_dvnkx_160",integrate__frameworks:lT,"integrate__framework-tab":"_integrate__framework-tab_dvnkx_180","integrate__framework-tab--active":"_integrate__framework-tab--active_dvnkx_195","integrate__copy-btn":"_integrate__copy-btn_dvnkx_204","integrate__code-body":"_integrate__code-body_dvnkx_222",integrate__pre:cT,"integrate__code-line":"_integrate__code-line_dvnkx_232","integrate__line-num":"_integrate__line-num_dvnkx_237","integrate__line-text":"_integrate__line-text_dvnkx_243","integrate__code-footer":"_integrate__code-footer_dvnkx_246","integrate__footer-link":"_integrate__footer-link_dvnkx_255"};function uT(){var p;const[s,e]=Dt.useState("nodejs"),[t,r]=Dt.useState("Node.js"),[o,c]=Dt.useState(!1),u=s==="nodejs"?p_.nodejs[t]:p_[s],h=u.split(`
`),m=async()=>{try{await navigator.clipboard.writeText(u)}catch{}c(!0),setTimeout(()=>c(!1),1800)};return f.jsx("section",{id:"integrate",className:Ht.integrate,children:f.jsxs("div",{className:Ht.integrate__inner,children:[f.jsx("div",{className:Ht["integrate__icon-tile"],"aria-hidden":"true",children:f.jsx("div",{className:Ht["integrate__icon-frame"],children:f.jsx(fc,{size:34,strokeWidth:1.6})})}),f.jsxs("h2",{className:Ht.integrate__title,children:["Integrate"," ",f.jsx("span",{className:Ht["integrate__title-accent"],children:"this morning"})]}),f.jsx("p",{className:Ht.integrate__subtitle,children:"A simple, elegant interface so you can start sending emails in minutes. It fits right into your code with SDKs for your favorite programming languages."}),f.jsx("div",{className:Ht["integrate__sdk-rail"],role:"tablist","aria-label":"SDK Languages",children:h_.map(g=>{const S=s===g.id;return f.jsxs("button",{type:"button",role:"tab","aria-selected":S,onClick:()=>e(g.id),className:`${Ht["integrate__sdk-tab"]} ${S?Ht["integrate__sdk-tab--active"]:""}`,children:[f.jsx("span",{className:Ht["integrate__sdk-badge"],style:S?{borderColor:`${g.accent}88`,color:g.accent,boxShadow:`0 0 22px -6px ${g.accent}`}:void 0,children:g.badge}),f.jsx("span",{className:Ht["integrate__sdk-label"],children:g.label})]},g.id)})}),f.jsxs("div",{className:Ht["integrate__code-window"],children:[f.jsxs("div",{className:Ht["integrate__code-header"],children:[f.jsx("div",{className:Ht.integrate__frameworks,children:s==="nodejs"?Dx.map(g=>f.jsx("button",{type:"button",onClick:()=>r(g),className:`${Ht["integrate__framework-tab"]} ${t===g?Ht["integrate__framework-tab--active"]:""}`,children:g},g)):f.jsxs("span",{className:Ht["integrate__framework-tab--active"],children:[(p=h_.find(g=>g.id===s))==null?void 0:p.label," SDK"]})}),f.jsxs("button",{type:"button",className:Ht["integrate__copy-btn"],onClick:m,"aria-label":"Copy code snippet",children:[o?f.jsx(_a,{size:14}):f.jsx(xf,{size:14}),f.jsx("span",{children:o?"Copied":"Copy"})]})]}),f.jsx("div",{className:Ht["integrate__code-body"],children:f.jsx("pre",{className:Ht.integrate__pre,children:f.jsx("code",{children:h.map((g,S)=>f.jsxs("span",{className:Ht["integrate__code-line"],children:[f.jsx("span",{className:Ht["integrate__line-num"],children:S+1}),f.jsx("span",{className:Ht["integrate__line-text"],children:xg(g)})]},S))})})}),f.jsxs("div",{className:Ht["integrate__code-footer"],children:[f.jsxs("a",{href:"https://github.com/resend",target:"_blank",rel:"noreferrer",className:Ht["integrate__footer-link"],children:[f.jsx(Mm,{size:14}),f.jsx("span",{children:"View on GitHub"})]}),f.jsxs("button",{type:"button",onClick:m,className:Ht["integrate__footer-link"],children:[f.jsx(Pv,{size:14}),f.jsx("span",{children:"Download ZIP"})]})]})]})]})})}const dT="_dx_1msfp_1",fT="_dx__inner_1msfp_11",hT="_dx__header_1msfp_25",pT="_dx__title_1msfp_36",_T="_dx__subtitle_1msfp_48",mT="_dx__grid_1msfp_57",gT="_dx__card_1msfp_67",vT="_dx__preview_1msfp_78",xT="_dx__pill-bar_1msfp_92",yT="_dx__select_1msfp_104",ST="_dx__send-btn_1msfp_120",MT="_dx__logs_1msfp_141",ET="_dx__log-row_1msfp_148",bT="_dx__log-code_1msfp_155",wT="_dx__webhook-bar_1msfp_159",TT="_dx__webhook-heading_1msfp_166",AT="_dx__sim-btn_1msfp_171",RT="_dx__timeline_1msfp_188",CT="_dx__timeline-row_1msfp_197",NT="_dx__timeline-rail_1msfp_202",PT="_dx__node_1msfp_209",LT="_dx__node--emerald_1msfp_220",DT="_dx__node--crimson_1msfp_223",IT="_dx__node--amber_1msfp_226",UT="_dx__node--sky_1msfp_229",FT="_dx__node--violet_1msfp_232",kT="_dx__connector_1msfp_235",OT="_dx__event-card_1msfp_241",BT="_dx__event-top_1msfp_249",zT="_dx__event-time_1msfp_254",HT="_dx__event-line_1msfp_262",GT="_dx__chip_1msfp_270",VT="_dx__pill_1msfp_92",WT="_dx__pill--emerald_1msfp_288",jT="_dx__pill--crimson_1msfp_292",XT="_dx__pill--amber_1msfp_296",qT="_dx__pill--sky_1msfp_300",$T="_dx__pill--violet_1msfp_304",YT="_dx__card-body_1msfp_308",KT="_dx__card-title_1msfp_317",ZT="_dx__card-desc_1msfp_323",JT="_dx__card-link_1msfp_329",lt={dx:dT,dx__inner:fT,dx__header:hT,dx__title:pT,dx__subtitle:_T,dx__grid:mT,dx__card:gT,dx__preview:vT,"dx__pill-bar":"_dx__pill-bar_1msfp_92",dx__pillBar:xT,dx__select:yT,"dx__send-btn":"_dx__send-btn_1msfp_120",dx__sendBtn:ST,dx__logs:MT,"dx__log-row":"_dx__log-row_1msfp_148",dx__logRow:ET,"dx__log-code":"_dx__log-code_1msfp_155",dx__logCode:bT,"dx__webhook-bar":"_dx__webhook-bar_1msfp_159",dx__webhookBar:wT,"dx__webhook-heading":"_dx__webhook-heading_1msfp_166",dx__webhookHeading:TT,"dx__sim-btn":"_dx__sim-btn_1msfp_171",dx__simBtn:AT,dx__timeline:RT,"dx__timeline-row":"_dx__timeline-row_1msfp_197",dx__timelineRow:CT,"dx__timeline-rail":"_dx__timeline-rail_1msfp_202",dx__timelineRail:NT,dx__node:PT,"dx__node--emerald":"_dx__node--emerald_1msfp_220",dx__nodeEmerald:LT,"dx__node--crimson":"_dx__node--crimson_1msfp_223",dx__nodeCrimson:DT,"dx__node--amber":"_dx__node--amber_1msfp_226",dx__nodeAmber:IT,"dx__node--sky":"_dx__node--sky_1msfp_229",dx__nodeSky:UT,"dx__node--violet":"_dx__node--violet_1msfp_232",dx__nodeViolet:FT,dx__connector:kT,"dx__event-card":"_dx__event-card_1msfp_241",dx__eventCard:OT,"dx__event-top":"_dx__event-top_1msfp_249",dx__eventTop:BT,"dx__event-time":"_dx__event-time_1msfp_254",dx__eventTime:zT,"dx__event-line":"_dx__event-line_1msfp_262",dx__eventLine:HT,dx__chip:GT,dx__pill:VT,"dx__pill--emerald":"_dx__pill--emerald_1msfp_288",dx__pillEmerald:WT,"dx__pill--crimson":"_dx__pill--crimson_1msfp_292",dx__pillCrimson:jT,"dx__pill--amber":"_dx__pill--amber_1msfp_296",dx__pillAmber:XT,"dx__pill--sky":"_dx__pill--sky_1msfp_300",dx__pillSky:qT,"dx__pill--violet":"_dx__pill--violet_1msfp_304",dx__pillViolet:$T,"dx__card-body":"_dx__card-body_1msfp_308",dx__cardBody:YT,"dx__card-title":"_dx__card-title_1msfp_317",dx__cardTitle:KT,"dx__card-desc":"_dx__card-desc_1msfp_323",dx__cardDesc:ZT,"dx__card-link":"_dx__card-link_1msfp_329",dx__cardLink:JT};function QT({variant:s}){switch(s){case"emerald":return f.jsx(rc,{size:15});case"crimson":case"amber":return f.jsx(Mx,{size:15});case"sky":return f.jsx(Dv,{size:15});case"violet":return f.jsx(nx,{size:15});default:return f.jsx(rc,{size:15})}}function eA(){const[s,e]=Dt.useState("delivered"),[t,r]=Dt.useState(Ix),[o,c]=Dt.useState(Ux),u=Zu.find(p=>p.id===s)||Zu[0],h=()=>{const p=new Date,g=String(p.getHours()).padStart(2,"0"),S=String(p.getMinutes()).padStart(2,"0"),v=String(p.getSeconds()).padStart(2,"0"),M=Math.random().toString(16).slice(2,10);r(A=>[{id:`re_${M}_${g}${S}_4d7a`,status:u.status,variant:u.variant,code:u.code,to:u.address,time:`${g}:${S}:${v}`},...A.slice(0,4)])},m=()=>{const p=[{event:"Delivered",variant:"emerald",to:"olivia@gmail.com",subject:"Hello world",client:"Gmail",os:"macOS"},{event:"Opened",variant:"sky",to:"nina@stripe.com",subject:"Monthly usage summary",client:"Spark",os:"macOS"},{event:"Clicked",variant:"violet",to:"dev@raycast.com",subject:"New API key created",client:"Outlook",os:"Windows"}],g=p[Math.floor(Math.random()*p.length)],S=new Date,v=String(S.getHours()).padStart(2,"0"),M=String(S.getMinutes()).padStart(2,"0"),A=String(S.getSeconds()).padStart(2,"0");c(R=>[{id:Date.now(),time:`Dec 18 ${v}:${M}:${A}`,...g},...R.slice(0,3)])};return f.jsx("section",{id:"dx",className:lt.dx,children:f.jsxs("div",{className:lt.dx__inner,children:[f.jsxs("div",{className:lt.dx__header,children:[f.jsxs("h2",{className:lt.dx__title,children:["First-class",f.jsx("br",{}),"developer experience"]}),f.jsxs("p",{className:lt.dx__subtitle,children:["We are a team of engineers who love building tools for other engineers. Our goal is to create the email platform we've always wished we had — one that ",f.jsx("em",{children:"just works."})]})]}),f.jsxs("div",{className:lt.dx__grid,children:[f.jsxs("article",{className:lt.dx__card,children:[f.jsxs("div",{className:lt.dx__preview,children:[f.jsxs("div",{className:lt["dx__pill-bar"],children:[f.jsx("span",{className:`${lt.dx__pill} ${lt[`dx__pill--${u.variant}`]}`,children:u.status}),f.jsx("select",{"aria-label":"Select test mode",value:s,onChange:p=>e(p.target.value),className:lt.dx__select,children:Zu.map(p=>f.jsx("option",{value:p.id,children:p.address},p.id))}),f.jsxs("button",{type:"button",onClick:h,className:lt["dx__send-btn"],children:[f.jsx(Uv,{size:13}),f.jsx("span",{children:"Send"})]})]}),f.jsx("div",{className:lt.dx__logs,children:t.map(p=>f.jsx("div",{className:lt["dx__log-row"],children:f.jsxs("span",{className:lt["dx__log-code"],children:[p.code,': { "id": "',p.id,'" }']})},p.id))})]}),f.jsxs("div",{className:lt["dx__card-body"],children:[f.jsx("h3",{className:lt["dx__card-title"],children:"Test mode"}),f.jsx("p",{className:lt["dx__card-desc"],children:"Simulate events and experiment with our API without the risk of accidentally sending real emails to real people."}),f.jsxs("a",{href:"#integrate",className:lt["dx__card-link"],children:[f.jsx("span",{children:"Learn more"}),f.jsx(Ei,{size:14})]})]})]}),f.jsxs("article",{className:lt.dx__card,children:[f.jsxs("div",{className:lt.dx__preview,children:[f.jsxs("div",{className:lt["dx__webhook-bar"],children:[f.jsx("span",{className:lt["dx__webhook-heading"],children:"Event timeline"}),f.jsxs("button",{type:"button",className:lt["dx__sim-btn"],onClick:m,children:[f.jsx(wm,{size:12}),f.jsx("span",{children:"Simulate event"})]})]}),f.jsx("div",{className:lt.dx__timeline,children:o.map(p=>f.jsxs("div",{className:lt["dx__timeline-row"],children:[f.jsxs("div",{className:lt["dx__timeline-rail"],children:[f.jsx("span",{className:`${lt.dx__node} ${lt[`dx__node--${p.variant}`]}`,children:f.jsx(QT,{variant:p.variant})}),f.jsx("span",{className:lt.dx__connector})]}),f.jsxs("div",{className:lt["dx__event-card"],children:[f.jsxs("div",{className:lt["dx__event-top"],children:[f.jsx("span",{className:`${lt.dx__pill} ${lt[`dx__pill--${p.variant}`]}`,children:p.event}),f.jsxs("span",{className:lt["dx__event-time"],children:[f.jsx(Rv,{size:12}),f.jsx("span",{children:p.time})]})]}),f.jsxs("div",{className:lt["dx__event-line"],children:[f.jsx("span",{children:"to"}),f.jsx("span",{className:lt.dx__chip,children:p.to}),f.jsx("span",{children:"with subject"}),f.jsx("span",{className:lt.dx__chip,children:p.subject})]}),f.jsxs("div",{className:lt["dx__event-line"],children:[f.jsx("span",{children:"on agent"}),f.jsx("span",{className:lt.dx__chip,children:p.client}),f.jsx("span",{children:"running on"}),f.jsx("span",{className:lt.dx__chip,children:p.os})]})]})]},p.id))})]}),f.jsxs("div",{className:lt["dx__card-body"],children:[f.jsx("h3",{className:lt["dx__card-title"],children:"Modular webhooks"}),f.jsx("p",{className:lt["dx__card-desc"],children:"Receive real-time notifications directly to your server. Every time an email is delivered, opened, bounces, or a link is clicked."}),f.jsxs("a",{href:"#dashboard",className:lt["dx__card-link"],children:[f.jsx("span",{children:"Learn more"}),f.jsx(Ei,{size:14})]})]})]})]})]})})}const tA="_mcp_17a7y_1",nA="_mcp__inner_17a7y_11",iA="_mcp__title_17a7y_31",rA="_mcp__subtitle_17a7y_43",sA="_mcp__ctas_17a7y_50",aA="_mcp__primary-btn_17a7y_64",oA="_mcp__endpoint-pill_17a7y_96",lA="_mcp__endpoint-text_17a7y_121",cA="_mcp__copy-done_17a7y_124",uA="_mcp__windows_17a7y_127",dA="_mcp__window_17a7y_127",fA="_mcp__window-bar_17a7y_151",hA="_mcp__window-left_17a7y_159",pA="_mcp__window-dots_17a7y_164",_A="_mcp__window-title_17a7y_176",mA="_mcp__window-heading_17a7y_184",gA="_mcp__toggle_17a7y_189",vA="_mcp__toggle-btn_17a7y_196",xA="_mcp__toggle-btn--active_17a7y_207",yA="_mcp__terminal_17a7y_211",SA="_mcp__prompt-line_17a7y_218",MA="_mcp__prompt-carrot_17a7y_226",EA="_mcp__tool-call_17a7y_229",bA="_mcp__tool-header_17a7y_235",wA="_mcp__tool-status_17a7y_245",TA="_mcp__tool-json_17a7y_249",AA="_mcp__agent-reply_17a7y_257",RA="_mcp__table-wrap_17a7y_265",CA="_mcp__table_17a7y_265",NA="_mcp__recipient_17a7y_284",PA="_mcp__mail-badge_17a7y_289",LA="_mcp__cell-mono_17a7y_301",DA="_mcp__cell-subject_17a7y_305",IA="_mcp__cell-muted_17a7y_311",UA="_mcp__status_17a7y_314",FA="_mcp__status--emerald_17a7y_322",kA="_mcp__status--sky_17a7y_326",OA="_mcp__status--violet_17a7y_330",BA="_mcp__status--crimson_17a7y_334",zA="_mcp__agents_17a7y_338",HA="_mcp__agents-label_17a7y_344",GA="_mcp__agents-list_17a7y_348",VA="_mcp__agent-chip_17a7y_354",ut={mcp:tA,mcp__inner:nA,mcp__title:iA,mcp__subtitle:rA,mcp__ctas:sA,"mcp__primary-btn":"_mcp__primary-btn_17a7y_64",mcp__primaryBtn:aA,"mcp__endpoint-pill":"_mcp__endpoint-pill_17a7y_96",mcp__endpointPill:oA,"mcp__endpoint-text":"_mcp__endpoint-text_17a7y_121",mcp__endpointText:lA,"mcp__copy-done":"_mcp__copy-done_17a7y_124",mcp__copyDone:cA,mcp__windows:uA,mcp__window:dA,"mcp__window-bar":"_mcp__window-bar_17a7y_151",mcp__windowBar:fA,"mcp__window-left":"_mcp__window-left_17a7y_159",mcp__windowLeft:hA,"mcp__window-dots":"_mcp__window-dots_17a7y_164",mcp__windowDots:pA,"mcp__window-title":"_mcp__window-title_17a7y_176",mcp__windowTitle:_A,"mcp__window-heading":"_mcp__window-heading_17a7y_184",mcp__windowHeading:mA,mcp__toggle:gA,"mcp__toggle-btn":"_mcp__toggle-btn_17a7y_196",mcp__toggleBtn:vA,"mcp__toggle-btn--active":"_mcp__toggle-btn--active_17a7y_207",mcp__toggleBtnActive:xA,mcp__terminal:yA,"mcp__prompt-line":"_mcp__prompt-line_17a7y_218",mcp__promptLine:SA,"mcp__prompt-carrot":"_mcp__prompt-carrot_17a7y_226",mcp__promptCarrot:MA,"mcp__tool-call":"_mcp__tool-call_17a7y_229",mcp__toolCall:EA,"mcp__tool-header":"_mcp__tool-header_17a7y_235",mcp__toolHeader:bA,"mcp__tool-status":"_mcp__tool-status_17a7y_245",mcp__toolStatus:wA,"mcp__tool-json":"_mcp__tool-json_17a7y_249",mcp__toolJson:TA,"mcp__agent-reply":"_mcp__agent-reply_17a7y_257",mcp__agentReply:AA,"mcp__table-wrap":"_mcp__table-wrap_17a7y_265",mcp__tableWrap:RA,mcp__table:CA,mcp__recipient:NA,"mcp__mail-badge":"_mcp__mail-badge_17a7y_289",mcp__mailBadge:PA,"mcp__cell-mono":"_mcp__cell-mono_17a7y_301",mcp__cellMono:LA,"mcp__cell-subject":"_mcp__cell-subject_17a7y_305",mcp__cellSubject:DA,"mcp__cell-muted":"_mcp__cell-muted_17a7y_311",mcp__cellMuted:IA,mcp__status:UA,"mcp__status--emerald":"_mcp__status--emerald_17a7y_322",mcp__statusEmerald:FA,"mcp__status--sky":"_mcp__status--sky_17a7y_326",mcp__statusSky:kA,"mcp__status--violet":"_mcp__status--violet_17a7y_330",mcp__statusViolet:OA,"mcp__status--crimson":"_mcp__status--crimson_17a7y_334",mcp__statusCrimson:BA,mcp__agents:zA,"mcp__agents-label":"_mcp__agents-label_17a7y_344",mcp__agentsLabel:HA,"mcp__agents-list":"_mcp__agents-list_17a7y_348",mcp__agentsList:GA,"mcp__agent-chip":"_mcp__agent-chip_17a7y_354",mcp__agentChip:VA},_m="https://mcp.resend.com/mcp";function WA({onOpenAuth:s}){const[e,t]=Dt.useState(!1),[r,o]=Dt.useState("sending"),c=async()=>{try{await navigator.clipboard.writeText(_m)}catch{}t(!0),setTimeout(()=>t(!1),1800)},u=Fx[r];return f.jsx("section",{id:"mcp",className:ut.mcp,children:f.jsxs("div",{className:ut.mcp__inner,children:[f.jsxs("h2",{className:ut.mcp__title,children:["Full email control",f.jsx("br",{}),"through MCP"]}),f.jsx("p",{className:ut.mcp__subtitle,children:"Connect any MCP client to Resend and let your agents manage your account."}),f.jsxs("div",{className:ut.mcp__ctas,children:[f.jsxs("button",{type:"button",className:ut["mcp__primary-btn"],onClick:()=>s==null?void 0:s("signup"),children:[f.jsx("span",{children:"Connect your agent"}),f.jsx(Ei,{size:15})]}),f.jsxs("button",{type:"button",className:ut["mcp__endpoint-pill"],onClick:c,children:[f.jsx("span",{className:ut["mcp__endpoint-text"],children:_m}),e?f.jsx(_a,{size:14,className:ut["mcp__copy-done"]}):f.jsx(xf,{size:14})]})]}),f.jsxs("div",{className:ut.mcp__windows,children:[f.jsxs("div",{className:ut.mcp__window,children:[f.jsxs("div",{className:ut["mcp__window-bar"],children:[f.jsxs("div",{className:ut["mcp__window-dots"],"aria-hidden":"true",children:[f.jsx("span",{}),f.jsx("span",{}),f.jsx("span",{})]}),f.jsxs("span",{className:ut["mcp__window-title"],children:[f.jsxs("svg",{width:"18",height:"14",viewBox:"0 0 18 14",fill:"currentColor","aria-hidden":"true",children:[f.jsx("rect",{x:"3",y:"1",width:"12",height:"9",rx:"1",fill:"#71717a"}),f.jsx("rect",{x:"1",y:"4",width:"2",height:"4",fill:"#71717a"}),f.jsx("rect",{x:"15",y:"4",width:"2",height:"4",fill:"#71717a"}),f.jsx("rect",{x:"5",y:"4",width:"2",height:"2",fill:"#09090b"}),f.jsx("rect",{x:"11",y:"4",width:"2",height:"2",fill:"#09090b"}),f.jsx("rect",{x:"4",y:"10",width:"2",height:"3",fill:"#71717a"}),f.jsx("rect",{x:"7",y:"10",width:"2",height:"3",fill:"#71717a"}),f.jsx("rect",{x:"10",y:"10",width:"2",height:"3",fill:"#71717a"}),f.jsx("rect",{x:"13",y:"10",width:"2",height:"3",fill:"#71717a"})]}),f.jsx("span",{children:"Claude Code"})]})]}),f.jsxs("div",{className:ut.mcp__terminal,children:[f.jsxs("div",{className:ut["mcp__prompt-line"],children:[f.jsx("span",{className:ut["mcp__prompt-carrot"],children:">"}),f.jsx("span",{children:"Send a welcome email to anna@acme.com."})]}),f.jsxs("div",{className:ut["mcp__tool-call"],children:[f.jsxs("div",{className:ut["mcp__tool-header"],children:[f.jsx(yv,{size:14}),f.jsx("span",{children:"resend · send-email"}),f.jsx("span",{className:ut["mcp__tool-status"],children:"200 OK"})]}),f.jsx("pre",{className:ut["mcp__tool-json"],children:`{
  "from": "Acme <onboarding@resend.dev>",
  "to": ["anna@acme.com"],
  "subject": "Welcome to Acme — Getting Started",
  "id": "re_7f92c118_42e1_4a8b"
}`})]}),f.jsxs("p",{className:ut["mcp__agent-reply"],children:["Done! I sent the welcome email to ",f.jsx("strong",{children:"anna@acme.com"})," ","using your Resend MCP server."]})]})]}),f.jsxs("div",{className:ut.mcp__window,children:[f.jsxs("div",{className:ut["mcp__window-bar"],children:[f.jsxs("div",{className:ut["mcp__window-left"],children:[f.jsxs("div",{className:ut["mcp__window-dots"],"aria-hidden":"true",children:[f.jsx("span",{}),f.jsx("span",{}),f.jsx("span",{})]}),f.jsx("span",{className:ut["mcp__window-heading"],children:"Emails"})]}),f.jsxs("div",{className:ut.mcp__toggle,role:"tablist",children:[f.jsx("button",{type:"button",role:"tab","aria-selected":r==="sending",onClick:()=>o("sending"),className:`${ut["mcp__toggle-btn"]} ${r==="sending"?ut["mcp__toggle-btn--active"]:""}`,children:"Sending"}),f.jsx("button",{type:"button",role:"tab","aria-selected":r==="receiving",onClick:()=>o("receiving"),className:`${ut["mcp__toggle-btn"]} ${r==="receiving"?ut["mcp__toggle-btn--active"]:""}`,children:"Receiving"})]})]}),f.jsx("div",{className:ut["mcp__table-wrap"],children:f.jsxs("table",{className:ut.mcp__table,children:[f.jsx("thead",{children:f.jsxs("tr",{children:[f.jsx("th",{children:"To"}),f.jsx("th",{children:"Status"}),f.jsx("th",{children:"Subject"}),f.jsx("th",{children:"Sent"})]})}),f.jsx("tbody",{children:u.map(h=>f.jsxs("tr",{children:[f.jsx("td",{children:f.jsxs("span",{className:ut.mcp__recipient,children:[f.jsx("span",{className:ut["mcp__mail-badge"],children:f.jsx(fc,{size:11})}),f.jsx("span",{className:ut["mcp__cell-mono"],children:h.to})]})}),f.jsx("td",{children:f.jsx("span",{className:`${ut.mcp__status} ${ut[`mcp__status--${h.variant}`]}`,children:h.status})}),f.jsx("td",{className:ut["mcp__cell-subject"],children:h.subject}),f.jsx("td",{className:ut["mcp__cell-muted"],children:h.sent})]},`${r}-${h.to}`))})]})})]})]}),f.jsxs("div",{className:ut.mcp__agents,children:[f.jsx("span",{className:ut["mcp__agents-label"],children:"Works with any agent you use"}),f.jsx("div",{className:ut["mcp__agents-list"],children:kx.map(h=>f.jsx("span",{className:ut["mcp__agent-chip"],children:h},h))})]})]})})}const jA="_editor_18gqh_1",XA="_editor__inner_18gqh_11",qA="_editor__orb_18gqh_44",$A="_editor__title_18gqh_56",YA="_editor__subtitle_18gqh_68",KA="_editor__window_18gqh_75",ZA="_editor__toolbar_18gqh_87",JA="_editor__saved_18gqh_124",QA="_editor__toast_18gqh_138",e2="_editor__headers_18gqh_176",t2="_editor__field_18gqh_179",n2="_editor__canvas_18gqh_213",i2="_editor__banner_18gqh_225",r2="_editor__copy_18gqh_247",Rt={editor:jA,editor__inner:XA,"editor__icon-tile":"_editor__icon-tile_18gqh_31",editor__orb:qA,"editor__orb-icon":"_editor__orb-icon_18gqh_52",editor__title:$A,editor__subtitle:YA,editor__window:KA,editor__toolbar:ZA,"editor__toolbar-left":"_editor__toolbar-left_18gqh_97","editor__style-btn":"_editor__style-btn_18gqh_103","editor__doc-name":"_editor__doc-name_18gqh_119",editor__saved:JA,"editor__toolbar-right":"_editor__toolbar-right_18gqh_133",editor__toast:QA,"editor__test-btn":"_editor__test-btn_18gqh_148","editor__send-btn":"_editor__send-btn_18gqh_162",editor__headers:e2,editor__field:t2,"editor__field-label":"_editor__field-label_18gqh_190","editor__field-value":"_editor__field-value_18gqh_194","editor__field-pill":"_editor__field-pill_18gqh_198","editor__field-input":"_editor__field-input_18gqh_205",editor__canvas:n2,editor__banner:i2,"editor__banner-tag":"_editor__banner-tag_18gqh_234","editor__banner-title":"_editor__banner-title_18gqh_241",editor__copy:r2,"editor__canvas-cta":"_editor__canvas-cta_18gqh_259"},mm=[{id:"violet",label:"Obsidian Violet",accent:"#8B5CF6"},{id:"sky",label:"Electric Blue",accent:"#00A3FF"},{id:"emerald",label:"Emerald Mint",accent:"#10B981"}];function s2(){const[s,e]=Dt.useState(0),[t,r]=Dt.useState("Weekly Newsletter"),[o,c]=Dt.useState(""),u=mm[s],h=m=>{c(m),setTimeout(()=>c(""),2200)};return f.jsx("section",{id:"editor",className:Rt.editor,children:f.jsxs("div",{className:Rt.editor__inner,children:[f.jsxs("div",{className:Rt["editor__icon-tile"],"aria-hidden":"true",children:[f.jsx("div",{className:Rt.editor__orb}),f.jsx(ax,{size:22,className:Rt["editor__orb-icon"]})]}),f.jsx("h2",{className:Rt.editor__title,children:"Write using a delightful editor"}),f.jsx("p",{className:Rt.editor__subtitle,children:"A modern editor that makes it easy for anyone to write, format, and send emails. Visually build your email and change the design by adding custom styles."}),f.jsxs("div",{className:Rt.editor__window,children:[f.jsxs("div",{className:Rt.editor__toolbar,children:[f.jsxs("div",{className:Rt["editor__toolbar-left"],children:[f.jsxs("button",{type:"button",className:Rt["editor__style-btn"],onClick:()=>e(m=>(m+1)%mm.length),children:[f.jsx(rx,{size:14}),f.jsxs("span",{children:["Styles · ",u.label]})]}),f.jsx("span",{className:Rt["editor__doc-name"],children:"Weekly Acme Newsletter"}),f.jsx("span",{className:Rt.editor__saved,children:"a day ago"})]}),f.jsxs("div",{className:Rt["editor__toolbar-right"],children:[o&&f.jsxs("span",{className:Rt.editor__toast,children:[f.jsx(_a,{size:13}),f.jsx("span",{children:o})]}),f.jsx("button",{type:"button",className:Rt["editor__test-btn"],onClick:()=>h("Test email sent"),children:"Test"}),f.jsxs("button",{type:"button",className:Rt["editor__send-btn"],onClick:()=>h("Broadcast queued"),children:[f.jsx(ux,{size:13}),f.jsx("span",{children:"Send"})]})]})]}),f.jsxs("div",{className:Rt.editor__headers,children:[f.jsxs("div",{className:Rt.editor__field,children:[f.jsx("span",{className:Rt["editor__field-label"],children:"From"}),f.jsx("span",{className:Rt["editor__field-value"],children:"your.name@acme.com"})]}),f.jsxs("div",{className:Rt.editor__field,children:[f.jsx("span",{className:Rt["editor__field-label"],children:"To"}),f.jsx("span",{className:Rt["editor__field-pill"],children:"Newsletter Subscribers"})]}),f.jsxs("label",{className:Rt.editor__field,children:[f.jsx("span",{className:Rt["editor__field-label"],children:"Subject"}),f.jsx("input",{type:"text",value:t,onChange:m=>r(m.target.value),className:Rt["editor__field-input"],"aria-label":"Email subject"})]})]}),f.jsxs("div",{className:Rt.editor__canvas,children:[f.jsxs("div",{className:Rt.editor__banner,style:{borderColor:`${u.accent}44`,background:`radial-gradient(circle at 30% 20%, ${u.accent}2e, rgba(14, 16, 20, 0.96) 72%)`},children:[f.jsx(wm,{size:20,style:{color:u.accent},"aria-hidden":"true"}),f.jsx("span",{className:Rt["editor__banner-tag"],children:"Issue #42 · Product Release"}),f.jsx("h3",{className:Rt["editor__banner-title"],children:t})]}),f.jsxs("div",{className:Rt.editor__copy,children:[f.jsx("p",{children:"Hey subscribers — we just shipped modular webhooks, dark-mode React Email previews, and global edge routing for sub-50ms transactional sends."}),f.jsx("span",{className:Rt["editor__canvas-cta"],style:{backgroundColor:u.accent},children:"Explore the changelog"})]})]})]})]})})}const a2="_beyond_1axul_1",o2="_beyond__inner_1axul_11",l2="_beyond__header_1axul_25",c2="_beyond__title_1axul_36",u2="_beyond__subtitle_1axul_48",d2="_beyond__grid_1axul_53",f2="_beyond__card_1axul_63",h2="_beyond__preview_1axul_74",p2="_beyond__tabs_1axul_106",_2="_beyond__tab_1axul_106",m2="_beyond__bars_1axul_233",dt={beyond:a2,beyond__inner:o2,beyond__header:l2,beyond__title:c2,beyond__subtitle:u2,beyond__grid:d2,beyond__card:f2,beyond__preview:h2,"beyond__audience-bar":"_beyond__audience-bar_1axul_87","beyond__audience-title":"_beyond__audience-title_1axul_93","beyond__audience-count":"_beyond__audience-count_1axul_101",beyond__tabs:p2,beyond__tab:_2,"beyond__tab--active":"_beyond__tab--active_1axul_129","beyond__contact-list":"_beyond__contact-list_1axul_133","beyond__contact-row":"_beyond__contact-row_1axul_138","beyond__contact-info":"_beyond__contact-info_1axul_147","beyond__contact-name":"_beyond__contact-name_1axul_152","beyond__contact-email":"_beyond__contact-email_1axul_157","beyond__contact-plan":"_beyond__contact-plan_1axul_162","beyond__contact-metrics":"_beyond__contact-metrics_1axul_169","beyond__mini-stat":"_beyond__mini-stat_1axul_174","beyond__metrics-grid":"_beyond__metrics-grid_1axul_192","beyond__metric-box":"_beyond__metric-box_1axul_203","beyond__metric-box--emerald":"_beyond__metric-box--emerald_1axul_212","beyond__metric-label":"_beyond__metric-label_1axul_216","beyond__metric-value":"_beyond__metric-value_1axul_222","beyond__metric-sub":"_beyond__metric-sub_1axul_228",beyond__bars:m2,"beyond__card-body":"_beyond__card-body_1axul_245","beyond__card-title":"_beyond__card-title_1axul_253","beyond__card-desc":"_beyond__card-desc_1axul_259","beyond__card-link":"_beyond__card-link_1axul_265"};function g2(){const[s,e]=Dt.useState("ALL CONTACTS"),t=s==="UNSUBSCRIBED"?__.unsubscribed:__.all;return f.jsx("section",{id:"beyond",className:dt.beyond,children:f.jsxs("div",{className:dt.beyond__inner,children:[f.jsxs("div",{className:dt.beyond__header,children:[f.jsx("h2",{className:dt.beyond__title,children:"Go beyond editing"}),f.jsx("p",{className:dt.beyond__subtitle,children:"Group and control your contacts in a simple and intuitive way. Straightforward analytics and reporting tools that will help you send better emails."})]}),f.jsxs("div",{className:dt.beyond__grid,children:[f.jsxs("article",{className:dt.beyond__card,children:[f.jsxs("div",{className:dt.beyond__preview,children:[f.jsxs("div",{className:dt["beyond__audience-bar"],children:[f.jsxs("div",{className:dt["beyond__audience-title"],children:[f.jsx(Tm,{size:15}),f.jsx("span",{children:"Audience · Newsletter subscribers"})]}),f.jsx("span",{className:dt["beyond__audience-count"],children:"3,284 contacts"})]}),f.jsx("div",{className:dt.beyond__tabs,role:"tablist",children:["ALL CONTACTS","UNSUBSCRIBED","METRICS"].map(r=>f.jsx("button",{type:"button",role:"tab","aria-selected":s===r,onClick:()=>e(r),className:`${dt.beyond__tab} ${s===r?dt["beyond__tab--active"]:""}`,children:r},r))}),s==="METRICS"?f.jsxs("div",{className:dt["beyond__contact-metrics"],children:[f.jsxs("div",{className:dt["beyond__mini-stat"],children:[f.jsx("span",{children:"Active Growth (30d)"}),f.jsx("strong",{children:"+18.4%"})]}),f.jsxs("div",{className:dt["beyond__mini-stat"],children:[f.jsx("span",{children:"Bounce Suppression"}),f.jsx("strong",{children:"0.2%"})]})]}):f.jsx("div",{className:dt["beyond__contact-list"],children:t.map(r=>f.jsxs("div",{className:dt["beyond__contact-row"],children:[f.jsxs("div",{className:dt["beyond__contact-info"],children:[f.jsx("span",{className:dt["beyond__contact-name"],children:r.name}),f.jsx("span",{className:dt["beyond__contact-email"],children:r.email})]}),f.jsx("span",{className:dt["beyond__contact-plan"],children:r.plan})]},r.email))})]}),f.jsxs("div",{className:dt["beyond__card-body"],children:[f.jsx("h3",{className:dt["beyond__card-title"],children:"Contact management"}),f.jsx("p",{className:dt["beyond__card-desc"],children:"Import your list in minutes, regardless the size of your audience. Get full visibility of each contact and their personal attributes."}),f.jsxs("a",{href:"#dashboard",className:dt["beyond__card-link"],children:[f.jsx("span",{children:"Learn more"}),f.jsx(Ei,{size:14})]})]})]}),f.jsxs("article",{className:dt.beyond__card,children:[f.jsx("div",{className:dt.beyond__preview,children:f.jsxs("div",{className:dt["beyond__metrics-grid"],children:[f.jsxs("div",{className:`${dt["beyond__metric-box"]} ${dt["beyond__metric-box--emerald"]}`,children:[f.jsx("span",{className:dt["beyond__metric-label"],children:"DELIVERABILITY"}),f.jsx("strong",{className:dt["beyond__metric-value"],children:"98%"}),f.jsx("span",{className:dt["beyond__metric-sub"],children:"Delivered: 3,204"}),f.jsxs("div",{className:dt.beyond__bars,"aria-hidden":"true",children:[f.jsx("span",{style:{height:"55%"}}),f.jsx("span",{style:{height:"72%"}}),f.jsx("span",{style:{height:"68%"}}),f.jsx("span",{style:{height:"84%"}}),f.jsx("span",{style:{height:"94%"}}),f.jsx("span",{style:{height:"98%"}})]})]}),f.jsxs("div",{className:dt["beyond__metric-box"],children:[f.jsx("span",{className:dt["beyond__metric-label"],children:"ENGAGEMENT"}),f.jsx("strong",{className:dt["beyond__metric-value"],children:"41%"}),f.jsx("span",{className:dt["beyond__metric-sub"],children:"Opened"}),f.jsxs("div",{className:dt.beyond__bars,"aria-hidden":"true",children:[f.jsx("span",{style:{height:"32%"}}),f.jsx("span",{style:{height:"48%"}}),f.jsx("span",{style:{height:"44%"}}),f.jsx("span",{style:{height:"56%"}}),f.jsx("span",{style:{height:"62%"}}),f.jsx("span",{style:{height:"70%"}})]})]})]})}),f.jsxs("div",{className:dt["beyond__card-body"],children:[f.jsx("h3",{className:dt["beyond__card-title"],children:"Broadcast analytics"}),f.jsx("p",{className:dt["beyond__card-desc"],children:"Unlock powerful insights and understand exactly how your audience is interacting with your broadcast emails."}),f.jsxs("a",{href:"#dashboard",className:dt["beyond__card-link"],children:[f.jsx("span",{children:"Learn more"}),f.jsx(Ei,{size:14})]})]})]})]})]})})}const ot={"react-email":"_react-email_yrjbw_1","react-email__inner":"_react-email__inner_yrjbw_11","react-email__icon-tile":"_react-email__icon-tile_yrjbw_31","react-email__title":"_react-email__title_yrjbw_44","react-email__subtitle":"_react-email__subtitle_yrjbw_56","react-email__ctas":"_react-email__ctas_yrjbw_68","react-email__primary-btn":"_react-email__primary-btn_yrjbw_75","react-email__secondary-btn":"_react-email__secondary-btn_yrjbw_102","react-email__ide":"_react-email__ide_yrjbw_116","react-email__ide-bar":"_react-email__ide-bar_yrjbw_127","react-email__dots":"_react-email__dots_yrjbw_136","react-email__dot-red":"_react-email__dot-red_yrjbw_145","react-email__dot-yellow":"_react-email__dot-yellow_yrjbw_148","react-email__dot-green":"_react-email__dot-green_yrjbw_151","react-email__ide-title":"_react-email__ide-title_yrjbw_154","react-email__switches":"_react-email__switches_yrjbw_164","react-email__switch-group":"_react-email__switch-group_yrjbw_169","react-email__switch-btn":"_react-email__switch-btn_yrjbw_176","react-email__switch-btn--active":"_react-email__switch-btn--active_yrjbw_188","react-email__panes":"_react-email__panes_yrjbw_192","react-email__sidebar":"_react-email__sidebar_yrjbw_202","react-email__file-list":"_react-email__file-list_yrjbw_213","react-email__file-btn":"_react-email__file-btn_yrjbw_229","react-email__file-btn--active":"_react-email__file-btn--active_yrjbw_248","react-email__ts-badge":"_react-email__ts-badge_yrjbw_252","react-email__code-pane":"_react-email__code-pane_yrjbw_269","react-email__pre":"_react-email__pre_yrjbw_282","react-email__code-line":"_react-email__code-line_yrjbw_288","react-email__line-num":"_react-email__line-num_yrjbw_293","react-email__preview-pane":"_react-email__preview-pane_yrjbw_299","react-email__email-card":"_react-email__email-card_yrjbw_306","react-email__email-card--mobile":"_react-email__email-card--mobile_yrjbw_320","react-email__email-card--dark":"_react-email__email-card--dark_yrjbw_324","react-email__orb":"_react-email__orb_yrjbw_329","react-email__orb-core":"_react-email__orb-core_yrjbw_340","react-email__email-heading":"_react-email__email-heading_yrjbw_347","react-email__email-text":"_react-email__email-text_yrjbw_353","react-email__email-cta":"_react-email__email-cta_yrjbw_360","react-email__email-foot":"_react-email__email-foot_yrjbw_371"};function v2({onOpenAuth:s}){const[e,t]=Dt.useState(Al[0].id),[r,o]=Dt.useState("desktop"),[c,u]=Dt.useState("dark"),h=Al.find(p=>p.id===e)||Al[0],m=h.code.split(`
`);return f.jsx("section",{id:"react-email",className:ot["react-email"],children:f.jsxs("div",{className:ot["react-email__inner"],children:[f.jsx("div",{className:ot["react-email__icon-tile"],"aria-hidden":"true",children:f.jsx(mv,{size:36,strokeWidth:1.5})}),f.jsx("h2",{className:ot["react-email__title"],children:"Develop emails using React"}),f.jsxs("p",{className:ot["react-email__subtitle"],children:["Create beautiful templates without having to deal with"," ",f.jsx("code",{children:"<table>"})," layouts and HTML. Powered by react-email, our open source component library."]}),f.jsxs("div",{className:ot["react-email__ctas"],children:[f.jsxs("button",{type:"button",className:ot["react-email__primary-btn"],onClick:()=>s==null?void 0:s("signup"),children:[f.jsx("span",{children:"Get started"}),f.jsx(Ei,{size:15})]}),f.jsxs("a",{href:"#integrate",className:ot["react-email__secondary-btn"],children:[f.jsx("span",{children:"Check the docs"}),f.jsx(Ei,{size:15})]})]}),f.jsxs("div",{className:ot["react-email__ide"],children:[f.jsxs("div",{className:ot["react-email__ide-bar"],children:[f.jsxs("div",{className:ot["react-email__dots"],"aria-hidden":"true",children:[f.jsx("span",{className:ot["react-email__dot-red"]}),f.jsx("span",{className:ot["react-email__dot-yellow"]}),f.jsx("span",{className:ot["react-email__dot-green"]})]}),f.jsx("span",{className:ot["react-email__ide-title"],children:h.label}),f.jsxs("div",{className:ot["react-email__switches"],children:[f.jsxs("div",{className:ot["react-email__switch-group"],children:[f.jsx("button",{type:"button","aria-label":"Desktop preview",onClick:()=>o("desktop"),className:`${ot["react-email__switch-btn"]} ${r==="desktop"?ot["react-email__switch-btn--active"]:""}`,children:f.jsx(Jv,{size:14})}),f.jsx("button",{type:"button","aria-label":"Mobile preview",onClick:()=>o("mobile"),className:`${ot["react-email__switch-btn"]} ${r==="mobile"?ot["react-email__switch-btn--active"]:""}`,children:f.jsx(gx,{size:14})})]}),f.jsxs("div",{className:ot["react-email__switch-group"],children:[f.jsx("button",{type:"button","aria-label":"Dark preview",onClick:()=>u("dark"),className:`${ot["react-email__switch-btn"]} ${c==="dark"?ot["react-email__switch-btn--active"]:""}`,children:f.jsx(ex,{size:14})}),f.jsx("button",{type:"button","aria-label":"Light preview",onClick:()=>u("light"),className:`${ot["react-email__switch-btn"]} ${c==="light"?ot["react-email__switch-btn--active"]:""}`,children:f.jsx(yx,{size:14})})]})]})]}),f.jsxs("div",{className:ot["react-email__panes"],children:[f.jsx("aside",{className:ot["react-email__sidebar"],children:f.jsx("ul",{className:ot["react-email__file-list"],children:Al.map(p=>{const g=p.id===h.id;return f.jsx("li",{children:f.jsxs("button",{type:"button",onClick:()=>t(p.id),className:`${ot["react-email__file-btn"]} ${g?ot["react-email__file-btn--active"]:""}`,children:[f.jsx("span",{className:ot["react-email__ts-badge"],children:"TS"}),f.jsx("span",{children:p.label})]})},p.id)})})}),f.jsx("div",{className:ot["react-email__code-pane"],children:f.jsx("pre",{className:ot["react-email__pre"],children:f.jsx("code",{children:m.map((p,g)=>f.jsxs("span",{className:ot["react-email__code-line"],children:[f.jsx("span",{className:ot["react-email__line-num"],children:g+1}),f.jsx("span",{children:xg(p)})]},g))})})}),f.jsx("div",{className:ot["react-email__preview-pane"],children:f.jsxs("div",{className:`${ot["react-email__email-card"]} ${r==="mobile"?ot["react-email__email-card--mobile"]:""} ${c==="dark"?ot["react-email__email-card--dark"]:""}`,children:[f.jsx("div",{className:ot["react-email__orb"],"aria-hidden":"true",children:f.jsx("span",{className:ot["react-email__orb-core"]})}),f.jsx("h3",{className:ot["react-email__email-heading"],children:h.preview.heading}),f.jsx("p",{className:ot["react-email__email-text"],children:h.preview.greeting}),f.jsx("p",{className:ot["react-email__email-text"],children:h.preview.body}),f.jsx("button",{type:"button",className:ot["react-email__email-cta"],children:h.preview.cta}),f.jsx("span",{className:ot["react-email__email-foot"],children:h.preview.footnote})]})})]})]})]})})}const x2="_deliverability_9e4nl_1",y2="_deliverability__inner_9e4nl_11",S2="_deliverability__title_9e4nl_25",M2="_deliverability__grid_9e4nl_38",E2="_deliverability__card_9e4nl_54",b2="_deliverability__icon_9e4nl_59",w2="_deliverability__term_9e4nl_76",pr={deliverability:x2,deliverability__inner:y2,deliverability__title:S2,deliverability__grid:M2,deliverability__card:E2,deliverability__icon:b2,"deliverability__card-title":"_deliverability__card-title_9e4nl_64","deliverability__card-desc":"_deliverability__card-desc_9e4nl_71",deliverability__term:w2},T2={shield:bm,zap:Nx,badge:vv,server:fx,filter:kv,activity:pv,check:rc,layers:Hv,lock:jv};function A2(s,e){if(!e||e.length===0)return s;const t=new RegExp(`(${e.join("|")})`,"g");return s.split(t).map((r,o)=>e.includes(r)?f.jsx("span",{className:pr.deliverability__term,title:`${r} authentication & compliance`,children:r},o):f.jsx(xm.Fragment,{children:r},o))}function R2(){return f.jsx("section",{id:"deliverability",className:pr.deliverability,children:f.jsxs("div",{className:pr.deliverability__inner,children:[f.jsxs("h2",{className:pr.deliverability__title,children:["Reach humans,",f.jsx("br",{}),"not spam folders"]}),f.jsx("div",{className:pr.deliverability__grid,children:Ox.map(s=>{const e=T2[s.icon]||bm;return f.jsxs("article",{className:pr.deliverability__card,children:[f.jsx("div",{className:pr.deliverability__icon,children:f.jsx(e,{size:18})}),f.jsx("h3",{className:pr["deliverability__card-title"],children:s.title}),f.jsx("p",{className:pr["deliverability__card-desc"],children:A2(s.desc,s.terms)})]},s.title)})})]})})}const qi={"featured-quote":"_featured-quote_1do34_1","featured-quote__glow":"_featured-quote__glow_1do34_12","featured-quote__inner":"_featured-quote__inner_1do34_31","featured-quote__badge":"_featured-quote__badge_1do34_52","featured-quote__text":"_featured-quote__text_1do34_65","featured-quote__author":"_featured-quote__author_1do34_77","featured-quote__avatar":"_featured-quote__avatar_1do34_82","featured-quote__meta":"_featured-quote__meta_1do34_95","featured-quote__name":"_featured-quote__name_1do34_100","featured-quote__role":"_featured-quote__role_1do34_105"};function C2(){return f.jsxs("section",{className:qi["featured-quote"],children:[f.jsx("div",{className:qi["featured-quote__glow"],"aria-hidden":"true"}),f.jsxs("div",{className:qi["featured-quote__inner"],children:[f.jsx("div",{className:qi["featured-quote__badge"],"aria-hidden":"true",children:f.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:f.jsx("polygon",{points:"12,3 22,20 2,20"})})}),f.jsx("blockquote",{className:qi["featured-quote__text"],children:"Resend is transforming email for developers. Simple interface, easy integrations, handy templates. What else could we ask for."}),f.jsxs("div",{className:qi["featured-quote__author"],children:[f.jsx("div",{className:qi["featured-quote__avatar"],"aria-hidden":"true",children:"GR"}),f.jsxs("div",{className:qi["featured-quote__meta"],children:[f.jsx("span",{className:qi["featured-quote__name"],children:"Guillermo Rauch"}),f.jsx("span",{className:qi["featured-quote__role"],children:"CEO at Vercel"})]})]})]})]})}const N2="_dashboard_c3trv_1",P2="_dashboard__inner_c3trv_11",L2="_dashboard__title_c3trv_54",D2="_dashboard__subtitle_c3trv_66",I2="_dashboard__tabs_c3trv_73",U2="_dashboard__panel_c3trv_128",F2="_dashboard__sidebar_c3trv_146",k2="_dashboard__workspace_c3trv_159",O2="_dashboard__nav_c3trv_190",B2="_dashboard__content_c3trv_251",z2="_dashboard__topbar_c3trv_262",H2="_dashboard__kpi_c3trv_295",G2="_dashboard__svg_c3trv_353",V2="_dashboard__list_c3trv_366",W2="_dashboard__mono_c3trv_383",j2="_dashboard__ok_c3trv_387",X2="_dashboard__muted_c3trv_394",Ze={dashboard:N2,dashboard__inner:P2,"dashboard__icon-tile":"_dashboard__icon-tile_c3trv_31","dashboard__globe-ring":"_dashboard__globe-ring_c3trv_44",dashboard__title:L2,dashboard__subtitle:D2,dashboard__tabs:I2,"dashboard__tab-card":"_dashboard__tab-card_c3trv_85","dashboard__tab-card--active":"_dashboard__tab-card--active_c3trv_102","dashboard__tab-icon":"_dashboard__tab-icon_c3trv_107","dashboard__tab-title":"_dashboard__tab-title_c3trv_123",dashboard__panel:U2,dashboard__sidebar:F2,dashboard__workspace:k2,"dashboard__workspace-dot":"_dashboard__workspace-dot_c3trv_172","dashboard__workspace-pro":"_dashboard__workspace-pro_c3trv_182",dashboard__nav:O2,"dashboard__nav-item":"_dashboard__nav-item_c3trv_206","dashboard__nav-item--active":"_dashboard__nav-item--active_c3trv_216","dashboard__user-row":"_dashboard__user-row_c3trv_220","dashboard__user-avatar":"_dashboard__user-avatar_c3trv_234","dashboard__user-email":"_dashboard__user-email_c3trv_246",dashboard__content:B2,dashboard__topbar:z2,"dashboard__panel-title":"_dashboard__panel-title_c3trv_268","dashboard__topbar-links":"_dashboard__topbar-links_c3trv_274","dashboard__feedback-btn":"_dashboard__feedback-btn_c3trv_286","dashboard__kpi-row":"_dashboard__kpi-row_c3trv_295",dashboard__kpi:H2,"dashboard__kpi-label":"_dashboard__kpi-label_c3trv_314","dashboard__kpi-val":"_dashboard__kpi-val_c3trv_320","dashboard__chart-box":"_dashboard__chart-box_c3trv_326","dashboard__chart-head":"_dashboard__chart-head_c3trv_332","dashboard__chart-badge":"_dashboard__chart-badge_c3trv_340","dashboard__chart-area":"_dashboard__chart-area_c3trv_348",dashboard__svg:G2,"dashboard__y-axis":"_dashboard__y-axis_c3trv_357",dashboard__list:V2,"dashboard__list-row":"_dashboard__list-row_c3trv_371",dashboard__mono:W2,dashboard__ok:j2,dashboard__muted:X2};function q2({id:s}){return s==="analytics"?f.jsx(Sm,{size:15}):s==="visibility"?f.jsx(fc,{size:15}):f.jsx(Em,{size:15})}function $2(){const[s,e]=Dt.useState("analytics");return f.jsx("section",{id:"dashboard",className:Ze.dashboard,children:f.jsxs("div",{className:Ze.dashboard__inner,children:[f.jsx("div",{className:Ze["dashboard__icon-tile"],"aria-hidden":"true",children:f.jsx("div",{className:Ze["dashboard__globe-ring"],children:f.jsx(Em,{size:38,strokeWidth:1.35})})}),f.jsx("h2",{className:Ze.dashboard__title,children:"Everything in your control"}),f.jsx("p",{className:Ze.dashboard__subtitle,children:"All the features you need to manage your email sending, troubleshoot with detailed logs, and protect your domain reputation – without the friction."}),f.jsx("div",{className:Ze.dashboard__tabs,role:"tablist",children:Bx.map(t=>{const r=s===t.id;return f.jsxs("button",{type:"button",role:"tab","aria-selected":r,onClick:()=>e(t.id),className:`${Ze["dashboard__tab-card"]} ${r?Ze["dashboard__tab-card--active"]:""}`,children:[f.jsx("span",{className:Ze["dashboard__tab-icon"],children:f.jsx(q2,{id:t.id})}),f.jsx("span",{className:Ze["dashboard__tab-title"],children:t.title})]},t.id)})}),f.jsxs("div",{className:Ze.dashboard__panel,role:"tabpanel",children:[f.jsxs("aside",{className:Ze.dashboard__sidebar,children:[f.jsxs("div",{className:Ze.dashboard__workspace,children:[f.jsx("span",{className:Ze["dashboard__workspace-dot"],children:"R"}),f.jsx("span",{children:"Resend"}),f.jsx("span",{className:Ze["dashboard__workspace-pro"],children:"Pro"})]}),f.jsxs("ul",{className:Ze.dashboard__nav,children:[f.jsxs("li",{className:`${Ze["dashboard__nav-item"]} ${s==="visibility"?Ze["dashboard__nav-item--active"]:""}`,children:[f.jsx(fc,{size:14}),f.jsx("span",{children:"Emails"})]}),f.jsxs("li",{className:Ze["dashboard__nav-item"],children:[f.jsx(lx,{size:14}),f.jsx("span",{children:"Broadcasts"})]}),f.jsxs("li",{className:Ze["dashboard__nav-item"],children:[f.jsx(Tm,{size:14}),f.jsx("span",{children:"Audiences"})]}),f.jsxs("li",{className:`${Ze["dashboard__nav-item"]} ${s==="analytics"?Ze["dashboard__nav-item--active"]:""}`,children:[f.jsx(Sm,{size:14}),f.jsx("span",{children:"Metrics"})]}),f.jsxs("li",{className:`${Ze["dashboard__nav-item"]} ${s==="authentication"?Ze["dashboard__nav-item--active"]:""}`,children:[f.jsx(_x,{size:14}),f.jsx("span",{children:"Domains"})]})]}),f.jsxs("div",{className:Ze["dashboard__user-row"],children:[f.jsx("span",{className:Ze["dashboard__user-avatar"],children:"Y"}),f.jsx("span",{className:Ze["dashboard__user-email"],children:"you@domain...."})]})]}),f.jsxs("div",{className:Ze.dashboard__content,children:[f.jsxs("div",{className:Ze.dashboard__topbar,children:[f.jsxs("h3",{className:Ze["dashboard__panel-title"],children:[s==="analytics"&&"Metrics",s==="visibility"&&"Emails",s==="authentication"&&"Domains"]}),f.jsxs("div",{className:Ze["dashboard__topbar-links"],children:[f.jsx("span",{children:"Help"}),f.jsx("span",{children:"Docs"}),f.jsxs("span",{className:Ze["dashboard__feedback-btn"],children:[f.jsx(Kv,{size:12}),f.jsx("span",{children:"Feedback"})]})]})]}),s==="analytics"&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:Ze["dashboard__kpi-row"],children:[f.jsxs("div",{className:Ze.dashboard__kpi,children:[f.jsx("span",{className:Ze["dashboard__kpi-label"],children:"DELIVERABILITY"}),f.jsx("strong",{className:Ze["dashboard__kpi-val"],children:"99.4%"})]}),f.jsxs("div",{className:Ze.dashboard__kpi,children:[f.jsx("span",{className:Ze["dashboard__kpi-label"],children:"REPUTATION"}),f.jsx("strong",{className:Ze["dashboard__kpi-val"],children:"99 / 100"})]}),f.jsxs("div",{className:Ze.dashboard__kpi,children:[f.jsx("span",{className:Ze["dashboard__kpi-label"],children:"ENGAGEMENT"}),f.jsx("strong",{className:Ze["dashboard__kpi-val"],children:"46.8%"})]})]}),f.jsxs("div",{className:Ze["dashboard__chart-box"],children:[f.jsxs("div",{className:Ze["dashboard__chart-head"],children:[f.jsx("span",{children:"Delivery Volume (Last 14 days)"}),f.jsx("span",{className:Ze["dashboard__chart-badge"],children:"+12.4%"})]}),f.jsxs("div",{className:Ze["dashboard__chart-area"],children:[f.jsxs("svg",{viewBox:"0 0 600 130",className:Ze.dashboard__svg,"aria-hidden":"true",children:[f.jsx("defs",{children:f.jsxs("linearGradient",{id:"emeraldArea",x1:"0",y1:"0",x2:"0",y2:"1",children:[f.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.28"}),f.jsx("stop",{offset:"100%",stopColor:"#10b981",stopOpacity:"0"})]})}),f.jsx("line",{x1:"0",y1:"72",x2:"600",y2:"72",stroke:"rgba(255,255,255,0.08)",strokeDasharray:"3 4"}),f.jsx("path",{d:"M0,74 L110,82 L240,60 L340,42 L440,56 L545,20 L600,52 L600,130 L0,130 Z",fill:"url(#emeraldArea)"}),f.jsx("path",{d:"M0,74 L110,82 L240,60 L340,42 L440,56 L545,20 L600,52",fill:"none",stroke:"#22c55e",strokeWidth:"2"})]}),f.jsxs("div",{className:Ze["dashboard__y-axis"],"aria-hidden":"true",children:[f.jsx("span",{children:"4.5k"}),f.jsx("span",{children:"3k"}),f.jsx("span",{children:"2k"})]})]})]})]}),s==="visibility"&&f.jsx("div",{className:Ze.dashboard__list,children:[{id:"re_01j9f82a",to:"sarah@vercel.com",status:"200 OK · Delivered",latency:"42ms"},{id:"re_01j9f81c",to:"dev@raycast.com",status:"200 OK · Opened",latency:"38ms"},{id:"re_01j9f809",to:"team@supabase.io",status:"200 OK · Clicked",latency:"51ms"}].map(t=>f.jsxs("div",{className:Ze["dashboard__list-row"],children:[f.jsx("span",{className:Ze.dashboard__mono,children:t.id}),f.jsx("span",{children:t.to}),f.jsx("span",{className:Ze.dashboard__ok,children:t.status}),f.jsx("span",{className:Ze.dashboard__muted,children:t.latency})]},t.id))}),s==="authentication"&&f.jsx("div",{className:Ze.dashboard__list,children:[{record:"DKIM (resend._domainkey)",value:"Verified · 2048-bit RSA"},{record:"SPF (TXT @)",value:"Verified · include:amazonses.com"},{record:"DMARC (_dmarc)",value:"Verified · p=quarantine; pct=100"}].map(t=>f.jsxs("div",{className:Ze["dashboard__list-row"],children:[f.jsx("span",{className:Ze.dashboard__mono,children:t.record}),f.jsx("span",{className:Ze.dashboard__muted,children:t.value}),f.jsxs("span",{className:Ze.dashboard__ok,children:[f.jsx(rc,{size:14}),f.jsx("span",{children:"Active"})]})]},t.record))})]})]})]})})}const Y2="_testimonials_11sbt_1",K2="_testimonials__inner_11sbt_14",Z2="_testimonials__title_11sbt_35",J2="_testimonials__subtitle_11sbt_47",Q2="_testimonials__viewport_11sbt_53",eR="_testimonials__track_11sbt_59",tR="_testimonials__card_11sbt_68",nR="_testimonials__quote_11sbt_87",iR="_testimonials__author_11sbt_92",rR="_testimonials__avatars_11sbt_97",sR="_testimonials__avatar_11sbt_97",aR="_testimonials__meta_11sbt_127",oR="_testimonials__name_11sbt_131",lR="_testimonials__role_11sbt_136",qn={testimonials:Y2,testimonials__inner:K2,testimonials__title:Z2,testimonials__subtitle:J2,testimonials__viewport:Q2,testimonials__track:eR,testimonials__card:tR,testimonials__quote:nR,testimonials__author:iR,testimonials__avatars:rR,"testimonials__company-dot":"_testimonials__company-dot_11sbt_101",testimonials__avatar:sR,testimonials__meta:aR,testimonials__name:oR,testimonials__role:lR},gm=["#84cc16","#10b981","#38bdf8","#f472b6","#ef4444","#f59e0b","#06b6d4","#a78bfa","#22c55e","#eab308"];function cR(){const s=[...m_,...m_];return f.jsxs("section",{id:"testimonials",className:qn.testimonials,children:[f.jsxs("div",{className:qn.testimonials__inner,children:[f.jsx("h2",{className:qn.testimonials__title,children:"Beyond expectations"}),f.jsx("p",{className:qn.testimonials__subtitle,children:"Resend is driving remarkable developer experiences that enable success stories, empower businesses, and fuel growth across industries and individuals."})]}),f.jsx("div",{className:qn.testimonials__viewport,children:f.jsx("div",{className:qn.testimonials__track,children:s.map((e,t)=>{const r=gm[t%gm.length];return f.jsxs("article",{className:qn.testimonials__card,children:[f.jsxs("p",{className:qn.testimonials__quote,children:["“",e.quote,"”"]}),f.jsxs("div",{className:qn.testimonials__author,children:[f.jsxs("div",{className:qn.testimonials__avatars,children:[f.jsx("span",{className:qn["testimonials__company-dot"],style:{backgroundColor:r},"aria-hidden":"true",children:e.company.slice(0,1)}),f.jsx("span",{className:qn.testimonials__avatar,children:e.initials})]}),f.jsxs("div",{className:qn.testimonials__meta,children:[f.jsx("span",{className:qn.testimonials__name,children:e.author}),f.jsx("span",{className:qn.testimonials__role,children:e.role})]})]})]},`${e.company}-${t}`)})})})]})}const uR="_pricing_a66ma_1",dR="_pricing__inner_a66ma_11",fR="_pricing__title_a66ma_31",hR="_pricing__subtitle_a66ma_43",pR="_pricing__toggle_a66ma_50",_R="_pricing__grid_a66ma_73",mR="_pricing__card_a66ma_85",gR="_pricing__badge_a66ma_115",vR="_pricing__price_a66ma_124",xR="_pricing__amount_a66ma_130",yR="_pricing__period_a66ma_135",SR="_pricing__features_a66ma_145",MR="_pricing__check_a66ma_158",ER="_pricing__cta_a66ma_162",Jt={pricing:uR,pricing__inner:dR,pricing__title:fR,pricing__subtitle:hR,pricing__toggle:pR,"pricing__toggle-btn":"_pricing__toggle-btn_a66ma_58","pricing__toggle-btn--active":"_pricing__toggle-btn--active_a66ma_69",pricing__grid:_R,pricing__card:mR,"pricing__card--featured":"_pricing__card--featured_a66ma_100","pricing__card-head":"_pricing__card-head_a66ma_104","pricing__plan-name":"_pricing__plan-name_a66ma_110",pricing__badge:gR,pricing__price:vR,pricing__amount:xR,pricing__period:yR,"pricing__plan-desc":"_pricing__plan-desc_a66ma_139",pricing__features:SR,"pricing__feature-item":"_pricing__feature-item_a66ma_151",pricing__check:MR,pricing__cta:ER,"pricing__cta--featured":"_pricing__cta--featured_a66ma_193"},bR=[{name:"Free",monthly:"$0",yearly:"$0",desc:"For hobby projects and testing transactional emails.",features:["3,000 emails / month","100 emails / day","1 custom domain","Webhook & Test mode"],featured:!1},{name:"Pro",monthly:"$20",yearly:"$16",desc:"For growing startups sending emails at scale.",features:["50,000 emails / month","No daily sending limit","Unlimited custom domains","Priority deliverability support"],featured:!0},{name:"Enterprise",monthly:"Custom",yearly:"Custom",desc:"Dedicated infrastructure and compliance for large teams.",features:["Custom monthly volume","Managed dedicated IPs","SOC 2 Type II & BAA","Dedicated Slack channel"],featured:!1}];function wR({onOpenAuth:s}){const[e,t]=Dt.useState("monthly");return f.jsx("section",{id:"pricing",className:Jt.pricing,children:f.jsxs("div",{className:Jt.pricing__inner,children:[f.jsx("h2",{className:Jt.pricing__title,children:"Simple, transparent pricing"}),f.jsx("p",{className:Jt.pricing__subtitle,children:"Start for free and scale effortlessly as your product grows."}),f.jsxs("div",{className:Jt.pricing__toggle,role:"tablist",children:[f.jsx("button",{type:"button",role:"tab","aria-selected":e==="monthly",onClick:()=>t("monthly"),className:`${Jt["pricing__toggle-btn"]} ${e==="monthly"?Jt["pricing__toggle-btn--active"]:""}`,children:"Monthly"}),f.jsx("button",{type:"button",role:"tab","aria-selected":e==="yearly",onClick:()=>t("yearly"),className:`${Jt["pricing__toggle-btn"]} ${e==="yearly"?Jt["pricing__toggle-btn--active"]:""}`,children:"Yearly (-20%)"})]}),f.jsx("div",{className:Jt.pricing__grid,children:bR.map(r=>f.jsxs("article",{className:`${Jt.pricing__card} ${r.featured?Jt["pricing__card--featured"]:""}`,children:[f.jsxs("div",{className:Jt["pricing__card-head"],children:[f.jsx("h3",{className:Jt["pricing__plan-name"],children:r.name}),r.featured&&f.jsx("span",{className:Jt.pricing__badge,children:"Popular"})]}),f.jsxs("div",{className:Jt.pricing__price,children:[f.jsx("strong",{className:Jt.pricing__amount,children:e==="monthly"?r.monthly:r.yearly}),r.monthly!=="Custom"&&f.jsx("span",{className:Jt.pricing__period,children:"/ month"})]}),f.jsx("p",{className:Jt["pricing__plan-desc"],children:r.desc}),f.jsx("ul",{className:Jt.pricing__features,children:r.features.map(o=>f.jsxs("li",{className:Jt["pricing__feature-item"],children:[f.jsx(_a,{size:14,className:Jt.pricing__check}),f.jsx("span",{children:o})]},o))}),f.jsxs("button",{type:"button",className:`${Jt.pricing__cta} ${r.featured?Jt["pricing__cta--featured"]:""}`,onClick:()=>s==null?void 0:s("signup"),children:[f.jsx("span",{children:"Get started"}),f.jsx(Ei,{size:14})]})]},r.name))})]})})}const aa={"final-cta":"_final-cta_hlx2e_1","final-cta__glow":"_final-cta__glow_hlx2e_12","final-cta__inner":"_final-cta__inner_hlx2e_24","final-cta__title":"_final-cta__title_hlx2e_47","final-cta__button":"_final-cta__button_hlx2e_59","final-cta__watermark":"_final-cta__watermark_hlx2e_86"};function TR({onOpenAuth:s}){return f.jsxs("section",{id:"final-cta",className:aa["final-cta"],children:[f.jsx("div",{className:aa["final-cta__glow"],"aria-hidden":"true"}),f.jsxs("div",{className:aa["final-cta__inner"],children:[f.jsxs("h2",{className:aa["final-cta__title"],children:["Email reimagined.",f.jsx("br",{}),"Available today."]}),f.jsxs("button",{type:"button",className:aa["final-cta__button"],onClick:()=>s==null?void 0:s("signup"),children:[f.jsx("span",{children:"Get started"}),f.jsx(Ei,{size:15})]})]}),f.jsx("div",{className:aa["final-cta__watermark"],"aria-hidden":"true",children:"Resend"})]})}const AR="_footer_1qeky_1",RR="_footer__divider_1qeky_6",CR="_footer__inner_1qeky_24",NR="_footer__address_1qeky_61",PR="_footer__socials_1qeky_66",LR="_footer__status_1qeky_87",DR="_footer__columns_1qeky_108",IR="_footer__column_1qeky_108",Rn={footer:AR,footer__divider:RR,footer__inner:CR,"footer__brand-col":"_footer__brand-col_1qeky_55",footer__address:NR,footer__socials:PR,"footer__social-btn":"_footer__social-btn_1qeky_71",footer__status:LR,"footer__status-dot":"_footer__status-dot_1qeky_101",footer__columns:DR,footer__column:IR,"footer__col-title":"_footer__col-title_1qeky_128","footer__col-list":"_footer__col-list_1qeky_133","footer__col-link":"_footer__col-link_1qeky_138"};function UR(){return f.jsxs("footer",{id:"footer",className:Rn.footer,children:[f.jsx("div",{className:Rn.footer__divider,"aria-hidden":"true"}),f.jsxs("div",{className:Rn.footer__inner,children:[f.jsxs("div",{className:Rn["footer__brand-col"],children:[f.jsxs("p",{className:Rn.footer__address,children:["2261 Market Street #5039",f.jsx("br",{}),"San Francisco, CA 94114"]}),f.jsxs("div",{className:Rn.footer__socials,children:[f.jsx("a",{href:"https://x.com",target:"_blank",rel:"noreferrer","aria-label":"X (Twitter)",className:Rn["footer__social-btn"],children:f.jsx(bx,{size:14})}),f.jsx("a",{href:"https://github.com/resend",target:"_blank",rel:"noreferrer","aria-label":"GitHub",className:Rn["footer__social-btn"],children:f.jsx(Mm,{size:14})}),f.jsx("a",{href:"https://linkedin.com",target:"_blank",rel:"noreferrer","aria-label":"LinkedIn",className:Rn["footer__social-btn"],children:f.jsx(Vv,{size:14})}),f.jsx("a",{href:"https://youtube.com",target:"_blank",rel:"noreferrer","aria-label":"YouTube",className:Rn["footer__social-btn"],children:f.jsx(Rx,{size:14})})]}),f.jsxs("a",{href:"#dashboard",className:Rn.footer__status,children:[f.jsx("span",{className:Rn["footer__status-dot"]}),f.jsx("span",{children:"All systems operational"})]})]}),f.jsx("div",{className:Rn.footer__columns,children:zx.map(s=>f.jsxs("div",{className:Rn.footer__column,children:[f.jsx("h3",{className:Rn["footer__col-title"],children:s.title}),f.jsx("ul",{className:Rn["footer__col-list"],children:s.links.map(e=>f.jsx("li",{className:Rn["footer__col-item"],children:f.jsx("a",{href:"#top",className:Rn["footer__col-link"],children:e})},e))})]},s.title))})]})]})}const Cn={"auth-modal":"_auth-modal_7rhxj_1","auth-modal__backdrop":"_auth-modal__backdrop_7rhxj_10","auth-modal__dialog":"_auth-modal__dialog_7rhxj_16","auth-modal__close":"_auth-modal__close_7rhxj_34","auth-modal__header":"_auth-modal__header_7rhxj_53","auth-modal__eyebrow":"_auth-modal__eyebrow_7rhxj_56","auth-modal__title":"_auth-modal__title_7rhxj_65","auth-modal__subtitle":"_auth-modal__subtitle_7rhxj_72","auth-modal__form":"_auth-modal__form_7rhxj_76","auth-modal__label":"_auth-modal__label_7rhxj_81","auth-modal__input":"_auth-modal__input_7rhxj_89","auth-modal__submit":"_auth-modal__submit_7rhxj_103","auth-modal__success":"_auth-modal__success_7rhxj_140","auth-modal__success-icon":"_auth-modal__success-icon_7rhxj_148","auth-modal__success-text":"_auth-modal__success-text_7rhxj_158","auth-modal__footer":"_auth-modal__footer_7rhxj_162","auth-modal__switch":"_auth-modal__switch_7rhxj_173"};function FR({mode:s,onClose:e,onSwitchMode:t}){const[r,o]=Dt.useState(""),[c,u]=Dt.useState(!1);if(!s)return null;const h=s==="signup",m=p=>{p.preventDefault(),r.trim()&&u(!0)};return f.jsxs("div",{className:Cn["auth-modal"],role:"dialog","aria-modal":"true","aria-labelledby":"auth-modal-title",children:[f.jsx("div",{className:Cn["auth-modal__backdrop"],onClick:e,"aria-hidden":"true"}),f.jsxs("div",{className:Cn["auth-modal__dialog"],children:[f.jsx("button",{type:"button",className:Cn["auth-modal__close"],onClick:e,"aria-label":"Close modal",children:f.jsx(Am,{size:18})}),f.jsxs("div",{className:Cn["auth-modal__header"],children:[f.jsx("span",{className:Cn["auth-modal__eyebrow"],children:"Resend Cloud"}),f.jsx("h2",{id:"auth-modal-title",className:Cn["auth-modal__title"],children:h?"Create your Resend account":"Log in to Resend"}),f.jsx("p",{className:Cn["auth-modal__subtitle"],children:h?"Start sending 3,000 free transactional emails per month.":"Welcome back. Enter your email to continue to your workspace."})]}),c?f.jsxs("div",{className:Cn["auth-modal__success"],children:[f.jsx("div",{className:Cn["auth-modal__success-icon"],children:f.jsx(_a,{size:20})}),f.jsxs("p",{className:Cn["auth-modal__success-text"],children:["Magic link prepared for ",f.jsx("strong",{children:r})," (interactive demo preview)."]}),f.jsx("button",{type:"button",className:Cn["auth-modal__submit"],onClick:e,children:f.jsx("span",{children:"Back to landing page"})})]}):f.jsxs("form",{className:Cn["auth-modal__form"],onSubmit:m,children:[f.jsxs("label",{className:Cn["auth-modal__label"],children:[f.jsx("span",{children:"Work email"}),f.jsx("input",{type:"email",required:!0,placeholder:"you@company.com",value:r,onChange:p=>o(p.target.value),className:Cn["auth-modal__input"]})]}),f.jsxs("button",{type:"submit",className:Cn["auth-modal__submit"],children:[f.jsx("span",{children:h?"Get started":"Continue with email"}),f.jsx(Ei,{size:15})]})]}),f.jsxs("div",{className:Cn["auth-modal__footer"],children:[f.jsx("span",{children:h?"Already have an account?":"New to Resend?"}),f.jsx("button",{type:"button",className:Cn["auth-modal__switch"],onClick:()=>{u(!1),t(h?"login":"signup")},children:h?"Log in":"Create account"})]})]})]})}function kR(){const[s,e]=Dt.useState(null);return f.jsxs("div",{className:"app-shell",children:[f.jsx(Jx,{onOpenAuth:e}),f.jsxs("main",{children:[f.jsx(eT,{onOpenAuth:e}),f.jsx(nT,{}),f.jsx(uT,{}),f.jsx(eA,{}),f.jsx(WA,{onOpenAuth:e}),f.jsx(s2,{}),f.jsx(g2,{}),f.jsx(v2,{onOpenAuth:e}),f.jsx(R2,{}),f.jsx(C2,{}),f.jsx($2,{}),f.jsx(cR,{}),f.jsx(wR,{onOpenAuth:e}),f.jsx(TR,{onOpenAuth:e})]}),f.jsx(UR,{}),f.jsx(FR,{mode:s,onClose:()=>e(null),onSwitchMode:e})]})}ov.createRoot(document.getElementById("root")).render(f.jsx(xm.StrictMode,{children:f.jsx(kR,{})}));

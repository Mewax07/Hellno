var HH=Object.create;var{getPrototypeOf:XH,defineProperty:lG,getOwnPropertyNames:YH}=Object;var ZH=Object.prototype.hasOwnProperty;var GG=(U,W,M)=>{M=U!=null?HH(XH(U)):{};let Q=W||!U||!U.__esModule?lG(M,"default",{value:U,enumerable:!0}):M;for(let P of YH(U))if(!ZH.call(Q,P))lG(Q,P,{get:()=>U[P],enumerable:!0});return Q};var sG=(U,W)=>()=>(W||U((W={exports:{}}).exports,W),W.exports);var $G=sG((BH,KG)=>{(function(){function U(G,H){Object.defineProperty(Q.prototype,G,{get:function(){console.warn("%s(...) is deprecated in plain JavaScript React classes. %s",H[0],H[1])}})}function W(G){if(G===null||typeof G!=="object")return null;return G=xG&&G[xG]||G["@@iterator"],typeof G==="function"?G:null}function M(G,H){G=(G=G.constructor)&&(G.displayName||G.name)||"ReactClass";var Y=G+"."+H;VG[Y]||(console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",H,G),VG[Y]=!0)}function Q(G,H,Y){this.props=G,this.context=H,this.refs=wG,this.updater=Y||SG}function P(){}function T(G,H,Y){this.props=G,this.context=H,this.refs=wG,this.updater=Y||SG}function C(){}function D(G){return""+G}function v(G){try{D(G);var H=!1}catch($){H=!0}if(H){H=console;var Y=H.error,B=typeof Symbol==="function"&&Symbol.toStringTag&&G[Symbol.toStringTag]||G.constructor.name||"Object";return Y.call(H,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",B),D(G)}}function x(G){if(G==null)return null;if(typeof G==="function")return G.$$typeof===rG?null:G.displayName||G.name||null;if(typeof G==="string")return G;switch(G){case n:return"Fragment";case R:return"Profiler";case X:return"StrictMode";case a:return"Suspense";case I:return"SuspenseList";case JG:return"Activity"}if(typeof G==="object")switch(typeof G.tag==="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),G.$$typeof){case zG:return"Portal";case E:return G.displayName||"Context";case K:return(G._context.displayName||"Context")+".Consumer";case f:var H=G.render;return G=G.displayName,G||(G=H.displayName||H.name||"",G=G!==""?"ForwardRef("+G+")":"ForwardRef"),G;case b:return H=G.displayName||null,H!==null?H:x(G.type)||"Memo";case j:H=G._payload,G=G._init;try{return x(G(H))}catch(Y){}}return null}function g(G){if(G===n)return"<>";if(typeof G==="object"&&G!==null&&G.$$typeof===j)return"<...>";try{var H=x(G);return H?"<"+H+">":"<...>"}catch(Y){return"<...>"}}function k(){var G=z.A;return G===null?null:G.getOwner()}function V(){return Error("react-stack-top-frame")}function l(G){if(LG.call(G,"key")){var H=Object.getOwnPropertyDescriptor(G,"key").get;if(H&&H.isReactWarning)return!1}return G.key!==void 0}function YG(G,H){function Y(){bG||(bG=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",H))}Y.isReactWarning=!0,Object.defineProperty(G,"key",{get:Y,configurable:!0})}function F(){var G=x(this.type);return jG[G]||(jG[G]=!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")),G=this.props.ref,G!==void 0?G:null}function N(G,H,Y,B,$,J){var O=Y.ref;return G={$$typeof:WG,type:G,key:H,props:Y,_owner:B},(O!==void 0?O:null)!==null?Object.defineProperty(G,"ref",{enumerable:!1,get:F}):Object.defineProperty(G,"ref",{enumerable:!1,value:null}),G._store={},Object.defineProperty(G._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(G,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(G,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:$}),Object.defineProperty(G,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:J}),Object.freeze&&(Object.freeze(G.props),Object.freeze(G)),G}function _(G,H){return H=N(G.type,H,G.props,G._owner,G._debugStack,G._debugTask),G._store&&(H._store.validated=G._store.validated),H}function w(G){h(G)?G._store&&(G._store.validated=1):typeof G==="object"&&G!==null&&G.$$typeof===j&&(G._payload.status==="fulfilled"?h(G._payload.value)&&G._payload.value._store&&(G._payload.value._store.validated=1):G._store&&(G._store.validated=1))}function h(G){return typeof G==="object"&&G!==null&&G.$$typeof===WG}function _G(G){var H={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(Y){return H[Y]})}function ZG(G,H){return typeof G==="object"&&G!==null&&G.key!=null?(v(G.key),_G(""+G.key)):H.toString(36)}function IG(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status==="string"?G.then(C,C):(G.status="pending",G.then(function(H){G.status==="pending"&&(G.status="fulfilled",G.value=H)},function(H){G.status==="pending"&&(G.status="rejected",G.reason=H)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function u(G,H,Y,B,$){var J=typeof G;if(J==="undefined"||J==="boolean")G=null;var O=!1;if(G===null)O=!0;else switch(J){case"bigint":case"string":case"number":O=!0;break;case"object":switch(G.$$typeof){case WG:case zG:O=!0;break;case j:return O=G._init,u(O(G._payload),H,Y,B,$)}}if(O){O=G,$=$(O);var q=B===""?"."+ZG(O,0):B;return kG($)?(Y="",q!=null&&(Y=q.replace(uG,"$&/")+"/"),u($,H,Y,"",function(d){return d})):$!=null&&(h($)&&($.key!=null&&(O&&O.key===$.key||v($.key)),Y=_($,Y+($.key==null||O&&O.key===$.key?"":(""+$.key).replace(uG,"$&/")+"/")+q),B!==""&&O!=null&&h(O)&&O.key==null&&O._store&&!O._store.validated&&(Y._store.validated=2),$=Y),H.push($)),1}if(O=0,q=B===""?".":B+":",kG(G))for(var L=0;L<G.length;L++)B=G[L],J=q+ZG(B,L),O+=u(B,H,Y,J,$);else if(L=W(G),typeof L==="function")for(L===G.entries&&(hG||console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."),hG=!0),G=L.call(G),L=0;!(B=G.next()).done;)B=B.value,J=q+ZG(B,L++),O+=u(B,H,Y,J,$);else if(J==="object"){if(typeof G.then==="function")return u(IG(G),H,Y,B,$);throw H=String(G),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.")}return O}function y(G,H,Y){if(G==null)return G;var B=[],$=0;return u(G,B,"","",function(J){return H.call(Y,J,$++)}),B}function NG(G){if(G._status===-1){var H=G._ioInfo;H!=null&&(H.start=H.end=performance.now()),H=G._result;var Y=H();if(Y.then(function($){if(G._status===0||G._status===-1){G._status=1,G._result=$;var J=G._ioInfo;J!=null&&(J.end=performance.now()),Y.status===void 0&&(Y.status="fulfilled",Y.value=$)}},function($){if(G._status===0||G._status===-1){G._status=2,G._result=$;var J=G._ioInfo;J!=null&&(J.end=performance.now()),Y.status===void 0&&(Y.status="rejected",Y.reason=$)}}),H=G._ioInfo,H!=null){H.value=Y;var B=Y.displayName;typeof B==="string"&&(H.name=B)}G._status===-1&&(G._status=0,G._result=Y)}if(G._status===1)return H=G._result,H===void 0&&console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`,H),"default"in H||console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`,H),H.default;throw G._result}function A(){var G=z.H;return G===null&&console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`),G}function BG(){z.asyncTransitions--}function s(G){if(PG===null)try{var H=("require"+Math.random()).slice(0,7);PG=(KG&&KG[H]).call(KG,"timers").setImmediate}catch(Y){PG=function(B){dG===!1&&(dG=!0,typeof MessageChannel>"u"&&console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));var $=new MessageChannel;$.port1.onmessage=B,$.port2.postMessage(void 0)}}return PG(G)}function c(G){return 1<G.length&&typeof AggregateError==="function"?AggregateError(G):G[0]}function i(G,H){H!==FG-1&&console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "),FG=H}function o(G,H,Y){var B=z.actQueue;if(B!==null)if(B.length!==0)try{r(B),s(function(){return o(G,H,Y)});return}catch($){z.thrownErrors.push($)}else z.actQueue=null;0<z.thrownErrors.length?(B=c(z.thrownErrors),z.thrownErrors.length=0,Y(B)):H(G)}function r(G){if(!CG){CG=!0;var H=0;try{for(;H<G.length;H++){var Y=G[H];do{z.didUsePromise=!1;var B=Y(!1);if(B!==null){if(z.didUsePromise){G[H]=Y,G.splice(0,H);return}Y=B}else break}while(1)}G.length=0}catch($){G.splice(0,H+1),z.thrownErrors.push($)}finally{CG=!1}}}typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());var WG=Symbol.for("react.transitional.element"),zG=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),E=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),a=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),b=Symbol.for("react.memo"),j=Symbol.for("react.lazy"),JG=Symbol.for("react.activity"),xG=Symbol.iterator,VG={},SG={isMounted:function(){return!1},enqueueForceUpdate:function(G){M(G,"forceUpdate")},enqueueReplaceState:function(G){M(G,"replaceState")},enqueueSetState:function(G){M(G,"setState")}},gG=Object.assign,wG={};Object.freeze(wG),Q.prototype.isReactComponent={},Q.prototype.setState=function(G,H){if(typeof G!=="object"&&typeof G!=="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,H,"setState")},Q.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};var S={isMounted:["isMounted","Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],replaceState:["replaceState","Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]};for(UG in S)S.hasOwnProperty(UG)&&U(UG,S[UG]);P.prototype=Q.prototype,S=T.prototype=new P,S.constructor=T,gG(S,Q.prototype),S.isPureReactComponent=!0;var kG=Array.isArray,rG=Symbol.for("react.client.reference"),z={H:null,A:null,T:null,S:null,actQueue:null,asyncTransitions:0,isBatchingLegacy:!1,didScheduleLegacyUpdate:!1,didUsePromise:!1,thrownErrors:[],getCurrentStack:null,recentlyCreatedOwnerStacks:0},LG=Object.prototype.hasOwnProperty,fG=console.createTask?console.createTask:function(){return null};S={react_stack_bottom_frame:function(G){return G()}};var bG,mG,jG={},nG=S.react_stack_bottom_frame.bind(S,V)(),aG=fG(g(V)),hG=!1,uG=/\/+/g,yG=typeof reportError==="function"?reportError:function(G){if(typeof window==="object"&&typeof window.ErrorEvent==="function"){var H=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G==="object"&&G!==null&&typeof G.message==="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(H))return}else if(typeof process==="object"&&typeof process.emit==="function"){process.emit("uncaughtException",G);return}console.error(G)},dG=!1,PG=null,FG=0,qG=!1,CG=!1,pG=typeof queueMicrotask==="function"?function(G){queueMicrotask(function(){return queueMicrotask(G)})}:s;S=Object.freeze({__proto__:null,c:function(G){return A().useMemoCache(G)}});var UG={map:y,forEach:function(G,H,Y){y(G,function(){H.apply(this,arguments)},Y)},count:function(G){var H=0;return y(G,function(){H++}),H},toArray:function(G){return y(G,function(H){return H})||[]},only:function(G){if(!h(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};BH.Activity=JG,BH.Children=UG,BH.Component=Q,BH.Fragment=n,BH.Profiler=R,BH.PureComponent=T,BH.StrictMode=X,BH.Suspense=a,BH.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,BH.__COMPILER_RUNTIME=S,BH.act=function(G){var H=z.actQueue,Y=FG;FG++;var B=z.actQueue=H!==null?H:[],$=!1;try{var J=G()}catch(L){z.thrownErrors.push(L)}if(0<z.thrownErrors.length)throw i(H,Y),G=c(z.thrownErrors),z.thrownErrors.length=0,G;if(J!==null&&typeof J==="object"&&typeof J.then==="function"){var O=J;return pG(function(){$||qG||(qG=!0,console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"))}),{then:function(L,d){$=!0,O.then(function(e){if(i(H,Y),Y===0){try{r(B),s(function(){return o(e,L,d)})}catch(GH){z.thrownErrors.push(GH)}if(0<z.thrownErrors.length){var eG=c(z.thrownErrors);z.thrownErrors.length=0,d(eG)}}else L(e)},function(e){i(H,Y),0<z.thrownErrors.length?(e=c(z.thrownErrors),z.thrownErrors.length=0,d(e)):d(e)})}}}var q=J;if(i(H,Y),Y===0&&(r(B),B.length!==0&&pG(function(){$||qG||(qG=!0,console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"))}),z.actQueue=null),0<z.thrownErrors.length)throw G=c(z.thrownErrors),z.thrownErrors.length=0,G;return{then:function(L,d){$=!0,Y===0?(z.actQueue=B,s(function(){return o(q,L,d)})):L(q)}}},BH.cache=function(G){return function(){return G.apply(null,arguments)}},BH.cacheSignal=function(){return null},BH.captureOwnerStack=function(){var G=z.getCurrentStack;return G===null?null:G()},BH.cloneElement=function(G,H,Y){if(G===null||G===void 0)throw Error("The argument must be a React element, but you passed "+G+".");var B=gG({},G.props),$=G.key,J=G._owner;if(H!=null){var O;G:{if(LG.call(H,"ref")&&(O=Object.getOwnPropertyDescriptor(H,"ref").get)&&O.isReactWarning){O=!1;break G}O=H.ref!==void 0}O&&(J=k()),l(H)&&(v(H.key),$=""+H.key);for(q in H)!LG.call(H,q)||q==="key"||q==="__self"||q==="__source"||q==="ref"&&H.ref===void 0||(B[q]=H[q])}var q=arguments.length-2;if(q===1)B.children=Y;else if(1<q){O=Array(q);for(var L=0;L<q;L++)O[L]=arguments[L+2];B.children=O}B=N(G.type,$,B,J,G._debugStack,G._debugTask);for($=2;$<arguments.length;$++)w(arguments[$]);return B},BH.createContext=function(G){return G={$$typeof:E,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:K,_context:G},G._currentRenderer=null,G._currentRenderer2=null,G},BH.createElement=function(G,H,Y){for(var B=2;B<arguments.length;B++)w(arguments[B]);B={};var $=null;if(H!=null)for(L in mG||!("__self"in H)||"key"in H||(mG=!0,console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")),l(H)&&(v(H.key),$=""+H.key),H)LG.call(H,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(B[L]=H[L]);var J=arguments.length-2;if(J===1)B.children=Y;else if(1<J){for(var O=Array(J),q=0;q<J;q++)O[q]=arguments[q+2];Object.freeze&&Object.freeze(O),B.children=O}if(G&&G.defaultProps)for(L in J=G.defaultProps,J)B[L]===void 0&&(B[L]=J[L]);$&&YG(B,typeof G==="function"?G.displayName||G.name||"Unknown":G);var L=1e4>z.recentlyCreatedOwnerStacks++;return N(G,$,B,k(),L?Error("react-stack-top-frame"):nG,L?fG(g(G)):aG)},BH.createRef=function(){var G={current:null};return Object.seal(G),G},BH.forwardRef=function(G){G!=null&&G.$$typeof===b?console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."):typeof G!=="function"?console.error("forwardRef requires a render function but was given %s.",G===null?"null":typeof G):G.length!==0&&G.length!==2&&console.error("forwardRef render functions accept exactly two parameters: props and ref. %s",G.length===1?"Did you forget to use the ref parameter?":"Any additional parameter will be undefined."),G!=null&&G.defaultProps!=null&&console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");var H={$$typeof:f,render:G},Y;return Object.defineProperty(H,"displayName",{enumerable:!1,configurable:!0,get:function(){return Y},set:function(B){Y=B,G.name||G.displayName||(Object.defineProperty(G,"name",{value:B}),G.displayName=B)}}),H},BH.isValidElement=h,BH.lazy=function(G){G={_status:-1,_result:G};var H={$$typeof:j,_payload:G,_init:NG},Y={name:"lazy",start:-1,end:-1,value:null,owner:null,debugStack:Error("react-stack-top-frame"),debugTask:console.createTask?console.createTask("lazy()"):null};return G._ioInfo=Y,H._debugInfo=[{awaited:Y}],H},BH.memo=function(G,H){G==null&&console.error("memo: The first argument must be a component. Instead received: %s",G===null?"null":typeof G),H={$$typeof:b,type:G,compare:H===void 0?null:H};var Y;return Object.defineProperty(H,"displayName",{enumerable:!1,configurable:!0,get:function(){return Y},set:function(B){Y=B,G.name||G.displayName||(Object.defineProperty(G,"name",{value:B}),G.displayName=B)}}),H},BH.startTransition=function(G){var H=z.T,Y={};Y._updatedFibers=new Set,z.T=Y;try{var B=G(),$=z.S;$!==null&&$(Y,B),typeof B==="object"&&B!==null&&typeof B.then==="function"&&(z.asyncTransitions++,B.then(BG,BG),B.then(C,yG))}catch(J){yG(J)}finally{H===null&&Y._updatedFibers&&(G=Y._updatedFibers.size,Y._updatedFibers.clear(),10<G&&console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")),H!==null&&Y.types!==null&&(H.types!==null&&H.types!==Y.types&&console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."),H.types=Y.types),z.T=H}},BH.unstable_useCacheRefresh=function(){return A().useCacheRefresh()},BH.use=function(G){return A().use(G)},BH.useActionState=function(G,H,Y){return A().useActionState(G,H,Y)},BH.useCallback=function(G,H){return A().useCallback(G,H)},BH.useContext=function(G){var H=A();return G.$$typeof===K&&console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"),H.useContext(G)},BH.useDebugValue=function(G,H){return A().useDebugValue(G,H)},BH.useDeferredValue=function(G,H){return A().useDeferredValue(G,H)},BH.useEffect=function(G,H){return G==null&&console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"),A().useEffect(G,H)},BH.useEffectEvent=function(G){return A().useEffectEvent(G)},BH.useId=function(){return A().useId()},BH.useImperativeHandle=function(G,H,Y){return A().useImperativeHandle(G,H,Y)},BH.useInsertionEffect=function(G,H){return G==null&&console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"),A().useInsertionEffect(G,H)},BH.useLayoutEffect=function(G,H){return G==null&&console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"),A().useLayoutEffect(G,H)},BH.useMemo=function(G,H){return A().useMemo(G,H)},BH.useOptimistic=function(G,H){return A().useOptimistic(G,H)},BH.useReducer=function(G,H,Y){return A().useReducer(G,H,Y)},BH.useRef=function(G){return A().useRef(G)},BH.useState=function(G){return A().useState(G)},BH.useSyncExternalStore=function(G,H,Y){return A().useSyncExternalStore(G,H,Y)},BH.useTransition=function(){return A().useTransition()},BH.version="19.2.0",typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop==="function"&&__REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error())})()});var EG=sG((RH)=>{var t=GG($G(),1);(function(){function U(X){if(X==null)return null;if(typeof X==="function")return X.$$typeof===A?null:X.displayName||X.name||null;if(typeof X==="string")return X;switch(X){case F:return"Fragment";case _:return"Profiler";case N:return"StrictMode";case ZG:return"Suspense";case IG:return"SuspenseList";case NG:return"Activity"}if(typeof X==="object")switch(typeof X.tag==="number"&&console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."),X.$$typeof){case YG:return"Portal";case h:return X.displayName||"Context";case w:return(X._context.displayName||"Context")+".Consumer";case _G:var R=X.render;return X=X.displayName,X||(X=R.displayName||R.name||"",X=X!==""?"ForwardRef("+X+")":"ForwardRef"),X;case u:return R=X.displayName||null,R!==null?R:U(X.type)||"Memo";case y:R=X._payload,X=X._init;try{return U(X(R))}catch(K){}}return null}function W(X){return""+X}function M(X){try{W(X);var R=!1}catch(f){R=!0}if(R){R=console;var K=R.error,E=typeof Symbol==="function"&&Symbol.toStringTag&&X[Symbol.toStringTag]||X.constructor.name||"Object";return K.call(R,"The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",E),W(X)}}function Q(X){if(X===F)return"<>";if(typeof X==="object"&&X!==null&&X.$$typeof===y)return"<...>";try{var R=U(X);return R?"<"+R+">":"<...>"}catch(K){return"<...>"}}function P(){var X=BG.A;return X===null?null:X.getOwner()}function T(){return Error("react-stack-top-frame")}function C(X){if(s.call(X,"key")){var R=Object.getOwnPropertyDescriptor(X,"key").get;if(R&&R.isReactWarning)return!1}return X.key!==void 0}function D(X,R){function K(){o||(o=!0,console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",R))}K.isReactWarning=!0,Object.defineProperty(X,"key",{get:K,configurable:!0})}function v(){var X=U(this.type);return r[X]||(r[X]=!0,console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")),X=this.props.ref,X!==void 0?X:null}function x(X,R,K,E,f,a){var I=K.ref;return X={$$typeof:l,type:X,key:R,props:K,_owner:E},(I!==void 0?I:null)!==null?Object.defineProperty(X,"ref",{enumerable:!1,get:v}):Object.defineProperty(X,"ref",{enumerable:!1,value:null}),X._store={},Object.defineProperty(X._store,"validated",{configurable:!1,enumerable:!1,writable:!0,value:0}),Object.defineProperty(X,"_debugInfo",{configurable:!1,enumerable:!1,writable:!0,value:null}),Object.defineProperty(X,"_debugStack",{configurable:!1,enumerable:!1,writable:!0,value:f}),Object.defineProperty(X,"_debugTask",{configurable:!1,enumerable:!1,writable:!0,value:a}),Object.freeze&&(Object.freeze(X.props),Object.freeze(X)),X}function g(X,R,K,E,f,a){var I=R.children;if(I!==void 0)if(E)if(c(I)){for(E=0;E<I.length;E++)k(I[E]);Object.freeze&&Object.freeze(I)}else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");else k(I);if(s.call(R,"key")){I=U(X);var b=Object.keys(R).filter(function(JG){return JG!=="key"});E=0<b.length?"{key: someKey, "+b.join(": ..., ")+": ...}":"{key: someKey}",n[I+E]||(b=0<b.length?"{"+b.join(": ..., ")+": ...}":"{}",console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,E,I,b,I),n[I+E]=!0)}if(I=null,K!==void 0&&(M(K),I=""+K),C(R)&&(M(R.key),I=""+R.key),"key"in R){K={};for(var j in R)j!=="key"&&(K[j]=R[j])}else K=R;return I&&D(K,typeof X==="function"?X.displayName||X.name||"Unknown":X),x(X,I,K,P(),f,a)}function k(X){V(X)?X._store&&(X._store.validated=1):typeof X==="object"&&X!==null&&X.$$typeof===y&&(X._payload.status==="fulfilled"?V(X._payload.value)&&X._payload.value._store&&(X._payload.value._store.validated=1):X._store&&(X._store.validated=1))}function V(X){return typeof X==="object"&&X!==null&&X.$$typeof===l}var l=Symbol.for("react.transitional.element"),YG=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),_=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),h=Symbol.for("react.context"),_G=Symbol.for("react.forward_ref"),ZG=Symbol.for("react.suspense"),IG=Symbol.for("react.suspense_list"),u=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),NG=Symbol.for("react.activity"),A=Symbol.for("react.client.reference"),BG=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,s=Object.prototype.hasOwnProperty,c=Array.isArray,i=console.createTask?console.createTask:function(){return null};t={react_stack_bottom_frame:function(X){return X()}};var o,r={},WG=t.react_stack_bottom_frame.bind(t,T)(),zG=i(Q(T)),n={};RH.Fragment=F,RH.jsxDEV=function(X,R,K,E){var f=1e4>BG.recentlyCreatedOwnerStacks++;return g(X,R,K,E,f?Error("react-stack-top-frame"):WG,f?i(Q(X)):zG)}})()});var XG=GG($G(),1);var AG=GG($G(),1);var cG=(U)=>U.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),WH=(U)=>U.replace(/^([A-Z])|[\s-_]+(\w)/g,(W,M,Q)=>Q?Q.toUpperCase():M.toLowerCase()),DG=(U)=>{let W=WH(U);return W.charAt(0).toUpperCase()+W.slice(1)},TG=(...U)=>U.filter((W,M,Q)=>{return Boolean(W)&&W.trim()!==""&&Q.indexOf(W)===M}).join(" ").trim(),iG=(U)=>{for(let W in U)if(W.startsWith("aria-")||W==="role"||W==="title")return!0};var MG=GG($G(),1);var tG={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var oG=MG.forwardRef(({color:U="currentColor",size:W=24,strokeWidth:M=2,absoluteStrokeWidth:Q,className:P="",children:T,iconNode:C,...D},v)=>MG.createElement("svg",{ref:v,...tG,width:W,height:W,stroke:U,strokeWidth:Q?Number(M)*24/Number(W):M,className:TG("lucide",P),...!T&&!iG(D)&&{"aria-hidden":"true"},...D},[...C.map(([x,g])=>MG.createElement(x,g)),...Array.isArray(T)?T:[T]]));var m=(U,W)=>{let M=AG.forwardRef(({className:Q,...P},T)=>AG.createElement(oG,{ref:T,iconNode:W,className:TG(`lucide-${cG(DG(U))}`,`lucide-${U}`,Q),...P}));return M.displayName=DG(U),M};var UH=[["rect",{x:"14",y:"14",width:"4",height:"6",rx:"2",key:"p02svl"}],["rect",{x:"6",y:"4",width:"4",height:"6",rx:"2",key:"xm4xkj"}],["path",{d:"M6 20h4",key:"1i6q5t"}],["path",{d:"M14 10h4",key:"ru81e7"}],["path",{d:"M6 14h2v6",key:"16z9wg"}],["path",{d:"M14 4h2v6",key:"1idq9u"}]],QG=m("binary",UH);var $H=[["path",{d:"m16 18 6-6-6-6",key:"eg8j8"}],["path",{d:"m8 6-6 6 6 6",key:"ppft3o"}]],OG=m("code",$H);var MH=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],HG=m("download",MH);var QH=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]],p=m("file-braces",QH);var OH=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],RG=m("search",OH);var Z=GG(EG(),1);class vG{header;dictionary;merkleNodes;columnStorage;indexTable;nextDictId=1;constructor(){this.header={magic:"QOBJ",version:1,flags:0},this.dictionary={count:0,values:new Map,reverseMap:new Map},this.merkleNodes=new Map,this.columnStorage={name:"users",columns:new Map},this.indexTable={map:new Map}}addToDictionary(U){if(this.dictionary.reverseMap.has(U))return this.dictionary.reverseMap.get(U);let W=this.nextDictId++;return this.dictionary.values.set(W,U),this.dictionary.reverseMap.set(U,W),this.dictionary.count++,W}createMerkleHash(U){let W=Object.keys(U).sort(),M=W.map((P)=>U[P]).join(","),Q=`object:${W.join(",")}:${M}`;return this.simpleHash(Q)}simpleHash(U){let W=0;for(let M=0;M<U.length;M++){let Q=U.charCodeAt(M);W=(W<<5)-W+Q,W=W&W}return`h${Math.abs(W).toString(16)}`}encode(U){let W=[],M=[],Q=[],P=[];U.forEach((T)=>{let[C,D]=Object.entries(T)[0],v=this.addToDictionary(C);W.push(v);let x=this.addToDictionary(D.email),g=this.addToDictionary(D.username);Q.push(x),P.push(g);let k={[this.addToDictionary("email")]:x,[this.addToDictionary("username")]:g},V=this.createMerkleHash(k);this.merkleNodes.set(V,{hash:V,data:k}),M.push(V),this.indexTable.map.set(C,V)}),this.columnStorage.columns.set("keys",W),this.columnStorage.columns.set("hashes",M.map((T)=>this.addToDictionary(T))),this.columnStorage.columns.set("email",Q),this.columnStorage.columns.set("username",P)}search(U){let W=this.indexTable.map.get(U);if(!W)return null;let M=this.merkleNodes.get(W);if(!M)return null;let Q={};for(let[P,T]of Object.entries(M.data)){let C=this.dictionary.values.get(parseInt(P)),D=this.dictionary.values.get(T);if(C&&D)Q[C]=D}return Q}decode(){let U=this.columnStorage.columns.get("keys")||[],W=this.columnStorage.columns.get("email")||[],M=this.columnStorage.columns.get("username")||[];return U.map((Q,P)=>{let T=this.dictionary.values.get(Q),C=this.dictionary.values.get(W[P]),D=this.dictionary.values.get(M[P]);return{[T]:{email:C,username:D}}})}serialize(){return JSON.stringify({header:this.header,dictionary:Array.from(this.dictionary.values.entries()),merkleNodes:Array.from(this.merkleNodes.entries()).map(([U,W])=>({hash:U,data:W.data})),columns:Object.fromEntries(this.columnStorage.columns),index:Object.fromEntries(this.indexTable.map)})}static deserialize(U){let W=JSON.parse(U),M=new vG;return M.header=W.header,M.dictionary.values=new Map(W.dictionary),M.dictionary.count=W.dictionary.length,W.dictionary.forEach(([Q,P])=>{M.dictionary.reverseMap.set(P,Q)}),M.nextDictId=Math.max(...Array.from(M.dictionary.values.keys()))+1,W.merkleNodes.forEach((Q)=>{M.merkleNodes.set(Q.hash,{hash:Q.hash,data:Q.data})}),Object.entries(W.columns).forEach(([Q,P])=>{M.columnStorage.columns.set(Q,P)}),M.indexTable.map=new Map(Object.entries(W.index)),M}getStats(){let U=JSON.stringify(this.decode()).length,W=this.serialize().length;return{dictionarySize:this.dictionary.count,merkleNodesCount:this.merkleNodes.size,columnsCount:this.columnStorage.columns.size,indexSize:this.indexTable.map.size,estimatedJsonSize:U,estimatedQObjSize:W,compressionRatio:((1-W/U)*100).toFixed(1)}}inspect(){return{header:this.header,dictionary:Array.from(this.dictionary.values.entries()),merkleNodes:Array.from(this.merkleNodes.entries()),columns:Object.fromEntries(this.columnStorage.columns),index:Object.fromEntries(this.indexTable.map)}}}function zH(){let[U,W]=XG.useState(`[
  {
    "user1": {
      "email": "user1@exemple.com",
      "username": "user1"
    }
  },
  {
    "user2": {
      "email": "user2@exemple.com",
      "username": "user2"
    }
  },
  {
    "aurk": {
      "email": "aurk@exemple.com",
      "username": "aurk le best"
    }
  },
  {
    "zoulou_awkijd": {
      "email": "audi@gmail.com",
      "username": "Zoulou19_power"
    }
  }
]`),[M,Q]=XG.useState(null),[P,T]=XG.useState(""),[C,D]=XG.useState(null),[v,x]=XG.useState("stats"),g=()=>{try{let F=JSON.parse(U),N=new vG;N.encode(F),Q(N),D(null)}catch(F){alert("JSON invalide: "+F)}},k=()=>{if(!M||!P)return;let F=M.search(P);D(F)},V=()=>{if(!M)return;let F=M.serialize(),N=new Blob([F],{type:"application/octet-stream"}),_=URL.createObjectURL(N),w=document.createElement("a");w.href=_,w.download="data.qobj",w.click(),URL.revokeObjectURL(_)},l=()=>{let N=new Blob([`// QObject Library v1.0.0
// Format de fichier optimisé avec superposition de données

export class QObject {
  private header: any;
  private dictionary: any;
  private merkleNodes: Map<string, any>;
  private columnStorage: any;
  private indexTable: any;
  private nextDictId: number = 1;

  constructor() {
    this.header = { magic: 'QOBJ', version: 1, flags: 0 };
    this.dictionary = { count: 0, values: new Map(), reverseMap: new Map() };
    this.merkleNodes = new Map();
    this.columnStorage = { name: 'users', columns: new Map() };
    this.indexTable = { map: new Map() };
  }

  private addToDictionary(value: string): number {
    if (this.dictionary.reverseMap.has(value)) {
      return this.dictionary.reverseMap.get(value);
    }
    const id = this.nextDictId++;
    this.dictionary.values.set(id, value);
    this.dictionary.reverseMap.set(value, id);
    this.dictionary.count++;
    return id;
  }

  private createMerkleHash(obj: Record<string, number>): string {
    const keys = Object.keys(obj).sort();
    const values = keys.map(k => obj[k]).join(',');
    const hashInput = \`object:\${keys.join(',')}: \${values}\`;
    return this.simpleHash(hashInput);
  }

  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return \`h\${Math.abs(hash).toString(16)}\`;
  }

  encode(jsonData: any[]): void {
    const keys: number[] = [];
    const hashes: string[] = [];
    const emailIds: number[] = [];
    const usernameIds: number[] = [];

    jsonData.forEach(item => {
      const [key, value] = Object.entries(item)[0];
      
      const keyId = this.addToDictionary(key);
      keys.push(keyId);

      const emailId = this.addToDictionary(value.email);
      const usernameId = this.addToDictionary(value.username);
      
      emailIds.push(emailId);
      usernameIds.push(usernameId);

      const nodeData = {
        [this.addToDictionary('email')]: emailId,
        [this.addToDictionary('username')]: usernameId
      };
      const hash = this.createMerkleHash(nodeData);
      this.merkleNodes.set(hash, { hash, data: nodeData });
      hashes.push(hash);

      this.indexTable.map.set(key, hash);
    });

    this.columnStorage.columns.set('keys', keys);
    this.columnStorage.columns.set('hashes', hashes.map(h => this.addToDictionary(h)));
    this.columnStorage.columns.set('email', emailIds);
    this.columnStorage.columns.set('username', usernameIds);
  }

  search(key: string): any | null {
    const hash = this.indexTable.map.get(key);
    if (!hash) return null;

    const node = this.merkleNodes.get(hash);
    if (!node) return null;

    const result: any = {};
    for (const [fieldId, valueId] of Object.entries(node.data)) {
      const fieldName = this.dictionary.values.get(parseInt(fieldId));
      const value = this.dictionary.values.get(valueId);
      if (fieldName && value) {
        result[fieldName] = value;
      }
    }
    return result;
  }

  decode(): any[] {
    const keys = this.columnStorage.columns.get('keys') || [];
    const emailIds = this.columnStorage.columns.get('email') || [];
    const usernameIds = this.columnStorage.columns.get('username') || [];

    return keys.map((keyId, index) => {
      const key = this.dictionary.values.get(keyId);
      const email = this.dictionary.values.get(emailIds[index]);
      const username = this.dictionary.values.get(usernameIds[index]);
      
      return {
        [key]: {
          email,
          username
        }
      };
    });
  }

  serialize(): string {
    return JSON.stringify({
      header: this.header,
      dictionary: Array.from(this.dictionary.values.entries()),
      merkleNodes: Array.from(this.merkleNodes.entries()).map(([hash, node]) => ({
        hash,
        data: node.data
      })),
      columns: Object.fromEntries(this.columnStorage.columns),
      index: Object.fromEntries(this.indexTable.map)
    });
  }

  static deserialize(qobjString: string): QObject {
    const data = JSON.parse(qobjString);
    const qobj = new QObject();
    
    qobj.header = data.header;
    qobj.dictionary.values = new Map(data.dictionary);
    qobj.dictionary.count = data.dictionary.length;
    
    data.dictionary.forEach(([id, value]) => {
      qobj.dictionary.reverseMap.set(value, id);
    });
    
    qobj.nextDictId = Math.max(...Array.from(qobj.dictionary.values.keys())) + 1;
    
    data.merkleNodes.forEach((node) => {
      qobj.merkleNodes.set(node.hash, { hash: node.hash, data: node.data });
    });
    
    Object.entries(data.columns).forEach(([name, values]) => {
      qobj.columnStorage.columns.set(name, values);
    });
    
    qobj.indexTable.map = new Map(Object.entries(data.index));
    
    return qobj;
  }

  getStats() {
    const jsonSize = JSON.stringify(this.decode()).length;
    const qobjSize = this.serialize().length;
    
    return {
      dictionarySize: this.dictionary.count,
      merkleNodesCount: this.merkleNodes.size,
      columnsCount: this.columnStorage.columns.size,
      indexSize: this.indexTable.map.size,
      estimatedJsonSize: jsonSize,
      estimatedQObjSize: qobjSize,
      compressionRatio: ((1 - qobjSize / jsonSize) * 100).toFixed(1)
    };
  }
}

// === EXEMPLE D'UTILISATION ===
/*
const data = [
  { "user1": { "email": "u1@ex.com", "username": "user1" } },
  { "user2": { "email": "u2@ex.com", "username": "user2" } }
];

const qobj = new QObject();
qobj.encode(data);

// Sauvegarder
const content = qobj.serialize();
fs.writeFileSync('data.qobj', content);

// Charger
const loaded = QObject.deserialize(content);
const user = loaded.search('user1');
console.log(user);
*/
`],{type:"text/plain"}),_=URL.createObjectURL(N),w=document.createElement("a");w.href=_,w.download="qobject.ts",w.click(),URL.revokeObjectURL(_)},YG=()=>{if(!M&&v!=="usage")return null;if(v==="usage")return Z.jsxDEV("div",{className:"space-y-4 text-sm",children:[Z.jsxDEV("div",{className:"bg-gray-900 text-green-400 p-4 rounded font-mono overflow-x-auto text-xs",children:Z.jsxDEV("pre",{children:`// 1. Créer et encoder
const qobj = new QObject();
qobj.encode(jsonData);

// 2. Sauvegarder
const content = qobj.serialize();
fs.writeFileSync('data.qobj', content);

// 3. Charger
const loaded = QObject.deserialize(content);

// 4. Recherche O(1)
const user = loaded.search('user1');

// 5. Décoder en JSON
const json = loaded.decode();`},void 0,!1,void 0,this)},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"space-y-2",children:[Z.jsxDEV("h3",{className:"font-semibold text-gray-800",children:"\uD83C\uDFAF Fonctionnalités"},void 0,!1,void 0,this),Z.jsxDEV("ul",{className:"space-y-1 text-gray-700 text-xs",children:[Z.jsxDEV("li",{children:"✅ Recherche O(1) par clé"},void 0,!1,void 0,this),Z.jsxDEV("li",{children:"✅ Compression automatique"},void 0,!1,void 0,this),Z.jsxDEV("li",{children:"✅ Merkle Tree intégré"},void 0,!1,void 0,this),Z.jsxDEV("li",{children:"✅ Columnar storage"},void 0,!1,void 0,this),Z.jsxDEV("li",{children:"✅ Serialize/Deserialize"},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this);let F=M.inspect(),N=M.getStats();switch(v){case"stats":return Z.jsxDEV("div",{className:"space-y-3",children:[Z.jsxDEV("div",{className:"grid grid-cols-2 gap-4",children:[Z.jsxDEV("div",{className:"bg-blue-50 p-4 rounded",children:[Z.jsxDEV("div",{className:"text-sm text-gray-600",children:"Taille JSON"},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"text-2xl font-bold text-blue-600",children:[N.estimatedJsonSize," bytes"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"bg-green-50 p-4 rounded",children:[Z.jsxDEV("div",{className:"text-sm text-gray-600",children:"Taille QObj"},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"text-2xl font-bold text-green-600",children:[N.estimatedQObjSize," bytes"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"bg-purple-50 p-4 rounded",children:[Z.jsxDEV("div",{className:"text-sm text-gray-600",children:"Compression"},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"text-3xl font-bold text-purple-600",children:[N.compressionRatio,"%"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"grid grid-cols-2 gap-2 text-sm",children:[Z.jsxDEV("div",{children:["Dictionary: ",N.dictionarySize]},void 0,!0,void 0,this),Z.jsxDEV("div",{children:["Merkle: ",N.merkleNodesCount]},void 0,!0,void 0,this),Z.jsxDEV("div",{children:["Colonnes: ",N.columnsCount]},void 0,!0,void 0,this),Z.jsxDEV("div",{children:["Index: ",N.indexSize]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this);case"dictionary":return Z.jsxDEV("div",{className:"space-y-1 text-xs font-mono max-h-96 overflow-y-auto",children:F.dictionary.map(([_,w])=>Z.jsxDEV("div",{className:"flex gap-2",children:[Z.jsxDEV("span",{className:"text-gray-500",children:["[",_,"]"]},void 0,!0,void 0,this),Z.jsxDEV("span",{className:"text-green-700",children:['"',w,'"']},void 0,!0,void 0,this)]},_,!0,void 0,this))},void 0,!1,void 0,this);case"merkle":return Z.jsxDEV("div",{className:"space-y-2 text-xs font-mono max-h-96 overflow-y-auto",children:F.merkleNodes.map(([_,w])=>Z.jsxDEV("div",{className:"border-l-2 border-blue-400 pl-2",children:[Z.jsxDEV("div",{className:"text-blue-600 font-bold",children:_},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"text-gray-600 text-xs",children:JSON.stringify(w.data)},void 0,!1,void 0,this)]},_,!0,void 0,this))},void 0,!1,void 0,this);case"columns":return Z.jsxDEV("div",{className:"space-y-2 text-xs font-mono",children:Object.entries(F.columns).map(([_,w])=>Z.jsxDEV("div",{children:[Z.jsxDEV("div",{className:"font-bold text-purple-600",children:["users.",_]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"text-gray-700 ml-2",children:["[",w.join(", "),"]"]},void 0,!0,void 0,this)]},_,!0,void 0,this))},void 0,!1,void 0,this);case"index":return Z.jsxDEV("div",{className:"space-y-1 text-xs font-mono max-h-96 overflow-y-auto",children:Object.entries(F.index).map(([_,w])=>Z.jsxDEV("div",{className:"flex gap-2",children:[Z.jsxDEV("span",{className:"text-orange-600",children:['"',_,'"']},void 0,!0,void 0,this),Z.jsxDEV("span",{className:"text-gray-400",children:"→"},void 0,!1,void 0,this),Z.jsxDEV("span",{className:"text-blue-600",children:w},void 0,!1,void 0,this)]},_,!0,void 0,this))},void 0,!1,void 0,this)}};return Z.jsxDEV("div",{className:"min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6",children:Z.jsxDEV("div",{className:"max-w-7xl mx-auto space-y-6",children:[Z.jsxDEV("div",{className:"text-center space-y-2",children:[Z.jsxDEV("h1",{className:"text-4xl font-bold text-gray-800",children:"QObject Format"},void 0,!1,void 0,this),Z.jsxDEV("p",{className:"text-gray-600",children:"Format optimisé avec superposition de données"},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"flex gap-3 justify-center pt-2 flex-wrap",children:[Z.jsxDEV("button",{onClick:l,className:"px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center gap-2",children:[Z.jsxDEV(HG,{className:"w-4 h-4"},void 0,!1,void 0,this),"Télécharger qobject.ts"]},void 0,!0,void 0,this),M&&Z.jsxDEV("button",{onClick:V,className:"px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center gap-2",children:[Z.jsxDEV(HG,{className:"w-4 h-4"},void 0,!1,void 0,this),"Télécharger data.qobj"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"grid md:grid-cols-2 gap-6",children:[Z.jsxDEV("div",{className:"bg-white rounded-lg shadow-lg p-6 space-y-4",children:[Z.jsxDEV("div",{className:"flex items-center gap-2 text-lg font-semibold text-gray-800",children:[Z.jsxDEV(p,{className:"w-5 h-5"},void 0,!1,void 0,this),"Données JSON"]},void 0,!0,void 0,this),Z.jsxDEV("textarea",{value:U,onChange:(F)=>W(F.target.value),className:"w-full h-96 p-3 border rounded font-mono text-sm"},void 0,!1,void 0,this),Z.jsxDEV("button",{onClick:g,className:"w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2",children:[Z.jsxDEV(QG,{className:"w-5 h-5"},void 0,!1,void 0,this),"Encoder en QObject"]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"bg-white rounded-lg shadow-lg p-6 space-y-4",children:[Z.jsxDEV("div",{className:"flex items-center gap-2 text-lg font-semibold text-gray-800",children:[Z.jsxDEV(OG,{className:"w-5 h-5"},void 0,!1,void 0,this),"Structure QObject"]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"flex gap-2 flex-wrap",children:["usage","stats","dictionary","merkle","columns","index"].map((F)=>Z.jsxDEV("button",{onClick:()=>x(F),className:`px-3 py-1.5 rounded text-xs font-medium transition ${v===F?"bg-blue-600 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`,children:F==="usage"?"\uD83D\uDCD6":F.charAt(0).toUpperCase()+F.slice(1)},F,!1,void 0,this))},void 0,!1,void 0,this),Z.jsxDEV("div",{className:"bg-gray-50 rounded-lg p-4 min-h-[320px] max-h-[400px] overflow-y-auto",children:YG()},void 0,!1,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this),M&&Z.jsxDEV("div",{className:"bg-white rounded-lg shadow-lg p-6 space-y-4",children:[Z.jsxDEV("div",{className:"flex items-center gap-2 text-lg font-semibold text-gray-800",children:[Z.jsxDEV(RG,{className:"w-5 h-5"},void 0,!1,void 0,this),"Recherche rapide O(1)"]},void 0,!0,void 0,this),Z.jsxDEV("div",{className:"flex gap-3",children:[Z.jsxDEV("input",{type:"text",value:P,onChange:(F)=>T(F.target.value),placeholder:"ex: user1, aurk...",className:"flex-1 px-4 py-2 border rounded-lg",onKeyPress:(F)=>F.key==="Enter"&&k()},void 0,!1,void 0,this),Z.jsxDEV("button",{onClick:k,className:"px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition",children:"Rechercher"},void 0,!1,void 0,this)]},void 0,!0,void 0,this),C&&Z.jsxDEV("div",{className:"bg-green-50 border border-green-200 rounded-lg p-4",children:[Z.jsxDEV("div",{className:"font-semibold text-green-800 mb-2",children:"Résultat:"},void 0,!1,void 0,this),Z.jsxDEV("pre",{className:"text-sm text-gray-700",children:JSON.stringify(C,null,2)},void 0,!1,void 0,this)]},void 0,!0,void 0,this),C===null&&P&&Z.jsxDEV("div",{className:"bg-red-50 border border-red-200 rounded-lg p-4 text-red-700",children:['Aucun résultat pour "',P,'"']},void 0,!0,void 0,this)]},void 0,!0,void 0,this)]},void 0,!0,void 0,this)},void 0,!1,void 0,this)}export{zH as default};

System.register("chunks:///_virtual/eventController.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(e){var t,n,i,o,l,r,u,a,s,c,f;return{setters:[function(e){t=e.applyDecoratedDescriptor,n=e.inheritsLoose,i=e.initializerDefineProperty,o=e.assertThisInitialized},function(e){l=e.cclegacy,r=e._decorator,u=e.Node,a=e.tween,s=e.Vec3,c=e.Animation,f=e.Component}],execute:function(){var p,h,g,b,y,H,w,C,m,v,_,d,z,k,D,E,T;l._RF.push({},"dbb422VzUFE0J6sQopb/5+t","eventController",void 0);var F=r.ccclass,N=r.property;e("eventController",(p=F("eventController"),h=N(u),g=N(u),b=N(u),y=N(u),H=N(u),w=N(u),C=N(u),p((_=t((v=function(e){function t(){for(var t,n=arguments.length,l=new Array(n),r=0;r<n;r++)l[r]=arguments[r];return t=e.call.apply(e,[this].concat(l))||this,i(t,"leftHouse",_,o(t)),i(t,"rightHouse",d,o(t)),i(t,"title_yuyan",z,o(t)),i(t,"title_miaowu",k,o(t)),i(t,"title_hecheng",D,o(t)),i(t,"Cat",E,o(t)),i(t,"cat1",T,o(t)),t}n(t,e);var l=t.prototype;return l.start=function(){this.leftHouse.on(u.EventType.TOUCH_END,this.leftHouseClick,this),this.rightHouse.on(u.EventType.TOUCH_END,this.rightHouseClick,this)},l.leftHouseClick=function(){console.log("leftHouseClick"),this.leftHouse?(a(this.leftHouse).to(.2,{scale:new s(1.134,1.134,1)}).call((function(){console.log("缩放动画完成")})).start(),a(this.title_yuyan).to(.2,{scale:new s(1.134,1.134,1)}).call((function(){console.log("缩放动画完成")})).start()):console.warn("leftHouse node is not assigned")},l.rightHouseClick=function(){(console.log("rightHouseClick"),this.rightHouse)?(a(this.rightHouse).to(.2,{scale:new s(1.134,1.134,1)}).call((function(){console.log("缩放动画完成")})).start(),a(this.title_miaowu).to(.2,{scale:new s(1.134,1.134,1)}).call((function(){console.log("缩放动画完成")})).start(),this.cat1.active=!1,this.Cat.getComponent(c).play()):console.warn("rightHouse node is not assigned")},l.update=function(e){},t}(f)).prototype,"leftHouse",[h],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),d=t(v.prototype,"rightHouse",[g],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),z=t(v.prototype,"title_yuyan",[b],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),k=t(v.prototype,"title_miaowu",[y],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),D=t(v.prototype,"title_hecheng",[H],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),E=t(v.prototype,"Cat",[w],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),T=t(v.prototype,"cat1",[C],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return null}}),m=v))||m));l._RF.pop()}}}));

System.register("chunks:///_virtual/main",["./eventController.ts"],(function(){return{setters:[null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});
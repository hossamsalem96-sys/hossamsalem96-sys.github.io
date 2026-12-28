((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bwd(d,e){var x=null,w=new B.aNY(A.ea()),v=new B.aO1(A.ea()),u=new B.aOx(A.ea()),t=A.nZ(),s=A.c5()
s.sf5(A.e1(new B.bf7(A.cn(t),new B.bf8(s,d),C.X0,w,e,new B.bf5(s,d),C.X1,v,C.X2,u),x,y.H))
return d.dZ(s.bp())},
bf5:function bf5(d,e){this.a=d
this.b=e},
bf6:function bf6(d){this.a=d},
bf8:function bf8(d,e){this.a=d
this.b=e},
bf7:function bf7(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
bf2:function bf2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bf1:function bf1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
beZ:function beZ(d,e,f){this.a=d
this.b=e
this.c=f},
bf3:function bf3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bf0:function bf0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
beY:function beY(d,e,f){this.a=d
this.b=e
this.c=f},
bf4:function bf4(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bf_:function bf_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
beX:function beX(d,e,f){this.a=d
this.b=e
this.c=f},
bSn(d){var x,w,v,u,t,s,r=D.E.dw(d,null)
if(!y.f.b(r))throw A.d(C.rV)
x=r.h(0,"id")
w=r.h(0,"version")
v=r.h(0,"levels")
if(typeof x!="string"||x.length===0||!A.by(w)||!y.j.b(v))throw A.d(C.a4e)
u=J.aJ(v)
if(u.gak(v))throw A.d(C.a47)
t=A.ar(y.N)
s=A.a([],y.h)
for(u=u.gY(v);u.q();)s.push(B.bPk(u.gK(),t))
return new B.a_2(x,w,A.aW(s,y.K))},
bPk(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(!y.f.b(d))throw A.d(C.a4c)
x=d.h(0,"id")
w=d.h(0,"size")
v=d.h(0,"pairs")
if(typeof x!="string"||x.length===0||!e.v(0,x))throw A.d(A.bg("Level id missing or repeated: "+A.u(x),f,f))
if(!A.by(w)||w<5||w>8)throw A.d(A.bg("Level "+x+": size "+A.u(w),f,f))
u=y.j
if(u.b(v)){t=J.aJ(v)
t=t.gD(v)<2||t.gD(v)>6}else t=!0
if(t)throw A.d(A.bg("Level "+x+": needs 2\u20136 pairs",f,f))
s=A.ar(y.aU)
r=A.ar(y.S)
q=A.a([],y.l)
for(t=J.aK(v),p=w*w,o=y.bE;t.q();){n=t.gK()
if(!u.b(n)||J.bz(n)!==3)throw A.d(A.bg("Level "+x+": a pair is [shape, cell, cell]",f,f))
m=J.aJ(n)
l=m.h(n,0)
k=m.h(n,1)
j=m.h(n,2)
i=A.u1(new A.as(C.jU,new B.bcM(l),o))
if(i==null||!s.v(0,i))throw A.d(A.bg("Level "+x+": unknown or repeated shape "+A.u(l),f,f))
for(m=[k,j],h=0;h<2;++h){g=m[h]
if(!A.by(g)||g<0||g>=p||!r.v(0,g))throw A.d(A.bg("Level "+x+": bad or shared cell "+A.u(g),f,f))}k.toString
A.d0(k)
j.toString
q.push(new B.Kc(i,k,A.d0(j)))}return new B.x1(x,w,A.aW(q,y.V))},
as_:function as_(){},
bcM:function bcM(d){this.a=d},
bSo(d){var x,w,v,u,t,s,r,q=D.E.dw(d,null)
if(!y.f.b(q))throw A.d(C.rV)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.by(w)||!A.by(v)||v<=0||!y.j.b(u))throw A.d(C.zE)
t=J.aJ(u)
if(t.gak(u))throw A.d(C.a4b)
s=A.ar(y.N)
r=A.a([],y.d)
for(t=t.gY(u);t.q();)r.push(B.bPm(t.gK(),v,s))
return new B.a_4(x,w,v,A.aW(r,y.F))},
bPm(d,e,f){var x,w,v,u,t=null
if(!y.f.b(d))throw A.d(C.zD)
x=d.h(0,"id")
w=d.h(0,"regions")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bg("Picture id missing or repeated: "+A.u(x),t,t))
if(y.j.b(w)){v=J.aJ(w)
v=v.gD(w)<2||v.gD(w)>64}else v=!0
if(v)throw A.d(A.bg("Picture "+x+": needs 2\u201364 regions",t,t))
v=A.a([],y.e)
for(u=J.aK(w);u.q();)v.push(B.bPn(u.gK(),e,x))
return new B.x2(x,A.aW(v,y.m))},
bPn(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(!y.j.b(d)||J.i3(d))throw A.d(A.bg("Picture "+f+": a region is [shape, numbers]",p,p))
x=J.cC(d)
w=x.gae(d)
v=A.u1(new A.as(C.asV,new B.bcO(w),y.b))
if(v==null)throw A.d(A.bg("Picture "+f+": unknown shape "+A.u(w),p,p))
u=A.a([],y.t)
for(x=x.iT(d,1),t=x.$ti,x=new A.bB(x,x.gD(0),t.i("bB<aR.E>")),t=t.i("aR.E");x.q();){s=x.d
if(s==null)s=t.a(s)
if(!A.by(s))throw A.d(A.bg("Picture "+f+": "+A.u(w)+" has a bad number",p,p))
u.push(s)}x=A.aW(u,y.S)
r=new B.Ki(v,x)
t=u.length
q=t>=6&&(t&1)===0
x=x.length===3
if(!x&&!q)throw A.d(A.bg("Picture "+f+": "+A.u(w)+" is not a circle or polygon",p,p))
if(x&&u[2]<=0)throw A.d(A.bg("Picture "+f+": "+A.u(w)+" has no radius",p,p))
if(r.gvf()<0||r.gz7()<0||r.gauB()>e||r.gag8()>e)throw A.d(A.bg("Picture "+f+": "+A.u(w)+" leaves the grid",p,p))
return r},
as0:function as0(){},
bcO:function bcO(d){this.a=d},
bSp(d){var x,w,v,u,t,s,r,q=D.E.dw(d,null)
if(!y.f.b(q))throw A.d(C.rV)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.by(w)||!A.by(v)||v<=0||!y.j.b(u)||J.i3(u))throw A.d(C.zE)
t=A.ar(y.N)
s=A.a([],y.R)
for(r=J.aK(u);r.q();)s.push(B.bPl(r.gK(),v,t))
return new B.a9M(x,w,v,A.aW(s,y.bI))},
bPl(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(!y.f.b(d))throw A.d(C.zD)
x=d.h(0,"id")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bg("Picture id missing or repeated: "+A.u(x),h,h))
w=A.u1(new A.as(C.asQ,new B.bcN(d),y.C))
if(w==null)throw A.d(A.bg("Picture "+x+": unknown figure "+A.u(d.h(0,"figure")),h,h))
v=B.bjR(d.h(0,"points"),e,x)
u=B.bjR(d.h(0,"labels"),e,x)
t=v.length
s=t/2|0
if((t&1)===1||s<3||s>40)throw A.d(A.bg("Picture "+x+": needs 3\u201340 dots",h,h))
if(u.length!==t)throw A.d(A.bg("Picture "+x+": one number place per dot",h,h))
r=d.h(0,"details")
if(r==null)r=D.aT
if(!y.j.b(r))throw A.d(A.bg("Picture "+x+": details must be a list",h,h))
t=A.a([],y.r)
for(q=J.aK(r),p="Picture "+x,o=p+": a detail is a polyline or a circle",p+=": a circle leaves the grid";q.q();){n=B.bjR(q.gK(),e,x)
m=n.length
l=m===3&&n[2]>0
k=m>=4&&(m&1)===0
if(!l&&!k)A.V(A.bg(o,h,h))
if(l){m=n[0]
j=n[2]
if(m-j>=0){i=n[1]
m=i-j<0||m+j>e||i+j>e}else m=!0}else m=!1
if(m)A.V(A.bg(p,h,h))
t.push(n)}return new B.zI(x,w,v,u,A.aW(t,y.L))},
bjR(d,e,f){var x,w,v,u=null
if(!y.j.b(d))throw A.d(A.bg("Picture "+f+": numbers must be a list",u,u))
x=A.a([],y.t)
for(w=J.aK(d);w.q();){v=w.gK()
if(!A.by(v)||v<0||v>e)throw A.d(A.bg("Picture "+f+": "+A.u(v)+" is not on the grid",u,u))
x.push(v)}return A.aW(x,y.S)},
as1:function as1(){},
bcN:function bcN(d){this.a=d},
aNY:function aNY(d){this.a=d},
aO1:function aO1(d){this.a=d},
aOx:function aOx(d){this.a=d},
kO:function kO(d,e){this.a=d
this.b=e},
Kc:function Kc(d,e,f){this.a=d
this.b=e
this.c=f},
x1:function x1(d,e,f){this.a=d
this.b=e
this.c=f},
a_2:function a_2(d,e,f){this.a=d
this.b=e
this.c=f},
eJ:function eJ(d,e){this.a=d
this.b=e},
Ki:function Ki(d,e){this.a=d
this.b=e},
x2:function x2(d,e){this.a=d
this.b=e},
a_4:function a_4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
j5:function j5(d,e){this.a=d
this.b=e},
zI:function zI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9M:function a9M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bCT(d){var x,w,v,u,t,s=d.b
s*=s
x=y.S
w=A.bO(s,-1,!1,x)
x=A.bO(s,-1,!1,x)
v=d.c.length
u=J.a3s(v,y.L)
for(s=y.t,t=0;t<v;++t)u[t]=A.a([],s)
s=new B.ats(d,w,x,u)
s.aDL(d)
return s},
ats:function ats(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=null
_.r=0},
atv:function atv(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
aPF:function aPF(d){this.a=d
this.b=0},
a_1:function a_1(d){var _=this
_.a=null
_.b=!1
_.d=_.c=null
_.e=!1
_.T$=0
_.ah$=d
_.aX$=_.b8$=0},
kj:function kj(){},
Ka:function Ka(){},
Kd:function Kd(){},
ts:function ts(d,e,f){this.a=d
this.b=e
this.c=f},
nQ:function nQ(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
att:function att(d){this.a=d},
Ke:function Ke(d){var _=this
_.a=null
_.b=!1
_.T$=0
_.ah$=d
_.aX$=_.b8$=0},
kk:function kk(){},
Kf:function Kf(){},
Kj:function Kj(){},
tt:function tt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
nR:function nR(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
atw:function atw(d){this.a=d},
Qs:function Qs(d,e){var _=this
_.a=null
_.b=!1
_.c=0
_.d=null
_.e=d
_.T$=0
_.ah$=e
_.aX$=_.b8$=0},
kU:function kU(){},
Qt:function Qt(){},
Qv:function Qv(){},
vi:function vi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
p1:function p1(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
aPH:function aPH(d){this.a=d},
BC:function BC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Gr:function Gr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Zr:function Zr(d,e,f){this.c=d
this.d=e
this.a=f},
asb:function asb(d,e){this.a=d
this.b=e},
aiu:function aiu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b5w:function b5w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_5:function a_5(d,e,f){this.c=d
this.d=e
this.a=f},
aty:function aty(d,e){this.a=d
this.b=e},
atx:function atx(d,e){this.a=d
this.b=e},
ae9:function ae9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aW7:function aW7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aW6:function aW6(d,e){this.a=d
this.b=e},
a9K:function a9K(d,e,f){this.c=d
this.d=e
this.a=f},
aPJ:function aPJ(d,e){this.a=d
this.b=e},
alx:function alx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b9f:function b9f(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Zp:function Zp(d){this.a=d},
wM:function wM(d,e){this.c=d
this.a=e},
BD:function BD(d,e,f){this.c=d
this.d=e
this.a=f},
bvy(d,e){var x
switch(e.a){case 0:x=d.gJW()
break
case 1:x=d.gJZ()
break
case 2:x=d.gK_()
break
case 3:x=d.gJV()
break
case 4:x=d.gJX()
break
case 5:x=d.gJY()
break
default:x=null}return x},
ap2(d,e){var x
switch(e.a){case 0:x=d.gagI()
break
case 1:x=d.gagG()
break
case 2:x=d.gagC()
break
case 3:x=d.gagE()
break
case 4:x=d.gagD()
break
case 5:x=d.gagH()
break
default:x=null}return x},
bQs(d,e,f){var x,w,v,u,t=e.a,s=t.b,r=D.e.e8(f,s)+1,q=D.e.U(f,s)+1,p=e.c[f]
if(p>=0){x=t.c[p].a
w=B.bvy(d,x)
v=B.ap2(d,x)
return e.rA(p)?d.agx(w,v,r,q):d.agw(w,v,r,q)}u=e.b[f]
if(u>=0){x=t.c[u].a
return d.agz(B.bvy(d,x),B.ap2(d,x),r,q)}return d.agy(r,q)},
bjX(d,e){var x
switch(e.a){case 0:x=d.gagY()
break
case 1:x=d.gah1()
break
case 2:x=d.gah_()
break
case 3:x=d.gagX()
break
case 4:x=d.gagZ()
break
case 5:x=d.gah0()
break
default:x=null}return x},
bQu(d,e){var x
switch(e.a){case 0:x=d.gah8()
break
case 1:x=d.gah7()
break
case 2:x=d.gahf()
break
case 3:x=d.gahg()
break
case 4:x=d.gaha()
break
case 5:x=d.gahb()
break
case 6:x=d.gahc()
break
case 7:x=d.gahe()
break
case 8:x=d.gah9()
break
case 9:x=d.gahd()
break
case 10:x=d.gJW()
break
case 11:x=d.gJZ()
break
case 12:x=d.gK_()
break
case 13:x=d.gJV()
break
case 14:x=d.gJX()
break
case 15:x=d.gJY()
break
default:x=null}return x},
bQB(d){var x,w,v,u,t,s=y.y,r=y.S,q=A.A(s,r)
for(x=d.b,w=x.length,v=0;v<w;++v)q.Z3(x[v].a,new B.bdc(),new B.bdd())
u=A.A(s,r)
s=A.a([],y.t)
for(v=0;v<w;++v){t=x[v].a
s.push(q.h(0,t)===1?0:u.Z3(t,new B.bde(),new B.bdf()))}return A.aW(s,r)},
bQt(d,e){var x
switch(e.a){case 0:x=d.gJX()
break
case 1:x=d.gJY()
break
case 2:x=d.gK_()
break
case 3:x=d.gJV()
break
case 4:x=d.gJZ()
break
case 5:x=d.gJW()
break
case 6:x=d.gagS()
break
case 7:x=d.gagT()
break
case 8:x=d.gagR()
break
default:x=null}return x},
bdc:function bdc(){},
bdd:function bdd(){},
bde:function bde(){},
bdf:function bdf(){},
Zq:function Zq(d){this.a=d},
ahm:function ahm(d,e){this.b=d
this.a=e},
K9:function K9(d,e){this.c=d
this.a=e},
Su:function Su(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aVX:function aVX(d){this.a=d},
aW2:function aW2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aVY:function aVY(){},
aW_:function aW_(d,e,f){this.a=d
this.b=e
this.c=f},
aW0:function aW0(d,e,f){this.a=d
this.b=e
this.c=f},
aW1:function aW1(d,e){this.a=d
this.b=e},
aVZ:function aVZ(d,e){this.a=d
this.b=e},
Kb:function Kb(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=0
_.as=n
_.at=o
_.ax=p
_.ay=0
_.a=q},
atu:function atu(d,e){this.a=d
this.b=e},
bHZ(d){var x=new A.bc($.X().r,D.F,null,null,A.a([],y.v))
x.syg(D.F)
x.P(new A.eF(A.Ek(0.2,0.8,0.8,0.92,C.aDn)))
switch(d.a){case 0:x.P(new A.fS(C.aEj))
x.P(new A.fS(C.aEk))
x.P(new A.ct(0.3,0.8))
x.P(new A.aA(0.36,0.42))
x.P(new A.z2(0.5,0.28,0.64,0.42))
x.P(new A.aA(0.7,0.8))
x.P(new A.ew())
break
case 1:x.P(new A.ct(0.3,0.8))
x.P(new A.aA(0.2,0.28))
x.P(new A.aA(0.35,0.46))
x.P(new A.aA(0.42,0.2))
x.P(new A.aA(0.5,0.42))
x.P(new A.aA(0.58,0.2))
x.P(new A.aA(0.65,0.46))
x.P(new A.aA(0.8,0.28))
x.P(new A.aA(0.7,0.8))
x.P(new A.ew())
x.P(new A.eE(A.ej(C.aBc,0.05)))
x.P(new A.eE(A.ej(C.aAU,0.05)))
x.P(new A.eE(A.ej(C.aAY,0.05)))
x.P(new A.eE(A.ej(C.aBg,0.05)))
break
case 2:x.P(new A.ct(0.26,0.14))
x.P(new A.aA(0.36,0.14))
x.P(new A.aA(0.36,0.22))
x.P(new A.aA(0.45,0.22))
x.P(new A.aA(0.45,0.14))
x.P(new A.aA(0.55,0.14))
x.P(new A.aA(0.55,0.22))
x.P(new A.aA(0.64,0.22))
x.P(new A.aA(0.64,0.14))
x.P(new A.aA(0.74,0.14))
x.P(new A.aA(0.74,0.34))
x.P(new A.aA(0.66,0.4))
x.P(new A.aA(0.68,0.8))
x.P(new A.aA(0.32,0.8))
x.P(new A.aA(0.34,0.4))
x.P(new A.aA(0.26,0.34))
x.P(new A.ew())
break
case 3:x.P(new A.eE(A.ej(C.aB0,0.06)))
x.P(new A.ct(0.5,0.17))
x.P(new A.pT(0.74,0.32,0.72,0.56,0.6,0.64))
x.P(new A.aA(0.68,0.8))
x.P(new A.aA(0.32,0.8))
x.P(new A.aA(0.4,0.64))
x.P(new A.pT(0.28,0.56,0.26,0.32,0.5,0.17))
x.P(new A.ew())
break
case 4:x.P(new A.ct(0.28,0.8))
x.P(new A.aA(0.72,0.8))
x.P(new A.pT(0.76,0.56,0.72,0.3,0.56,0.18))
x.P(new A.aA(0.5,0.08))
x.P(new A.aA(0.44,0.17))
x.P(new A.pT(0.34,0.22,0.24,0.36,0.2,0.5))
x.P(new A.aA(0.27,0.58))
x.P(new A.aA(0.44,0.48))
x.P(new A.pT(0.44,0.6,0.32,0.66,0.28,0.8))
x.P(new A.ew())
break
case 5:x.P(new A.eE(A.ej(C.aAZ,0.14)))
x.P(new A.ct(0.42,0.42))
x.P(new A.aA(0.58,0.42))
x.P(new A.z2(0.62,0.66,0.7,0.8))
x.P(new A.aA(0.3,0.8))
x.P(new A.z2(0.38,0.66,0.42,0.42))
x.P(new A.ew())
break}return x},
a_3:function a_3(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bCU(d){var x,w,v,u,t,s=null,r=d.b,q=r.length
if(q===3){q=new A.bc($.X().r,D.F,s,s,A.a([],y.v))
q.P(new A.eE(A.ej(new A.n(r[0],r[1]),r[2])))
return q}x=$.X()
w=A.a([],y.v)
v=new A.bc(x.r,D.F,s,s,w)
v.syg(D.us)
v.P(new A.ct(r[0],r[1]))
for(u=2;u<q;u+=2){x=new A.aA(r[u],r[u+1])
w.push(x)
t=v.f
if(t!=null)x.c7(t)
v.ep()}v.P(new A.ew())
return v},
atA:function atA(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g},
atB:function atB(d,e,f){this.a=d
this.b=e
this.c=f},
Kg:function Kg(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.a=n},
atz:function atz(d,e){this.a=d
this.b=e},
bnd(d){var x
A:{x=C.yl===d||C.ym===d
break A}return!x},
bnc(d,e){var x,w,v,u,t,s=$.X(),r=A.a([],y.v),q=new A.bc(s.r,D.F,null,null,r),p=Math.floor(e.a/8)*8,o=Math.floor(e.b/8)*8,n=e.c+8,m=e.d+8
switch(d.a){case 0:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eE(A.ej(new A.n(w,x),1.6))
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}break
case 1:u=m-o
for(w=p-u;w<=n;w+=8){s=new A.ct(w,o)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()
s=new A.aA(w+u,m)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}break
case 2:for(x=o;x<=m;x+=8){s=new A.ct(p,x)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()
s=new A.aA(n,x)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}break
case 3:for(x=o;x<=m;x=t){w=p+((D.f.aK((x-o)/4)&1)===1?4:0)
t=x+4
for(;w<=n;w+=8){s=new A.fS(new A.D(w,x,w+4,t))
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}}break
case 4:for(x=o;x<=m;x+=8){s=new A.ct(p,x)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()
s=new A.aA(n,x)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}for(w=p;w<=n;w+=8){s=new A.ct(w,o)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()
s=new A.aA(w,m)
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}break
case 5:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eE(A.ej(new A.n(w,x),2.4))
r.push(s)
v=q.f
if(v!=null)s.c7(v)
q.ep()}break}return q},
pP:function pP(d,e){this.a=d
this.b=e},
iJ:function iJ(d,e){this.a=d
this.b=e},
a_6:function a_6(d,e,f){this.a=d
this.b=e
this.c=f},
Kh:function Kh(d,e,f){this.c=d
this.d=e
this.a=f},
Sv:function Sv(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
aW3:function aW3(d){this.a=d},
aW5:function aW5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aW4:function aW4(d,e,f){this.a=d
this.b=e
this.c=f},
a_7:function a_7(d,e){this.c=d
this.a=e},
atE:function atE(d,e,f){this.a=d
this.b=e
this.c=f},
atC:function atC(d,e){this.a=d
this.b=e},
atD:function atD(d,e){this.a=d
this.b=e},
alG:function alG(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
bsi(d,e,f){return new B.aPI(d,d/e,D.f.c1(d*0.018,5,9),D.f.c1(d*0.008,2,4),Math.min(20,f.b3(D.f.c1(d*0.04,11,16))))},
bwA(d,e,f){var x=d.c,w=2*e
return new A.n(x[w]*f,x[w+1]*f)},
a9L:function a9L(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aPI:function aPI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aPG:function aPG(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null},
Qu:function Qu(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.a=o},
aPK:function aPK(d,e){this.a=d
this.b=e},
a9J:function a9J(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
Qw:function Qw(d,e,f){this.c=d
this.d=e
this.a=f},
Wd:function Wd(d,e,f){var _=this
_.d=d
_.e=$
_.f=null
_.r=0
_.w=!0
_.fj$=e
_.cw$=f
_.c=_.a=null},
b9g:function b9g(d){this.a=d},
b9m:function b9m(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9n:function b9n(d){this.a=d},
b9h:function b9h(){},
b9j:function b9j(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9k:function b9k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9l:function b9l(d){this.a=d},
b9i:function b9i(d){this.a=d},
XH:function XH(){},
bnT(d,e){var x=y.S
return new B.mv(A.A(x,y.o),A.eh(x),null,e,d,A.A(x,y.ay))},
mv:function mv(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=null
_.a=f
_.b=null
_.c=g
_.d=h
_.e=i},
pU:function pU(d,e,f){this.a=d
this.b=e
this.d=f}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[10]
B.as_.prototype={
b6(){var x=0,w=A.m(y.k),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bSn('{"id":"colour-path-1","version":1,"levels":[\n{"id":"cp-01","size":5,"pairs":[["pawn",6,13],["king",14,22],["knight",21,1],["rook",2,12]]},\n{"id":"cp-02","size":5,"pairs":[["bishop",16,8],["knight",9,1],["pawn",0,17],["king",12,18]]},\n{"id":"cp-03","size":5,"pairs":[["king",2,15],["bishop",20,11],["rook",6,24],["queen",19,4],["pawn",3,18]]},\n{"id":"cp-04","size":5,"pairs":[["knight",10,12],["bishop",13,17],["king",22,7],["rook",2,0]]},\n{"id":"cp-05","size":5,"pairs":[["bishop",22,15],["king",10,4],["queen",9,11],["rook",16,13],["knight",18,14]]},\n{"id":"cp-06","size":5,"pairs":[["queen",8,19],["knight",14,3],["bishop",2,20],["pawn",15,0],["rook",1,16]]},\n{"id":"cp-07","size":6,"pairs":[["bishop",23,2],["knight",1,24],["king",30,27],["rook",26,15],["queen",9,20]]},\n{"id":"cp-08","size":6,"pairs":[["queen",7,18],["pawn",19,10],["knight",16,25],["bishop",24,27],["rook",28,3]]},\n{"id":"cp-09","size":6,"pairs":[["knight",2,16],["rook",17,34],["king",28,8],["pawn",14,33],["bishop",32,19],["queen",13,18]]},\n{"id":"cp-10","size":6,"pairs":[["knight",26,30],["king",31,14],["queen",13,28],["rook",34,4],["pawn",3,18]]},\n{"id":"cp-11","size":6,"pairs":[["king",14,9],["bishop",8,11],["pawn",10,26],["knight",27,34],["queen",33,19],["rook",18,1]]},\n{"id":"cp-12","size":6,"pairs":[["pawn",25,18],["bishop",24,27],["king",21,9],["rook",15,7],["queen",13,11],["knight",17,28]]},\n{"id":"cp-13","size":7,"pairs":[["bishop",12,1],["queen",0,28],["rook",35,31],["knight",38,33],["king",26,40]]},\n{"id":"cp-14","size":7,"pairs":[["queen",40,34],["bishop",33,5],["king",4,16],["knight",23,29],["rook",36,1],["pawn",2,22]]},\n{"id":"cp-15","size":7,"pairs":[["queen",46,41],["bishop",34,31],["king",30,14],["rook",7,4],["pawn",5,11],["knight",10,8]]},\n{"id":"cp-16","size":7,"pairs":[["queen",0,35],["knight",42,25],["rook",18,4],["pawn",11,33],["king",40,32]]},\n{"id":"cp-17","size":7,"pairs":[["bishop",36,16],["king",17,12],["pawn",11,13],["rook",20,40],["knight",41,28],["queen",21,0]]},\n{"id":"cp-18","size":7,"pairs":[["queen",32,41],["pawn",40,24],["rook",31,42],["king",35,8],["bishop",9,4],["knight",3,28]]},\n{"id":"cp-19","size":8,"pairs":[["rook",63,42],["queen",41,58],["king",57,38],["pawn",46,22],["bishop",30,18],["knight",26,5]]},\n{"id":"cp-20","size":8,"pairs":[["bishop",34,59],["queen",51,53],["king",45,1],["pawn",9,20],["rook",28,39],["knight",31,21]]},\n{"id":"cp-21","size":8,"pairs":[["pawn",25,27],["knight",26,29],["queen",28,22],["bishop",14,43],["rook",51,33]]},\n{"id":"cp-22","size":8,"pairs":[["knight",45,20],["king",19,7],["rook",6,28],["queen",36,34],["bishop",42,40],["pawn",48,51]]},\n{"id":"cp-23","size":8,"pairs":[["bishop",22,44],["king",43,36],["rook",37,14],["pawn",15,9],["knight",1,33],["queen",41,24]]},\n{"id":"cp-24","size":8,"pairs":[["bishop",50,18],["pawn",10,16],["knight",24,58],["king",59,54],["queen",53,22],["rook",30,14]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.as0.prototype={
b6(){var x=0,w=A.m(y.q),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bSo('{"id":"colouring-1","version":1,"canvas":240,"pictures":[\n{"id":"gc-01","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228]]},\n{"id":"gc-02","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,84,12,84,84,12,84],["square",84,12,156,12,156,84,84,84],["square",156,12,228,12,228,84,156,84],["square",12,84,84,84,84,156,12,156],["square",84,84,156,84,156,156,84,156],["square",156,84,228,84,228,156,156,156],["square",12,156,84,156,84,228,12,228],["square",84,156,156,156,156,228,84,228],["square",156,156,228,156,228,228,156,228],["circle",48,48,22],["circle",120,48,22],["circle",192,48,22],["circle",48,120,22],["circle",120,120,22],["circle",192,120,22],["circle",48,192,22],["circle",120,192,22],["circle",192,192,22]]},\n{"id":"gc-03","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["triangle",12,12,76,12,12,76],["triangle",228,12,228,76,164,12],["triangle",228,228,164,228,228,164],["triangle",12,228,12,164,76,228],["rosette",197,82,160,120,197,158,148,148,158,197,120,160,82,197,92,148,43,158,80,120,43,82,92,92,82,43,120,80,158,43,148,92],["circle",120,120,22]]},\n{"id":"gc-04","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["diamond",39,14,64,39,39,64,14,39],["diamond",93,14,118,39,93,64,68,39],["diamond",147,14,172,39,147,64,122,39],["diamond",201,14,226,39,201,64,176,39],["diamond",39,68,64,93,39,118,14,93],["diamond",93,68,118,93,93,118,68,93],["diamond",147,68,172,93,147,118,122,93],["diamond",201,68,226,93,201,118,176,93],["diamond",39,122,64,147,39,172,14,147],["diamond",93,122,118,147,93,172,68,147],["diamond",147,122,172,147,147,172,122,147],["diamond",201,122,226,147,201,172,176,147],["diamond",39,176,64,201,39,226,14,201],["diamond",93,176,118,201,93,226,68,201],["diamond",147,176,172,201,147,226,122,201],["diamond",201,176,226,201,201,226,176,201],["circle",66,66,11],["circle",120,66,11],["circle",174,66,11],["circle",66,120,11],["circle",120,120,11],["circle",174,120,11],["circle",66,174,11],["circle",120,174,11],["circle",174,174,11]]},\n{"id":"gc-05","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,84,12,48,48],["triangle",84,12,84,84,48,48],["triangle",84,84,12,84,48,48],["triangle",12,84,12,12,48,48],["triangle",84,12,156,12,120,48],["triangle",156,12,156,84,120,48],["triangle",156,84,84,84,120,48],["triangle",84,84,84,12,120,48],["triangle",156,12,228,12,192,48],["triangle",228,12,228,84,192,48],["triangle",228,84,156,84,192,48],["triangle",156,84,156,12,192,48],["triangle",12,84,84,84,48,120],["triangle",84,84,84,156,48,120],["triangle",84,156,12,156,48,120],["triangle",12,156,12,84,48,120],["triangle",84,84,156,84,120,120],["triangle",156,84,156,156,120,120],["triangle",156,156,84,156,120,120],["triangle",84,156,84,84,120,120],["triangle",156,84,228,84,192,120],["triangle",228,84,228,156,192,120],["triangle",228,156,156,156,192,120],["triangle",156,156,156,84,192,120],["triangle",12,156,84,156,48,192],["triangle",84,156,84,228,48,192],["triangle",84,228,12,228,48,192],["triangle",12,228,12,156,48,192],["triangle",84,156,156,156,120,192],["triangle",156,156,156,228,120,192],["triangle",156,228,84,228,120,192],["triangle",84,228,84,156,120,192],["triangle",156,156,228,156,192,192],["triangle",228,156,228,228,192,192],["triangle",228,228,156,228,192,192],["triangle",156,228,156,156,192,192]]},\n{"id":"gc-06","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["rook",80,179,160,179,160,166,149,161,143,102,156,92,156,61,140,61,140,74,127,74,127,61,113,61,113,74,100,74,100,61,84,61,84,92,97,102,91,161,80,166]]},\n{"id":"gc-07","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",12,156,66,156,66,192,12,192],["square",66,156,120,156,120,192,66,192],["square",120,156,174,156,174,192,120,192],["square",174,156,228,156,228,192,174,192],["square",12,192,66,192,66,228,12,228],["square",66,192,120,192,120,228,66,228],["square",120,192,174,192,174,228,120,228],["square",174,192,228,192,228,228,174,228],["pawn",27,155,59,155,59,149,53,147,49,133,53,131,53,127,49,125,51,121,52,116,49,112,46,109,40,109,37,112,34,116,35,121,37,125,33,127,33,131,37,133,33,147,27,149],["pawn",81,155,113,155,113,149,107,147,103,133,107,131,107,127,103,125,105,121,106,116,103,112,100,109,94,109,91,112,88,116,89,121,91,125,87,127,87,131,91,133,87,147,81,149],["pawn",135,155,167,155,167,149,161,147,157,133,161,131,161,127,157,125,159,121,160,116,157,112,154,109,148,109,145,112,142,116,143,121,145,125,141,127,141,131,145,133,141,147,135,149],["pawn",189,155,221,155,221,149,215,147,211,133,215,131,215,127,211,125,213,121,214,116,211,112,208,109,202,109,199,112,196,116,197,121,199,125,195,127,195,131,199,133,195,147,189,149],["circle",120,56,26]]},\n{"id":"gc-08","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",68,21,91,35,91,62,68,75,45,62,45,35],["hexagon",120,21,143,35,143,62,120,75,97,62,97,35],["hexagon",172,21,195,35,195,62,172,75,149,62,149,35],["hexagon",42,66,65,80,65,107,42,120,19,107,19,80],["hexagon",94,66,117,80,117,107,94,120,71,107,71,80],["hexagon",146,66,169,80,169,107,146,120,123,107,123,80],["hexagon",198,66,221,80,221,107,198,120,175,107,175,80],["hexagon",68,111,91,125,91,152,68,165,45,152,45,125],["hexagon",120,111,143,125,143,152,120,165,97,152,97,125],["hexagon",172,111,195,125,195,152,172,165,149,152,149,125],["hexagon",42,156,65,170,65,197,42,210,19,197,19,170],["hexagon",94,156,117,170,117,197,94,210,71,197,71,170],["hexagon",146,156,169,170,169,197,146,210,123,197,123,170],["hexagon",198,156,221,170,221,197,198,210,175,197,175,170]]},\n{"id":"gc-09","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["octagon",33,12,63,12,84,33,84,63,63,84,33,84,12,63,12,33],["octagon",105,12,135,12,156,33,156,63,135,84,105,84,84,63,84,33],["octagon",177,12,207,12,228,33,228,63,207,84,177,84,156,63,156,33],["octagon",33,84,63,84,84,105,84,135,63,156,33,156,12,135,12,105],["octagon",105,84,135,84,156,105,156,135,135,156,105,156,84,135,84,105],["octagon",177,84,207,84,228,105,228,135,207,156,177,156,156,135,156,105],["octagon",33,156,63,156,84,177,84,207,63,228,33,228,12,207,12,177],["octagon",105,156,135,156,156,177,156,207,135,228,105,228,84,207,84,177],["octagon",177,156,207,156,228,177,228,207,207,228,177,228,156,207,156,177],["diamond",84,63,105,84,84,105,63,84],["diamond",156,63,177,84,156,105,135,84],["diamond",84,135,105,156,84,177,63,156],["diamond",156,135,177,156,156,177,135,156]]},\n{"id":"gc-10","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,228,12,228,228,12,228],["diamond",120,12,228,120,120,228,12,120],["square",66,66,174,66,174,174,66,174],["diamond",120,66,174,120,120,174,66,120],["square",93,93,147,93,147,147,93,147],["circle",120,120,22]]},\n{"id":"gc-11","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",34,34,14],["circle",206,34,14],["circle",34,206,14],["circle",206,206,14],["circle",120,120,104],["circle",120,120,84],["circle",120,120,64],["queen",92,160,148,160,148,151,140,147,154,94,134,114,128,82,120,110,112,82,106,114,86,94,100,147,92,151]]},\n{"id":"gc-12","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["knight",95,168,37,168,37,158,42,154,39,132,42,113,50,96,61,86,65,74,72,84,83,90,93,102,102,117,100,126,92,130,82,124,72,120,74,132,85,145,90,158],["knight",145,168,203,168,203,158,198,154,201,132,198,113,190,96,179,86,175,74,168,84,157,90,147,102,138,117,140,126,148,130,158,124,168,120,166,132,155,145,150,158]]},\n{"id":"gc-13","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,39,12,12,66],["triangle",12,66,39,12,66,66],["triangle",39,12,93,12,66,66],["triangle",66,66,93,12,120,66],["triangle",93,12,147,12,120,66],["triangle",120,66,147,12,174,66],["triangle",147,12,201,12,174,66],["triangle",174,66,201,12,228,66],["triangle",201,12,228,12,228,66],["triangle",12,66,39,120,12,120],["triangle",12,66,66,66,39,120],["triangle",39,120,66,66,93,120],["triangle",66,66,120,66,93,120],["triangle",93,120,120,66,147,120],["triangle",120,66,174,66,147,120],["triangle",147,120,174,66,201,120],["triangle",174,66,228,66,201,120],["triangle",228,66,228,120,201,120],["triangle",12,120,39,120,12,174],["triangle",12,174,39,120,66,174],["triangle",39,120,93,120,66,174],["triangle",66,174,93,120,120,174],["triangle",93,120,147,120,120,174],["triangle",120,174,147,120,174,174],["triangle",147,120,201,120,174,174],["triangle",174,174,201,120,228,174],["triangle",201,120,228,120,228,174],["triangle",12,174,39,228,12,228],["triangle",12,174,66,174,39,228],["triangle",39,228,66,174,93,228],["triangle",66,174,120,174,93,228],["triangle",93,228,120,174,147,228],["triangle",120,174,174,174,147,228],["triangle",147,228,174,174,201,228],["triangle",174,174,228,174,201,228],["triangle",228,174,228,228,201,228]]},\n{"id":"gc-14","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",120,120,102],["petal",120,90,136,60,120,24,104,60],["petal",135,94,164,76,168,37,136,60],["petal",146,105,180,104,203,72,164,76],["petal",150,120,180,136,216,120,180,104],["petal",146,135,164,164,203,168,180,136],["petal",135,146,136,180,168,203,164,164],["petal",120,150,104,180,120,216,136,180],["petal",105,146,76,164,72,203,104,180],["petal",94,135,60,136,37,168,76,164],["petal",90,120,60,104,24,120,60,136],["petal",94,105,76,76,37,72,60,104],["petal",105,94,104,60,72,37,76,76],["circle",120,120,30]]},\n{"id":"gc-15","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,120,12,120,120,12,120],["square",120,12,228,12,228,120,120,120],["square",12,120,120,120,120,228,12,228],["square",120,120,228,120,228,228,120,228],["king",43,108,97,108,97,100,89,96,93,62,85,53,89,43,80,47,76,37,80,31,70,22,60,31,64,37,60,47,51,43,55,53,47,62,51,96,43,100],["rook",143,108,197,108,197,100,189,96,185,56,194,50,194,30,183,30,183,38,175,38,175,30,165,30,165,38,157,38,157,30,146,30,146,50,155,56,151,96,143,100],["bishop",43,208,97,208,97,200,83,195,80,182,89,171,91,158,83,146,74,136,77,130,73,123,67,123,63,130,66,136,57,146,49,158,51,171,60,182,57,195,43,200],["queen",143,208,197,208,197,200,189,196,203,145,183,164,178,133,170,160,162,133,157,164,137,145,151,196,143,200]]},\n{"id":"gc-16","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",20,20,60,20,60,60,20,60],["square",60,20,100,20,100,60,60,60],["square",100,20,140,20,140,60,100,60],["square",140,20,180,20,180,60,140,60],["square",180,20,220,20,220,60,180,60],["square",20,60,60,60,60,100,20,100],["square",60,60,100,60,100,100,60,100],["square",100,60,140,60,140,100,100,100],["square",140,60,180,60,180,100,140,100],["square",180,60,220,60,220,100,180,100],["square",20,100,60,100,60,140,20,140],["square",60,100,100,100,100,140,60,140],["square",100,100,140,100,140,140,100,140],["square",140,100,180,100,180,140,140,140],["square",180,100,220,100,220,140,180,140],["square",20,140,60,140,60,180,20,180],["square",60,140,100,140,100,180,60,180],["square",100,140,140,140,140,180,100,180],["square",140,140,180,140,180,180,140,180],["square",180,140,220,140,220,180,180,180],["square",20,180,60,180,60,220,20,220],["square",60,180,100,180,100,220,60,220],["square",100,180,140,180,140,220,100,220],["square",140,180,180,180,180,220,140,220],["square",180,180,220,180,220,220,180,220],["circle",80,40,14],["circle",160,40,14],["circle",40,80,14],["circle",200,80,14],["circle",40,160,14],["circle",200,160,14],["circle",80,200,14],["circle",160,200,14],["knight",110,136,132,136,132,132,130,130,131,122,130,114,127,108,123,104,121,100,118,103,114,106,110,110,107,116,108,120,111,121,115,119,118,117,118,122,114,127,112,132]]},\n{"id":"gc-17","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["pawn",25,223,53,223,53,219,48,217,44,205,48,203,48,199,44,198,46,195,47,190,45,186,42,184,37,184,34,186,32,190,32,195,34,198,31,199,31,203,34,205,30,217,25,219],["pawn",79,169,107,169,107,165,102,163,98,151,102,149,102,145,98,144,100,141,101,136,99,132,96,130,91,130,88,132,86,136,86,141,88,144,85,145,85,149,88,151,84,163,79,165],["pawn",133,115,161,115,161,111,156,109,152,97,156,95,156,91,152,90,154,87,155,82,153,78,150,76,145,76,142,78,140,82,140,87,142,90,139,91,139,95,142,97,138,109,133,111],["pawn",187,61,215,61,215,57,210,55,206,43,210,41,210,37,206,36,208,33,209,28,207,24,204,22,199,22,196,24,194,28,194,33,196,36,193,37,193,41,196,43,192,55,187,57]]},\n{"id":"gc-18","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",153,58,137,86,104,86,87,58,103,29,137,29],["hexagon",207,89,191,117,158,117,141,89,158,60,191,60],["hexagon",207,151,191,180,158,180,141,151,158,123,191,123],["hexagon",153,182,137,211,104,211,87,182,103,154,137,154],["hexagon",99,151,83,180,50,180,33,151,49,123,83,123],["hexagon",99,89,83,117,50,117,33,89,49,60,83,60],["hexagon",153,120,137,149,104,149,87,120,103,91,137,91]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.as1.prototype={
b6(){var x=0,w=A.m(y.a1),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bSp('{"id":"star-connect-1","version":1,"canvas":240,"pictures":[\n{"id":"sc-01","figure":"knight","points":[74,202,174,202,166,168,170,118,151,76,128,41,108,64,82,83,55,118,70,141,108,122,93,168],"labels":[62,209,185,211,180,167,184,116,163,69,129,27,99,54,72,73,41,117,66,155,95,116,80,162],"details":[[105,87,5]]},\n{"id":"sc-02","figure":"knight","points":[178,202,59,202,70,176,66,141,74,106,89,76,105,53,112,30,132,49,155,64,178,87,197,114,185,137,158,133,132,122,151,164],"labels":[190,208,47,210,56,174,52,140,61,101,77,69,92,47,108,16,141,38,164,53,189,78,211,113,191,149,154,146,125,134,165,163],"details":[[135,72,5],[101,68,89,99,82,133]]},\n{"id":"sc-03","figure":"knight","points":[51,206,189,206,189,183,166,176,170,141,162,106,147,76,132,53,124,30,105,47,82,60,59,83,39,110,51,133,78,130,105,118,101,145,82,160,74,183,51,183],"labels":[41,216,199,216,200,175,178,168,184,140,175,101,159,69,145,47,128,16,97,36,74,49,48,74,25,109,44,145,82,144,92,113,110,134,68,157,66,172,41,173],"details":[[101,70,5],[135,64,147,95,155,130],[74,183,166,183]]},\n{"id":"sc-04","figure":"pawn","points":[66,202,174,202,158,176,139,141,158,126,143,106,147,80,132,53,108,53,93,80,97,106,82,126,101,141,82,176],"labels":[54,209,186,209,170,169,153,144,172,128,157,103,161,78,139,41,101,41,79,78,83,103,68,128,87,144,70,169],"details":[[82,176,158,176],[97,118,143,118]]},\n{"id":"sc-05","figure":"rook","points":[66,206,174,206,174,183,151,172,151,106,178,87,181,41,155,41,155,64,132,64,132,41,108,41,108,64,85,64,85,41,59,41,62,87,89,106,89,172,66,183],"labels":[56,216,184,216,186,176,163,165,163,112,190,94,191,31,145,31,145,54,144,71,125,29,98,31,98,54,97,71,78,29,49,31,50,94,77,112,77,165,54,176],"details":[[89,106,151,106],[89,172,151,172]]},\n{"id":"sc-06","figure":"knightMove","points":[74,191,97,191,120,191,120,168,120,145,120,122,120,99,143,99,166,99,166,76,166,53,143,53,120,53,97,53,74,53,74,76,74,99,74,122,74,145,74,168],"labels":[64,201,97,205,130,201,134,168,134,145,134,122,113,111,149,112,176,109,180,76,176,43,143,39,120,39,97,39,64,43,60,76,60,99,60,122,60,145,60,168],"details":[[74,145,120,145],[74,99,120,99],[120,53,120,99],[97,168,10],[143,76,10]]},\n{"id":"sc-07","figure":"bishop","points":[66,202,174,202,174,179,147,172,143,145,162,122,162,95,147,72,132,49,120,26,108,49,93,72,78,95,78,122,97,145,93,172,66,179],"labels":[56,212,184,212,185,170,157,163,157,143,175,127,175,91,159,64,144,42,120,12,96,42,81,64,65,91,65,127,84,149,80,168,55,170],"details":[[135,80,112,103],[97,145,143,145]]},\n{"id":"sc-08","figure":"rosette","points":[199,157,147,145,159,197,120,156,81,197,93,145,41,157,82,118,41,79,93,91,81,39,120,80,159,39,147,91,199,79,158,118],"labels":[211,164,157,155,166,209,120,170,74,209,83,155,29,164,68,118,29,72,83,81,74,27,120,66,166,27,157,81,211,72,172,118],"details":[[120,118,15]]},\n{"id":"sc-09","figure":"queen","points":[66,202,174,202,174,179,151,168,166,118,189,72,147,99,139,49,120,95,101,49,93,99,51,72,74,118,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,179,123,198,62,153,86,141,35,134,91,99,35,87,86,42,62,61,123,76,162,54,172],"details":[[74,118,166,118],[89,168,151,168]]},\n{"id":"sc-10","figure":"board","points":[43,195,82,195,120,195,158,195,197,195,197,156,197,118,197,80,197,41,158,41,120,41,82,41,43,41,43,80,43,118,43,156],"labels":[33,205,82,209,120,209,158,209,207,205,211,156,211,118,211,80,207,31,158,27,120,27,82,27,33,31,29,80,29,118,29,156],"details":[[82,41,82,195],[43,80,197,80],[120,41,120,195],[43,118,197,118],[158,41,158,195],[43,156,197,156]]},\n{"id":"sc-11","figure":"king","points":[66,202,174,202,174,179,151,168,166,114,147,87,132,68,139,41,120,26,101,41,108,68,93,87,74,114,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,180,112,158,79,146,65,152,37,120,12,88,37,94,65,82,79,60,112,76,162,54,172],"details":[[93,87,147,87],[74,114,166,114],[89,168,151,168]]},\n{"id":"sc-12","figure":"knight","points":[158,206,59,206,62,179,51,156,66,137,55,114,74,95,70,72,93,57,101,30,124,45,151,57,174,76,197,103,201,130,178,141,151,133,128,122,132,149,147,172],"labels":[169,214,49,215,48,181,37,154,52,135,41,112,61,91,57,66,82,49,96,17,131,33,158,45,184,66,210,97,213,137,179,155,146,146,119,133,126,162,160,166],"details":[[139,76,5],[185,118,3],[89,72,82,106,78,141]]},\n{"id":"sc-13","figure":"knightMove","points":[51,164,74,164,97,164,120,164,143,164,166,164,189,164,189,141,189,118,189,95,189,72,166,72,143,72,143,95,143,118,120,118,97,118,74,118,51,118,51,141],"labels":[41,174,74,178,97,178,120,178,143,178,166,178,199,174,203,141,203,118,203,95,199,62,166,58,133,62,129,95,150,106,114,105,97,104,74,104,41,108,37,141],"details":[[97,118,97,164],[143,118,143,164],[143,118,189,118],[74,141,10],[166,95,10]]},\n{"id":"sc-14","figure":"board","points":[120,206,142,184,164,162,186,140,208,118,186,96,164,74,142,52,120,30,98,52,76,74,54,96,32,118,54,140,76,162,98,184],"labels":[120,220,152,194,174,172,196,150,222,118,196,86,174,64,152,42,120,16,88,42,66,64,44,86,18,118,44,150,66,172,88,194],"details":[[142,184,54,96],[98,184,186,96],[164,162,76,74],[76,162,164,74],[186,140,98,52],[54,140,142,52]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.aNY.prototype={
LS(d){return this.b7p(d)},
b7p(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$LS=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$LS)
case 3:t=f.a.h(0,"calm_corner.colour_path."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$LS,w)},
zC(d,e){return this.ax4(d,e)},
ax4(d,e){var x=0,w=A.m(y.H),v=this
var $async$zC=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$zC)
case 3:x=2
return A.c(g.du("String","calm_corner.colour_path."+d,e),$async$zC)
case 2:return A.k(null,w)}})
return A.l($async$zC,w)}}
B.aO1.prototype={
pK(d){return this.b7q(d)},
b7q(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pK=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pK)
case 3:t=f.a.h(0,"calm_corner.colouring."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pK,w)},
mt(d,e){return this.ax5(d,e)},
ax5(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.du("String","calm_corner.colouring."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.aOx.prototype={
pK(d){return this.b7r(d)},
b7r(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pK=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pK)
case 3:t=f.a.h(0,"calm_corner.star_connect."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pK,w)},
mt(d,e){return this.ax6(d,e)},
ax6(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.du("String","calm_corner.star_connect."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.kO.prototype={
F(){return"PieceShape."+this.b}}
B.Kc.prototype={
gO(){return[this.a,this.b,this.c]}}
B.x1.prototype={
gO(){return[this.a,this.b,this.c]}}
B.a_2.prototype={
gO(){return[this.a,this.b,this.c]}}
B.eJ.prototype={
F(){return"ColouringShape."+this.b}}
B.Ki.prototype={
gvf(){var x=this.b
return x.length===3?x[0]-x[2]:this.HK(0)},
gz7(){var x=this.b
return x.length===3?x[1]-x[2]:this.HK(1)},
gauB(){var x=this.b
return x.length===3?x[0]+x[2]:this.HE(0)},
gag8(){var x=this.b
return x.length===3?x[1]+x[2]:this.HE(1)},
b1t(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b,j=k.length
if(j===3){x=e-k[0]
w=f-k[1]
v=k[2]
return x*x+w*w<=v*v}if(e<l.gvf()||e>l.gauB()||f<l.gz7()||f>l.gag8())return!1
u=j/2|0
for(t=u-1,s=!1,r=0;r<u;q=r+1,t=r,r=q){j=2*r
p=k[j]
o=k[j+1]
j=2*t
n=k[j]
m=k[j+1]
if(o>f!==m>f&&e<(n-p)*(f-o)/(m-o)+p)s=!s}return s},
HK(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v<t)t=v}return t},
HE(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v>t)t=v}return t},
gO(){return[this.a,this.b]}}
B.x2.prototype={
bby(d,e){var x,w
for(x=this.b,w=x.length-1;w>=0;--w)if(x[w].b1t(0,d,e))return w
return-1},
gO(){return[this.a,this.b]}}
B.a_4.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.j5.prototype={
F(){return"StarFigure."+this.b}}
B.zI.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d,x.e]}}
B.a9M.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.ats.prototype={
aDL(d){var x,w,v,u,t
for(x=this.a.c,w=x.length,v=this.c,u=0;u<w;++u){t=x[u]
v[t.b]=u
v[t.c]=u}},
gac0(){var x=this.f
if(x==null||this.d[x].length===0)return null
return D.b.gar(this.d[x])},
rA(d){var x,w,v,u=this.d[d]
if(u.length<2)return!1
x=this.a.c[d]
w=D.b.gar(u)
v=x.b
if(w===(D.b.gae(u)===v?x.c:v))w=D.b.gae(u)===v||D.b.gae(u)===x.c
else w=!1
return w},
gmd(){var x,w,v
for(x=this.d.length,w=0,v=0;v<x;++v)if(this.rA(v))++w
return w},
acL(d,e){var x=this.a.b,w=D.e.e8(d,x),v=D.e.e8(e,x)
if(w===v)return Math.abs(d-e)===1
return Math.abs(w-v)===1&&D.e.U(d,x)===D.e.U(e,x)},
JJ(d){var x,w=this,v=w.c[d]
if(v!==-1){w.Ps(v)
w.a3g(v,d)
w.f=v;++w.r
return!0}x=w.b[d]
if(x!==-1){w.aau(x,D.b.e4(w.d[x],d))
w.f=x;++w.r
return!0}return!1},
L3(d){var x,w,v,u=this,t=u.f
if(t==null)return!1
x=u.d[t]
if(x.length===0||D.b.gar(x)===d)return!1
w=D.b.e4(x,d)
if(w>=0){u.aau(t,w);++u.r
return!0}if(!u.acL(D.b.gar(x),d)||u.rA(t))return!1
if(u.b[d]!==-1)return!1
v=u.c[d]
if(v!==-1&&v!==t)return!1
u.a3g(t,d);++u.r
return!0},
b4v(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i==null||j.d[i].length===0)return!1
x=j.d[i]
if(D.b.l(x,d))return j.L3(d)
w=j.a.b
for(v=2*w,u=j.b,t=!1,s=0;s<v;++s,t=!0){r=D.b.gar(x)
if(r===d)break
q=D.e.e8(d,w)-D.e.e8(r,w)
if(q>0)p=1
else p=q<0?-1:q
o=D.e.U(d,w)-D.e.U(r,w)
if(o>0)n=1
else n=o<0?-1:o
m=Math.abs(q)>=Math.abs(o)
if(m)l=p!==0?r+p*w:r+n
else l=n!==0?r+n:r+p*w
if(u[l]!==i&&j.L3(l))continue
k=m?r+n:r+p*w
if(k!==r&&k!==l&&j.acL(r,k)&&u[k]!==i&&j.L3(k))continue
break}return t},
YQ(d){var x,w=this,v=w.f
if(v!=null){if(w.L3(d)){if(w.rA(v))w.f=null
return!0}x=w.d[v]
if(x.length===1&&D.b.gae(x)===d){w.Ps(v)
if(w.f===v)w.f=null;++w.r
return!0}}if(w.JJ(d))return!0
if(w.f!=null){w.f=null;++w.r
return!0}return!1},
Vf(){if(this.f!=null){this.f=null;++this.r}},
b15(){var x,w,v=this
for(x=v.d.length,w=0;w<x;++w)v.Ps(w)
v.f=null;++v.r},
a3g(d,e){this.d[d].push(e)
this.b[e]=d;++this.e},
aau(d,e){var x,w,v=this.d[d]
for(x=e+1,w=this.b;v.length>x;){w[v.pop()]=-1;--this.e}},
Ps(d){var x,w=this.d[d]
for(x=this.b;w.length!==0;){x[w.pop()]=-1;--this.e}}}
B.atv.prototype={
nc(d){if(d>=6)throw A.d(A.cX(d,0,5,"swatch",null))
if(d===this.d)return!1
this.d=d;++this.f
return!0},
akq(d){var x,w=this,v=w.b
A.bhB(d,v.length,v,null,"region")
x=v[d]
if(x===w.d)return!1
w.a3j(A.a([new A.a4(d,x)],y.u))
w.PB(d,w.d);++w.f
return!0},
q2(){var x,w,v,u,t,s,r,q=this.c
if(q.length===0)return!1
x=q.pop()
for(q=x.length,w=0;w<x.length;x.length===q||(0,A.C)(x),++w){v=x[w]
u=v.a
t=null
s=v.b
t=s
r=u
this.PB(r,t)}++this.f
return!0},
a0(d){var x,w,v,u,t,s,r,q,p=this
if(p.e===0)return!1
x=A.a([],y.u)
for(w=p.b,v=w.length,u=0;u<v;++u){t=w[u]
if(t!==-1)x.push(new A.a4(u,t))}p.a3j(x)
for(w=x.length,s=0;s<x.length;x.length===w||(0,A.C)(x),++s){r=x[s].a
q=r
p.PB(q,-1)}++p.f
return!0},
a3j(d){var x=this.c
x.push(d)
if(x.length>100)D.b.mp(x,0)},
PB(d,e){var x=this.b,w=x[d]
if(w===e)return
if(w===-1)++this.e
else if(e===-1)--this.e
x[d]=e}}
B.aPF.prototype={
bA(d,e){var x=this.b
if(e!==(x===(this.a.c.length/2|0)?-1:x))return!1
this.b=x+1
return!0},
b7i(d,e,f,g,h){var x,w,v,u,t,s=this,r=s.a.c,q=f-d,p=g-e,o=q*q+p*p,n=r.length/2|0,m=0
for(;;){x=s.b
w=x===n
if(!((w?-1:x)>=0))break
if(w)x=-1
w=2*x
v=r[w]
u=r[w+1]
t=o===0?0:D.f.c1(((v-d)*q+(u-e)*p)/o,0,1)
if(!s.aar(x,d+t*q,e+t*p,h))break
s.bA(0,x);++m}return m},
aar(d,e,f,g){var x,w,v=this.a9E(d,e,f)
if(v>g*g)return!1
for(x=this.a.c.length/2|0,w=0;w<x;++w)if(w!==d&&this.a9E(w,e,f)<v)return!1
return!0},
a9E(d,e,f){var x=this.a.c,w=2*d,v=e-x[w],u=f-x[w+1]
return v*v+u*u}}
B.a_1.prototype={
gkz(){var x=this.a
x=x==null?null:x.r
if(x==null)x=0
return x+(this.b?1073741824:0)},
sE4(d){var x,w=this
if(w.b)return
w.b=!0
x=w.a
if(x!=null)x.Vf()
w.x7()
w.af()},
ne(){var x=this,w=x.a
if(w==null||x.b)return
w.b15()
x.x7()
x.af()},
auH(d){var x=this.a
if(x==null||this.b)return
if(x.YQ(d))this.af()},
baE(d){var x,w=this,v=w.a,u=w.c
if(v==null||w.b||u==null||d==null)return
if(d===w.d)return
w.d=d
x=!w.e
if(x){w.e=!0
if(v.gac0()!==u&&!v.JJ(u)){w.c=null
return}}if(v.b4v(d)?!0:x)w.af()},
baG(){var x=this,w=x.a,v=x.c,u=x.e
x.x7()
if(w==null||x.b)return
if(!u){if(v!=null)x.auH(v)
return}if(w.f!=null){w.Vf()
x.af()}},
x7(){this.d=this.c=null
this.e=!1}}
B.kj.prototype={}
B.Ka.prototype={
gO(){return D.aT}}
B.Kd.prototype={
gO(){return D.aT}}
B.ts.prototype={
gO(){return[this.a,this.b,this.c]}}
B.nQ.prototype={
cS(){return this.ayO()},
ayO(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cS)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a2(C.X7)
x=1
break
x=6
break
case 3:x=2
break
case 6:o.a=null
u=9
k=o
x=12
return A.c(s.y.LS(s.z),$async$cS)
case 12:q=k.a=e
u=2
x=11
break
case 9:u=8
l=t.pop()
q=o.a=null
x=11
break
case 8:x=2
break
case 11:if((s.gbh().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.LJ(n.c,new B.att(o))
s.a3i(p<0?0:D.e.U(p+1,n.c.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cS,w)},
jk(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.ts))return
this.a3i(D.e.U(w.a+1,x.c.length))},
ne(){return this.as.ne()},
a3i(d){var x,w=this.Q.c[d]
this.a2(new B.ts(d,w,!1))
x=this.as
x.a=B.bCT(w)
x.b=!1
x.x7()
x.af()},
aH7(){var x,w,v=this,u=v.c,t=!0
if(u instanceof B.ts)if(!u.c){t=v.as.a
if(t==null)t=null
else{x=t.e
w=t.a.b
t=x===w*w&&t.gmd()===t.d.length}t=t!==!0}if(t)return
t=u.a
x=u.b
v.a2(new B.ts(t,x,!0))
v.Gu(x.a)
v.as.sE4(!0)},
Gu(d){return this.aVc(d)},
aVc(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Gu=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.zC(t.z,d),$async$Gu)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Gu,w)},
ag(){var x=this.as
x.S(this.ga3h())
x.ah$=$.au()
x.T$=0
return this.nf()}}
B.Ke.prototype={
gkz(){var x=this.a
x=x==null?null:x.f
if(x==null)x=0
return x+(this.b?1073741824:0)},
gaho(){if(!this.b){var x=this.a
x=x==null?null:x.e===0
x=x===!1}else x=!1
return x},
sE4(d){if(this.b)return
this.b=!0
this.af()},
nc(d){var x=this.a
if(x!=null&&!this.b&&x.nc(d))this.af()},
q2(){var x=this.a
if(x!=null&&!this.b&&x.q2())this.af()},
a0(d){var x=this.a
if(x!=null&&!this.b&&x.a0(0))this.af()}}
B.kk.prototype={}
B.Kf.prototype={
gO(){return D.aT}}
B.Kj.prototype={
gO(){return D.aT}}
B.tt.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.nR.prototype={
cS(){return this.ayP()},
ayP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cS)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a2(C.X9)
x=1
break
x=6
break
case 3:x=2
break
case 6:o.a=null
u=9
k=o
x=12
return A.c(s.y.pK(s.z),$async$cS)
case 12:q=k.a=e
u=2
x=11
break
case 9:u=8
l=t.pop()
q=o.a=null
x=11
break
case 8:x=2
break
case 11:if((s.gbh().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.LJ(n.d,new B.atw(o))
s.a3k(p<0?0:D.e.U(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cS,w)},
VY(){var x,w,v=this,u=v.c
if(!(u instanceof B.tt)||u.d||!v.as.gaho())return
v.as.sE4(!0)
x=u.a
w=u.b
v.a2(new B.tt(x,w,u.c,!0))
v.Gv(w.a)},
jk(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tt))return
this.a3k(D.e.U(w.a+1,x.d.length))},
a3k(d){var x=this.Q,w=x.d[d],v=this.as,u=v.a,t=u==null?null:u.d
if(t==null)t=0
u=A.a([],y.c)
u=new B.atv(w,A.bO(w.b.length,-1,!1,y.S),u)
u.nc(t)
v.a=u
v.b=!1
v.af()
this.a2(new B.tt(d,w,x.c,!1))},
Gv(d){return this.aVd(d)},
aVd(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Gv=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$Gv)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Gv,w)},
ag(){var x=this.as
x.ah$=$.au()
x.T$=0
return this.nf()}}
B.Qs.prototype={
gaoe(){var x=this.a
x=x==null?null:x.b===(x.a.c.length/2|0)
return x===!0},
gkz(){var x,w=this.c,v=this.a
v=v==null?null:v.b
if(v==null)v=0
x=this.b?512:0
return w*1024+v+x},
sE4(d){var x=this
if(x.b)return
x.b=!0
x.d=null
x.e.sp(null)
x.af()},
baD(d,e){var x,w,v=this,u=v.a
if(u==null||v.b)return
v.d=d
x=u.b
if(x===(u.a.c.length/2|0))x=-1
w=x>=0&&u.aar(x,d.a,d.b,e)&&u.bA(0,x)
v.a9G(d)
if(w)v.af()},
baF(d,e){var x,w=this,v=w.a,u=w.d
if(v==null||w.b||u==null)return
w.d=d
x=v.b7i(u.a,u.b,d.a,d.b,e)
w.a9G(d)
if(x>0)w.af()},
a9G(d){var x=this.a,w=x.b
w=w>0&&w!==(x.a.c.length/2|0)&&!this.b?d:null
this.e.sp(w)},
m(){var x=this.e
x.ah$=$.au()
x.T$=0
this.eS()}}
B.kU.prototype={}
B.Qt.prototype={
gO(){return D.aT}}
B.Qv.prototype={
gO(){return D.aT}}
B.vi.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.p1.prototype={
cS(){return this.ayU()},
ayU(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cS)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a2(C.Yx)
x=1
break
x=6
break
case 3:x=2
break
case 6:o.a=null
u=9
k=o
x=12
return A.c(s.y.pK(s.z),$async$cS)
case 12:q=k.a=e
u=2
x=11
break
case 9:u=8
l=t.pop()
q=o.a=null
x=11
break
case 8:x=2
break
case 11:if((s.gbh().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.LJ(n.d,new B.aPH(o))
s.a9H(p<0?0:D.e.U(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cS,w)},
jk(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.vi))return
this.a9H(D.e.U(w.a+1,x.d.length))},
a9H(d){var x,w=this.Q,v=w.d[d]
this.a2(new B.vi(d,v,w.c,!1))
x=this.as
x.a=new B.aPF(v)
x.b=!1;++x.c
x.d=null
x.e.sp(null)
x.af()},
aRe(){var x,w,v=this,u=v.c
if(!(u instanceof B.vi)||u.d||!v.as.gaoe())return
x=u.a
w=u.b
v.a2(new B.vi(x,w,u.c,!0))
v.Io(w.a)
v.as.sE4(!0)},
Io(d){return this.aVe(d)},
aVe(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Io=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$Io)
case 6:v=1
x=5
break
case 3:v=2
r=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Io,w)},
ag(){var x,w=this.as
w.S(this.ga7b())
x=w.e
x.ah$=$.au()
x.T$=0
w.eS()
return this.nf()}}
B.BC.prototype={
C(d){var x=this,w=null,v=A.a6(d,D.o,y.J)
v.toString
return A.dR(A.dJ(w,!0,w,A.o(v.gUf(),w,w,w,w,w,w,w,w,w)),A.cR(!0,A.jF(A.a([C.lm,D.a2,new B.Gr(C.a6e,v.gUb(),v.gagF(),x.d,w),D.Z,new B.Gr(C.a5V,v.gUc(),v.gagK(),x.e,w),D.Z,new B.Gr(C.a6v,v.gUd(),v.gahk(),x.f,w),D.aF,new B.wM(x.c,w)],y.p),C.m3,w,!1),D.O,!0))}}
B.Gr.prototype={
C(d){var x=this,w=null,v=A.dm(x.c,w,w,w),u=A.o(x.d,w,w,w,w,w,w,w,w,w)
return A.ed(A.ei(!1,C.a39,w,w,!0,w,w,w,!0,w,w,v,w,w,w,w,x.f,!1,w,w,w,w,A.o(x.e,w,w,w,w,w,w,w,w,w),w,u,w,w,w),D.bH,w,w,w,w)}}
B.Zr.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.eG(null,null,new B.asb(this,x),y.Z,y.x)}}
B.aiu.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hP(new B.b5w(this,A.ac(d,!1,y.Z),w,x.ok))}}
B.a_5.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.eG(null,null,new B.aty(this,x),y.Y,y.P)}}
B.ae9.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hP(new B.aW7(this,A.ac(d,!1,y.Y),w,x.ok))}}
B.a9K.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.eG(null,null,new B.aPJ(this,x),y.Q,y.bh)}}
B.alx.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hP(new B.b9f(this,A.ac(d,!1,y.Q),w,x.ok))}}
B.Zp.prototype={
C(d){var x,w,v=null,u=A.a6(d,D.o,y.J)
u.toString
x=A.z(d).ok
w=y.p
return A.cv(A.a([C.Zb,D.dk,A.cO(A.b7(A.a([A.o(u.gnI(),v,v,v,v,v,x.w,v,v,v),A.o(u.gUe(),v,v,v,v,v,x.z,v,v,v)],w),D.b_,v,D.r,D.z),1)],w),D.I,D.r,D.z,0)}}
B.wM.prototype={
C(d){var x=null,w=A.a6(d,D.o,y.J)
w.toString
return A.o(w.agL(D.e.k(this.c),w.gnI()),x,x,x,x,x,A.z(d).ok.Q,D.G,x,x)}}
B.BD.prototype={
C(d){var x,w=null,v=A.a6(d,D.o,y.J)
v.toString
x=y.p
return A.b7(A.a([A.ag(w,w,A.o(v.gahn(),w,w,w,w,w,A.z(d).ok.f,D.G,w,w),!1,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.m,w),D.ax,A.hw(D.ez,A.a([A.c6(A.o(v.gagV(),w,w,w,w,w,w,w,w,w),w,this.c,w),A.kL(A.o(v.gagu(),w,w,w,w,w,w,w,w,w),w,this.d,w)],x),D.bF,8,12)],x),D.I,w,D.r,D.z)}}
B.Zq.prototype={
C(d){var x=null
return new A.jt(!0,A.ef(x,x,x,new B.ahm(A.z(d).ax.a===D.aw?C.yi:C.yh,x),new A.E(44,44)),x)}}
B.ahm.prototype={
aJ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=e.gds(),g=h/2
$.X()
x=A.ae()
w=d.c
J.b0(w.save())
v=0+h
u=h*0.18
w.clipRRect(A.t6(A.hq(new A.D(0,0,v,v),new A.aT(u,u))),$.pw(),!0)
for(v=this.b,u=v.b,t=v.a,s=0;s<4;++s){r=D.e.aI(s,2)
q=D.e.U(s,2)
x.r=((r+q&1)===0?t:u).gp()
q*=g
r*=g
d.dL(new A.D(q,r,q+g,r+g),x)}w.restore()
p=v.f[2]
u=$.X()
o=A.ae()
o.r=p.gp()
o.b=D.aa
o.d=D.cv
o.e=D.dm
o.c=h*0.16
n=new A.bc(u.r,D.F,null,null,A.a([],y.v))
u=g*0.5
n.P(new A.ct(u,u))
t=g*1.5
n.P(new A.aA(t,u))
n.P(new A.aA(t,t))
d.cO(n,o)
m=A.ae()
m.r=v.d.gp()
m.b=D.aa
m.c=0.05
for(u=[new A.n(u,u),new A.n(t,t)],t=u.length,v=v.c,r=g*0.42,q=g*0.36,l=g*0.72,k=0;k<t;++k){j=u[k]
x.r=v.gp()
d.d_(j,r,x)
x.r=p.gp()
J.b0(w.save())
w.translate(j.a-q,j.b-q)
w.scale(l,l)
i=$.bl_()
d.cO(i[5],x)
d.cO(i[5],m)
w.restore()}},
dU(d){return d.b!==this.b}}
B.K9.prototype={
a5(){return new B.Su()}}
B.Su.prototype={
aE(){var x,w=this
w.b0()
x=w.a.c
w.e=x.gkz()
x.am(w.gPA())},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gPA()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gPA())
this.aG()},
aH6(){var x=this
if(!$.oT.gnw().a||x.a.c.gkz()===x.e)return
x.a_(new B.aVX(x))},
a2C(d,e){var x,w,v,u=this.a.c.a,t=u==null?null:u.a.b
if(t==null||e<=0)return null
x=e/t
w=D.f.fl(d.a/x)
v=D.f.fl(d.b/x)
if(w<0||w>=t||v<0||v>=t)return null
return v*t+w},
C(d){var x,w,v,u,t=null,s=A.a6(d,D.o,y.J)
s.toString
x=d.az(y.I).w
w=A.z(d).ax.a===D.aw?C.yi:C.yh
v=this.a.c
u=s.gagv()
return A.ag(t,t,A.jr(A.hP(new B.aW2(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.m,t)}}
B.Kb.prototype={
a4w(d,e){var x,w,v,u,t,s,r,q=this
if(d.j(0,q.z)&&e===q.Q)return
q.z=d
q.Q=e
x=d.gds()/e
q.ay=x
x=0+x*e
q.ax=new A.D(0,0,x,x)
w=e*e
v=J.a3s(w,y.z)
for(x=q.ay,u=0;u<w;++u){t=D.e.U(u,e)*x
s=D.e.e8(u,e)*x
v[u]=new A.D(t,s,t+x,s+x)}q.as=v
v=J.a3s(w,y.n)
for(x=q.as,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
v[u]=new A.n(s+(t.c-s)/2,r+(t.d-r)/2)}q.at=v},
aJ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.b.a
if(a2==null)return
x=a2.a
w=x.b
a1.a4w(a4,w)
v=x.c
u=w*w
for(x=a1.r,t=a2.b,s=a1.c,r=s.b,q=s.a,p=s.r,o=0;o<u;++o){x.r=((D.e.e8(o,w)+D.e.U(o,w)&1)===0?q:r).gp()
a3.dL(a1.as[o],x)
n=t[o]
if(n>=0){x.r=p[v[n].a.a].gp()
a3.dL(a1.as[o],x)}}t=a1.x
t.r=s.e.gp()
t.c=1
a3.dL(a1.ax,t)
r=a1.w
r.c=a1.ay*0.34
for(q=v.length,p=a2.d,m=s.f,l=0;l<q;++l){k=p[l].length
if(k<2)continue
r.r=m[v[l].a.a].gp()
for(j=1;j<k;++j){i=a1.at
h=p[l]
a3.i8(i[h[j-1]],i[h[j]],r)}}g=a2.f
f=a2.gac0()
r=g!=null
e=r&&p[g].length>0?p[g][0]:null
if(r&&f!=null&&a2.c[f]<0){t.r=m[v[g].a.a].gp()
r=a1.ay
t.c=r*0.12
a3.d_(a1.at[f],r*0.36,t)
x.r=s.d.gp()
a3.d_(a1.at[f],a1.ay*0.08,x)}for(l=0;l<q;++l){d=v[l]
a0=a2.rA(l)
x=d.b
t=d.a
a1.a7u(a3,x,t,a1.a8z(x,e,a0))
x=d.c
a1.a7u(a3,x,t,a1.a8z(x,e,a0))}},
a8z(d,e,f){if(d===e)return 0.12
return f?0.06:0},
a7u(d,e,f,g){var x,w,v,u,t,s=this,r=s.at[e],q=s.c,p=f.a,o=q.f[p],n=s.r
n.r=q.c.gp()
d.d_(r,s.ay*0.44,n)
if(g>0){x=s.x
x.r=o.gp()
w=s.ay
x.c=w*g
d.d_(r,w*0.44,x)}v=s.as[e]
x=s.ay
w=d.c
J.b0(w.save())
u=s.ay
w.translate(v.a+u*0.09,v.b+u*0.08)
d.b3(x*0.82)
n.r=o.gp()
x=s.y
x.r=q.d.gp()
t=$.bl_()[p]
d.cO(t,n)
d.cO(t,x)
w.restore()},
gtm(){return this.gaH8()},
aH9(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.a
if(e==null)return D.jX
x=e.a.b
h.a4w(d,x)
w=f.b
v=e.f
f=A.a([],y.s)
for(u=x*x,t=h.d,s=v!=null,r=y.a,q=h.e,p=e.b,o=e.c,n=0;n<u;++n){m=h.as[n]
l=B.bQs(t,e,n)
if(s)k=p[n]===v||o[n]===v
else k=!1
j=w?g:new B.atu(h,n)
i=w?g:new A.zw(t.gagA(),g)
f.push(new B.pU(new A.af(n,r),m,new A.oU(g,g,g,g,g,k,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g,g,g,g,g,i,q,g,g,g,j,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,D.m,g,g,g,g)))}return f},
dU(d){return d.b!==this.b||d.c!==this.c},
w6(d){var x=this
return d.f!==x.f||d.b!==x.b||d.d!==x.d||d.e!==x.e}}
B.a_3.prototype={}
B.atA.prototype={
b8p(d,e,f){this.GU(d)
return this.e.cb(e*6+f.a,new B.atB(this,f,e))},
GU(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===n.a)return
n.a=d
n.e.a0(0)
x=A.a([],y.D)
for(w=d.b,v=w.length,u=0;u<v;++u)x.push(B.bCU(w[u]))
n.b=A.aW(x,y.i)
x=A.a([],y.A)
for(u=0;u<v;++u){t=w[u]
s=t.b
r=s.length===3
q=r?s[0]-s[2]:t.HK(0)
p=r?s[1]-s[2]:t.HK(1)
o=r?s[0]+s[2]:t.HE(0)
x.push(new A.D(q,p,o,r?s[1]+s[2]:t.HE(1)))}n.c=A.aW(x,y.z)
n.d=B.bQB(d)}}
B.Kg.prototype={
aJ(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b.a
if(e==null||a0.gak(0))return
x=e.a
w=a0.gds()/f.d
v=f.c
v.GU(x)
u=v.b
t=f.z
s=f.e
t.r=s.b.gp()
t.c=1.5/w
r=d.c
J.b0(r.save())
d.b3(w)
for(q=u.length,p=f.y,o=f.x,n=s.c,m=e.b,s=s.a,l=0;l<q;++l){k=u[l]
j=m[l]
if(j===-1){o.r=s.gp()
d.cO(k,o)}else{i=n[j]
h=C.jT[j]
o.r=i.a.gp()
p.r=i.b.gp()
p.b=B.bnd(h)?D.aa:D.aU
p.c=1.4
d.cO(k,o)
J.b0(r.save())
g=k.e
if(g==null)g=k.e=new A.tn(k.glA().a.snapshot())
r.clipPath(g.a,$.pw(),!0)
d.cO(v.b8p(x,l,h),p)
r.restore()}d.cO(k,t)}r.restore()},
gtm(){return this.gaHa()},
aHb(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.a
if(a2==null||a3.gak(0))return D.jX
x=a2.a
w=a3.gds()/d.d
v=d.c
v.GU(x)
u=v.c
v.GU(x)
t=v.d
s=a1.b
a1=d.f
v=a2.d
r=a1.ah6(a1.K0(B.ap2(a1,C.jU[v]),B.bjX(a1,C.jT[v])))
v=A.a([],y.s)
for(q=x.b,p=q.length,o=d.r,n=y.a,m=a2.b,l=0;l<p;++l){k=u[l]
j=t[l]
i=B.bQu(a1,q[l].a)
h=m[l]
g=h===-1?a1.gah4():a1.K0(B.ap2(a1,C.jU[h]),B.bjX(a1,C.jT[h]))
j=j===0?a1.ah5(i,g):a1.ah3(i,j,g)
f=s?a0:new B.atz(d,l)
e=s?a0:new A.zw(r,a0)
v.push(new B.pU(new A.af(l,n),new A.D(k.a*w,k.b*w,k.c*w,k.d*w),new A.oU(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,e,o,a0,a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.m,a0,a0,a0,a0)))}return v},
dU(d){return d.b!==this.b||d.e!==this.e||d.d!==this.d},
w6(d){var x=this
return d.w!==x.w||d.b!==x.b||d.f!==x.f||d.r!==x.r}}
B.pP.prototype={
F(){return"ColouringPattern."+this.b}}
B.iJ.prototype={}
B.a_6.prototype={}
B.Kh.prototype={
a5(){return new B.Sv(new B.atA(C.ahK,D.jZ,D.bj,A.A(y.S,y.i)))}}
B.Sv.prototype={
aE(){var x,w=this
w.b0()
x=w.a.c
w.e=x.gkz()
x.am(w.gPC())},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gPC()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gPC())
this.aG()},
aHc(){var x=this
if(!$.oT.gnw().a||x.a.c.gkz()===x.e)return
x.a_(new B.aW3(x))},
C(d){var x,w,v,u,t=null,s=A.a6(d,D.o,y.J)
s.toString
x=d.az(y.I).w
w=A.z(d).ax.a===D.aw?C.yj:C.yk
v=this.a.c
u=s.gah2()
return A.ag(t,t,A.jr(A.hP(new B.aW5(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.m,t)}}
B.a_7.prototype={
C(d){var x,w=null,v=A.a6(d,D.o,y.J)
v.toString
x=A.z(d).ax.a===D.aw?C.yj:C.yk
return A.ag(w,w,new A.mP(new B.atE(this,v,x),w,this.c,w),!0,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,v.gagW(),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.m,w)}}
B.alG.prototype={
aJ(d,e){var x,w,v,u,t,s=this,r=e.gds()/40,q=s.e,p=q?18:15,o=new A.bc($.X().r,D.F,null,null,A.a([],y.v))
o.P(new A.eE(A.ej(C.uj,p)))
x=d.c
J.b0(x.save())
d.b3(r)
w=A.ae()
v=s.b
w.r=v.a.gp()
d.cO(o,w)
J.b0(x.save())
d.K9(o)
w=s.c
u=B.bnc(w,A.ej(C.uj,p))
t=A.ae()
t.r=v.b.gp()
t.b=B.bnd(w)?D.aa:D.aU
t.c=1.4
d.cO(u,t)
x.restore()
v=A.ae()
u=s.d
v.r=u.gp()
v.b=D.aa
v.c=(q?3.5:1.2)/r
d.cO(o,v)
if(q){q=A.ae()
q.r=u.gp()
q.b=D.aa
q.c=1.2/r
d.d_(C.uj,p+2.4,q)}x.restore()},
dU(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.j(0,x.d)||d.e!==x.e}}
B.a9L.prototype={}
B.aPI.prototype={}
B.aPG.prototype={
a9I(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(d===m.a)return
m.a=d
x=y.v
w=new A.bc($.X().r,D.F,l,l,A.a([],x))
v=y.g
u=A.a([],v)
for(t=d.c,s=t.length/2|0,r=0;r<s;++r){q=2*r
u.push(new A.n(t[q],t[q+1]))}t=y.n
u=A.a_(u,t)
w.P(new A.B6(u,!0))
m.b=w
w=$.X().r
m.c=new A.bc(w,D.F,l,l,A.a([],x))
m.d=new A.bc(w,D.F,l,l,A.a([],x))
m.e=new A.bc(w,D.F,l,l,A.a([],x))
for(x=d.e,w=x.length,p=0;p<w;++p){o=x[p]
u=J.aJ(o)
if(u.gD(o)===3){n=A.ej(new A.n(u.h(o,0),u.h(o,1)),u.h(o,2))
u=u.h(o,2)<=6?m.d:m.e
s=new A.eE(n)
u.r.push(s)
q=u.f
if(q!=null)s.c7(q)
u.ep()}else{s=m.c
q=A.a([],v)
for(r=0;r<u.gD(o);r+=2)q.push(new A.n(u.h(o,r),u.h(o,r+1)))
u=A.a_(q,t)
u=new A.B6(u,!1)
s.r.push(u)
q=s.f
if(q!=null)u.c7(q)
s.ep()}}m.Pr()},
b8P(d,e,f,g,h){var x,w,v,u,t=this,s=null
t.a9I(d)
if(!J.e(t.r,new A.AA([e,f,h,g]))){t.Pr()
t.r=new A.AA([e,f,h,g])
for(x=d.c.length/2|0,w=t.f,v=0;v<x;){++v
u=new A.vm(new A.fk(""+v,s,s,D.bc,s,s,s,s,s,s,new A.J(!0,f,s,h,g,s,e,D.mv,s,s,s,s,1,s,s,s,s,s,s,s,s,s,s,s,s,s)),D.b4,D.j,new A.iA(1),s,s,s,s,D.aY,s,D.ce)
u.ve()
w.push(u)}}return t.f},
Pr(){var x,w,v
for(x=this.f,w=x.length,v=0;v<x.length;x.length===w||(0,A.C)(x),++v)x[v].m()
D.b.a0(x)
this.r=null}}
B.Qu.prototype={
aJ(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.d.a
if(a0==null||a2.gak(0))return
x=a0.a
w=B.bsi(a2.gds(),d.f,d.w)
v=w.a
u=v/8
t=d.Q
t.b=D.aU
s=d.r
t.r=s.b.gp()
v=0+v
a1.dL(new A.D(0,0,v,v),t)
t.r=s.c.gp()
for(r=0;r<64;++r){v=D.e.aI(r,8)
q=D.e.U(r,8)
if((v+q&1)===1){q*=u
v*=u
a1.dL(new A.D(q,v,q+u,v+u),t)}}v=d.e
v.a9I(x)
q=a0.b
p=x.c
o=p.length/2|0
if(q===o){q=a1.c
J.b0(q.save())
p=w.b
a1.b3(p)
t.b=D.aU
t.r=s.f.gp()
a1.cO(v.b,t)
o=v.d
t.r=s.d.gp()
a1.cO(o,t)
t.b=D.aa
t.e=D.dm
t.d=D.cv
o=w.d
t.c=o*0.8/p
a1.cO(v.c,t)
a1.cO(v.e,t)
v=v.b
t.c=o*1.2/p
a1.cO(v,t)
q.restore()
return}n=s.d
t.r=n.gp()
t.b=D.aa
m=w.d
t.c=m
t.d=D.cv
t.e=D.dm
if(q>1){l=new A.bc($.X().r,D.F,null,null,A.a([],y.v))
k=A.a([],y.g)
for(j=w.b,r=0;r<q;++r){i=2*r
k.push(new A.n(p[i]*j,p[i+1]*j))}k=A.a_(k,y.n)
l.P(new A.B6(k,!1))
a1.cO(l,t)}h=v.b8P(x,w.e,n,d.c,d.b)
for(v=w.c,m*=0.7,l=x.d,k=w.b,s=s.a,r=0;r<o;++r){j=2*r
i=j+1
g=new A.n(p[j]*k,p[i]*k)
t.b=D.aU
t.r=(r<q?n:s).gp()
a1.d_(g,v,t)
t.b=D.aa
t.c=Math.max(1.5,m)
t.r=n.gp()
a1.d_(g,v,t)
f=h[r]
j=l[j]*k
i=l[i]*k
t.b=D.aU
t.r=s.bi(0.85).gp()
a1.d_(new A.n(j,i),f.b.c/2+3,t)
e=f.b
f.aJ(a1,new A.n(j-e.c/2,i-e.a.c.gcd()/2))}},
gtm(){return this.gaIl()},
aIm(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=h.a
if(g==null||d.gak(0)||g.b===(g.a.c.length/2|0))return D.jX
x=g.a
w=d.gds()/j.f
v=x.c
u=v.length/2|0
t=A.a([],y.s)
for(s=j.y,r=j.x,q=y.a,p=0;p<u;++p){o=2*p
o=A.ej(new A.n(v[o]*w,v[o+1]*w),28)
n=g.b
if(p<n)n=r.agO(p+1,u)
else{if(n===u)n=-1
m=p+1
n=p===n?r.agP(m,u):r.agN(m,u)}m=g.b
l=m===u
k=p===(l?-1:m)&&!h.b?new B.aPK(j,p):i
m=p===(l?-1:m)?new A.zw(r.gagQ(),i):i
t.push(new B.pU(new A.af(p,q),o,new A.oU(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,n,i,i,i,i,i,i,i,i,i,i,i,m,s,new A.ut(p,i),i,i,k,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,D.m,i,i,i,i)))}return t},
dU(d){var x=this
return d.d!==x.d||d.r!==x.r||!d.w.j(0,x.w)||d.f!==x.f||d.b!=x.b},
w6(d){var x=this
return d.z!==x.z||d.d!==x.d||d.x!==x.x||d.y!==x.y}}
B.a9J.prototype={
aJ(d,e){var x,w,v,u,t,s=this,r=s.b,q=r.a
if(q==null||e.gak(0)||q.b===(q.a.c.length/2|0)||r.b)return
x=B.bsi(e.gds(),s.d,D.as)
w=r.e.a
if(w!=null&&q.b>0){r=s.f
r.r=s.e.d.bi(0.45).gp()
r.c=x.d*0.75
v=x.b
d.i8(B.bwA(q.a,q.b-1,v),w.ao(0,v),r)}r=s.c.x
r===$&&A.b()
v=s.f
v.r=s.e.e.bi(0.9-0.4*r).gp()
v.c=Math.max(2,x.d*0.9)
u=q.a
t=q.b
if(t===(u.c.length/2|0))t=-1
d.d_(B.bwA(u,t,x.b),x.c+4+5*r,v)},
dU(d){var x=this
return d.b!==x.b||d.c!==x.c||d.e!==x.e||d.d!==x.d}}
B.Qw.prototype={
a5(){var x=null,w=$.X().r,v=y.v
return new B.Wd(new B.aPG(new A.bc(w,D.F,x,x,A.a([],v)),new A.bc(w,D.F,x,x,A.a([],v)),new A.bc(w,D.F,x,x,A.a([],v)),new A.bc(w,D.F,x,x,A.a([],v)),A.a([],y.B)),x,x)}}
B.Wd.prototype={
gwY(){var x,w=this,v=w.e
if(v===$){x=A.bK(null,C.a2y,null,0.5,w)
w.e!==$&&A.ao()
w.e=x
v=x}return v},
aE(){var x,w=this
w.b0()
x=w.a.c
w.r=x.gkz()
x.am(w.gS1())},
c9(){var x,w=this
w.e7()
x=w.c
x.toString
w.w=!A.bN(x,D.Up,y.E).w.ax
w.Tn()},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gS1()
x.S(w)
v.a.c.am(w)
v.r=v.a.c.gkz()
v.Tn()}},
m(){var x=this
x.a.c.S(x.gS1())
x.gwY().m()
x.d.Pr()
x.aDx()},
Tn(){var x,w,v=this
if(v.w){x=v.a.c
w=!x.b&&!x.gaoe()&&v.a.c.a!=null}else w=!1
if(w){x=v.gwY().r
x=!(x!=null&&x.a!=null)}else x=!1
if(x)v.gwY().aub(!0)
else{if(!w){x=v.gwY().r
x=x!=null&&x.a!=null}else x=!1
if(x){x=v.gwY()
x.dK()
x.sp(0.5)}}},
aRg(){var x=this
x.Tn()
if(!$.oT.gnw().a||x.a.c.gkz()===x.r)return
x.a_(new B.b9g(x))},
C(d){var x,w,v,u,t,s=null,r=A.a6(d,D.o,y.J)
r.toString
x=d.az(y.I).w
w=A.bE(d,D.b6)
v=w==null?s:w.gd3()
if(v==null)v=D.as
u=A.z(d).ax.a===D.aw?C.aI4:C.aI3
t=this.a.c
w=r.gahi()
return A.ag(s,s,A.jr(A.hP(new B.b9m(this,t,u,v,r,x)),D.j),!0,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.m,s)},
a8d(d){var x
if(d===this.f){this.f=null
x=this.a.c
x.d=null
x.e.sp(null)}}}
B.XH.prototype={
m(){var x=this,w=x.cw$
if(w!=null)w.S(x.giw())
x.cw$=null
x.aG()},
cs(){this.dt()
this.dj()
this.ix()}}
B.mv.prototype={
kU(d){this.A1(d)
this.V(D.db)
this.lw(d.gco())},
xZ(d){},
jF(d){}}
B.pU.prototype={}
var z=a.updateTypes(["~()","L<pU>(E)","~(mv)","BC(t)","cY<nQ>(t)","nQ(t)","cY<nR>(t)","nR(t)","cY<p1>(t)","p1(t)","w(kO)","w(eJ)","w(j5)","w(x1)","w(x2)","w(zI)","fI(t,kj)","fI(t,kk)","fI(t,kU)","~(bR)","mv({allowedButtonsFilter:w(r),supportedDevices:b9<lN>?})"])
B.bf5.prototype={
$0(){var x,w=this.a
if(!w.bp().gmV())return
x=this.b
x.baK(new B.bf6(w))
x.ei()},
$S:0}
B.bf6.prototype={
$1(d){return d===this.a.bp()},
$S:289}
B.bf8.prototype={
$1(d){if(this.a.bp().gjh())this.b.dZ(A.e1(d,null,y.H))},
$S:876}
B.bf7.prototype={
$1(d){var x=this,w=x.a,v=x.b,u=x.e,t=x.f
return new B.BC(w,new B.bf2(v,x.c,x.d,u,w,t),new B.bf3(v,x.r,x.w,u,w,t),new B.bf4(v,x.x,x.y,u,w,t),null)},
$S:z+3}
B.bf2.prototype={
$0(){var x=this
return x.a.$1(new B.bf1(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bf1.prototype={
$1(d){var x=this
return A.fU(new B.Zr(x.d,x.e,null),new B.beZ(x.a,x.b,x.c),null,y.Z)},
$S:z+4}
B.beZ.prototype={
$1(d){var x=new B.a_1($.au()),w=new B.nQ(this.a,this.b,this.c,x,$.dZ,C.X6)
x.am(w.ga3h())
w.cS()
return w},
$S:z+5}
B.bf3.prototype={
$0(){var x=this
return x.a.$1(new B.bf0(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bf0.prototype={
$1(d){var x=this
return A.fU(new B.a_5(x.d,x.e,null),new B.beY(x.a,x.b,x.c),null,y.Y)},
$S:z+6}
B.beY.prototype={
$1(d){var x=new B.nR(this.a,this.b,this.c,new B.Ke($.au()),$.dZ,C.X8)
x.cS()
return x},
$S:z+7}
B.bf4.prototype={
$0(){var x=this
return x.a.$1(new B.bf_(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bf_.prototype={
$1(d){var x=this
return A.fU(new B.a9K(x.d,x.e,null),new B.beX(x.a,x.b,x.c),null,y.Q)},
$S:z+8}
B.beX.prototype={
$1(d){var x,w=$.au()
w=new B.Qs(new A.cl(null,w),w)
x=new B.p1(this.a,this.b,this.c,w,$.dZ,C.Yw)
w.am(x.ga7b())
x.cS()
return x},
$S:z+9}
B.bcM.prototype={
$1(d){return d.b===this.a},
$S:z+10}
B.bcO.prototype={
$1(d){return d.b===this.a},
$S:z+11}
B.bcN.prototype={
$1(d){return d.b===this.a.h(0,"figure")},
$S:z+12}
B.att.prototype={
$1(d){return d.a===this.a.a},
$S:z+13}
B.atw.prototype={
$1(d){return d.a===this.a.a},
$S:z+14}
B.aPH.prototype={
$1(d){return d.a===this.a.a},
$S:z+15}
B.asb.prototype={
$2(d,e){var x,w=null,v=e instanceof B.ts,u=v&&!e.c,t=this.b,s=A.o(t.gUb(),w,w,w,w,w,w,w,w,w),r=A.a([],y.p)
if(u){x=t.gahl()
r.push(A.fC(w,w,w,C.a6O,w,w,A.ac(d,!1,y.Z).gayV(),w,w,w,x,w))}s=A.dJ(r,!0,w,s)
A:{if(e instanceof B.Ka){v=D.bC
break A}if(e instanceof B.Kd){v=A.cd(new A.al(D.ea,A.o(t.gK1(),w,w,w,w,w,w,D.G,w,w),w),w,w)
break A}if(v){v=this.a
v=new B.aiu(e,v.c,v.d,w)
break A}v=w}return A.dR(s,A.cR(!0,v,D.O,!0))},
$S:z+16}
B.b5w.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.a([C.lm,D.a2,A.cd(A.jQ(new B.K9(v.as,C.aOI),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a2],y.p),t=x.a
if(t.c.c)u.push(new B.BD(v.ghG(),t.e,w))
else u.push(A.o(x.c.gagU(),w,w,w,w,w,x.d.z,D.G,w,w))
u.push(D.aF)
u.push(new B.wM(t.d,w))
return A.j3(A.b7(u,D.a8,w,D.r,D.z),C.m3)},
$S:134}
B.aty.prototype={
$2(d,e){var x=null,w=e instanceof B.tt,v=w&&!e.d,u=A.ac(d,!1,y.Y).as,t=this.b,s=A.o(t.gUc(),x,x,x,x,x,x,x,x,x),r=A.a([],y.p)
if(v)r.push(new A.mP(new B.atx(t,u),x,u,x))
s=A.dJ(r,!0,x,s)
A:{if(e instanceof B.Kf){w=D.bC
break A}if(e instanceof B.Kj){w=A.cd(new A.al(D.ea,A.o(t.gK1(),x,x,x,x,x,x,D.G,x,x),x),x,x)
break A}if(w){w=this.a
w=new B.ae9(e,w.c,w.d,x)
break A}w=x}return A.dR(s,A.cR(!0,w,D.O,!0))},
$S:z+17}
B.atx.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.gahm(),t=this.b
if(!t.b){x=t.a
x=x==null?w:x.c.length!==0
x=x===!0}else x=!1
u=A.fC(w,w,w,D.B8,w,w,x?t.gvO():w,w,w,w,u,w)
v=v.gagB()
if(!t.b){x=t.a
x=x==null?w:x.e===0
x=x===!1}else x=!1
return A.cv(A.a([u,A.fC(w,w,w,C.a6Y,w,w,x?t.gahC(t):w,w,w,w,v,w)],y.p),D.I,D.r,D.an,0)},
$S:878}
B.aW7.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=v.as,t=x.a,s=t.c,r=y.p,q=A.a([C.lm,D.a2,A.cd(A.jQ(new B.Kh(u,s.c,C.aPn),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a2],r)
if(s.d)q.push(new B.BD(v.ghG(),t.e,w))
else{s=x.c
D.b.N(q,A.a([new B.a_7(u,w),D.ax,A.cd(new A.mP(new B.aW6(v,s),w,u,w),w,w),D.ax,A.o(s.gagJ(),w,w,w,w,w,x.d.z,D.G,w,w)],r))}q.push(D.aF)
q.push(new B.wM(t.d,w))
return A.j3(A.b7(q,D.a8,w,D.r,D.z),C.m3)},
$S:134}
B.aW6.prototype={
$2(d,e){var x=null,w=this.a
w=w.as.gaho()?w.gVX():x
return A.c6(A.o(this.b.gagM(),x,x,x,x,x,x,x,x,x),x,w,x)},
$S:879}
B.aPJ.prototype={
$2(d,e){var x=null,w=this.b,v=A.dJ(x,!0,x,A.o(w.gUd(),x,x,x,x,x,x,x,x,x))
A:{if(e instanceof B.Qt){w=D.bC
break A}if(e instanceof B.Qv){w=A.cd(new A.al(D.ea,A.o(w.gK1(),x,x,x,x,x,x,D.G,x,x),x),x,x)
break A}if(e instanceof B.vi){w=this.a
w=new B.alx(e,w.c,w.d,x)
break A}w=x}return A.dR(v,A.cR(!0,w,D.O,!0))},
$S:z+18}
B.b9f.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.c,s=y.p,r=A.a([C.lm,D.a2,A.cd(A.jQ(new B.Qw(v.as,t.c,C.aPo),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a2],s),q=x.c,p=x.d
if(t.d){t=A.o(q.ahj(B.bQt(q,t.b.b)),w,w,w,w,w,p.w,D.G,w,w)
D.b.N(r,A.a([t,D.Z,new B.BD(v.ghG(),u.e,w)],s))}else r.push(A.o(q.gahh(),w,w,w,w,w,p.z,D.G,w,w))
r.push(D.aF)
r.push(new B.wM(u.d,w))
return A.j3(A.b7(r,D.a8,w,D.r,D.z),C.m3)},
$S:134}
B.bdc.prototype={
$1(d){return d+1},
$S:63}
B.bdd.prototype={
$0(){return 1},
$S:52}
B.bde.prototype={
$1(d){return d+1},
$S:63}
B.bdf.prototype={
$0(){return 1},
$S:52}
B.aVX.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aW2.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=new A.E(A.G(1/0,e.a,e.b),A.G(1/0,e.c,e.d)).gds(),q=A.T([C.TT,new A.cP(B.bvM(),new B.aVY(),y._)],y.w,y.U),p=t.a,o=t.b,n=p.e
$.X()
x=A.ae()
x.b=D.aU
w=A.ae()
w.b=D.aa
w.d=D.cv
w.e=D.dm
v=A.ae()
v.b=D.aa
u=A.ae()
u.b=D.aa
u.e=D.dm
u.c=0.035
return new A.im(A.yg(D.cT,new A.eM(A.ef(s,s,s,new B.Kb(o,t.c,t.d,t.e,n,x,w,v,u,D.a_,D.jZ,C.ahL,D.ao,o),new A.E(r,r)),s),new B.aVZ(p,o),new B.aW_(p,o,r),new B.aW0(p,o,r),s,s,new B.aW1(p,o)),q,s,!1,s)},
$S:271}
B.aVY.prototype={
$1(d){},
$S:z+2}
B.aW_.prototype={
$1(d){var x,w=this.a
if(w.d!=null)return
w.d=d.gco()
x=this.b
w=w.a2C(d.gel(),this.c)
x.x7()
x.d=x.c=w},
$S:62}
B.aW0.prototype={
$1(d){var x=this.a
if(d.gco()===x.d)this.b.baE(x.a2C(d.gel(),this.c))},
$S:259}
B.aW1.prototype={
$1(d){var x=this.a
if(d.gco()===x.d){x.d=null
this.b.baG()}},
$S:135}
B.aVZ.prototype={
$1(d){var x,w,v=this.a
if(d.gco()===v.d){v.d=null
v=this.b
x=v.e
v.x7()
w=v.a
if(x&&w!=null&&w.f!=null){w.Vf()
v.af()}}},
$S:239}
B.atu.prototype={
$0(){return this.a.b.auH(this.b)},
$S:0}
B.atB.prototype={
$0(){return B.bnc(this.b,this.a.c[this.c])},
$S:883}
B.atz.prototype={
$0(){var x=this.a.b,w=x.a
if(w!=null&&!x.b&&w.akq(this.b))x.af()
return null},
$S:0}
B.aW3.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aW5.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=new A.E(A.G(1/0,e.a,e.b),A.G(1/0,e.c,e.d)).gds(),r=u.a,q=u.b,p=r.a.d,o=r.e
$.X()
x=A.ae()
x.b=D.aU
w=A.ae()
w.d=D.Td
w.f=!0
v=A.ae()
v.b=D.aa
v.e=D.dm
return A.lt(D.b1,new A.eM(A.ef(t,t,t,new B.Kg(q,r.d,p,u.c,u.d,u.e,o,x,w,v,q),new A.E(s,s)),t),D.aW,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.aW4(r,s,q),t,t,t,t,t,t)},
$S:884}
B.aW4.prototype={
$1(d){var x,w,v,u,t,s=this.b
if(s<=0)return
x=this.a.a.d/s
s=this.c
w=d.b
v=s.a
u=!1
if(v!=null)if(!s.b){t=v.a.bby(w.a*x,w.b*x)
w=t>=0&&v.akq(t)}else w=u
else w=u
if(w)s.af()},
$S:45}
B.atE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.c.a,l=m==null?o:m.d
if(l==null)l=0
m=A.a([],y.p)
for(x=y.W,w=this.b,v=this.c,u=v.c,v=v.b,t=0;t<6;++t){s=t===l
r=w.K0(B.ap2(w,C.jU[t]),B.bjX(w,C.jT[t]))
q=u[t]
p=C.jT[t]
m.push(new A.ip(new A.oU(o,o,o,o,o,s,!0,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.atC(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,D.m,o,o,o,o),!1,!1,o,!0,!1,new A.D5(new A.cA(52,52,new A.x9(new B.alG(q,p,v,s,o),o,D.a_,o,o),o),new B.atD(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!1,D.iW,28,o,o,o,o,o,o,o,o,!0,!1,o,!1,o,!0,o,o,o),new A.af("calm_corner.swatch."+t,x)))}return A.hw(D.ez,m,D.bF,4,4)},
$S:885}
B.atC.prototype={
$0(){return this.a.c.nc(this.b)},
$S:0}
B.atD.prototype={
$0(){return this.a.c.nc(this.b)},
$S:0}
B.aPK.prototype={
$0(){var x=this.a.d,w=x.a
if(w!=null&&!x.b&&w.bA(0,this.b))x.af()
return null},
$S:0}
B.b9g.prototype={
$0(){var x=this.a
return x.r=x.a.c.gkz()},
$S:0}
B.b9m.prototype={
$2(d,e){var x,w=this,v=null,u=new A.E(A.G(1/0,e.a,e.b),A.G(1/0,e.c,e.d)).gds(),t=u>0?w.a.a.d/u:0,s=28*t,r=new B.b9n(t),q=A.T([C.TT,new A.cP(B.bvM(),new B.b9h(),y._)],y.w,y.U),p=w.a,o=w.b,n=p.a.d,m=w.c,l=p.r,k=y.X,j=d.az(k)
if(j==null)j=D.lZ
k=d.az(k)
k=(k==null?D.lZ:k).w.ghW()
$.X()
x=A.ae()
x.f=!0
x=A.ef(v,v,v,new B.Qu(j.w.d,k,o,p.d,n,m,w.d,w.e,w.f,l,x,o),new A.E(u,u))
l=p.gwY()
n=p.a.d
k=A.ae()
k.b=D.aa
k.d=D.cv
k.f=!0
return new A.im(A.yg(D.cT,A.hS(D.bY,A.a([new A.eM(x,v),new A.eM(A.ef(v,v,v,new B.a9J(o,l,n,m,k,new A.rN(A.a([o,o.e,l],y.M))),new A.E(u,u)),v)],y.p),D.a4,D.c8,v),new B.b9i(p),new B.b9j(p,u,o,r,s),new B.b9k(p,o,r,s),v,v,new B.b9l(p)),q,v,!1,v)},
$S:271}
B.b9n.prototype={
$1(d){return d.ao(0,this.a)},
$S:86}
B.b9h.prototype={
$1(d){},
$S:z+2}
B.b9j.prototype={
$1(d){var x=this,w=x.a
if(w.f!=null||x.b<=0)return
w.f=d.gco()
x.c.baD(x.d.$1(d.gel()),x.e)},
$S:62}
B.b9k.prototype={
$1(d){var x=this
if(d.gco()===x.a.f)x.b.baF(x.c.$1(d.gel()),x.d)},
$S:259}
B.b9l.prototype={
$1(d){return this.a.a8d(d.gco())},
$S:135}
B.b9i.prototype={
$1(d){return this.a.a8d(d.gco())},
$S:239};(function aliases(){var x=B.XH.prototype
x.aDx=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_0i,v=a._instance_1u,u=a.installStaticTearOff
var t
x(t=B.nQ.prototype,"ghG","jk",0)
x(t,"gayV","ne",0)
x(t,"ga3h","aH7",0)
x(t=B.Ke.prototype,"gvO","q2",0)
w(t,"gahC","a0",0)
x(t=B.nR.prototype,"gVX","VY",0)
x(t,"ghG","jk",0)
x(B.Qs.prototype,"gex","m",0)
x(t=B.p1.prototype,"ghG","jk",0)
x(t,"ga7b","aRe",0)
x(B.Su.prototype,"gPA","aH6",0)
v(B.Kb.prototype,"gaH8","aH9",1)
v(B.Kg.prototype,"gaHa","aHb",1)
x(B.Sv.prototype,"gPC","aHc",0)
v(B.Qu.prototype,"gaIl","aIm",1)
x(B.Wd.prototype,"gS1","aRg",0)
u(B,"bvM",0,function(){return{allowedButtonsFilter:A.AZ(),supportedDevices:null}},["$2$allowedButtonsFilter$supportedDevices","$0"],["bnT",function(){return B.bnT(A.AZ(),null)}],20,0)
v(B.mv.prototype,"grs","jF",19)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.tp,[B.bf5,B.bf2,B.bf3,B.bf4,B.bdd,B.bdf,B.aVX,B.atu,B.atB,B.atz,B.aW3,B.atC,B.atD,B.aPK,B.b9g])
w(A.lf,[B.bf6,B.bf8,B.bf7,B.bf1,B.beZ,B.bf0,B.beY,B.bf_,B.beX,B.bcM,B.bcO,B.bcN,B.att,B.atw,B.aPH,B.bdc,B.bde,B.aVY,B.aW_,B.aW0,B.aW1,B.aVZ,B.aW4,B.b9n,B.b9h,B.b9j,B.b9k,B.b9l,B.b9i])
w(A.M,[B.as_,B.as0,B.as1,B.aNY,B.aO1,B.aOx,B.ats,B.atv,B.aPF,B.a_3,B.atA,B.iJ,B.a_6,B.a9L,B.aPI,B.aPG,B.pU])
w(A.Ag,[B.kO,B.eJ,B.j5,B.pP])
w(A.q4,[B.Kc,B.x1,B.a_2,B.Ki,B.x2,B.a_4,B.zI,B.a9M,B.kj,B.kk,B.kU])
w(A.i6,[B.a_1,B.Ke,B.Qs])
w(B.kj,[B.Ka,B.Kd,B.ts])
w(A.tw,[B.nQ,B.nR,B.p1])
w(B.kk,[B.Kf,B.Kj,B.tt])
w(B.kU,[B.Qt,B.Qv,B.vi])
w(A.Z,[B.BC,B.Gr,B.Zr,B.aiu,B.a_5,B.ae9,B.a9K,B.alx,B.Zp,B.wM,B.BD,B.Zq,B.a_7])
w(A.tq,[B.asb,B.b5w,B.aty,B.atx,B.aW7,B.aW6,B.aPJ,B.b9f,B.aW2,B.aW5,B.atE,B.b9m])
w(A.Ce,[B.ahm,B.Kb,B.Kg,B.alG,B.Qu,B.a9J])
w(A.W,[B.K9,B.Kh,B.Qw])
w(A.a2,[B.Su,B.Sv,B.XH])
v(B.Wd,B.XH)
v(B.mv,A.DT)
x(B.XH,A.h9)})()
A.an0(b.typeUniverse,JSON.parse('{"a_1":{"ak":[]},"nQ":{"bs":["kj"],"dt":["kj"],"cZ":["kj"],"bs.0":"kj"},"Ka":{"kj":[]},"Kd":{"kj":[]},"ts":{"kj":[]},"Ke":{"ak":[]},"nR":{"bs":["kk"],"dt":["kk"],"cZ":["kk"],"bs.0":"kk"},"Kf":{"kk":[]},"Kj":{"kk":[]},"tt":{"kk":[]},"Qs":{"ak":[]},"p1":{"bs":["kU"],"dt":["kU"],"cZ":["kU"],"bs.0":"kU"},"Qt":{"kU":[]},"Qv":{"kU":[]},"vi":{"kU":[]},"BC":{"Z":[],"f":[]},"Gr":{"Z":[],"f":[]},"Zr":{"Z":[],"f":[]},"aiu":{"Z":[],"f":[]},"a_5":{"Z":[],"f":[]},"ae9":{"Z":[],"f":[]},"a9K":{"Z":[],"f":[]},"alx":{"Z":[],"f":[]},"Zp":{"Z":[],"f":[]},"wM":{"Z":[],"f":[]},"BD":{"Z":[],"f":[]},"Zq":{"Z":[],"f":[]},"ahm":{"ak":[]},"K9":{"W":[],"f":[]},"Su":{"a2":["K9"]},"Kb":{"ak":[]},"Kg":{"ak":[]},"Kh":{"W":[],"f":[]},"Sv":{"a2":["Kh"]},"a_7":{"Z":[],"f":[]},"alG":{"ak":[]},"Qu":{"ak":[]},"a9J":{"ak":[]},"Qw":{"W":[],"f":[]},"Wd":{"a2":["Qw"]},"mv":{"dF":[],"dO":[]}}'))
var y=(function rtii(){var x=A.a3
return{J:x("ka"),Z:x("nQ"),K:x("x1"),k:x("a_2"),V:x("Kc"),x:x("kj"),Y:x("nR"),q:x("a_4"),F:x("x2"),m:x("Ki"),y:x("eJ"),P:x("kk"),X:x("tE"),I:x("hk"),o:x("xN"),_:x("cP<mv>"),U:x("tS<dF>"),O:x("x<B>"),h:x("x<x1>"),l:x("x<Kc>"),d:x("x<x2>"),e:x("x<Ki>"),G:x("x<iJ>"),s:x("x<pU>"),c:x("x<L<+(r,r)>>"),r:x("x<L<r>>"),M:x("x<ak>"),g:x("x<n>"),D:x("x<uy>"),v:x("x<cQ>"),u:x("x<+(r,r)>"),A:x("x<D>"),R:x("x<zI>"),B:x("x<vm>"),p:x("x<f>"),t:x("x<r>"),j:x("L<@>"),L:x("L<r>"),f:x("bf<p,M?>"),E:x("iU"),n:x("n"),i:x("uy"),aU:x("kO"),z:x("D"),Q:x("p1"),bh:x("kU"),a1:x("a9M"),bI:x("zI"),N:x("p"),w:x("iv"),W:x("af<p>"),a:x("af<r>"),b:x("as<eJ>"),bE:x("as<kO>"),C:x("as<j5>"),ay:x("HB"),S:x("r"),T:x("p?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.X0=new B.as_()
C.X1=new B.as0()
C.X2=new B.as1()
C.X6=new B.Ka()
C.X7=new B.Kd()
C.X8=new B.Kf()
C.X9=new B.Kj()
C.Yw=new B.Qt()
C.Yx=new B.Qv()
C.lm=new B.Zp(null)
C.Zb=new B.Zq(null)
C.a_R=new A.B(1,0.9568627450980393,0.9254901960784314,0.8627450980392157,D.h)
C.a0y=new A.B(1,0.8784313725490196,0.8117647058823529,0.6823529411764706,D.h)
C.qe=new A.B(1,1,0.9921568627450981,0.9725490196078431,D.h)
C.qC=new A.B(1,0.23137254901960785,0.1843137254901961,0.1450980392156863,D.h)
C.a0U=new A.B(1,0.5411764705882353,0.4549019607843137,0.34509803921568627,D.h)
C.a0o=new A.B(1,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_V=new A.B(1,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.y7=new A.B(1,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a_m=new A.B(1,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_1=new A.B(1,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.adZ=x([C.a0o,C.a_V,C.y7,C.a_m,C.a_1,D.qr],y.O)
C.a0K=new A.B(0.1411764705882353,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_6=new A.B(0.1411764705882353,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.a0s=new A.B(0.1411764705882353,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a06=new A.B(0.1411764705882353,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_O=new A.B(0.1411764705882353,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.a_d=new A.B(0.1411764705882353,0.7019607843137254,0.14901960784313725,0.11764705882352941,D.h)
C.akB=x([C.a0K,C.a_6,C.a0s,C.a06,C.a_O,C.a_d],y.O)
C.yh=new B.a_3(C.a_R,C.a0y,C.qe,C.qC,C.a0U,C.adZ,C.akB)
C.a_p=new A.B(1,0.2196078431372549,0.24313725490196078,0.2823529411764706,D.h)
C.a00=new A.B(1,0.17254901960784313,0.18823529411764706,0.21568627450980393,D.h)
C.a0S=new A.B(1,0.10196078431372549,0.11372549019607843,0.13333333333333333,D.h)
C.qz=new A.B(1,0.9490196078431372,0.9333333333333333,0.9019607843137255,D.h)
C.a_a=new A.B(1,0.4196078431372549,0.45098039215686275,0.5019607843137255,D.h)
C.a_u=new A.B(1,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_0=new A.B(1,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.yg=new A.B(1,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.ZM=new A.B(1,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0B=new A.B(1,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a_k=new A.B(1,1,0.5411764705882353,0.5019607843137255,D.h)
C.abq=x([C.a_u,C.a_0,C.yg,C.ZM,C.a0B,C.a_k],y.O)
C.a_l=new A.B(0.2,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_n=new A.B(0.2,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.a0T=new A.B(0.2,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a0P=new A.B(0.2,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0x=new A.B(0.2,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a0H=new A.B(0.2,1,0.5411764705882353,0.5019607843137255,D.h)
C.a9s=x([C.a_l,C.a_n,C.a0T,C.a0P,C.a0x,C.a0H],y.O)
C.yi=new B.a_3(C.a_p,C.a00,C.a0S,C.qz,C.a_a,C.abq,C.a9s)
C.xY=new A.B(1,0.14901960784313725,0.16470588235294117,0.19215686274509805,D.h)
C.a_r=new A.B(1,0.09019607843137255,0.33725490196078434,0.30980392156862746,D.h)
C.a_o=new A.B(1,0.6235294117647059,0.9098039215686274,0.8666666666666667,D.h)
C.a1t=new B.iJ(C.a_r,C.a_o)
C.a0e=new A.B(1,0.35294117647058826,0.17647058823529413,0.4196078431372549,D.h)
C.a_F=new A.B(1,0.9019607843137255,0.7764705882352941,0.9411764705882353,D.h)
C.a1m=new B.iJ(C.a0e,C.a_F)
C.a_Z=new A.B(1,0.13725490196078433,0.25882352941176473,0.43137254901960786,D.h)
C.a_3=new A.B(1,0.7372549019607844,0.8313725490196079,0.9803921568627451,D.h)
C.a1r=new B.iJ(C.a_Z,C.a_3)
C.a_5=new A.B(1,0.43137254901960786,0.22745098039215686,0.07058823529411765,D.h)
C.a0j=new A.B(1,1,0.8235294117647058,0.6588235294117647,D.h)
C.a1s=new B.iJ(C.a_5,C.a0j)
C.a__=new A.B(1,0.15294117647058825,0.3215686274509804,0.16862745098039217,D.h)
C.ZT=new A.B(1,0.7490196078431373,0.9098039215686274,0.7254901960784313,D.h)
C.a1o=new B.iJ(C.a__,C.ZT)
C.a0E=new A.B(1,0.4392156862745098,0.1450980392156863,0.13333333333333333,D.h)
C.a_X=new A.B(1,1,0.7607843137254902,0.7372549019607844,D.h)
C.a1i=new B.iJ(C.a0E,C.a_X)
C.ajK=x([C.a1t,C.a1m,C.a1r,C.a1s,C.a1o,C.a1i],y.G)
C.yj=new B.a_6(C.xY,C.qz,C.ajK)
C.a05=new A.B(1,0.5607843137254902,0.8274509803921568,0.7843137254901961,D.h)
C.a0V=new A.B(1,0,0.32941176470588235,0.2901960784313726,D.h)
C.a1l=new B.iJ(C.a05,C.a0V)
C.a_K=new A.B(1,0.8274509803921568,0.6901960784313725,0.8784313725490196,D.h)
C.a_2=new A.B(1,0.3686274509803922,0.09019607843137255,0.5019607843137255,D.h)
C.a1k=new B.iJ(C.a_K,C.a_2)
C.a_b=new A.B(1,0.6627450980392157,0.7686274509803922,0.9254901960784314,D.h)
C.a02=new A.B(1,0.09019607843137255,0.24705882352941178,0.47843137254901963,D.h)
C.a1j=new B.iJ(C.a_b,C.a02)
C.a_t=new A.B(1,0.9647058823529412,0.7529411764705882,0.5568627450980392,D.h)
C.ZV=new A.B(1,0.47843137254901963,0.18823529411764706,0,D.h)
C.a1q=new B.iJ(C.a_t,C.ZV)
C.ZX=new A.B(1,0.6862745098039216,0.8470588235294118,0.6509803921568628,D.h)
C.a_z=new A.B(1,0.11372549019607843,0.3215686274509804,0.12156862745098039,D.h)
C.a1n=new B.iJ(C.ZX,C.a_z)
C.a_B=new A.B(1,0.9529411764705882,0.6666666666666666,0.6392156862745098,D.h)
C.a_x=new A.B(1,0.5411764705882353,0.10980392156862745,0.08235294117647059,D.h)
C.a1p=new B.iJ(C.a_B,C.a_x)
C.a8C=x([C.a1l,C.a1k,C.a1j,C.a1q,C.a1n,C.a1p],y.G)
C.yk=new B.a_6(C.qe,C.qC,C.a8C)
C.yl=new B.pP(0,"dots")
C.ym=new B.pP(3,"checks")
C.a2y=new A.aO(14e5)
C.m3=new A.bj(16,12,16,16)
C.a39=new A.bj(16,8,12,8)
C.a47=new A.cG("Pack has no levels",null,null)
C.a4b=new A.cG("Pack has no pictures",null,null)
C.a4c=new A.cG("Level must be a JSON object",null,null)
C.zD=new A.cG("Picture must be a JSON object",null,null)
C.a4e=new A.cG("Pack needs id, version and levels",null,null)
C.zE=new A.cG("Pack needs id, version, canvas and pictures",null,null)
C.rV=new A.cG("Pack must be a JSON object",null,null)
C.a5V=new A.aZ(58033,"MaterialIcons",!1)
C.a6e=new A.aZ(58977,"MaterialIcons",!1)
C.a6v=new A.aZ(62264,"MaterialIcons",!1)
C.a69=new A.aZ(58673,"MaterialIcons",!1)
C.a6O=new A.c0(C.a69,null,null,null,null)
C.a6p=new A.aZ(61782,"MaterialIcons",!1)
C.a6Y=new A.c0(C.a6p,null,null,null,null)
C.a0Z=new B.pP(1,"stripes")
C.a1_=new B.pP(2,"lines")
C.a10=new B.pP(4,"grid")
C.a11=new B.pP(5,"rings")
C.jT=x([C.yl,C.a0Z,C.a1_,C.ym,C.a10,C.a11],A.a3("x<pP>"))
C.aCk=new B.kO(0,"king")
C.aCl=new B.kO(1,"queen")
C.aCm=new B.kO(2,"rook")
C.aCn=new B.kO(3,"bishop")
C.aCo=new B.kO(4,"knight")
C.aCp=new B.kO(5,"pawn")
C.jU=x([C.aCk,C.aCl,C.aCm,C.aCn,C.aCo,C.aCp],A.a3("x<kO>"))
C.ahL=x([],y.g)
C.ahK=x([],y.D)
C.aI5=new B.j5(0,"knight")
C.aI6=new B.j5(1,"pawn")
C.aI7=new B.j5(2,"rook")
C.aI8=new B.j5(3,"bishop")
C.aI9=new B.j5(4,"queen")
C.aIa=new B.j5(5,"king")
C.aIb=new B.j5(6,"knightMove")
C.aIc=new B.j5(7,"rosette")
C.aId=new B.j5(8,"board")
C.asQ=x([C.aI5,C.aI6,C.aI7,C.aI8,C.aI9,C.aIa,C.aIb,C.aIc,C.aId],A.a3("x<j5>"))
C.a12=new B.eJ(0,"border")
C.a13=new B.eJ(1,"background")
C.a1a=new B.eJ(2,"square")
C.a1b=new B.eJ(3,"triangle")
C.a1c=new B.eJ(4,"diamond")
C.a1d=new B.eJ(5,"hexagon")
C.a1e=new B.eJ(6,"octagon")
C.a1f=new B.eJ(7,"rosette")
C.a1g=new B.eJ(8,"circle")
C.a1h=new B.eJ(9,"petal")
C.a14=new B.eJ(10,"king")
C.a15=new B.eJ(11,"queen")
C.a16=new B.eJ(12,"rook")
C.a17=new B.eJ(13,"bishop")
C.a18=new B.eJ(14,"knight")
C.a19=new B.eJ(15,"pawn")
C.asV=x([C.a12,C.a13,C.a1a,C.a1b,C.a1c,C.a1d,C.a1e,C.a1f,C.a1g,C.a1h,C.a14,C.a15,C.a16,C.a17,C.a18,C.a19],A.a3("x<eJ>"))
C.uj=new A.n(20,20)
C.aAU=new A.n(0.42,0.15)
C.aAY=new A.n(0.58,0.15)
C.aAZ=new A.n(0.5,0.3)
C.aB0=new A.n(0.5,0.11)
C.aBc=new A.n(0.2,0.24)
C.aBg=new A.n(0.8,0.24)
C.aDn=new A.aT(0.04,0.04)
C.aEj=new A.D(0.46,0.06,0.54,0.3)
C.aEk=new A.D(0.37,0.12,0.63,0.2)
C.a_G=new A.B(1,0.9725490196078431,0.9490196078431372,0.9058823529411765,D.h)
C.a09=new A.B(1,0.9372549019607843,0.8980392156862745,0.8274509803921568,D.h)
C.ZP=new A.B(1,0.8274509803921568,0.9019607843137255,0.8392156862745098,D.h)
C.aI3=new B.a9L(C.qe,C.a_G,C.a09,C.qC,C.y7,C.ZP)
C.a0G=new A.B(1,0.17647058823529413,0.19607843137254902,0.2235294117647059,D.h)
C.a0X=new A.B(1,0.13725490196078433,0.15294117647058825,0.17647058823529413,D.h)
C.ZN=new A.B(1,0.1803921568627451,0.2901960784313726,0.2235294117647059,D.h)
C.aI4=new B.a9L(C.xY,C.a0G,C.a0X,C.qz,C.yg,C.ZN)
C.TT=A.b_("mv")
C.aOI=new A.af("calm_corner.board",y.W)
C.aPn=new A.af("calm_corner.picture",y.W)
C.aPo=new A.af("calm_corner.star_picture",y.W)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bWz","bl_",()=>{var w,v=A.a([],y.D)
for(w=0;w<6;++w)v.push(B.bHZ(C.jU[w]))
return v})})()};
(a=>{a["Sc0AVa0s2gR6oSxnwQGsMM+CHU8="]=a.current})($__dart_deferred_initializers__);
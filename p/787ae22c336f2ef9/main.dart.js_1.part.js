((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
buE(d,e){var x=null,w=new B.aNd(A.e4()),v=new B.aNh(A.e4()),u=new B.aNN(A.e4()),t=A.tv(),s=A.c5()
s.sf2(A.eb(new B.bdN(A.cl(t),new B.bdO(s,d),C.WD,w,e,new B.bdL(s,d),C.WE,v,C.WF,u),x,y.H))
return d.ec(s.bo())},
bdL:function bdL(d,e){this.a=d
this.b=e},
bdM:function bdM(d){this.a=d},
bdO:function bdO(d,e){this.a=d
this.b=e},
bdN:function bdN(d,e,f,g,h,i,j,k,l,m){var _=this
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
bdI:function bdI(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bdH:function bdH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdE:function bdE(d,e,f){this.a=d
this.b=e
this.c=f},
bdJ:function bdJ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bdG:function bdG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdD:function bdD(d,e,f){this.a=d
this.b=e
this.c=f},
bdK:function bdK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bdF:function bdF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bdC:function bdC(d,e,f){this.a=d
this.b=e
this.c=f},
bQE(d){var x,w,v,u,t,s,r=D.E.dt(d,null)
if(!y.f.b(r))throw A.d(C.rQ)
x=r.h(0,"id")
w=r.h(0,"version")
v=r.h(0,"levels")
if(typeof x!="string"||x.length===0||!A.by(w)||!y.j.b(v))throw A.d(C.a3f)
u=J.aI(v)
if(u.gaj(v))throw A.d(C.a38)
t=A.aq(y.N)
s=A.b([],y.h)
for(u=u.gW(v);u.q();)s.push(B.bNC(u.gK(),t))
return new B.ZH(x,w,A.aW(s,y.K))},
bNC(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(!y.f.b(d))throw A.d(C.a3d)
x=d.h(0,"id")
w=d.h(0,"size")
v=d.h(0,"pairs")
if(typeof x!="string"||x.length===0||!e.v(0,x))throw A.d(A.bf("Level id missing or repeated: "+A.u(x),f,f))
if(!A.by(w)||w<5||w>8)throw A.d(A.bf("Level "+x+": size "+A.u(w),f,f))
u=y.j
if(u.b(v)){t=J.aI(v)
t=t.gD(v)<2||t.gD(v)>6}else t=!0
if(t)throw A.d(A.bf("Level "+x+": needs 2\u20136 pairs",f,f))
s=A.aq(y.aU)
r=A.aq(y.S)
q=A.b([],y.l)
for(t=J.aK(v),p=w*w,o=y.bE;t.q();){n=t.gK()
if(!u.b(n)||J.bB(n)!==3)throw A.d(A.bf("Level "+x+": a pair is [shape, cell, cell]",f,f))
m=J.aI(n)
l=m.h(n,0)
k=m.h(n,1)
j=m.h(n,2)
i=A.tV(new A.as(C.jR,new B.bbu(l),o))
if(i==null||!s.v(0,i))throw A.d(A.bf("Level "+x+": unknown or repeated shape "+A.u(l),f,f))
for(m=[k,j],h=0;h<2;++h){g=m[h]
if(!A.by(g)||g<0||g>=p||!r.v(0,g))throw A.d(A.bf("Level "+x+": bad or shared cell "+A.u(g),f,f))}k.toString
A.cY(k)
j.toString
q.push(new B.JX(i,k,A.cY(j)))}return new B.wT(x,w,A.aW(q,y.V))},
arx:function arx(){},
bbu:function bbu(d){this.a=d},
bQF(d){var x,w,v,u,t,s,r,q=D.E.dt(d,null)
if(!y.f.b(q))throw A.d(C.rQ)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.by(w)||!A.by(v)||v<=0||!y.j.b(u))throw A.d(C.zr)
t=J.aI(u)
if(t.gaj(u))throw A.d(C.a3c)
s=A.aq(y.N)
r=A.b([],y.d)
for(t=t.gW(u);t.q();)r.push(B.bNE(t.gK(),v,s))
return new B.ZJ(x,w,v,A.aW(r,y.F))},
bNE(d,e,f){var x,w,v,u,t=null
if(!y.f.b(d))throw A.d(C.zq)
x=d.h(0,"id")
w=d.h(0,"regions")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bf("Picture id missing or repeated: "+A.u(x),t,t))
if(y.j.b(w)){v=J.aI(w)
v=v.gD(w)<2||v.gD(w)>64}else v=!0
if(v)throw A.d(A.bf("Picture "+x+": needs 2\u201364 regions",t,t))
v=A.b([],y.e)
for(u=J.aK(w);u.q();)v.push(B.bNF(u.gK(),e,x))
return new B.wU(x,A.aW(v,y.m))},
bNF(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(!y.j.b(d)||J.hW(d))throw A.d(A.bf("Picture "+f+": a region is [shape, numbers]",p,p))
x=J.cz(d)
w=x.gae(d)
v=A.tV(new A.as(C.arM,new B.bbw(w),y.b))
if(v==null)throw A.d(A.bf("Picture "+f+": unknown shape "+A.u(w),p,p))
u=A.b([],y.t)
for(x=x.iO(d,1),t=x.$ti,x=new A.bA(x,x.gD(0),t.i("bA<aS.E>")),t=t.i("aS.E");x.q();){s=x.d
if(s==null)s=t.a(s)
if(!A.by(s))throw A.d(A.bf("Picture "+f+": "+A.u(w)+" has a bad number",p,p))
u.push(s)}x=A.aW(u,y.S)
r=new B.K2(v,x)
t=u.length
q=t>=6&&(t&1)===0
x=x.length===3
if(!x&&!q)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" is not a circle or polygon",p,p))
if(x&&u[2]<=0)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" has no radius",p,p))
if(r.gv9()<0||r.gyU()<0||r.gatv()>e||r.gaf8()>e)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" leaves the grid",p,p))
return r},
ary:function ary(){},
bbw:function bbw(d){this.a=d},
bQG(d){var x,w,v,u,t,s,r,q=D.E.dt(d,null)
if(!y.f.b(q))throw A.d(C.rQ)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.by(w)||!A.by(v)||v<=0||!y.j.b(u)||J.hW(u))throw A.d(C.zr)
t=A.aq(y.N)
s=A.b([],y.R)
for(r=J.aK(u);r.q();)s.push(B.bND(r.gK(),v,t))
return new B.a9n(x,w,v,A.aW(s,y.bI))},
bND(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(!y.f.b(d))throw A.d(C.zq)
x=d.h(0,"id")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bf("Picture id missing or repeated: "+A.u(x),h,h))
w=A.tV(new A.as(C.arH,new B.bbv(d),y.C))
if(w==null)throw A.d(A.bf("Picture "+x+": unknown figure "+A.u(d.h(0,"figure")),h,h))
v=B.biv(d.h(0,"points"),e,x)
u=B.biv(d.h(0,"labels"),e,x)
t=v.length
s=t/2|0
if((t&1)===1||s<3||s>40)throw A.d(A.bf("Picture "+x+": needs 3\u201340 dots",h,h))
if(u.length!==t)throw A.d(A.bf("Picture "+x+": one number place per dot",h,h))
r=d.h(0,"details")
if(r==null)r=D.aT
if(!y.j.b(r))throw A.d(A.bf("Picture "+x+": details must be a list",h,h))
t=A.b([],y.r)
for(q=J.aK(r),p="Picture "+x,o=p+": a detail is a polyline or a circle",p+=": a circle leaves the grid";q.q();){n=B.biv(q.gK(),e,x)
m=n.length
l=m===3&&n[2]>0
k=m>=4&&(m&1)===0
if(!l&&!k)A.U(A.bf(o,h,h))
if(l){m=n[0]
j=n[2]
if(m-j>=0){i=n[1]
m=i-j<0||m+j>e||i+j>e}else m=!0}else m=!1
if(m)A.U(A.bf(p,h,h))
t.push(n)}return new B.zv(x,w,v,u,A.aW(t,y.L))},
biv(d,e,f){var x,w,v,u=null
if(!y.j.b(d))throw A.d(A.bf("Picture "+f+": numbers must be a list",u,u))
x=A.b([],y.t)
for(w=J.aK(d);w.q();){v=w.gK()
if(!A.by(v)||v<0||v>e)throw A.d(A.bf("Picture "+f+": "+A.u(v)+" is not on the grid",u,u))
x.push(v)}return A.aW(x,y.S)},
arz:function arz(){},
bbv:function bbv(d){this.a=d},
aNd:function aNd(d){this.a=d},
aNh:function aNh(d){this.a=d},
aNN:function aNN(d){this.a=d},
kH:function kH(d,e){this.a=d
this.b=e},
JX:function JX(d,e,f){this.a=d
this.b=e
this.c=f},
wT:function wT(d,e,f){this.a=d
this.b=e
this.c=f},
ZH:function ZH(d,e,f){this.a=d
this.b=e
this.c=f},
eF:function eF(d,e){this.a=d
this.b=e},
K2:function K2(d,e){this.a=d
this.b=e},
wU:function wU(d,e){this.a=d
this.b=e},
ZJ:function ZJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
iY:function iY(d,e){this.a=d
this.b=e},
zv:function zv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9n:function a9n(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bBi(d){var x,w,v,u,t,s=d.b
s*=s
x=y.S
w=A.bQ(s,-1,!1,x)
x=A.bQ(s,-1,!1,x)
v=d.c.length
u=J.a36(v,y.L)
for(s=y.t,t=0;t<v;++t)u[t]=A.b([],s)
s=new B.asY(d,w,x,u)
s.aCz(d)
return s},
asY:function asY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=null
_.r=0},
at0:function at0(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
aOI:function aOI(d){this.a=d
this.b=0},
ZG:function ZG(d){var _=this
_.a=null
_.b=!1
_.d=_.c=null
_.e=!1
_.T$=0
_.ag$=d
_.b0$=_.b7$=0},
kd:function kd(){},
JV:function JV(){},
JY:function JY(){},
ti:function ti(d,e,f){this.a=d
this.b=e
this.c=f},
nH:function nH(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
asZ:function asZ(d){this.a=d},
JZ:function JZ(d){var _=this
_.a=null
_.b=!1
_.T$=0
_.ag$=d
_.b0$=_.b7$=0},
ke:function ke(){},
K_:function K_(){},
K3:function K3(){},
tj:function tj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
nI:function nI(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
at1:function at1(d){this.a=d},
Qa:function Qa(d,e){var _=this
_.a=null
_.b=!1
_.c=0
_.d=null
_.e=d
_.T$=0
_.ag$=e
_.b0$=_.b7$=0},
kN:function kN(){},
Qb:function Qb(){},
Qd:function Qd(){},
va:function va(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
oR:function oR(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
aOK:function aOK(d){this.a=d},
Bp:function Bp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Gb:function Gb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Z4:function Z4(d,e,f){this.c=d
this.d=e
this.a=f},
arJ:function arJ(d,e){this.a=d
this.b=e},
ai2:function ai2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b4n:function b4n(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZK:function ZK(d,e,f){this.c=d
this.d=e
this.a=f},
at3:function at3(d,e){this.a=d
this.b=e},
at2:function at2(d,e){this.a=d
this.b=e},
adK:function adK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aV8:function aV8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aV7:function aV7(d,e){this.a=d
this.b=e},
a9l:function a9l(d,e,f){this.c=d
this.d=e
this.a=f},
aOM:function aOM(d,e){this.a=d
this.b=e},
al5:function al5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b80:function b80(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Z2:function Z2(d){this.a=d},
wE:function wE(d,e){this.c=d
this.a=e},
Bq:function Bq(d,e,f){this.c=d
this.d=e
this.a=f},
btZ(d,e){var x
switch(e.a){case 0:x=d.gJu()
break
case 1:x=d.gJx()
break
case 2:x=d.gJy()
break
case 3:x=d.gJt()
break
case 4:x=d.gJv()
break
case 5:x=d.gJw()
break
default:x=null}return x},
aoA(d,e){var x
switch(e.a){case 0:x=d.gafI()
break
case 1:x=d.gafG()
break
case 2:x=d.gafC()
break
case 3:x=d.gafE()
break
case 4:x=d.gafD()
break
case 5:x=d.gafH()
break
default:x=null}return x},
bOK(d,e,f){var x,w,v,u,t=e.a,s=t.b,r=D.e.en(f,s)+1,q=D.e.a1(f,s)+1,p=e.c[f]
if(p>=0){x=t.c[p].a
w=B.btZ(d,x)
v=B.aoA(d,x)
return e.pA(p)?d.afx(w,v,r,q):d.afw(w,v,r,q)}u=e.b[f]
if(u>=0){x=t.c[u].a
return d.afz(B.btZ(d,x),B.aoA(d,x),r,q)}return d.afy(r,q)},
biB(d,e){var x
switch(e.a){case 0:x=d.gafY()
break
case 1:x=d.gag1()
break
case 2:x=d.gag_()
break
case 3:x=d.gafX()
break
case 4:x=d.gafZ()
break
case 5:x=d.gag0()
break
default:x=null}return x},
bOM(d,e){var x
switch(e.a){case 0:x=d.gag8()
break
case 1:x=d.gag7()
break
case 2:x=d.gagf()
break
case 3:x=d.gagg()
break
case 4:x=d.gaga()
break
case 5:x=d.gagb()
break
case 6:x=d.gagc()
break
case 7:x=d.gage()
break
case 8:x=d.gag9()
break
case 9:x=d.gagd()
break
case 10:x=d.gJu()
break
case 11:x=d.gJx()
break
case 12:x=d.gJy()
break
case 13:x=d.gJt()
break
case 14:x=d.gJv()
break
case 15:x=d.gJw()
break
default:x=null}return x},
bOT(d){var x,w,v,u,t,s=y.y,r=y.S,q=A.A(s,r)
for(x=d.b,w=x.length,v=0;v<w;++v)q.Yt(x[v].a,new B.bbU(),new B.bbV())
u=A.A(s,r)
s=A.b([],y.t)
for(v=0;v<w;++v){t=x[v].a
s.push(q.h(0,t)===1?0:u.Yt(t,new B.bbW(),new B.bbX()))}return A.aW(s,r)},
bOL(d,e){var x
switch(e.a){case 0:x=d.gJv()
break
case 1:x=d.gJw()
break
case 2:x=d.gJy()
break
case 3:x=d.gJt()
break
case 4:x=d.gJx()
break
case 5:x=d.gJu()
break
case 6:x=d.gafS()
break
case 7:x=d.gafT()
break
case 8:x=d.gafR()
break
default:x=null}return x},
bbU:function bbU(){},
bbV:function bbV(){},
bbW:function bbW(){},
bbX:function bbX(){},
Z3:function Z3(d){this.a=d},
agX:function agX(d,e){this.b=d
this.a=e},
JU:function JU(d,e){this.c=d
this.a=e},
Sd:function Sd(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aUY:function aUY(d){this.a=d},
aV3:function aV3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aUZ:function aUZ(){},
aV0:function aV0(d,e,f){this.a=d
this.b=e
this.c=f},
aV1:function aV1(d,e,f){this.a=d
this.b=e
this.c=f},
aV2:function aV2(d,e){this.a=d
this.b=e},
aV_:function aV_(d,e){this.a=d
this.b=e},
JW:function JW(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
at_:function at_(d,e){this.a=d
this.b=e},
bGk(d){var x=new A.bh($.Z().r,D.H,null,null,A.b([],y.v))
x.sy4(D.H)
x.P(new A.eC(A.E8(0.2,0.8,0.8,0.92,C.aC9)))
switch(d.a){case 0:x.P(new A.fQ(C.aCZ))
x.P(new A.fQ(C.aD_))
x.P(new A.cB(0.3,0.8))
x.P(new A.aC(0.36,0.42))
x.P(new A.yR(0.5,0.28,0.64,0.42))
x.P(new A.aC(0.7,0.8))
x.P(new A.f4())
break
case 1:x.P(new A.cB(0.3,0.8))
x.P(new A.aC(0.2,0.28))
x.P(new A.aC(0.35,0.46))
x.P(new A.aC(0.42,0.2))
x.P(new A.aC(0.5,0.42))
x.P(new A.aC(0.58,0.2))
x.P(new A.aC(0.65,0.46))
x.P(new A.aC(0.8,0.28))
x.P(new A.aC(0.7,0.8))
x.P(new A.f4())
x.P(new A.eB(A.ec(C.aA0,0.05)))
x.P(new A.eB(A.ec(C.azI,0.05)))
x.P(new A.eB(A.ec(C.azM,0.05)))
x.P(new A.eB(A.ec(C.aA4,0.05)))
break
case 2:x.P(new A.cB(0.26,0.14))
x.P(new A.aC(0.36,0.14))
x.P(new A.aC(0.36,0.22))
x.P(new A.aC(0.45,0.22))
x.P(new A.aC(0.45,0.14))
x.P(new A.aC(0.55,0.14))
x.P(new A.aC(0.55,0.22))
x.P(new A.aC(0.64,0.22))
x.P(new A.aC(0.64,0.14))
x.P(new A.aC(0.74,0.14))
x.P(new A.aC(0.74,0.34))
x.P(new A.aC(0.66,0.4))
x.P(new A.aC(0.68,0.8))
x.P(new A.aC(0.32,0.8))
x.P(new A.aC(0.34,0.4))
x.P(new A.aC(0.26,0.34))
x.P(new A.f4())
break
case 3:x.P(new A.eB(A.ec(C.azP,0.06)))
x.P(new A.cB(0.5,0.17))
x.P(new A.pF(0.74,0.32,0.72,0.56,0.6,0.64))
x.P(new A.aC(0.68,0.8))
x.P(new A.aC(0.32,0.8))
x.P(new A.aC(0.4,0.64))
x.P(new A.pF(0.28,0.56,0.26,0.32,0.5,0.17))
x.P(new A.f4())
break
case 4:x.P(new A.cB(0.28,0.8))
x.P(new A.aC(0.72,0.8))
x.P(new A.pF(0.76,0.56,0.72,0.3,0.56,0.18))
x.P(new A.aC(0.5,0.08))
x.P(new A.aC(0.44,0.17))
x.P(new A.pF(0.34,0.22,0.24,0.36,0.2,0.5))
x.P(new A.aC(0.27,0.58))
x.P(new A.aC(0.44,0.48))
x.P(new A.pF(0.44,0.6,0.32,0.66,0.28,0.8))
x.P(new A.f4())
break
case 5:x.P(new A.eB(A.ec(C.azN,0.14)))
x.P(new A.cB(0.42,0.42))
x.P(new A.aC(0.58,0.42))
x.P(new A.yR(0.62,0.66,0.7,0.8))
x.P(new A.aC(0.3,0.8))
x.P(new A.yR(0.38,0.66,0.42,0.42))
x.P(new A.f4())
break}return x},
ZI:function ZI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bBj(d){var x,w,v,u,t,s=null,r=d.b,q=r.length
if(q===3){q=new A.bh($.Z().r,D.H,s,s,A.b([],y.v))
q.P(new A.eB(A.ec(new A.n(r[0],r[1]),r[2])))
return q}x=$.Z()
w=A.b([],y.v)
v=new A.bh(x.r,D.H,s,s,w)
v.sy4(D.ul)
v.P(new A.cB(r[0],r[1]))
for(u=2;u<q;u+=2){x=new A.aC(r[u],r[u+1])
w.push(x)
t=v.f
if(t!=null)x.cw(t)
v.fJ()}v.P(new A.f4())
return v},
at5:function at5(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g},
at6:function at6(d,e,f){this.a=d
this.b=e
this.c=f},
K0:function K0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
at4:function at4(d,e){this.a=d
this.b=e},
blQ(d){var x
A:{x=C.y9===d||C.ya===d
break A}return!x},
blP(d,e){var x,w,v,u,t,s=$.Z(),r=A.b([],y.v),q=new A.bh(s.r,D.H,null,null,r),p=Math.floor(e.a/8)*8,o=Math.floor(e.b/8)*8,n=e.c+8,m=e.d+8
switch(d.a){case 0:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eB(A.ec(new A.n(w,x),1.6))
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}break
case 1:u=m-o
for(w=p-u;w<=n;w+=8){s=new A.cB(w,o)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()
s=new A.aC(w+u,m)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}break
case 2:for(x=o;x<=m;x+=8){s=new A.cB(p,x)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()
s=new A.aC(n,x)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}break
case 3:for(x=o;x<=m;x=t){w=p+((D.f.aR((x-o)/4)&1)===1?4:0)
t=x+4
for(;w<=n;w+=8){s=new A.fQ(new A.C(w,x,w+4,t))
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}}break
case 4:for(x=o;x<=m;x+=8){s=new A.cB(p,x)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()
s=new A.aC(n,x)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}for(w=p;w<=n;w+=8){s=new A.cB(w,o)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()
s=new A.aC(w,m)
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}break
case 5:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eB(A.ec(new A.n(w,x),2.4))
r.push(s)
v=q.f
if(v!=null)s.cw(v)
q.fJ()}break}return q},
pB:function pB(d,e){this.a=d
this.b=e},
iC:function iC(d,e){this.a=d
this.b=e},
ZL:function ZL(d,e,f){this.a=d
this.b=e
this.c=f},
K1:function K1(d,e,f){this.c=d
this.d=e
this.a=f},
Se:function Se(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
aV4:function aV4(d){this.a=d},
aV6:function aV6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aV5:function aV5(d,e,f){this.a=d
this.b=e
this.c=f},
ZM:function ZM(d,e){this.c=d
this.a=e},
at9:function at9(d,e,f){this.a=d
this.b=e
this.c=f},
at7:function at7(d,e){this.a=d
this.b=e},
at8:function at8(d,e){this.a=d
this.b=e},
ale:function ale(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
bqL(d,e,f){return new B.aOL(d,d/e,D.f.cN(d*0.018,5,9),D.f.cN(d*0.008,2,4),Math.min(20,f.bi(D.f.cN(d*0.04,11,16))))},
bv0(d,e,f){var x=d.c,w=2*e
return new A.n(x[w]*f,x[w+1]*f)},
a9m:function a9m(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aOL:function aOL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aOJ:function aOJ(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null},
Qc:function Qc(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aON:function aON(d,e){this.a=d
this.b=e},
a9k:function a9k(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
Qe:function Qe(d,e,f){this.c=d
this.d=e
this.a=f},
VS:function VS(d,e,f){var _=this
_.d=d
_.e=$
_.f=null
_.r=0
_.w=!0
_.fA$=e
_.cL$=f
_.c=_.a=null},
b81:function b81(d){this.a=d},
b87:function b87(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b88:function b88(d){this.a=d},
b82:function b82(){},
b84:function b84(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b85:function b85(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b86:function b86(d){this.a=d},
b83:function b83(d){this.a=d},
Xk:function Xk(){},
bmv(d,e){var x=y.S
return new B.mm(A.A(x,y.o),A.e9(x),null,e,d,A.A(x,y.ay))},
mm:function mm(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=null
_.a=f
_.b=null
_.c=g
_.d=h
_.e=i},
pG:function pG(d,e,f){this.a=d
this.b=e
this.d=f}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[10]
B.arx.prototype={
bf(){var x=0,w=A.m(y.k),v
var $async$bf=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bQE('{"id":"colour-path-1","version":1,"levels":[\n{"id":"cp-01","size":5,"pairs":[["pawn",6,13],["king",14,22],["knight",21,1],["rook",2,12]]},\n{"id":"cp-02","size":5,"pairs":[["bishop",16,8],["knight",9,1],["pawn",0,17],["king",12,18]]},\n{"id":"cp-03","size":5,"pairs":[["king",2,15],["bishop",20,11],["rook",6,24],["queen",19,4],["pawn",3,18]]},\n{"id":"cp-04","size":5,"pairs":[["knight",10,12],["bishop",13,17],["king",22,7],["rook",2,0]]},\n{"id":"cp-05","size":5,"pairs":[["bishop",22,15],["king",10,4],["queen",9,11],["rook",16,13],["knight",18,14]]},\n{"id":"cp-06","size":5,"pairs":[["queen",8,19],["knight",14,3],["bishop",2,20],["pawn",15,0],["rook",1,16]]},\n{"id":"cp-07","size":6,"pairs":[["bishop",23,2],["knight",1,24],["king",30,27],["rook",26,15],["queen",9,20]]},\n{"id":"cp-08","size":6,"pairs":[["queen",7,18],["pawn",19,10],["knight",16,25],["bishop",24,27],["rook",28,3]]},\n{"id":"cp-09","size":6,"pairs":[["knight",2,16],["rook",17,34],["king",28,8],["pawn",14,33],["bishop",32,19],["queen",13,18]]},\n{"id":"cp-10","size":6,"pairs":[["knight",26,30],["king",31,14],["queen",13,28],["rook",34,4],["pawn",3,18]]},\n{"id":"cp-11","size":6,"pairs":[["king",14,9],["bishop",8,11],["pawn",10,26],["knight",27,34],["queen",33,19],["rook",18,1]]},\n{"id":"cp-12","size":6,"pairs":[["pawn",25,18],["bishop",24,27],["king",21,9],["rook",15,7],["queen",13,11],["knight",17,28]]},\n{"id":"cp-13","size":7,"pairs":[["bishop",12,1],["queen",0,28],["rook",35,31],["knight",38,33],["king",26,40]]},\n{"id":"cp-14","size":7,"pairs":[["queen",40,34],["bishop",33,5],["king",4,16],["knight",23,29],["rook",36,1],["pawn",2,22]]},\n{"id":"cp-15","size":7,"pairs":[["queen",46,41],["bishop",34,31],["king",30,14],["rook",7,4],["pawn",5,11],["knight",10,8]]},\n{"id":"cp-16","size":7,"pairs":[["queen",0,35],["knight",42,25],["rook",18,4],["pawn",11,33],["king",40,32]]},\n{"id":"cp-17","size":7,"pairs":[["bishop",36,16],["king",17,12],["pawn",11,13],["rook",20,40],["knight",41,28],["queen",21,0]]},\n{"id":"cp-18","size":7,"pairs":[["queen",32,41],["pawn",40,24],["rook",31,42],["king",35,8],["bishop",9,4],["knight",3,28]]},\n{"id":"cp-19","size":8,"pairs":[["rook",63,42],["queen",41,58],["king",57,38],["pawn",46,22],["bishop",30,18],["knight",26,5]]},\n{"id":"cp-20","size":8,"pairs":[["bishop",34,59],["queen",51,53],["king",45,1],["pawn",9,20],["rook",28,39],["knight",31,21]]},\n{"id":"cp-21","size":8,"pairs":[["pawn",25,27],["knight",26,29],["queen",28,22],["bishop",14,43],["rook",51,33]]},\n{"id":"cp-22","size":8,"pairs":[["knight",45,20],["king",19,7],["rook",6,28],["queen",36,34],["bishop",42,40],["pawn",48,51]]},\n{"id":"cp-23","size":8,"pairs":[["bishop",22,44],["king",43,36],["rook",37,14],["pawn",15,9],["knight",1,33],["queen",41,24]]},\n{"id":"cp-24","size":8,"pairs":[["bishop",50,18],["pawn",10,16],["knight",24,58],["king",59,54],["queen",53,22],["rook",30,14]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bf,w)}}
B.ary.prototype={
bf(){var x=0,w=A.m(y.q),v
var $async$bf=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bQF('{"id":"colouring-1","version":1,"canvas":240,"pictures":[\n{"id":"gc-01","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228]]},\n{"id":"gc-02","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,84,12,84,84,12,84],["square",84,12,156,12,156,84,84,84],["square",156,12,228,12,228,84,156,84],["square",12,84,84,84,84,156,12,156],["square",84,84,156,84,156,156,84,156],["square",156,84,228,84,228,156,156,156],["square",12,156,84,156,84,228,12,228],["square",84,156,156,156,156,228,84,228],["square",156,156,228,156,228,228,156,228],["circle",48,48,22],["circle",120,48,22],["circle",192,48,22],["circle",48,120,22],["circle",120,120,22],["circle",192,120,22],["circle",48,192,22],["circle",120,192,22],["circle",192,192,22]]},\n{"id":"gc-03","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["triangle",12,12,76,12,12,76],["triangle",228,12,228,76,164,12],["triangle",228,228,164,228,228,164],["triangle",12,228,12,164,76,228],["rosette",197,82,160,120,197,158,148,148,158,197,120,160,82,197,92,148,43,158,80,120,43,82,92,92,82,43,120,80,158,43,148,92],["circle",120,120,22]]},\n{"id":"gc-04","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["diamond",39,14,64,39,39,64,14,39],["diamond",93,14,118,39,93,64,68,39],["diamond",147,14,172,39,147,64,122,39],["diamond",201,14,226,39,201,64,176,39],["diamond",39,68,64,93,39,118,14,93],["diamond",93,68,118,93,93,118,68,93],["diamond",147,68,172,93,147,118,122,93],["diamond",201,68,226,93,201,118,176,93],["diamond",39,122,64,147,39,172,14,147],["diamond",93,122,118,147,93,172,68,147],["diamond",147,122,172,147,147,172,122,147],["diamond",201,122,226,147,201,172,176,147],["diamond",39,176,64,201,39,226,14,201],["diamond",93,176,118,201,93,226,68,201],["diamond",147,176,172,201,147,226,122,201],["diamond",201,176,226,201,201,226,176,201],["circle",66,66,11],["circle",120,66,11],["circle",174,66,11],["circle",66,120,11],["circle",120,120,11],["circle",174,120,11],["circle",66,174,11],["circle",120,174,11],["circle",174,174,11]]},\n{"id":"gc-05","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,84,12,48,48],["triangle",84,12,84,84,48,48],["triangle",84,84,12,84,48,48],["triangle",12,84,12,12,48,48],["triangle",84,12,156,12,120,48],["triangle",156,12,156,84,120,48],["triangle",156,84,84,84,120,48],["triangle",84,84,84,12,120,48],["triangle",156,12,228,12,192,48],["triangle",228,12,228,84,192,48],["triangle",228,84,156,84,192,48],["triangle",156,84,156,12,192,48],["triangle",12,84,84,84,48,120],["triangle",84,84,84,156,48,120],["triangle",84,156,12,156,48,120],["triangle",12,156,12,84,48,120],["triangle",84,84,156,84,120,120],["triangle",156,84,156,156,120,120],["triangle",156,156,84,156,120,120],["triangle",84,156,84,84,120,120],["triangle",156,84,228,84,192,120],["triangle",228,84,228,156,192,120],["triangle",228,156,156,156,192,120],["triangle",156,156,156,84,192,120],["triangle",12,156,84,156,48,192],["triangle",84,156,84,228,48,192],["triangle",84,228,12,228,48,192],["triangle",12,228,12,156,48,192],["triangle",84,156,156,156,120,192],["triangle",156,156,156,228,120,192],["triangle",156,228,84,228,120,192],["triangle",84,228,84,156,120,192],["triangle",156,156,228,156,192,192],["triangle",228,156,228,228,192,192],["triangle",228,228,156,228,192,192],["triangle",156,228,156,156,192,192]]},\n{"id":"gc-06","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["rook",80,179,160,179,160,166,149,161,143,102,156,92,156,61,140,61,140,74,127,74,127,61,113,61,113,74,100,74,100,61,84,61,84,92,97,102,91,161,80,166]]},\n{"id":"gc-07","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",12,156,66,156,66,192,12,192],["square",66,156,120,156,120,192,66,192],["square",120,156,174,156,174,192,120,192],["square",174,156,228,156,228,192,174,192],["square",12,192,66,192,66,228,12,228],["square",66,192,120,192,120,228,66,228],["square",120,192,174,192,174,228,120,228],["square",174,192,228,192,228,228,174,228],["pawn",27,155,59,155,59,149,53,147,49,133,53,131,53,127,49,125,51,121,52,116,49,112,46,109,40,109,37,112,34,116,35,121,37,125,33,127,33,131,37,133,33,147,27,149],["pawn",81,155,113,155,113,149,107,147,103,133,107,131,107,127,103,125,105,121,106,116,103,112,100,109,94,109,91,112,88,116,89,121,91,125,87,127,87,131,91,133,87,147,81,149],["pawn",135,155,167,155,167,149,161,147,157,133,161,131,161,127,157,125,159,121,160,116,157,112,154,109,148,109,145,112,142,116,143,121,145,125,141,127,141,131,145,133,141,147,135,149],["pawn",189,155,221,155,221,149,215,147,211,133,215,131,215,127,211,125,213,121,214,116,211,112,208,109,202,109,199,112,196,116,197,121,199,125,195,127,195,131,199,133,195,147,189,149],["circle",120,56,26]]},\n{"id":"gc-08","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",68,21,91,35,91,62,68,75,45,62,45,35],["hexagon",120,21,143,35,143,62,120,75,97,62,97,35],["hexagon",172,21,195,35,195,62,172,75,149,62,149,35],["hexagon",42,66,65,80,65,107,42,120,19,107,19,80],["hexagon",94,66,117,80,117,107,94,120,71,107,71,80],["hexagon",146,66,169,80,169,107,146,120,123,107,123,80],["hexagon",198,66,221,80,221,107,198,120,175,107,175,80],["hexagon",68,111,91,125,91,152,68,165,45,152,45,125],["hexagon",120,111,143,125,143,152,120,165,97,152,97,125],["hexagon",172,111,195,125,195,152,172,165,149,152,149,125],["hexagon",42,156,65,170,65,197,42,210,19,197,19,170],["hexagon",94,156,117,170,117,197,94,210,71,197,71,170],["hexagon",146,156,169,170,169,197,146,210,123,197,123,170],["hexagon",198,156,221,170,221,197,198,210,175,197,175,170]]},\n{"id":"gc-09","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["octagon",33,12,63,12,84,33,84,63,63,84,33,84,12,63,12,33],["octagon",105,12,135,12,156,33,156,63,135,84,105,84,84,63,84,33],["octagon",177,12,207,12,228,33,228,63,207,84,177,84,156,63,156,33],["octagon",33,84,63,84,84,105,84,135,63,156,33,156,12,135,12,105],["octagon",105,84,135,84,156,105,156,135,135,156,105,156,84,135,84,105],["octagon",177,84,207,84,228,105,228,135,207,156,177,156,156,135,156,105],["octagon",33,156,63,156,84,177,84,207,63,228,33,228,12,207,12,177],["octagon",105,156,135,156,156,177,156,207,135,228,105,228,84,207,84,177],["octagon",177,156,207,156,228,177,228,207,207,228,177,228,156,207,156,177],["diamond",84,63,105,84,84,105,63,84],["diamond",156,63,177,84,156,105,135,84],["diamond",84,135,105,156,84,177,63,156],["diamond",156,135,177,156,156,177,135,156]]},\n{"id":"gc-10","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,228,12,228,228,12,228],["diamond",120,12,228,120,120,228,12,120],["square",66,66,174,66,174,174,66,174],["diamond",120,66,174,120,120,174,66,120],["square",93,93,147,93,147,147,93,147],["circle",120,120,22]]},\n{"id":"gc-11","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",34,34,14],["circle",206,34,14],["circle",34,206,14],["circle",206,206,14],["circle",120,120,104],["circle",120,120,84],["circle",120,120,64],["queen",92,160,148,160,148,151,140,147,154,94,134,114,128,82,120,110,112,82,106,114,86,94,100,147,92,151]]},\n{"id":"gc-12","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["knight",95,168,37,168,37,158,42,154,39,132,42,113,50,96,61,86,65,74,72,84,83,90,93,102,102,117,100,126,92,130,82,124,72,120,74,132,85,145,90,158],["knight",145,168,203,168,203,158,198,154,201,132,198,113,190,96,179,86,175,74,168,84,157,90,147,102,138,117,140,126,148,130,158,124,168,120,166,132,155,145,150,158]]},\n{"id":"gc-13","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,39,12,12,66],["triangle",12,66,39,12,66,66],["triangle",39,12,93,12,66,66],["triangle",66,66,93,12,120,66],["triangle",93,12,147,12,120,66],["triangle",120,66,147,12,174,66],["triangle",147,12,201,12,174,66],["triangle",174,66,201,12,228,66],["triangle",201,12,228,12,228,66],["triangle",12,66,39,120,12,120],["triangle",12,66,66,66,39,120],["triangle",39,120,66,66,93,120],["triangle",66,66,120,66,93,120],["triangle",93,120,120,66,147,120],["triangle",120,66,174,66,147,120],["triangle",147,120,174,66,201,120],["triangle",174,66,228,66,201,120],["triangle",228,66,228,120,201,120],["triangle",12,120,39,120,12,174],["triangle",12,174,39,120,66,174],["triangle",39,120,93,120,66,174],["triangle",66,174,93,120,120,174],["triangle",93,120,147,120,120,174],["triangle",120,174,147,120,174,174],["triangle",147,120,201,120,174,174],["triangle",174,174,201,120,228,174],["triangle",201,120,228,120,228,174],["triangle",12,174,39,228,12,228],["triangle",12,174,66,174,39,228],["triangle",39,228,66,174,93,228],["triangle",66,174,120,174,93,228],["triangle",93,228,120,174,147,228],["triangle",120,174,174,174,147,228],["triangle",147,228,174,174,201,228],["triangle",174,174,228,174,201,228],["triangle",228,174,228,228,201,228]]},\n{"id":"gc-14","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",120,120,102],["petal",120,90,136,60,120,24,104,60],["petal",135,94,164,76,168,37,136,60],["petal",146,105,180,104,203,72,164,76],["petal",150,120,180,136,216,120,180,104],["petal",146,135,164,164,203,168,180,136],["petal",135,146,136,180,168,203,164,164],["petal",120,150,104,180,120,216,136,180],["petal",105,146,76,164,72,203,104,180],["petal",94,135,60,136,37,168,76,164],["petal",90,120,60,104,24,120,60,136],["petal",94,105,76,76,37,72,60,104],["petal",105,94,104,60,72,37,76,76],["circle",120,120,30]]},\n{"id":"gc-15","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,120,12,120,120,12,120],["square",120,12,228,12,228,120,120,120],["square",12,120,120,120,120,228,12,228],["square",120,120,228,120,228,228,120,228],["king",43,108,97,108,97,100,89,96,93,62,85,53,89,43,80,47,76,37,80,31,70,22,60,31,64,37,60,47,51,43,55,53,47,62,51,96,43,100],["rook",143,108,197,108,197,100,189,96,185,56,194,50,194,30,183,30,183,38,175,38,175,30,165,30,165,38,157,38,157,30,146,30,146,50,155,56,151,96,143,100],["bishop",43,208,97,208,97,200,83,195,80,182,89,171,91,158,83,146,74,136,77,130,73,123,67,123,63,130,66,136,57,146,49,158,51,171,60,182,57,195,43,200],["queen",143,208,197,208,197,200,189,196,203,145,183,164,178,133,170,160,162,133,157,164,137,145,151,196,143,200]]},\n{"id":"gc-16","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",20,20,60,20,60,60,20,60],["square",60,20,100,20,100,60,60,60],["square",100,20,140,20,140,60,100,60],["square",140,20,180,20,180,60,140,60],["square",180,20,220,20,220,60,180,60],["square",20,60,60,60,60,100,20,100],["square",60,60,100,60,100,100,60,100],["square",100,60,140,60,140,100,100,100],["square",140,60,180,60,180,100,140,100],["square",180,60,220,60,220,100,180,100],["square",20,100,60,100,60,140,20,140],["square",60,100,100,100,100,140,60,140],["square",100,100,140,100,140,140,100,140],["square",140,100,180,100,180,140,140,140],["square",180,100,220,100,220,140,180,140],["square",20,140,60,140,60,180,20,180],["square",60,140,100,140,100,180,60,180],["square",100,140,140,140,140,180,100,180],["square",140,140,180,140,180,180,140,180],["square",180,140,220,140,220,180,180,180],["square",20,180,60,180,60,220,20,220],["square",60,180,100,180,100,220,60,220],["square",100,180,140,180,140,220,100,220],["square",140,180,180,180,180,220,140,220],["square",180,180,220,180,220,220,180,220],["circle",80,40,14],["circle",160,40,14],["circle",40,80,14],["circle",200,80,14],["circle",40,160,14],["circle",200,160,14],["circle",80,200,14],["circle",160,200,14],["knight",110,136,132,136,132,132,130,130,131,122,130,114,127,108,123,104,121,100,118,103,114,106,110,110,107,116,108,120,111,121,115,119,118,117,118,122,114,127,112,132]]},\n{"id":"gc-17","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["pawn",25,223,53,223,53,219,48,217,44,205,48,203,48,199,44,198,46,195,47,190,45,186,42,184,37,184,34,186,32,190,32,195,34,198,31,199,31,203,34,205,30,217,25,219],["pawn",79,169,107,169,107,165,102,163,98,151,102,149,102,145,98,144,100,141,101,136,99,132,96,130,91,130,88,132,86,136,86,141,88,144,85,145,85,149,88,151,84,163,79,165],["pawn",133,115,161,115,161,111,156,109,152,97,156,95,156,91,152,90,154,87,155,82,153,78,150,76,145,76,142,78,140,82,140,87,142,90,139,91,139,95,142,97,138,109,133,111],["pawn",187,61,215,61,215,57,210,55,206,43,210,41,210,37,206,36,208,33,209,28,207,24,204,22,199,22,196,24,194,28,194,33,196,36,193,37,193,41,196,43,192,55,187,57]]},\n{"id":"gc-18","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",153,58,137,86,104,86,87,58,103,29,137,29],["hexagon",207,89,191,117,158,117,141,89,158,60,191,60],["hexagon",207,151,191,180,158,180,141,151,158,123,191,123],["hexagon",153,182,137,211,104,211,87,182,103,154,137,154],["hexagon",99,151,83,180,50,180,33,151,49,123,83,123],["hexagon",99,89,83,117,50,117,33,89,49,60,83,60],["hexagon",153,120,137,149,104,149,87,120,103,91,137,91]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bf,w)}}
B.arz.prototype={
bf(){var x=0,w=A.m(y.a1),v
var $async$bf=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bQG('{"id":"star-connect-1","version":1,"canvas":240,"pictures":[\n{"id":"sc-01","figure":"knight","points":[74,202,174,202,166,168,170,118,151,76,128,41,108,64,82,83,55,118,70,141,108,122,93,168],"labels":[62,209,185,211,180,167,184,116,163,69,129,27,99,54,72,73,41,117,66,155,95,116,80,162],"details":[[105,87,5]]},\n{"id":"sc-02","figure":"knight","points":[178,202,59,202,70,176,66,141,74,106,89,76,105,53,112,30,132,49,155,64,178,87,197,114,185,137,158,133,132,122,151,164],"labels":[190,208,47,210,56,174,52,140,61,101,77,69,92,47,108,16,141,38,164,53,189,78,211,113,191,149,154,146,125,134,165,163],"details":[[135,72,5],[101,68,89,99,82,133]]},\n{"id":"sc-03","figure":"knight","points":[51,206,189,206,189,183,166,176,170,141,162,106,147,76,132,53,124,30,105,47,82,60,59,83,39,110,51,133,78,130,105,118,101,145,82,160,74,183,51,183],"labels":[41,216,199,216,200,175,178,168,184,140,175,101,159,69,145,47,128,16,97,36,74,49,48,74,25,109,44,145,82,144,92,113,110,134,68,157,66,172,41,173],"details":[[101,70,5],[135,64,147,95,155,130],[74,183,166,183]]},\n{"id":"sc-04","figure":"pawn","points":[66,202,174,202,158,176,139,141,158,126,143,106,147,80,132,53,108,53,93,80,97,106,82,126,101,141,82,176],"labels":[54,209,186,209,170,169,153,144,172,128,157,103,161,78,139,41,101,41,79,78,83,103,68,128,87,144,70,169],"details":[[82,176,158,176],[97,118,143,118]]},\n{"id":"sc-05","figure":"rook","points":[66,206,174,206,174,183,151,172,151,106,178,87,181,41,155,41,155,64,132,64,132,41,108,41,108,64,85,64,85,41,59,41,62,87,89,106,89,172,66,183],"labels":[56,216,184,216,186,176,163,165,163,112,190,94,191,31,145,31,145,54,144,71,125,29,98,31,98,54,97,71,78,29,49,31,50,94,77,112,77,165,54,176],"details":[[89,106,151,106],[89,172,151,172]]},\n{"id":"sc-06","figure":"knightMove","points":[74,191,97,191,120,191,120,168,120,145,120,122,120,99,143,99,166,99,166,76,166,53,143,53,120,53,97,53,74,53,74,76,74,99,74,122,74,145,74,168],"labels":[64,201,97,205,130,201,134,168,134,145,134,122,113,111,149,112,176,109,180,76,176,43,143,39,120,39,97,39,64,43,60,76,60,99,60,122,60,145,60,168],"details":[[74,145,120,145],[74,99,120,99],[120,53,120,99],[97,168,10],[143,76,10]]},\n{"id":"sc-07","figure":"bishop","points":[66,202,174,202,174,179,147,172,143,145,162,122,162,95,147,72,132,49,120,26,108,49,93,72,78,95,78,122,97,145,93,172,66,179],"labels":[56,212,184,212,185,170,157,163,157,143,175,127,175,91,159,64,144,42,120,12,96,42,81,64,65,91,65,127,84,149,80,168,55,170],"details":[[135,80,112,103],[97,145,143,145]]},\n{"id":"sc-08","figure":"rosette","points":[199,157,147,145,159,197,120,156,81,197,93,145,41,157,82,118,41,79,93,91,81,39,120,80,159,39,147,91,199,79,158,118],"labels":[211,164,157,155,166,209,120,170,74,209,83,155,29,164,68,118,29,72,83,81,74,27,120,66,166,27,157,81,211,72,172,118],"details":[[120,118,15]]},\n{"id":"sc-09","figure":"queen","points":[66,202,174,202,174,179,151,168,166,118,189,72,147,99,139,49,120,95,101,49,93,99,51,72,74,118,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,179,123,198,62,153,86,141,35,134,91,99,35,87,86,42,62,61,123,76,162,54,172],"details":[[74,118,166,118],[89,168,151,168]]},\n{"id":"sc-10","figure":"board","points":[43,195,82,195,120,195,158,195,197,195,197,156,197,118,197,80,197,41,158,41,120,41,82,41,43,41,43,80,43,118,43,156],"labels":[33,205,82,209,120,209,158,209,207,205,211,156,211,118,211,80,207,31,158,27,120,27,82,27,33,31,29,80,29,118,29,156],"details":[[82,41,82,195],[43,80,197,80],[120,41,120,195],[43,118,197,118],[158,41,158,195],[43,156,197,156]]},\n{"id":"sc-11","figure":"king","points":[66,202,174,202,174,179,151,168,166,114,147,87,132,68,139,41,120,26,101,41,108,68,93,87,74,114,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,180,112,158,79,146,65,152,37,120,12,88,37,94,65,82,79,60,112,76,162,54,172],"details":[[93,87,147,87],[74,114,166,114],[89,168,151,168]]},\n{"id":"sc-12","figure":"knight","points":[158,206,59,206,62,179,51,156,66,137,55,114,74,95,70,72,93,57,101,30,124,45,151,57,174,76,197,103,201,130,178,141,151,133,128,122,132,149,147,172],"labels":[169,214,49,215,48,181,37,154,52,135,41,112,61,91,57,66,82,49,96,17,131,33,158,45,184,66,210,97,213,137,179,155,146,146,119,133,126,162,160,166],"details":[[139,76,5],[185,118,3],[89,72,82,106,78,141]]},\n{"id":"sc-13","figure":"knightMove","points":[51,164,74,164,97,164,120,164,143,164,166,164,189,164,189,141,189,118,189,95,189,72,166,72,143,72,143,95,143,118,120,118,97,118,74,118,51,118,51,141],"labels":[41,174,74,178,97,178,120,178,143,178,166,178,199,174,203,141,203,118,203,95,199,62,166,58,133,62,129,95,150,106,114,105,97,104,74,104,41,108,37,141],"details":[[97,118,97,164],[143,118,143,164],[143,118,189,118],[74,141,10],[166,95,10]]},\n{"id":"sc-14","figure":"board","points":[120,206,142,184,164,162,186,140,208,118,186,96,164,74,142,52,120,30,98,52,76,74,54,96,32,118,54,140,76,162,98,184],"labels":[120,220,152,194,174,172,196,150,222,118,196,86,174,64,152,42,120,16,88,42,66,64,44,86,18,118,44,150,66,172,88,194],"details":[[142,184,54,96],[98,184,186,96],[164,162,76,74],[76,162,164,74],[186,140,98,52],[54,140,142,52]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bf,w)}}
B.aNd.prototype={
Lr(d){return this.b5V(d)},
b5V(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$Lr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$Lr)
case 3:t=f.a.h(0,"calm_corner.colour_path."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Lr,w)},
zo(d,e){return this.avV(d,e)},
avV(d,e){var x=0,w=A.m(y.H),v=this
var $async$zo=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$zo)
case 3:x=2
return A.c(g.dJ("String","calm_corner.colour_path."+d,e),$async$zo)
case 2:return A.k(null,w)}})
return A.l($async$zo,w)}}
B.aNh.prototype={
pF(d){return this.b5W(d)},
b5W(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pF=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pF)
case 3:t=f.a.h(0,"calm_corner.colouring."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pF,w)},
ms(d,e){return this.avW(d,e)},
avW(d,e){var x=0,w=A.m(y.H),v=this
var $async$ms=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$ms)
case 3:x=2
return A.c(g.dJ("String","calm_corner.colouring."+d,e),$async$ms)
case 2:return A.k(null,w)}})
return A.l($async$ms,w)}}
B.aNN.prototype={
pF(d){return this.b5X(d)},
b5X(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pF=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pF)
case 3:t=f.a.h(0,"calm_corner.star_connect."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pF,w)},
ms(d,e){return this.avX(d,e)},
avX(d,e){var x=0,w=A.m(y.H),v=this
var $async$ms=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$ms)
case 3:x=2
return A.c(g.dJ("String","calm_corner.star_connect."+d,e),$async$ms)
case 2:return A.k(null,w)}})
return A.l($async$ms,w)}}
B.kH.prototype={
F(){return"PieceShape."+this.b}}
B.JX.prototype={
gO(){return[this.a,this.b,this.c]}}
B.wT.prototype={
gO(){return[this.a,this.b,this.c]}}
B.ZH.prototype={
gO(){return[this.a,this.b,this.c]}}
B.eF.prototype={
F(){return"ColouringShape."+this.b}}
B.K2.prototype={
gv9(){var x=this.b
return x.length===3?x[0]-x[2]:this.Hk(0)},
gyU(){var x=this.b
return x.length===3?x[1]-x[2]:this.Hk(1)},
gatv(){var x=this.b
return x.length===3?x[0]+x[2]:this.He(0)},
gaf8(){var x=this.b
return x.length===3?x[1]+x[2]:this.He(1)},
b00(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b,j=k.length
if(j===3){x=e-k[0]
w=f-k[1]
v=k[2]
return x*x+w*w<=v*v}if(e<l.gv9()||e>l.gatv()||f<l.gyU()||f>l.gaf8())return!1
u=j/2|0
for(t=u-1,s=!1,r=0;r<u;q=r+1,t=r,r=q){j=2*r
p=k[j]
o=k[j+1]
j=2*t
n=k[j]
m=k[j+1]
if(o>f!==m>f&&e<(n-p)*(f-o)/(m-o)+p)s=!s}return s},
Hk(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v<t)t=v}return t},
He(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v>t)t=v}return t},
gO(){return[this.a,this.b]}}
B.wU.prototype={
b9Z(d,e){var x,w
for(x=this.b,w=x.length-1;w>=0;--w)if(x[w].b00(0,d,e))return w
return-1},
gO(){return[this.a,this.b]}}
B.ZJ.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.iY.prototype={
F(){return"StarFigure."+this.b}}
B.zv.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d,x.e]}}
B.a9n.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.asY.prototype={
aCz(d){var x,w,v,u,t
for(x=this.a.c,w=x.length,v=this.c,u=0;u<w;++u){t=x[u]
v[t.b]=u
v[t.c]=u}},
gab1(){var x=this.f
if(x==null||this.d[x].length===0)return null
return D.b.gar(this.d[x])},
pA(d){var x,w,v,u=this.d[d]
if(u.length<2)return!1
x=this.a.c[d]
w=D.b.gar(u)
v=x.b
if(w===(D.b.gae(u)===v?x.c:v))w=D.b.gae(u)===v||D.b.gae(u)===x.c
else w=!1
return w},
gLq(){var x,w,v
for(x=this.d.length,w=0,v=0;v<x;++v)if(this.pA(v))++w
return w},
abM(d,e){var x=this.a.b,w=D.e.en(d,x),v=D.e.en(e,x)
if(w===v)return Math.abs(d-e)===1
return Math.abs(w-v)===1&&D.e.a1(d,x)===D.e.a1(e,x)},
Jh(d){var x,w=this,v=w.c[d]
if(v!==-1){w.OY(v)
w.a2k(v,d)
w.f=v;++w.r
return!0}x=w.b[d]
if(x!==-1){w.a9w(x,D.b.e2(w.d[x],d))
w.f=x;++w.r
return!0}return!1},
KC(d){var x,w,v,u=this,t=u.f
if(t==null)return!1
x=u.d[t]
if(x.length===0||D.b.gar(x)===d)return!1
w=D.b.e2(x,d)
if(w>=0){u.a9w(t,w);++u.r
return!0}if(!u.abM(D.b.gar(x),d)||u.pA(t))return!1
if(u.b[d]!==-1)return!1
v=u.c[d]
if(v!==-1&&v!==t)return!1
u.a2k(t,d);++u.r
return!0},
b31(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i==null||j.d[i].length===0)return!1
x=j.d[i]
if(D.b.l(x,d))return j.KC(d)
w=j.a.b
for(v=2*w,u=j.b,t=!1,s=0;s<v;++s,t=!0){r=D.b.gar(x)
if(r===d)break
q=D.e.en(d,w)-D.e.en(r,w)
if(q>0)p=1
else p=q<0?-1:q
o=D.e.a1(d,w)-D.e.a1(r,w)
if(o>0)n=1
else n=o<0?-1:o
m=Math.abs(q)>=Math.abs(o)
if(m)l=p!==0?r+p*w:r+n
else l=n!==0?r+n:r+p*w
if(u[l]!==i&&j.KC(l))continue
k=m?r+n:r+p*w
if(k!==r&&k!==l&&j.abM(r,k)&&u[k]!==i&&j.KC(k))continue
break}return t},
Yg(d){var x,w=this,v=w.f
if(v!=null){if(w.KC(d)){if(w.pA(v))w.f=null
return!0}x=w.d[v]
if(x.length===1&&D.b.gae(x)===d){w.OY(v)
if(w.f===v)w.f=null;++w.r
return!0}}if(w.Jh(d))return!0
if(w.f!=null){w.f=null;++w.r
return!0}return!1},
UI(){if(this.f!=null){this.f=null;++this.r}},
b_D(){var x,w,v=this
for(x=v.d.length,w=0;w<x;++w)v.OY(w)
v.f=null;++v.r},
a2k(d,e){this.d[d].push(e)
this.b[e]=d;++this.e},
a9w(d,e){var x,w,v=this.d[d]
for(x=e+1,w=this.b;v.length>x;){w[v.pop()]=-1;--this.e}},
OY(d){var x,w=this.d[d]
for(x=this.b;w.length!==0;){x[w.pop()]=-1;--this.e}}}
B.at0.prototype={
nc(d){if(d>=6)throw A.d(A.cU(d,0,5,"swatch",null))
if(d===this.d)return!1
this.d=d;++this.f
return!0},
ajk(d){var x,w=this,v=w.b
A.bge(d,v.length,v,null,"region")
x=v[d]
if(x===w.d)return!1
w.a2n(A.b([new A.a4(d,x)],y.u))
w.P6(d,w.d);++w.f
return!0},
pY(){var x,w,v,u,t,s,r,q=this.c
if(q.length===0)return!1
x=q.pop()
for(q=x.length,w=0;w<x.length;x.length===q||(0,A.D)(x),++w){v=x[w]
u=v.a
t=null
s=v.b
t=s
r=u
this.P6(r,t)}++this.f
return!0},
a_(d){var x,w,v,u,t,s,r,q,p=this
if(p.e===0)return!1
x=A.b([],y.u)
for(w=p.b,v=w.length,u=0;u<v;++u){t=w[u]
if(t!==-1)x.push(new A.a4(u,t))}p.a2n(x)
for(w=x.length,s=0;s<x.length;x.length===w||(0,A.D)(x),++s){r=x[s].a
q=r
p.P6(q,-1)}++p.f
return!0},
a2n(d){var x=this.c
x.push(d)
if(x.length>100)D.b.mn(x,0)},
P6(d,e){var x=this.b,w=x[d]
if(w===e)return
if(w===-1)++this.e
else if(e===-1)--this.e
x[d]=e}}
B.aOI.prototype={
bz(d,e){var x=this.b
if(e!==(x===(this.a.c.length/2|0)?-1:x))return!1
this.b=x+1
return!0},
b5O(d,e,f,g,h){var x,w,v,u,t,s=this,r=s.a.c,q=f-d,p=g-e,o=q*q+p*p,n=r.length/2|0,m=0
for(;;){x=s.b
w=x===n
if(!((w?-1:x)>=0))break
if(w)x=-1
w=2*x
v=r[w]
u=r[w+1]
t=o===0?0:D.f.cN(((v-d)*q+(u-e)*p)/o,0,1)
if(!s.a9t(x,d+t*q,e+t*p,h))break
s.bz(0,x);++m}return m},
a9t(d,e,f,g){var x,w,v=this.a8J(d,e,f)
if(v>g*g)return!1
for(x=this.a.c.length/2|0,w=0;w<x;++w)if(w!==d&&this.a8J(w,e,f)<v)return!1
return!0},
a8J(d,e,f){var x=this.a.c,w=2*d,v=e-x[w],u=f-x[w+1]
return v*v+u*u}}
B.ZG.prototype={
gkw(){var x=this.a
x=x==null?null:x.r
if(x==null)x=0
return x+(this.b?1073741824:0)},
sDL(d){var x,w=this
if(w.b)return
w.b=!0
x=w.a
if(x!=null)x.UI()
w.wX()
w.af()},
ne(){var x=this,w=x.a
if(w==null||x.b)return
w.b_D()
x.wX()
x.af()},
atB(d){var x=this.a
if(x==null||this.b)return
if(x.Yg(d))this.af()},
b95(d){var x,w=this,v=w.a,u=w.c
if(v==null||w.b||u==null||d==null)return
if(d===w.d)return
w.d=d
x=!w.e
if(x){w.e=!0
if(v.gab1()!==u&&!v.Jh(u)){w.c=null
return}}if(v.b31(d)?!0:x)w.af()},
b97(){var x=this,w=x.a,v=x.c,u=x.e
x.wX()
if(w==null||x.b)return
if(!u){if(v!=null)x.atB(v)
return}if(w.f!=null){w.UI()
x.af()}},
wX(){this.d=this.c=null
this.e=!1}}
B.kd.prototype={}
B.JV.prototype={
gO(){return D.aT}}
B.JY.prototype={
gO(){return D.aT}}
B.ti.prototype={
gO(){return[this.a,this.b,this.c]}}
B.nH.prototype={
cR(){return this.axC()},
axC(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cR=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.bf(),$async$cR)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbI().c&4)===0)s.ac(C.WK)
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
return A.c(s.y.Lr(s.z),$async$cR)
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
case 11:if((s.gbI().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.Lh(n.c,new B.asZ(o))
s.a2m(p<0?0:D.e.a1(p+1,n.c.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cR,w)},
jK(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.ti))return
this.a2m(D.e.a1(w.a+1,x.c.length))},
ne(){return this.as.ne()},
a2m(d){var x,w=this.Q.c[d]
this.ac(new B.ti(d,w,!1))
x=this.as
x.a=B.bBi(w)
x.b=!1
x.wX()
x.af()},
aFQ(){var x,w,v=this,u=v.c,t=!0
if(u instanceof B.ti)if(!u.c){t=v.as.a
if(t==null)t=null
else{x=t.e
w=t.a.b
t=x===w*w&&t.gLq()===t.d.length}t=t!==!0}if(t)return
t=u.a
x=u.b
v.ac(new B.ti(t,x,!0))
v.G6(x.a)
v.as.sDL(!0)},
G6(d){return this.aTM(d)},
aTM(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$G6=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.zo(t.z,d),$async$G6)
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
return A.l($async$G6,w)},
am(){var x=this.as
x.S(this.ga2l())
x.ag$=$.au()
x.T$=0
return this.qg()}}
B.JZ.prototype={
gkw(){var x=this.a
x=x==null?null:x.f
if(x==null)x=0
return x+(this.b?1073741824:0)},
gago(){if(!this.b){var x=this.a
x=x==null?null:x.e===0
x=x===!1}else x=!1
return x},
sDL(d){if(this.b)return
this.b=!0
this.af()},
nc(d){var x=this.a
if(x!=null&&!this.b&&x.nc(d))this.af()},
pY(){var x=this.a
if(x!=null&&!this.b&&x.pY())this.af()},
a_(d){var x=this.a
if(x!=null&&!this.b&&x.a_(0))this.af()}}
B.ke.prototype={}
B.K_.prototype={
gO(){return D.aT}}
B.K3.prototype={
gO(){return D.aT}}
B.tj.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.nI.prototype={
cR(){return this.axD()},
axD(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cR=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.bf(),$async$cR)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbI().c&4)===0)s.ac(C.WM)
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
return A.c(s.y.pF(s.z),$async$cR)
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
case 11:if((s.gbI().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.Lh(n.d,new B.at1(o))
s.a2o(p<0?0:D.e.a1(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cR,w)},
Vq(){var x,w,v=this,u=v.c
if(!(u instanceof B.tj)||u.d||!v.as.gago())return
v.as.sDL(!0)
x=u.a
w=u.b
v.ac(new B.tj(x,w,u.c,!0))
v.G7(w.a)},
jK(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tj))return
this.a2o(D.e.a1(w.a+1,x.d.length))},
a2o(d){var x=this.Q,w=x.d[d],v=this.as,u=v.a,t=u==null?null:u.d
if(t==null)t=0
u=A.b([],y.c)
u=new B.at0(w,A.bQ(w.b.length,-1,!1,y.S),u)
u.nc(t)
v.a=u
v.b=!1
v.af()
this.ac(new B.tj(d,w,x.c,!1))},
G7(d){return this.aTN(d)},
aTN(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$G7=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.ms(t.z,d),$async$G7)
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
return A.l($async$G7,w)},
am(){var x=this.as
x.ag$=$.au()
x.T$=0
return this.qg()}}
B.Qa.prototype={
gan8(){var x=this.a
x=x==null?null:x.b===(x.a.c.length/2|0)
return x===!0},
gkw(){var x,w=this.c,v=this.a
v=v==null?null:v.b
if(v==null)v=0
x=this.b?512:0
return w*1024+v+x},
sDL(d){var x=this
if(x.b)return
x.b=!0
x.d=null
x.e.sp(null)
x.af()},
b94(d,e){var x,w,v=this,u=v.a
if(u==null||v.b)return
v.d=d
x=u.b
if(x===(u.a.c.length/2|0))x=-1
w=x>=0&&u.a9t(x,d.a,d.b,e)&&u.bz(0,x)
v.a3O(d)
if(w)v.af()},
b96(d,e){var x,w=this,v=w.a,u=w.d
if(v==null||w.b||u==null)return
w.d=d
x=v.b5O(u.a,u.b,d.a,d.b,e)
w.a3O(d)
if(x>0)w.af()},
a3O(d){var x=this.a,w=x.b
w=w>0&&w!==(x.a.c.length/2|0)&&!this.b?d:null
this.e.sp(w)},
m(){var x=this.e
x.ag$=$.au()
x.T$=0
this.eR()}}
B.kN.prototype={}
B.Qb.prototype={
gO(){return D.aT}}
B.Qd.prototype={
gO(){return D.aT}}
B.va.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.oR.prototype={
cR(){return this.axI()},
axI(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cR=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.bf(),$async$cR)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbI().c&4)===0)s.ac(C.Y8)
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
return A.c(s.y.pF(s.z),$async$cR)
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
case 11:if((s.gbI().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.Lh(n.d,new B.aOK(o))
s.a8K(p<0?0:D.e.a1(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cR,w)},
jK(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.va))return
this.a8K(D.e.a1(w.a+1,x.d.length))},
a8K(d){var x,w=this.Q,v=w.d[d]
this.ac(new B.va(d,v,w.c,!1))
x=this.as
x.a=new B.aOI(v)
x.b=!1;++x.c
x.d=null
x.e.sp(null)
x.af()},
aPP(){var x,w,v=this,u=v.c
if(!(u instanceof B.va)||u.d||!v.as.gan8())return
x=u.a
w=u.b
v.ac(new B.va(x,w,u.c,!0))
v.HX(w.a)
v.as.sDL(!0)},
HX(d){return this.aTO(d)},
aTO(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$HX=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.ms(t.z,d),$async$HX)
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
return A.l($async$HX,w)},
am(){var x,w=this.as
w.S(this.ga6e())
x=w.e
x.ag$=$.au()
x.T$=0
w.eR()
return this.qg()}}
B.Bp.prototype={
C(d){var x=this,w=null,v=A.a6(d,D.o,y.J)
v.toString
return A.dZ(A.dT(w,!0,w,A.o(v.gTI(),w,w,w,w,w,w,w,w,w)),A.cW(!0,A.ky(A.b([C.le,D.a4,new B.Gb(C.a5f,v.gTE(),v.gafF(),x.d,w),D.Y,new B.Gb(C.a4W,v.gTF(),v.gafK(),x.e,w),D.Y,new B.Gb(C.a5t,v.gTG(),v.gagk(),x.f,w),D.aF,new B.wE(x.c,w)],y.p),C.lW,w,!1),D.R,!0))}}
B.Gb.prototype={
C(d){var x=this,w=null,v=A.dK(x.c,w,w,w),u=A.o(x.d,w,w,w,w,w,w,w,w,w)
return A.e6(A.ea(!1,C.a2d,w,w,!0,w,w,w,!0,w,w,v,w,w,w,w,x.f,!1,w,w,w,w,A.o(x.e,w,w,w,w,w,w,w,w,w),w,u,w,w,w),D.bQ,w,w,w,w)}}
B.Z4.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.f2(null,null,new B.arJ(this,x),y.Z,y.x)}}
B.ai2.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hK(new B.b4n(this,A.ad(d,!1,y.Z),w,x.ok))}}
B.ZK.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.f2(null,null,new B.at3(this,x),y.Y,y.P)}}
B.adK.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hK(new B.aV8(this,A.ad(d,!1,y.Y),w,x.ok))}}
B.a9l.prototype={
C(d){var x=A.a6(d,D.o,y.J)
x.toString
return A.f2(null,null,new B.aOM(this,x),y.Q,y.bh)}}
B.al5.prototype={
C(d){var x,w=A.a6(d,D.o,y.J)
w.toString
x=A.z(d)
return A.hK(new B.b80(this,A.ad(d,!1,y.Q),w,x.ok))}}
B.Z2.prototype={
C(d){var x,w,v=null,u=A.a6(d,D.o,y.J)
u.toString
x=A.z(d).ok
w=y.p
return A.cG(A.b([C.YN,D.dP,A.dc(A.bd(A.b([A.o(u.gmE(),v,v,v,v,v,x.w,v,v,v),A.o(u.gTH(),v,v,v,v,v,x.z,v,v,v)],w),D.b5,v,D.r,D.B),1)],w),D.M,D.r,D.B,0)}}
B.wE.prototype={
C(d){var x=null,w=A.a6(d,D.o,y.J)
w.toString
return A.o(w.afL(D.e.k(this.c),w.gmE()),x,x,x,x,x,A.z(d).ok.Q,D.G,x,x)}}
B.Bq.prototype={
C(d){var x,w=null,v=A.a6(d,D.o,y.J)
v.toString
x=y.p
return A.bd(A.b([A.ak(w,w,A.o(v.gagn(),w,w,w,w,w,A.z(d).ok.f,D.G,w,w),!1,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w),D.aA,A.is(D.ev,A.b([A.c6(A.o(v.gafV(),w,w,w,w,w,w,w,w,w),w,this.c,w),A.kE(A.o(v.gafu(),w,w,w,w,w,w,w,w,w),w,this.d,w)],x),D.bW,8,12)],x),D.M,w,D.r,D.B)}}
B.Z3.prototype={
C(d){var x=null
return new A.le(!0,A.en(x,x,x,new B.agX(A.z(d).ax.a===D.aw?C.y6:C.y5,x),new A.E(44,44)),x)}}
B.agX.prototype={
aI(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=e.gdI(),g=h/2
$.Z()
x=A.ai()
w=d.c
J.aZ(w.save())
v=0+h
u=h*0.18
w.clipRRect(A.rV(A.hl(new A.C(0,0,v,v),new A.aT(u,u))),$.pk(),!0)
for(v=this.b,u=v.b,t=v.a,s=0;s<4;++s){r=D.e.aV(s,2)
q=D.e.a1(s,2)
x.r=((r+q&1)===0?t:u).gp()
q*=g
r*=g
d.dQ(new A.C(q,r,q+g,r+g),x)}w.restore()
p=v.f[2]
u=$.Z()
o=A.ai()
o.r=p.gp()
o.b=D.aa
o.d=D.cU
o.e=D.dh
o.c=h*0.16
n=new A.bh(u.r,D.H,null,null,A.b([],y.v))
u=g*0.5
n.P(new A.cB(u,u))
t=g*1.5
n.P(new A.aC(t,u))
n.P(new A.aC(t,t))
d.cZ(n,o)
m=A.ai()
m.r=v.d.gp()
m.b=D.aa
m.c=0.05
for(u=[new A.n(u,u),new A.n(t,t)],t=u.length,v=v.c,r=g*0.42,q=g*0.36,l=g*0.72,k=0;k<t;++k){j=u[k]
x.r=v.gp()
d.di(j,r,x)
x.r=p.gp()
J.aZ(w.save())
w.translate(j.a-q,j.b-q)
w.scale(l,l)
i=$.bjC()
d.cZ(i[5],x)
d.cZ(i[5],m)
w.restore()}},
dZ(d){return d.b!==this.b}}
B.JU.prototype={
a5(){return new B.Sd()}}
B.Sd.prototype={
aD(){var x,w=this
w.b_()
x=w.a.c
w.e=x.gkw()
x.al(w.gP5())},
b1(d){var x,w,v=this
v.bu(d)
x=d.c
if(x!==v.a.c){w=v.gP5()
x.S(w)
v.a.c.al(w)
v.e=v.a.c.gkw()}},
m(){this.a.c.S(this.gP5())
this.aG()},
aFP(){var x=this
if(!$.oI.gnv().a||x.a.c.gkw()===x.e)return
x.Z(new B.aUY(x))},
a1J(d,e){var x,w,v,u=this.a.c.a,t=u==null?null:u.a.b
if(t==null||e<=0)return null
x=e/t
w=D.f.fh(d.a/x)
v=D.f.fh(d.b/x)
if(w<0||w>=t||v<0||v>=t)return null
return v*t+w},
C(d){var x,w,v,u,t=null,s=A.a6(d,D.o,y.J)
s.toString
x=d.az(y.I).w
w=A.z(d).ax.a===D.aw?C.y6:C.y5
v=this.a.c
u=s.gafv()
return A.ak(t,t,A.jj(A.hK(new B.aV3(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.JW.prototype={
a3v(d,e){var x,w,v,u,t,s,r,q=this
if(d.j(0,q.z)&&e===q.Q)return
q.z=d
q.Q=e
x=d.gdI()/e
q.ay=x
x=0+x*e
q.ax=new A.C(0,0,x,x)
w=e*e
v=J.a36(w,y.z)
for(x=q.ay,u=0;u<w;++u){t=D.e.a1(u,e)*x
s=D.e.en(u,e)*x
v[u]=new A.C(t,s,t+x,s+x)}q.as=v
v=J.a36(w,y.n)
for(x=q.as,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
v[u]=new A.n(s+(t.c-s)/2,r+(t.d-r)/2)}q.at=v},
aI(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.b.a
if(a2==null)return
x=a2.a
w=x.b
a1.a3v(a4,w)
v=x.c
u=w*w
for(x=a1.r,t=a2.b,s=a1.c,r=s.b,q=s.a,p=s.r,o=0;o<u;++o){x.r=((D.e.en(o,w)+D.e.a1(o,w)&1)===0?q:r).gp()
a3.dQ(a1.as[o],x)
n=t[o]
if(n>=0){x.r=p[v[n].a.a].gp()
a3.dQ(a1.as[o],x)}}t=a1.x
t.r=s.e.gp()
t.c=1
a3.dQ(a1.ax,t)
r=a1.w
r.c=a1.ay*0.34
for(q=v.length,p=a2.d,m=s.f,l=0;l<q;++l){k=p[l].length
if(k<2)continue
r.r=m[v[l].a.a].gp()
for(j=1;j<k;++j){i=a1.at
h=p[l]
a3.j4(i[h[j-1]],i[h[j]],r)}}g=a2.f
f=a2.gab1()
r=g!=null
e=r&&p[g].length>0?p[g][0]:null
if(r&&f!=null&&a2.c[f]<0){t.r=m[v[g].a.a].gp()
r=a1.ay
t.c=r*0.12
a3.di(a1.at[f],r*0.36,t)
x.r=s.d.gp()
a3.di(a1.at[f],a1.ay*0.08,x)}for(l=0;l<q;++l){d=v[l]
a0=a2.pA(l)
x=d.b
t=d.a
a1.a6x(a3,x,t,a1.a7A(x,e,a0))
x=d.c
a1.a6x(a3,x,t,a1.a7A(x,e,a0))}},
a7A(d,e,f){if(d===e)return 0.12
return f?0.06:0},
a6x(d,e,f,g){var x,w,v,u,t,s=this,r=s.at[e],q=s.c,p=f.a,o=q.f[p],n=s.r
n.r=q.c.gp()
d.di(r,s.ay*0.44,n)
if(g>0){x=s.x
x.r=o.gp()
w=s.ay
x.c=w*g
d.di(r,w*0.44,x)}v=s.as[e]
x=s.ay
w=d.c
J.aZ(w.save())
u=s.ay
w.translate(v.a+u*0.09,v.b+u*0.08)
d.bi(x*0.82)
n.r=o.gp()
x=s.y
x.r=q.d.gp()
t=$.bjC()[p]
d.cZ(t,n)
d.cZ(t,x)
w.restore()},
gte(){return this.gaFR()},
aFS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.a
if(e==null)return D.jU
x=e.a.b
h.a3v(d,x)
w=f.b
v=e.f
f=A.b([],y.s)
for(u=x*x,t=h.d,s=v!=null,r=y.a,q=h.e,p=e.b,o=e.c,n=0;n<u;++n){m=h.as[n]
l=B.bOK(t,e,n)
if(s)k=p[n]===v||o[n]===v
else k=!1
j=w?g:new B.at_(h,n)
i=w?g:new A.zk(t.gafA(),g)
f.push(new B.pG(new A.ae(n,r),m,new A.oJ(g,g,g,g,g,k,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g,g,g,g,g,i,q,g,g,g,j,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,D.n,g,g,g,g)))}return f},
dZ(d){return d.b!==this.b||d.c!==this.c},
w0(d){var x=this
return d.f!==x.f||d.b!==x.b||d.d!==x.d||d.e!==x.e}}
B.ZI.prototype={}
B.at5.prototype={
b6T(d,e,f){this.Gv(d)
return this.e.c7(e*6+f.a,new B.at6(this,f,e))},
Gv(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===n.a)return
n.a=d
n.e.a_(0)
x=A.b([],y.D)
for(w=d.b,v=w.length,u=0;u<v;++u)x.push(B.bBj(w[u]))
n.b=A.aW(x,y.i)
x=A.b([],y.A)
for(u=0;u<v;++u){t=w[u]
s=t.b
r=s.length===3
q=r?s[0]-s[2]:t.Hk(0)
p=r?s[1]-s[2]:t.Hk(1)
o=r?s[0]+s[2]:t.He(0)
x.push(new A.C(q,p,o,r?s[1]+s[2]:t.He(1)))}n.c=A.aW(x,y.z)
n.d=B.bOT(d)}}
B.K0.prototype={
aI(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b.a
if(e==null||a0.gaj(0))return
x=e.a
w=a0.gdI()/f.d
v=f.c
v.Gv(x)
u=v.b
t=f.z
s=f.e
t.r=s.b.gp()
t.c=1.5/w
r=d.c
J.aZ(r.save())
d.bi(w)
for(q=u.length,p=f.y,o=f.x,n=s.c,m=e.b,s=s.a,l=0;l<q;++l){k=u[l]
j=m[l]
if(j===-1){o.r=s.gp()
d.cZ(k,o)}else{i=n[j]
h=C.jQ[j]
o.r=i.a.gp()
p.r=i.b.gp()
p.b=B.blQ(h)?D.aa:D.bb
p.c=1.4
d.cZ(k,o)
J.aZ(r.save())
g=k.e
if(g==null)g=k.e=new A.td(k.gly().a.snapshot())
r.clipPath(g.a,$.pk(),!0)
d.cZ(v.b6T(x,l,h),p)
r.restore()}d.cZ(k,t)}r.restore()},
gte(){return this.gaFT()},
aFU(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.a
if(a2==null||a3.gaj(0))return D.jU
x=a2.a
w=a3.gdI()/d.d
v=d.c
v.Gv(x)
u=v.c
v.Gv(x)
t=v.d
s=a1.b
a1=d.f
v=a2.d
r=a1.ag6(a1.Jz(B.aoA(a1,C.jR[v]),B.biB(a1,C.jQ[v])))
v=A.b([],y.s)
for(q=x.b,p=q.length,o=d.r,n=y.a,m=a2.b,l=0;l<p;++l){k=u[l]
j=t[l]
i=B.bOM(a1,q[l].a)
h=m[l]
g=h===-1?a1.gag4():a1.Jz(B.aoA(a1,C.jR[h]),B.biB(a1,C.jQ[h]))
j=j===0?a1.ag5(i,g):a1.ag3(i,j,g)
f=s?a0:new B.at4(d,l)
e=s?a0:new A.zk(r,a0)
v.push(new B.pG(new A.ae(l,n),new A.C(k.a*w,k.b*w,k.c*w,k.d*w),new A.oJ(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,e,o,a0,a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.n,a0,a0,a0,a0)))}return v},
dZ(d){return d.b!==this.b||d.e!==this.e||d.d!==this.d},
w0(d){var x=this
return d.w!==x.w||d.b!==x.b||d.f!==x.f||d.r!==x.r}}
B.pB.prototype={
F(){return"ColouringPattern."+this.b}}
B.iC.prototype={}
B.ZL.prototype={}
B.K1.prototype={
a5(){return new B.Se(new B.at5(C.agF,D.jW,D.bi,A.A(y.S,y.i)))}}
B.Se.prototype={
aD(){var x,w=this
w.b_()
x=w.a.c
w.e=x.gkw()
x.al(w.gP7())},
b1(d){var x,w,v=this
v.bu(d)
x=d.c
if(x!==v.a.c){w=v.gP7()
x.S(w)
v.a.c.al(w)
v.e=v.a.c.gkw()}},
m(){this.a.c.S(this.gP7())
this.aG()},
aFV(){var x=this
if(!$.oI.gnv().a||x.a.c.gkw()===x.e)return
x.Z(new B.aV4(x))},
C(d){var x,w,v,u,t=null,s=A.a6(d,D.o,y.J)
s.toString
x=d.az(y.I).w
w=A.z(d).ax.a===D.aw?C.y7:C.y8
v=this.a.c
u=s.gag2()
return A.ak(t,t,A.jj(A.hK(new B.aV6(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.ZM.prototype={
C(d){var x,w=null,v=A.a6(d,D.o,y.J)
v.toString
x=A.z(d).ax.a===D.aw?C.y7:C.y8
return A.ak(w,w,new A.mG(new B.at9(this,v,x),w,this.c,w),!0,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,v.gafW(),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w)}}
B.ale.prototype={
aI(d,e){var x,w,v,u,t,s=this,r=e.gdI()/40,q=s.e,p=q?18:15,o=new A.bh($.Z().r,D.H,null,null,A.b([],y.v))
o.P(new A.eB(A.ec(C.uc,p)))
x=d.c
J.aZ(x.save())
d.bi(r)
w=A.ai()
v=s.b
w.r=v.a.gp()
d.cZ(o,w)
J.aZ(x.save())
d.JI(o)
w=s.c
u=B.blP(w,A.ec(C.uc,p))
t=A.ai()
t.r=v.b.gp()
t.b=B.blQ(w)?D.aa:D.bb
t.c=1.4
d.cZ(u,t)
x.restore()
v=A.ai()
u=s.d
v.r=u.gp()
v.b=D.aa
v.c=(q?3.5:1.2)/r
d.cZ(o,v)
if(q){q=A.ai()
q.r=u.gp()
q.b=D.aa
q.c=1.2/r
d.di(C.uc,p+2.4,q)}x.restore()},
dZ(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.j(0,x.d)||d.e!==x.e}}
B.a9m.prototype={}
B.aOL.prototype={}
B.aOJ.prototype={
a8L(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(d===m.a)return
m.a=d
x=y.v
w=new A.bh($.Z().r,D.H,l,l,A.b([],x))
v=y.g
u=A.b([],v)
for(t=d.c,s=t.length/2|0,r=0;r<s;++r){q=2*r
u.push(new A.n(t[q],t[q+1]))}t=y.n
u=A.a1(u,t)
w.P(new A.AU(u,!0))
m.b=w
w=$.Z().r
m.c=new A.bh(w,D.H,l,l,A.b([],x))
m.d=new A.bh(w,D.H,l,l,A.b([],x))
m.e=new A.bh(w,D.H,l,l,A.b([],x))
for(x=d.e,w=x.length,p=0;p<w;++p){o=x[p]
u=J.aI(o)
if(u.gD(o)===3){n=A.ec(new A.n(u.h(o,0),u.h(o,1)),u.h(o,2))
u=u.h(o,2)<=6?m.d:m.e
s=new A.eB(n)
u.r.push(s)
q=u.f
if(q!=null)s.cw(q)
u.fJ()}else{s=m.c
q=A.b([],v)
for(r=0;r<u.gD(o);r+=2)q.push(new A.n(u.h(o,r),u.h(o,r+1)))
u=A.a1(q,t)
u=new A.AU(u,!1)
s.r.push(u)
q=s.f
if(q!=null)u.cw(q)
s.fJ()}}m.OX()},
b7h(d,e,f,g,h){var x,w,v,u,t=this,s=null
t.a8L(d)
if(!J.e(t.r,new A.An([e,f,h,g]))){t.OX()
t.r=new A.An([e,f,h,g])
for(x=d.c.length/2|0,w=t.f,v=0;v<x;){++v
u=new A.ve(new A.fg(""+v,s,s,D.ba,s,s,s,s,s,s,new A.J(!0,f,s,h,g,s,e,D.mn,s,s,s,s,1,s,s,s,s,s,s,s,s,s,s,s,s,s)),D.b2,D.j,new A.iv(1),s,s,s,s,D.aX,s,D.cc)
u.v8()
w.push(u)}}return t.f},
OX(){var x,w,v
for(x=this.f,w=x.length,v=0;v<x.length;x.length===w||(0,A.D)(x),++v)x[v].m()
D.b.a_(x)
this.r=null}}
B.Qc.prototype={
aI(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.d.a
if(a0==null||a2.gaj(0))return
x=a0.a
w=B.bqL(a2.gdI(),d.f,d.w)
v=w.a
u=v/8
t=d.Q
t.b=D.bb
s=d.r
t.r=s.b.gp()
v=0+v
a1.dQ(new A.C(0,0,v,v),t)
t.r=s.c.gp()
for(r=0;r<64;++r){v=D.e.aV(r,8)
q=D.e.a1(r,8)
if((v+q&1)===1){q*=u
v*=u
a1.dQ(new A.C(q,v,q+u,v+u),t)}}v=d.e
v.a8L(x)
q=a0.b
p=x.c
o=p.length/2|0
if(q===o){q=a1.c
J.aZ(q.save())
p=w.b
a1.bi(p)
t.b=D.bb
t.r=s.f.gp()
a1.cZ(v.b,t)
o=v.d
t.r=s.d.gp()
a1.cZ(o,t)
t.b=D.aa
t.e=D.dh
t.d=D.cU
o=w.d
t.c=o*0.8/p
a1.cZ(v.c,t)
a1.cZ(v.e,t)
v=v.b
t.c=o*1.2/p
a1.cZ(v,t)
q.restore()
return}n=s.d
t.r=n.gp()
t.b=D.aa
m=w.d
t.c=m
t.d=D.cU
t.e=D.dh
if(q>1){l=new A.bh($.Z().r,D.H,null,null,A.b([],y.v))
k=A.b([],y.g)
for(j=w.b,r=0;r<q;++r){i=2*r
k.push(new A.n(p[i]*j,p[i+1]*j))}k=A.a1(k,y.n)
l.P(new A.AU(k,!1))
a1.cZ(l,t)}h=v.b7h(x,w.e,n,d.c,d.b)
for(v=w.c,m*=0.7,l=x.d,k=w.b,s=s.a,r=0;r<o;++r){j=2*r
i=j+1
g=new A.n(p[j]*k,p[i]*k)
t.b=D.bb
t.r=(r<q?n:s).gp()
a1.di(g,v,t)
t.b=D.aa
t.c=Math.max(1.5,m)
t.r=n.gp()
a1.di(g,v,t)
f=h[r]
j=l[j]*k
i=l[i]*k
t.b=D.bb
t.r=s.bn(0.85).gp()
a1.di(new A.n(j,i),f.b.c/2+3,t)
e=f.b
f.aI(a1,new A.n(j-e.c/2,i-e.a.c.gca()/2))}},
gte(){return this.gaH3()},
aH4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=h.a
if(g==null||d.gaj(0)||g.b===(g.a.c.length/2|0))return D.jU
x=g.a
w=d.gdI()/j.f
v=x.c
u=v.length/2|0
t=A.b([],y.s)
for(s=j.y,r=j.x,q=y.a,p=0;p<u;++p){o=2*p
o=A.ec(new A.n(v[o]*w,v[o+1]*w),28)
n=g.b
if(p<n)n=r.afO(p+1,u)
else{if(n===u)n=-1
m=p+1
n=p===n?r.afP(m,u):r.afN(m,u)}m=g.b
l=m===u
k=p===(l?-1:m)&&!h.b?new B.aON(j,p):i
m=p===(l?-1:m)?new A.zk(r.gafQ(),i):i
t.push(new B.pG(new A.ae(p,q),o,new A.oJ(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,n,i,i,i,i,i,i,i,i,i,i,i,m,s,new A.um(p,i),i,i,k,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,D.n,i,i,i,i)))}return t},
dZ(d){var x=this
return d.d!==x.d||d.r!==x.r||!d.w.j(0,x.w)||d.f!==x.f||d.b!=x.b},
w0(d){var x=this
return d.z!==x.z||d.d!==x.d||d.x!==x.x||d.y!==x.y}}
B.a9k.prototype={
aI(d,e){var x,w,v,u,t,s=this,r=s.b,q=r.a
if(q==null||e.gaj(0)||q.b===(q.a.c.length/2|0)||r.b)return
x=B.bqL(e.gdI(),s.d,D.as)
w=r.e.a
if(w!=null&&q.b>0){r=s.f
r.r=s.e.d.bn(0.45).gp()
r.c=x.d*0.75
v=x.b
d.j4(B.bv0(q.a,q.b-1,v),w.ao(0,v),r)}r=s.c.x
r===$&&A.a()
v=s.f
v.r=s.e.e.bn(0.9-0.4*r).gp()
v.c=Math.max(2,x.d*0.9)
u=q.a
t=q.b
if(t===(u.c.length/2|0))t=-1
d.di(B.bv0(u,t,x.b),x.c+4+5*r,v)},
dZ(d){var x=this
return d.b!==x.b||d.c!==x.c||d.e!==x.e||d.d!==x.d}}
B.Qe.prototype={
a5(){var x=null,w=$.Z().r,v=y.v
return new B.VS(new B.aOJ(new A.bh(w,D.H,x,x,A.b([],v)),new A.bh(w,D.H,x,x,A.b([],v)),new A.bh(w,D.H,x,x,A.b([],v)),new A.bh(w,D.H,x,x,A.b([],v)),A.b([],y.B)),x,x)}}
B.VS.prototype={
gwQ(){var x,w=this,v=w.e
if(v===$){x=A.bK(null,C.a1E,null,0.5,w)
w.e!==$&&A.ao()
w.e=x
v=x}return v},
aD(){var x,w=this
w.b_()
x=w.a.c
w.r=x.gkw()
x.al(w.gRp())},
c8(){var x,w=this
w.ee()
x=w.c
x.toString
w.w=!A.bO(x,D.aRs,y.E).w.ax
w.SQ()},
b1(d){var x,w,v=this
v.bu(d)
x=d.c
if(x!==v.a.c){w=v.gRp()
x.S(w)
v.a.c.al(w)
v.r=v.a.c.gkw()
v.SQ()}},
m(){var x=this
x.a.c.S(x.gRp())
x.gwQ().m()
x.d.OX()
x.aCl()},
SQ(){var x,w,v=this
if(v.w){x=v.a.c
w=!x.b&&!x.gan8()&&v.a.c.a!=null}else w=!1
if(w){x=v.gwQ().r
x=!(x!=null&&x.a!=null)}else x=!1
if(x)v.gwQ().at5(!0)
else{if(!w){x=v.gwQ().r
x=x!=null&&x.a!=null}else x=!1
if(x){x=v.gwQ()
x.eQ()
x.sp(0.5)}}},
aPR(){var x=this
x.SQ()
if(!$.oI.gnv().a||x.a.c.gkw()===x.r)return
x.Z(new B.b81(x))},
C(d){var x,w,v,u,t,s=null,r=A.a6(d,D.o,y.J)
r.toString
x=d.az(y.I).w
w=A.bE(d,D.b4)
v=w==null?s:w.gd1()
if(v==null)v=D.as
u=A.z(d).ax.a===D.aw?C.aGF:C.aGE
t=this.a.c
w=r.gagi()
return A.ak(s,s,A.jj(A.hK(new B.b87(this,t,u,v,r,x)),D.j),!0,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.n,s)},
a7f(d){var x
if(d===this.f){this.f=null
x=this.a.c
x.d=null
x.e.sp(null)}}}
B.Xk.prototype={
m(){var x=this,w=x.cL$
if(w!=null)w.S(x.giZ())
x.cL$=null
x.aG()},
ct(){this.dB()
this.dm()
this.j_()}}
B.mm.prototype={
kS(d){this.zO(d)
this.U(D.d9)
this.lu(d.gcm())},
xN(d){},
jD(d){}}
B.pG.prototype={}
var z=a.updateTypes(["~()","L<pG>(E)","~(mm)","Bp(t)","cV<nH>(t)","nH(t)","cV<nI>(t)","nI(t)","cV<oR>(t)","oR(t)","x(kH)","x(eF)","x(iY)","x(wT)","x(wU)","x(zv)","fE(t,kd)","fE(t,ke)","fE(t,kN)","~(bR)","mm({allowedButtonsFilter:x(r),supportedDevices:b8<lE>?})"])
B.bdL.prototype={
$0(){var x,w=this.a
if(!w.bo().gmV())return
x=this.b
x.b9b(new B.bdM(w))
x.eb()},
$S:0}
B.bdM.prototype={
$1(d){return d===this.a.bo()},
$S:283}
B.bdO.prototype={
$1(d){if(this.a.bo().gje())this.b.ec(A.eb(d,null,y.H))},
$S:856}
B.bdN.prototype={
$1(d){var x=this,w=x.a,v=x.b,u=x.e,t=x.f
return new B.Bp(w,new B.bdI(v,x.c,x.d,u,w,t),new B.bdJ(v,x.r,x.w,u,w,t),new B.bdK(v,x.x,x.y,u,w,t),null)},
$S:z+3}
B.bdI.prototype={
$0(){var x=this
return x.a.$1(new B.bdH(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bdH.prototype={
$1(d){var x=this
return A.fS(new B.Z4(x.d,x.e,null),new B.bdE(x.a,x.b,x.c),null,y.Z)},
$S:z+4}
B.bdE.prototype={
$1(d){var x=new B.ZG($.au()),w=new B.nH(this.a,this.b,this.c,x,$.e5,C.WJ)
x.al(w.ga2l())
w.cR()
return w},
$S:z+5}
B.bdJ.prototype={
$0(){var x=this
return x.a.$1(new B.bdG(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bdG.prototype={
$1(d){var x=this
return A.fS(new B.ZK(x.d,x.e,null),new B.bdD(x.a,x.b,x.c),null,y.Y)},
$S:z+6}
B.bdD.prototype={
$1(d){var x=new B.nI(this.a,this.b,this.c,new B.JZ($.au()),$.e5,C.WL)
x.cR()
return x},
$S:z+7}
B.bdK.prototype={
$0(){var x=this
return x.a.$1(new B.bdF(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bdF.prototype={
$1(d){var x=this
return A.fS(new B.a9l(x.d,x.e,null),new B.bdC(x.a,x.b,x.c),null,y.Q)},
$S:z+8}
B.bdC.prototype={
$1(d){var x,w=$.au()
w=new B.Qa(new A.ck(null,w),w)
x=new B.oR(this.a,this.b,this.c,w,$.e5,C.Y7)
w.al(x.ga6e())
x.cR()
return x},
$S:z+9}
B.bbu.prototype={
$1(d){return d.b===this.a},
$S:z+10}
B.bbw.prototype={
$1(d){return d.b===this.a},
$S:z+11}
B.bbv.prototype={
$1(d){return d.b===this.a.h(0,"figure")},
$S:z+12}
B.asZ.prototype={
$1(d){return d.a===this.a.a},
$S:z+13}
B.at1.prototype={
$1(d){return d.a===this.a.a},
$S:z+14}
B.aOK.prototype={
$1(d){return d.a===this.a.a},
$S:z+15}
B.arJ.prototype={
$2(d,e){var x,w=null,v=e instanceof B.ti,u=v&&!e.c,t=this.b,s=A.o(t.gTE(),w,w,w,w,w,w,w,w,w),r=A.b([],y.p)
if(u){x=t.gagl()
r.push(A.hj(w,w,w,C.a5M,w,w,A.ad(d,!1,y.Z).gaxJ(),w,w,w,x,w))}s=A.dT(r,!0,w,s)
A:{if(e instanceof B.JV){v=D.bB
break A}if(e instanceof B.JY){v=A.cf(new A.ar(D.e7,A.o(t.gJA(),w,w,w,w,w,w,D.G,w,w),w),w,w)
break A}if(v){v=this.a
v=new B.ai2(e,v.c,v.d,w)
break A}v=w}return A.dZ(s,A.cW(!0,v,D.R,!0))},
$S:z+16}
B.b4n.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.b([C.le,D.a4,A.cf(A.jI(new B.JU(v.as,C.aNi),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a4],y.p),t=x.a
if(t.c.c)u.push(new B.Bq(v.ghF(),t.e,w))
else u.push(A.o(x.c.gafU(),w,w,w,w,w,x.d.z,D.G,w,w))
u.push(D.aF)
u.push(new B.wE(t.d,w))
return A.iW(A.bd(u,D.a8,w,D.r,D.B),C.lW)},
$S:155}
B.at3.prototype={
$2(d,e){var x=null,w=e instanceof B.tj,v=w&&!e.d,u=A.ad(d,!1,y.Y).as,t=this.b,s=A.o(t.gTF(),x,x,x,x,x,x,x,x,x),r=A.b([],y.p)
if(v)r.push(new A.mG(new B.at2(t,u),x,u,x))
s=A.dT(r,!0,x,s)
A:{if(e instanceof B.K_){w=D.bB
break A}if(e instanceof B.K3){w=A.cf(new A.ar(D.e7,A.o(t.gJA(),x,x,x,x,x,x,D.G,x,x),x),x,x)
break A}if(w){w=this.a
w=new B.adK(e,w.c,w.d,x)
break A}w=x}return A.dZ(s,A.cW(!0,w,D.R,!0))},
$S:z+17}
B.at2.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.gagm(),t=this.b
if(!t.b){x=t.a
x=x==null?w:x.c.length!==0
x=x===!0}else x=!1
u=A.hj(w,w,w,D.AU,w,w,x?t.gvI():w,w,w,w,u,w)
v=v.gafB()
if(!t.b){x=t.a
x=x==null?w:x.e===0
x=x===!1}else x=!1
return A.cG(A.b([u,A.hj(w,w,w,C.a5V,w,w,x?t.gagC(t):w,w,w,w,v,w)],y.p),D.M,D.r,D.am,0)},
$S:858}
B.aV8.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=v.as,t=x.a,s=t.c,r=y.p,q=A.b([C.le,D.a4,A.cf(A.jI(new B.K1(u,s.c,C.aNY),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a4],r)
if(s.d)q.push(new B.Bq(v.ghF(),t.e,w))
else{s=x.c
D.b.N(q,A.b([new B.ZM(u,w),D.aA,A.cf(new A.mG(new B.aV7(v,s),w,u,w),w,w),D.aA,A.o(s.gafJ(),w,w,w,w,w,x.d.z,D.G,w,w)],r))}q.push(D.aF)
q.push(new B.wE(t.d,w))
return A.iW(A.bd(q,D.a8,w,D.r,D.B),C.lW)},
$S:155}
B.aV7.prototype={
$2(d,e){var x=null,w=this.a
w=w.as.gago()?w.gVp():x
return A.c6(A.o(this.b.gafM(),x,x,x,x,x,x,x,x,x),x,w,x)},
$S:859}
B.aOM.prototype={
$2(d,e){var x=null,w=this.b,v=A.dT(x,!0,x,A.o(w.gTG(),x,x,x,x,x,x,x,x,x))
A:{if(e instanceof B.Qb){w=D.bB
break A}if(e instanceof B.Qd){w=A.cf(new A.ar(D.e7,A.o(w.gJA(),x,x,x,x,x,x,D.G,x,x),x),x,x)
break A}if(e instanceof B.va){w=this.a
w=new B.al5(e,w.c,w.d,x)
break A}w=x}return A.dZ(v,A.cW(!0,w,D.R,!0))},
$S:z+18}
B.b80.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.c,s=y.p,r=A.b([C.le,D.a4,A.cf(A.jI(new B.Qe(v.as,t.c,C.aNZ),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a4],s),q=x.c,p=x.d
if(t.d){t=A.o(q.agj(B.bOL(q,t.b.b)),w,w,w,w,w,p.w,D.G,w,w)
D.b.N(r,A.b([t,D.Y,new B.Bq(v.ghF(),u.e,w)],s))}else r.push(A.o(q.gagh(),w,w,w,w,w,p.z,D.G,w,w))
r.push(D.aF)
r.push(new B.wE(u.d,w))
return A.iW(A.bd(r,D.a8,w,D.r,D.B),C.lW)},
$S:155}
B.bbU.prototype={
$1(d){return d+1},
$S:62}
B.bbV.prototype={
$0(){return 1},
$S:51}
B.bbW.prototype={
$1(d){return d+1},
$S:62}
B.bbX.prototype={
$0(){return 1},
$S:51}
B.aUY.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkw()},
$S:0}
B.aV3.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=new A.E(A.H(1/0,e.a,e.b),A.H(1/0,e.c,e.d)).gdI(),q=A.S([C.Tx,new A.cO(B.buc(),new B.aUZ(),y._)],y.w,y.U),p=t.a,o=t.b,n=p.e
$.Z()
x=A.ai()
x.b=D.bb
w=A.ai()
w.b=D.aa
w.d=D.cU
w.e=D.dh
v=A.ai()
v.b=D.aa
u=A.ai()
u.b=D.aa
u.e=D.dh
u.c=0.035
return new A.ie(A.y5(D.cN,new A.eX(A.en(s,s,s,new B.JW(o,t.c,t.d,t.e,n,x,w,v,u,D.a_,D.jW,C.agG,D.an,o),new A.E(r,r)),s),new B.aV_(p,o),new B.aV0(p,o,r),new B.aV1(p,o,r),s,s,new B.aV2(p,o)),q,s,!1,s)},
$S:285}
B.aUZ.prototype={
$1(d){},
$S:z+2}
B.aV0.prototype={
$1(d){var x,w=this.a
if(w.d!=null)return
w.d=d.gcm()
x=this.b
w=w.a1J(d.geg(),this.c)
x.wX()
x.d=x.c=w},
$S:57}
B.aV1.prototype={
$1(d){var x=this.a
if(d.gcm()===x.d)this.b.b95(x.a1J(d.geg(),this.c))},
$S:286}
B.aV2.prototype={
$1(d){var x=this.a
if(d.gcm()===x.d){x.d=null
this.b.b97()}},
$S:117}
B.aV_.prototype={
$1(d){var x,w,v=this.a
if(d.gcm()===v.d){v.d=null
v=this.b
x=v.e
v.wX()
w=v.a
if(x&&w!=null&&w.f!=null){w.UI()
v.af()}}},
$S:287}
B.at_.prototype={
$0(){return this.a.b.atB(this.b)},
$S:0}
B.at6.prototype={
$0(){return B.blP(this.b,this.a.c[this.c])},
$S:863}
B.at4.prototype={
$0(){var x=this.a.b,w=x.a
if(w!=null&&!x.b&&w.ajk(this.b))x.af()
return null},
$S:0}
B.aV4.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkw()},
$S:0}
B.aV6.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=new A.E(A.H(1/0,e.a,e.b),A.H(1/0,e.c,e.d)).gdI(),r=u.a,q=u.b,p=r.a.d,o=r.e
$.Z()
x=A.ai()
x.b=D.bb
w=A.ai()
w.d=D.SS
w.f=!0
v=A.ai()
v.b=D.aa
v.e=D.dh
return A.ll(D.b_,new A.eX(A.en(t,t,t,new B.K0(q,r.d,p,u.c,u.d,u.e,o,x,w,v,q),new A.E(s,s)),t),D.aV,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.aV5(r,s,q),t,t,t,t,t,t)},
$S:864}
B.aV5.prototype={
$1(d){var x,w,v,u,t,s=this.b
if(s<=0)return
x=this.a.a.d/s
s=this.c
w=d.b
v=s.a
u=!1
if(v!=null)if(!s.b){t=v.a.b9Z(w.a*x,w.b*x)
w=t>=0&&v.ajk(t)}else w=u
else w=u
if(w)s.af()},
$S:47}
B.at9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.c.a,l=m==null?o:m.d
if(l==null)l=0
m=A.b([],y.p)
for(x=y.W,w=this.b,v=this.c,u=v.c,v=v.b,t=0;t<6;++t){s=t===l
r=w.Jz(B.aoA(w,C.jR[t]),B.biB(w,C.jQ[t]))
q=u[t]
p=C.jQ[t]
m.push(new A.ih(new A.oJ(o,o,o,o,o,s,!0,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.at7(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,D.n,o,o,o,o),!1,!1,o,!0,!1,new A.CV(new A.cL(52,52,new A.x0(new B.ale(q,p,v,s,o),o,D.a_,o,o),o),new B.at8(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!1,D.iV,28,o,o,o,o,o,o,o,o,!0,!1,o,!1,o,!0,o,o,o),new A.ae("calm_corner.swatch."+t,x)))}return A.is(D.ev,m,D.bW,4,4)},
$S:865}
B.at7.prototype={
$0(){return this.a.c.nc(this.b)},
$S:0}
B.at8.prototype={
$0(){return this.a.c.nc(this.b)},
$S:0}
B.aON.prototype={
$0(){var x=this.a.d,w=x.a
if(w!=null&&!x.b&&w.bz(0,this.b))x.af()
return null},
$S:0}
B.b81.prototype={
$0(){var x=this.a
return x.r=x.a.c.gkw()},
$S:0}
B.b87.prototype={
$2(d,e){var x,w=this,v=null,u=new A.E(A.H(1/0,e.a,e.b),A.H(1/0,e.c,e.d)).gdI(),t=u>0?w.a.a.d/u:0,s=28*t,r=new B.b88(t),q=A.S([C.Tx,new A.cO(B.buc(),new B.b82(),y._)],y.w,y.U),p=w.a,o=w.b,n=p.a.d,m=w.c,l=p.r,k=y.X,j=d.az(k)
if(j==null)j=D.lQ
k=d.az(k)
k=(k==null?D.lQ:k).w.ghV()
$.Z()
x=A.ai()
x.f=!0
x=A.en(v,v,v,new B.Qc(j.w.d,k,o,p.d,n,m,w.d,w.e,w.f,l,x,o),new A.E(u,u))
l=p.gwQ()
n=p.a.d
k=A.ai()
k.b=D.aa
k.d=D.cU
k.f=!0
return new A.ie(A.y5(D.cN,A.ij(D.ca,A.b([new A.eX(x,v),new A.eX(A.en(v,v,v,new B.a9k(o,l,n,m,k,new A.rB(A.b([o,o.e,l],y.M))),new A.E(u,u)),v)],y.p),D.a3,D.c7,v),new B.b83(p),new B.b84(p,u,o,r,s),new B.b85(p,o,r,s),v,v,new B.b86(p)),q,v,!1,v)},
$S:285}
B.b88.prototype={
$1(d){return d.ao(0,this.a)},
$S:79}
B.b82.prototype={
$1(d){},
$S:z+2}
B.b84.prototype={
$1(d){var x=this,w=x.a
if(w.f!=null||x.b<=0)return
w.f=d.gcm()
x.c.b94(x.d.$1(d.geg()),x.e)},
$S:57}
B.b85.prototype={
$1(d){var x=this
if(d.gcm()===x.a.f)x.b.b96(x.c.$1(d.geg()),x.d)},
$S:286}
B.b86.prototype={
$1(d){return this.a.a7f(d.gcm())},
$S:117}
B.b83.prototype={
$1(d){return this.a.a7f(d.gcm())},
$S:287};(function aliases(){var x=B.Xk.prototype
x.aCl=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_0i,v=a._instance_1u,u=a.installStaticTearOff
var t
x(t=B.nH.prototype,"ghF","jK",0)
x(t,"gaxJ","ne",0)
x(t,"ga2l","aFQ",0)
x(t=B.JZ.prototype,"gvI","pY",0)
w(t,"gagC","a_",0)
x(t=B.nI.prototype,"gVp","Vq",0)
x(t,"ghF","jK",0)
x(B.Qa.prototype,"ger","m",0)
x(t=B.oR.prototype,"ghF","jK",0)
x(t,"ga6e","aPP",0)
x(B.Sd.prototype,"gP5","aFP",0)
v(B.JW.prototype,"gaFR","aFS",1)
v(B.K0.prototype,"gaFT","aFU",1)
x(B.Se.prototype,"gP7","aFV",0)
v(B.Qc.prototype,"gaH3","aH4",1)
x(B.VS.prototype,"gRp","aPR",0)
u(B,"buc",0,function(){return{allowedButtonsFilter:A.AM(),supportedDevices:null}},["$2$allowedButtonsFilter$supportedDevices","$0"],["bmv",function(){return B.bmv(A.AM(),null)}],20,0)
v(B.mm.prototype,"grl","jD",19)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.tf,[B.bdL,B.bdI,B.bdJ,B.bdK,B.bbV,B.bbX,B.aUY,B.at_,B.at6,B.at4,B.aV4,B.at7,B.at8,B.aON,B.b81])
w(A.l6,[B.bdM,B.bdO,B.bdN,B.bdH,B.bdE,B.bdG,B.bdD,B.bdF,B.bdC,B.bbu,B.bbw,B.bbv,B.asZ,B.at1,B.aOK,B.bbU,B.bbW,B.aUZ,B.aV0,B.aV1,B.aV2,B.aV_,B.aV5,B.b88,B.b82,B.b84,B.b85,B.b86,B.b83])
w(A.M,[B.arx,B.ary,B.arz,B.aNd,B.aNh,B.aNN,B.asY,B.at0,B.aOI,B.ZI,B.at5,B.iC,B.ZL,B.a9m,B.aOL,B.aOJ,B.pG])
w(A.A3,[B.kH,B.eF,B.iY,B.pB])
w(A.pR,[B.JX,B.wT,B.ZH,B.K2,B.wU,B.ZJ,B.zv,B.a9n,B.kd,B.ke,B.kN])
w(A.hZ,[B.ZG,B.JZ,B.Qa])
w(B.kd,[B.JV,B.JY,B.ti])
w(A.tn,[B.nH,B.nI,B.oR])
w(B.ke,[B.K_,B.K3,B.tj])
w(B.kN,[B.Qb,B.Qd,B.va])
w(A.Y,[B.Bp,B.Gb,B.Z4,B.ai2,B.ZK,B.adK,B.a9l,B.al5,B.Z2,B.wE,B.Bq,B.Z3,B.ZM])
w(A.tg,[B.arJ,B.b4n,B.at3,B.at2,B.aV8,B.aV7,B.aOM,B.b80,B.aV3,B.aV6,B.at9,B.b87])
w(A.C2,[B.agX,B.JW,B.K0,B.ale,B.Qc,B.a9k])
w(A.W,[B.JU,B.K1,B.Qe])
w(A.a2,[B.Sd,B.Se,B.Xk])
v(B.VS,B.Xk)
v(B.mm,A.DH)
x(B.Xk,A.ho)})()
A.amy(b.typeUniverse,JSON.parse('{"ZG":{"aj":[]},"nH":{"bv":["kd"],"du":["kd"],"d7":["kd"],"bv.0":"kd"},"JV":{"kd":[]},"JY":{"kd":[]},"ti":{"kd":[]},"JZ":{"aj":[]},"nI":{"bv":["ke"],"du":["ke"],"d7":["ke"],"bv.0":"ke"},"K_":{"ke":[]},"K3":{"ke":[]},"tj":{"ke":[]},"Qa":{"aj":[]},"oR":{"bv":["kN"],"du":["kN"],"d7":["kN"],"bv.0":"kN"},"Qb":{"kN":[]},"Qd":{"kN":[]},"va":{"kN":[]},"Bp":{"Y":[],"f":[]},"Gb":{"Y":[],"f":[]},"Z4":{"Y":[],"f":[]},"ai2":{"Y":[],"f":[]},"ZK":{"Y":[],"f":[]},"adK":{"Y":[],"f":[]},"a9l":{"Y":[],"f":[]},"al5":{"Y":[],"f":[]},"Z2":{"Y":[],"f":[]},"wE":{"Y":[],"f":[]},"Bq":{"Y":[],"f":[]},"Z3":{"Y":[],"f":[]},"agX":{"aj":[]},"JU":{"W":[],"f":[]},"Sd":{"a2":["JU"]},"JW":{"aj":[]},"K0":{"aj":[]},"K1":{"W":[],"f":[]},"Se":{"a2":["K1"]},"ZM":{"Y":[],"f":[]},"ale":{"aj":[]},"Qc":{"aj":[]},"a9k":{"aj":[]},"Qe":{"W":[],"f":[]},"VS":{"a2":["Qe"]},"mm":{"dD":[],"dJ":[]}}'))
var y=(function rtii(){var x=A.a3
return{J:x("k3"),Z:x("nH"),K:x("wT"),k:x("ZH"),V:x("JX"),x:x("kd"),Y:x("nI"),q:x("ZJ"),F:x("wU"),m:x("K2"),y:x("eF"),P:x("ke"),X:x("tw"),I:x("hf"),o:x("xE"),_:x("cO<mm>"),U:x("tK<dD>"),O:x("w<B>"),h:x("w<wT>"),l:x("w<JX>"),d:x("w<wU>"),e:x("w<K2>"),G:x("w<iC>"),s:x("w<pG>"),c:x("w<L<+(r,r)>>"),r:x("w<L<r>>"),M:x("w<aj>"),g:x("w<n>"),D:x("w<ur>"),v:x("w<cP>"),u:x("w<+(r,r)>"),A:x("w<C>"),R:x("w<zv>"),B:x("w<ve>"),p:x("w<f>"),t:x("w<r>"),j:x("L<@>"),L:x("L<r>"),f:x("be<q,M?>"),E:x("iN"),n:x("n"),i:x("ur"),aU:x("kH"),z:x("C"),Q:x("oR"),bh:x("kN"),a1:x("a9n"),bI:x("zv"),N:x("q"),w:x("ip"),W:x("ae<q>"),a:x("ae<r>"),b:x("as<eF>"),bE:x("as<kH>"),C:x("as<iY>"),ay:x("Hk"),S:x("r"),T:x("q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.WD=new B.arx()
C.WE=new B.ary()
C.WF=new B.arz()
C.WJ=new B.JV()
C.WK=new B.JY()
C.WL=new B.K_()
C.WM=new B.K3()
C.Y7=new B.Qb()
C.Y8=new B.Qd()
C.le=new B.Z2(null)
C.YN=new B.Z3(null)
C.a_d=new A.B(1,0.9568627450980393,0.9254901960784314,0.8627450980392157,D.h)
C.a_K=new A.B(1,0.8784313725490196,0.8117647058823529,0.6823529411764706,D.h)
C.q8=new A.B(1,1,0.9921568627450981,0.9725490196078431,D.h)
C.qw=new A.B(1,0.23137254901960785,0.1843137254901961,0.1450980392156863,D.h)
C.a00=new A.B(1,0.5411764705882353,0.4549019607843137,0.34509803921568627,D.h)
C.a_D=new A.B(1,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_h=new A.B(1,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.xW=new A.B(1,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.ZP=new A.B(1,0.6588235294117647,0.2627450980392157,0,D.h)
C.Zy=new A.B(1,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.acV=x([C.a_D,C.a_h,C.xW,C.ZP,C.Zy,D.ql],y.O)
C.a_R=new A.B(0.1411764705882353,0,0.4117647058823529,0.3607843137254902,D.h)
C.ZD=new A.B(0.1411764705882353,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.a_G=new A.B(0.1411764705882353,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a_r=new A.B(0.1411764705882353,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_b=new A.B(0.1411764705882353,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.ZH=new A.B(0.1411764705882353,0.7019607843137254,0.14901960784313725,0.11764705882352941,D.h)
C.aju=x([C.a_R,C.ZD,C.a_G,C.a_r,C.a_b,C.ZH],y.O)
C.y5=new B.ZI(C.a_d,C.a_K,C.q8,C.qw,C.a00,C.acV,C.aju)
C.ZS=new A.B(1,0.2196078431372549,0.24313725490196078,0.2823529411764706,D.h)
C.a_n=new A.B(1,0.17254901960784313,0.18823529411764706,0.21568627450980393,D.h)
C.a_Z=new A.B(1,0.10196078431372549,0.11372549019607843,0.13333333333333333,D.h)
C.qt=new A.B(1,0.9490196078431372,0.9333333333333333,0.9019607843137255,D.h)
C.ZE=new A.B(1,0.4196078431372549,0.45098039215686275,0.5019607843137255,D.h)
C.ZX=new A.B(1,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.Zx=new A.B(1,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.y4=new A.B(1,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.Zm=new A.B(1,1,0.7215686274509804,0.4392156862745098,D.h)
C.a_L=new A.B(1,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.ZN=new A.B(1,1,0.5411764705882353,0.5019607843137255,D.h)
C.aan=x([C.ZX,C.Zx,C.y4,C.Zm,C.a_L,C.ZN],y.O)
C.ZO=new A.B(0.2,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.ZQ=new A.B(0.2,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.a0_=new A.B(0.2,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a_W=new A.B(0.2,1,0.7215686274509804,0.4392156862745098,D.h)
C.a_J=new A.B(0.2,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a_Q=new A.B(0.2,1,0.5411764705882353,0.5019607843137255,D.h)
C.a8p=x([C.ZO,C.ZQ,C.a0_,C.a_W,C.a_J,C.a_Q],y.O)
C.y6=new B.ZI(C.ZS,C.a_n,C.a_Z,C.qt,C.ZE,C.aan,C.a8p)
C.xM=new A.B(1,0.14901960784313725,0.16470588235294117,0.19215686274509805,D.h)
C.ZU=new A.B(1,0.09019607843137255,0.33725490196078434,0.30980392156862746,D.h)
C.ZR=new A.B(1,0.6235294117647059,0.9098039215686274,0.8666666666666667,D.h)
C.a0A=new B.iC(C.ZU,C.ZR)
C.a_w=new A.B(1,0.35294117647058826,0.17647058823529413,0.4196078431372549,D.h)
C.a_6=new A.B(1,0.9019607843137255,0.7764705882352941,0.9411764705882353,D.h)
C.a0t=new B.iC(C.a_w,C.a_6)
C.a_l=new A.B(1,0.13725490196078433,0.25882352941176473,0.43137254901960786,D.h)
C.ZA=new A.B(1,0.7372549019607844,0.8313725490196079,0.9803921568627451,D.h)
C.a0y=new B.iC(C.a_l,C.ZA)
C.ZC=new A.B(1,0.43137254901960786,0.22745098039215686,0.07058823529411765,D.h)
C.a_A=new A.B(1,1,0.8235294117647058,0.6588235294117647,D.h)
C.a0z=new B.iC(C.ZC,C.a_A)
C.Zw=new A.B(1,0.15294117647058825,0.3215686274509804,0.16862745098039217,D.h)
C.Zq=new A.B(1,0.7490196078431373,0.9098039215686274,0.7254901960784313,D.h)
C.a0v=new B.iC(C.Zw,C.Zq)
C.a_N=new A.B(1,0.4392156862745098,0.1450980392156863,0.13333333333333333,D.h)
C.a_j=new A.B(1,1,0.7607843137254902,0.7372549019607844,D.h)
C.a0p=new B.iC(C.a_N,C.a_j)
C.aiD=x([C.a0A,C.a0t,C.a0y,C.a0z,C.a0v,C.a0p],y.G)
C.y7=new B.ZL(C.xM,C.qt,C.aiD)
C.a_q=new A.B(1,0.5607843137254902,0.8274509803921568,0.7843137254901961,D.h)
C.a01=new A.B(1,0,0.32941176470588235,0.2901960784313726,D.h)
C.a0s=new B.iC(C.a_q,C.a01)
C.a_9=new A.B(1,0.8274509803921568,0.6901960784313725,0.8784313725490196,D.h)
C.Zz=new A.B(1,0.3686274509803922,0.09019607843137255,0.5019607843137255,D.h)
C.a0r=new B.iC(C.a_9,C.Zz)
C.ZF=new A.B(1,0.6627450980392157,0.7686274509803922,0.9254901960784314,D.h)
C.a_o=new A.B(1,0.09019607843137255,0.24705882352941178,0.47843137254901963,D.h)
C.a0q=new B.iC(C.ZF,C.a_o)
C.ZW=new A.B(1,0.9647058823529412,0.7529411764705882,0.5568627450980392,D.h)
C.Zr=new A.B(1,0.47843137254901963,0.18823529411764706,0,D.h)
C.a0x=new B.iC(C.ZW,C.Zr)
C.Zt=new A.B(1,0.6862745098039216,0.8470588235294118,0.6509803921568628,D.h)
C.a_1=new A.B(1,0.11372549019607843,0.3215686274509804,0.12156862745098039,D.h)
C.a0u=new B.iC(C.Zt,C.a_1)
C.a_2=new A.B(1,0.9529411764705882,0.6666666666666666,0.6392156862745098,D.h)
C.a__=new A.B(1,0.5411764705882353,0.10980392156862745,0.08235294117647059,D.h)
C.a0w=new B.iC(C.a_2,C.a__)
C.a7z=x([C.a0s,C.a0r,C.a0q,C.a0x,C.a0u,C.a0w],y.G)
C.y8=new B.ZL(C.q8,C.qw,C.a7z)
C.y9=new B.pB(0,"dots")
C.ya=new B.pB(3,"checks")
C.a1E=new A.aQ(14e5)
C.lW=new A.bl(16,12,16,16)
C.a2d=new A.bl(16,8,12,8)
C.a38=new A.cE("Pack has no levels",null,null)
C.a3c=new A.cE("Pack has no pictures",null,null)
C.a3d=new A.cE("Level must be a JSON object",null,null)
C.zq=new A.cE("Picture must be a JSON object",null,null)
C.a3f=new A.cE("Pack needs id, version and levels",null,null)
C.zr=new A.cE("Pack needs id, version, canvas and pictures",null,null)
C.rQ=new A.cE("Pack must be a JSON object",null,null)
C.a4W=new A.b5(58033,"MaterialIcons",!1)
C.a5f=new A.b5(58977,"MaterialIcons",!1)
C.a5t=new A.b5(62264,"MaterialIcons",!1)
C.a5b=new A.b5(58673,"MaterialIcons",!1)
C.a5M=new A.c1(C.a5b,null,null,null,null)
C.a5o=new A.b5(61782,"MaterialIcons",!1)
C.a5V=new A.c1(C.a5o,null,null,null,null)
C.a05=new B.pB(1,"stripes")
C.a06=new B.pB(2,"lines")
C.a07=new B.pB(4,"grid")
C.a08=new B.pB(5,"rings")
C.jQ=x([C.y9,C.a05,C.a06,C.ya,C.a07,C.a08],A.a3("w<pB>"))
C.aB6=new B.kH(0,"king")
C.aB7=new B.kH(1,"queen")
C.aB8=new B.kH(2,"rook")
C.aB9=new B.kH(3,"bishop")
C.aBa=new B.kH(4,"knight")
C.aBb=new B.kH(5,"pawn")
C.jR=x([C.aB6,C.aB7,C.aB8,C.aB9,C.aBa,C.aBb],A.a3("w<kH>"))
C.agG=x([],y.g)
C.agF=x([],y.D)
C.aGG=new B.iY(0,"knight")
C.aGH=new B.iY(1,"pawn")
C.aGI=new B.iY(2,"rook")
C.aGJ=new B.iY(3,"bishop")
C.aGK=new B.iY(4,"queen")
C.aGL=new B.iY(5,"king")
C.aGM=new B.iY(6,"knightMove")
C.aGN=new B.iY(7,"rosette")
C.aGO=new B.iY(8,"board")
C.arH=x([C.aGG,C.aGH,C.aGI,C.aGJ,C.aGK,C.aGL,C.aGM,C.aGN,C.aGO],A.a3("w<iY>"))
C.a09=new B.eF(0,"border")
C.a0a=new B.eF(1,"background")
C.a0h=new B.eF(2,"square")
C.a0i=new B.eF(3,"triangle")
C.a0j=new B.eF(4,"diamond")
C.a0k=new B.eF(5,"hexagon")
C.a0l=new B.eF(6,"octagon")
C.a0m=new B.eF(7,"rosette")
C.a0n=new B.eF(8,"circle")
C.a0o=new B.eF(9,"petal")
C.a0b=new B.eF(10,"king")
C.a0c=new B.eF(11,"queen")
C.a0d=new B.eF(12,"rook")
C.a0e=new B.eF(13,"bishop")
C.a0f=new B.eF(14,"knight")
C.a0g=new B.eF(15,"pawn")
C.arM=x([C.a09,C.a0a,C.a0h,C.a0i,C.a0j,C.a0k,C.a0l,C.a0m,C.a0n,C.a0o,C.a0b,C.a0c,C.a0d,C.a0e,C.a0f,C.a0g],A.a3("w<eF>"))
C.uc=new A.n(20,20)
C.azI=new A.n(0.42,0.15)
C.azM=new A.n(0.58,0.15)
C.azN=new A.n(0.5,0.3)
C.azP=new A.n(0.5,0.11)
C.aA0=new A.n(0.2,0.24)
C.aA4=new A.n(0.8,0.24)
C.aC9=new A.aT(0.04,0.04)
C.aCZ=new A.C(0.46,0.06,0.54,0.3)
C.aD_=new A.C(0.37,0.12,0.63,0.2)
C.a_7=new A.B(1,0.9725490196078431,0.9490196078431372,0.9058823529411765,D.h)
C.a_s=new A.B(1,0.9372549019607843,0.8980392156862745,0.8274509803921568,D.h)
C.Zo=new A.B(1,0.8274509803921568,0.9019607843137255,0.8392156862745098,D.h)
C.aGE=new B.a9m(C.q8,C.a_7,C.a_s,C.qw,C.xW,C.Zo)
C.a_P=new A.B(1,0.17647058823529413,0.19607843137254902,0.2235294117647059,D.h)
C.a03=new A.B(1,0.13725490196078433,0.15294117647058825,0.17647058823529413,D.h)
C.Zn=new A.B(1,0.1803921568627451,0.2901960784313726,0.2235294117647059,D.h)
C.aGF=new B.a9m(C.xM,C.a_P,C.a03,C.qt,C.y4,C.Zn)
C.Tx=A.aY("mm")
C.aNi=new A.ae("calm_corner.board",y.W)
C.aNY=new A.ae("calm_corner.picture",y.W)
C.aNZ=new A.ae("calm_corner.star_picture",y.W)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bUM","bjC",()=>{var w,v=A.b([],y.D)
for(w=0;w<6;++w)v.push(B.bGk(C.jR[w]))
return v})})()};
(a=>{a["q9dd9P6Cltj2+QCkav399G4mACM="]=a.current})($__dart_deferred_initializers__);
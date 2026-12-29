((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bxc(d,e){var x=null,w=new B.aOy(A.eb()),v=new B.aOC(A.eb()),u=new B.aP2(A.eb()),t=A.o2(),s=A.c6()
s.sf5(A.dy(new B.bg1(A.co(t),new B.bg2(s,d),C.Xe,w,e,new B.bg_(s,d),C.Xf,v,C.Xg,u),x,y.H))
return d.dE(s.bn())},
bg_:function bg_(d,e){this.a=d
this.b=e},
bg0:function bg0(d){this.a=d},
bg2:function bg2(d,e){this.a=d
this.b=e},
bg1:function bg1(d,e,f,g,h,i,j,k,l,m){var _=this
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
bfX:function bfX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfW:function bfW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bfT:function bfT(d,e,f){this.a=d
this.b=e
this.c=f},
bfY:function bfY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfV:function bfV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bfS:function bfS(d,e,f){this.a=d
this.b=e
this.c=f},
bfZ:function bfZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfU:function bfU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bfR:function bfR(d,e,f){this.a=d
this.b=e
this.c=f},
bTx(d){var x,w,v,u,t,s,r=D.G.dA(d,null)
if(!y.f.b(r))throw A.d(C.t6)
x=r.h(0,"id")
w=r.h(0,"version")
v=r.h(0,"levels")
if(typeof x!="string"||x.length===0||!A.bz(w)||!y.j.b(v))throw A.d(C.a4E)
u=J.aI(v)
if(u.gah(v))throw A.d(C.a4w)
t=A.aq(y.N)
s=A.a([],y.h)
for(u=u.ga0(v);u.q();)s.push(B.bQs(u.gK(),t))
return new B.a_g(x,w,A.aX(s,y.K))},
bQs(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(!y.f.b(d))throw A.d(C.a4C)
x=d.h(0,"id")
w=d.h(0,"size")
v=d.h(0,"pairs")
if(typeof x!="string"||x.length===0||!e.v(0,x))throw A.d(A.b6("Level id missing or repeated: "+A.v(x),f,f))
if(!A.bz(w)||w<5||w>8)throw A.d(A.b6("Level "+x+": size "+A.v(w),f,f))
u=y.j
if(u.b(v)){t=J.aI(v)
t=t.gD(v)<2||t.gD(v)>6}else t=!0
if(t)throw A.d(A.b6("Level "+x+": needs 2\u20136 pairs",f,f))
s=A.aq(y.aU)
r=A.aq(y.S)
q=A.a([],y.l)
for(t=J.aL(v),p=w*w,o=y.bE;t.q();){n=t.gK()
if(!u.b(n)||J.bw(n)!==3)throw A.d(A.b6("Level "+x+": a pair is [shape, cell, cell]",f,f))
m=J.aI(n)
l=m.h(n,0)
k=m.h(n,1)
j=m.h(n,2)
i=A.y8(new A.aw(C.jX,new B.bdE(l),o))
if(i==null||!s.v(0,i))throw A.d(A.b6("Level "+x+": unknown or repeated shape "+A.v(l),f,f))
for(m=[k,j],h=0;h<2;++h){g=m[h]
if(!A.bz(g)||g<0||g>=p||!r.v(0,g))throw A.d(A.b6("Level "+x+": bad or shared cell "+A.v(g),f,f))}k.toString
A.db(k)
j.toString
q.push(new B.Kj(i,k,A.db(j)))}return new B.x7(x,w,A.aX(q,y.V))},
asd:function asd(){},
bdE:function bdE(d){this.a=d},
bTy(d){var x,w,v,u,t,s,r,q=D.G.dA(d,null)
if(!y.f.b(q))throw A.d(C.t6)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.bz(w)||!A.bz(v)||v<=0||!y.j.b(u))throw A.d(C.zR)
t=J.aI(u)
if(t.gah(u))throw A.d(C.a4A)
s=A.aq(y.N)
r=A.a([],y.d)
for(t=t.ga0(u);t.q();)r.push(B.bQu(t.gK(),v,s))
return new B.a_i(x,w,v,A.aX(r,y.F))},
bQu(d,e,f){var x,w,v,u,t=null
if(!y.f.b(d))throw A.d(C.zQ)
x=d.h(0,"id")
w=d.h(0,"regions")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.b6("Picture id missing or repeated: "+A.v(x),t,t))
if(y.j.b(w)){v=J.aI(w)
v=v.gD(w)<2||v.gD(w)>64}else v=!0
if(v)throw A.d(A.b6("Picture "+x+": needs 2\u201364 regions",t,t))
v=A.a([],y.e)
for(u=J.aL(w);u.q();)v.push(B.bQv(u.gK(),e,x))
return new B.x8(x,A.aX(v,y.m))},
bQv(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(!y.j.b(d)||J.i5(d))throw A.d(A.b6("Picture "+f+": a region is [shape, numbers]",p,p))
x=J.cE(d)
w=x.ga7(d)
v=A.y8(new A.aw(C.ats,new B.bdG(w),y.b))
if(v==null)throw A.d(A.b6("Picture "+f+": unknown shape "+A.v(w),p,p))
u=A.a([],y.t)
for(x=x.iV(d,1),t=x.$ti,x=new A.bm(x,x.gD(0),t.i("bm<aO.E>")),t=t.i("aO.E");x.q();){s=x.d
if(s==null)s=t.a(s)
if(!A.bz(s))throw A.d(A.b6("Picture "+f+": "+A.v(w)+" has a bad number",p,p))
u.push(s)}x=A.aX(u,y.S)
r=new B.Kp(v,x)
t=u.length
q=t>=6&&(t&1)===0
x=x.length===3
if(!x&&!q)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" is not a circle or polygon",p,p))
if(x&&u[2]<=0)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" has no radius",p,p))
if(r.gvm()<0||r.gzh()<0||r.gav7()>e||r.gagN()>e)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" leaves the grid",p,p))
return r},
ase:function ase(){},
bdG:function bdG(d){this.a=d},
bTz(d){var x,w,v,u,t,s,r,q=D.G.dA(d,null)
if(!y.f.b(q))throw A.d(C.t6)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.bz(w)||!A.bz(v)||v<=0||!y.j.b(u)||J.i5(u))throw A.d(C.zR)
t=A.aq(y.N)
s=A.a([],y.R)
for(r=J.aL(u);r.q();)s.push(B.bQt(r.gK(),v,t))
return new B.a9Y(x,w,v,A.aX(s,y.bI))},
bQt(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(!y.f.b(d))throw A.d(C.zQ)
x=d.h(0,"id")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.b6("Picture id missing or repeated: "+A.v(x),h,h))
w=A.y8(new A.aw(C.atn,new B.bdF(d),y.C))
if(w==null)throw A.d(A.b6("Picture "+x+": unknown figure "+A.v(d.h(0,"figure")),h,h))
v=B.bkP(d.h(0,"points"),e,x)
u=B.bkP(d.h(0,"labels"),e,x)
t=v.length
s=t/2|0
if((t&1)===1||s<3||s>40)throw A.d(A.b6("Picture "+x+": needs 3\u201340 dots",h,h))
if(u.length!==t)throw A.d(A.b6("Picture "+x+": one number place per dot",h,h))
r=d.h(0,"details")
if(r==null)r=D.b1
if(!y.j.b(r))throw A.d(A.b6("Picture "+x+": details must be a list",h,h))
t=A.a([],y.r)
for(q=J.aL(r),p="Picture "+x,o=p+": a detail is a polyline or a circle",p+=": a circle leaves the grid";q.q();){n=B.bkP(q.gK(),e,x)
m=n.length
l=m===3&&n[2]>0
k=m>=4&&(m&1)===0
if(!l&&!k)A.U(A.b6(o,h,h))
if(l){m=n[0]
j=n[2]
if(m-j>=0){i=n[1]
m=i-j<0||m+j>e||i+j>e}else m=!0}else m=!1
if(m)A.U(A.b6(p,h,h))
t.push(n)}return new B.zN(x,w,v,u,A.aX(t,y.L))},
bkP(d,e,f){var x,w,v,u=null
if(!y.j.b(d))throw A.d(A.b6("Picture "+f+": numbers must be a list",u,u))
x=A.a([],y.t)
for(w=J.aL(d);w.q();){v=w.gK()
if(!A.bz(v)||v<0||v>e)throw A.d(A.b6("Picture "+f+": "+A.v(v)+" is not on the grid",u,u))
x.push(v)}return A.aX(x,y.S)},
asf:function asf(){},
bdF:function bdF(d){this.a=d},
aOy:function aOy(d){this.a=d},
aOC:function aOC(d){this.a=d},
aP2:function aP2(d){this.a=d},
kN:function kN(d,e){this.a=d
this.b=e},
Kj:function Kj(d,e,f){this.a=d
this.b=e
this.c=f},
x7:function x7(d,e,f){this.a=d
this.b=e
this.c=f},
a_g:function a_g(d,e,f){this.a=d
this.b=e
this.c=f},
eK:function eK(d,e){this.a=d
this.b=e},
Kp:function Kp(d,e){this.a=d
this.b=e},
x8:function x8(d,e){this.a=d
this.b=e},
a_i:function a_i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
j6:function j6(d,e){this.a=d
this.b=e},
zN:function zN(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9Y:function a9Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bDW(d){var x,w,v,u,t,s=d.b
s*=s
x=y.S
w=A.bG(s,-1,!1,x)
x=A.bG(s,-1,!1,x)
v=d.c.length
u=J.a3F(v,y.L)
for(s=y.t,t=0;t<v;++t)u[t]=A.a([],s)
s=new B.atH(d,w,x,u)
s.aE7(d)
return s},
atH:function atH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=null
_.r=0},
atK:function atK(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
aQd:function aQd(d){this.a=d
this.b=0},
a_f:function a_f(d){var _=this
_.a=null
_.b=!1
_.d=_.c=null
_.e=!1
_.X$=0
_.ak$=d
_.b0$=_.bc$=0},
kj:function kj(){},
Kh:function Kh(){},
Kk:function Kk(){},
ty:function ty(d,e,f){this.a=d
this.b=e
this.c=f},
nU:function nU(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
atI:function atI(d){this.a=d},
Kl:function Kl(d){var _=this
_.a=null
_.b=!1
_.X$=0
_.ak$=d
_.b0$=_.bc$=0},
kk:function kk(){},
Km:function Km(){},
Kq:function Kq(){},
tz:function tz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
nV:function nV(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
atL:function atL(d){this.a=d},
Qz:function Qz(d,e){var _=this
_.a=null
_.b=!1
_.c=0
_.d=null
_.e=d
_.X$=0
_.ak$=e
_.b0$=_.bc$=0},
kT:function kT(){},
QA:function QA(){},
QC:function QC(){},
vl:function vl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
oZ:function oZ(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
aQf:function aQf(d){this.a=d},
BJ:function BJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Gw:function Gw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ZE:function ZE(d,e,f){this.c=d
this.d=e
this.a=f},
asp:function asp(d,e){this.a=d
this.b=e},
aiL:function aiL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b6k:function b6k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_j:function a_j(d,e,f){this.c=d
this.d=e
this.a=f},
atN:function atN(d,e){this.a=d
this.b=e},
atM:function atM(d,e){this.a=d
this.b=e},
aep:function aep(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aWM:function aWM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aWL:function aWL(d,e){this.a=d
this.b=e},
a9W:function a9W(d,e,f){this.c=d
this.d=e
this.a=f},
aQh:function aQh(d,e){this.a=d
this.b=e},
alM:function alM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ba5:function ba5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZC:function ZC(d){this.a=d},
wS:function wS(d,e){this.c=d
this.a=e},
BK:function BK(d,e,f){this.c=d
this.d=e
this.a=f},
bwy(d,e){var x
switch(e.a){case 0:x=d.gK9()
break
case 1:x=d.gKc()
break
case 2:x=d.gKd()
break
case 3:x=d.gK8()
break
case 4:x=d.gKa()
break
case 5:x=d.gKb()
break
default:x=null}return x},
apg(d,e){var x
switch(e.a){case 0:x=d.gahm()
break
case 1:x=d.gahk()
break
case 2:x=d.gahg()
break
case 3:x=d.gahi()
break
case 4:x=d.gahh()
break
case 5:x=d.gahl()
break
default:x=null}return x},
bRC(d,e,f){var x,w,v,u,t=e.a,s=t.b,r=D.e.dX(f,s)+1,q=D.e.T(f,s)+1,p=e.c[f]
if(p>=0){x=t.c[p].a
w=B.bwy(d,x)
v=B.apg(d,x)
return e.rw(p)?d.ahb(w,v,r,q):d.aha(w,v,r,q)}u=e.b[f]
if(u>=0){x=t.c[u].a
return d.ahd(B.bwy(d,x),B.apg(d,x),r,q)}return d.ahc(r,q)},
bkV(d,e){var x
switch(e.a){case 0:x=d.gahC()
break
case 1:x=d.gahG()
break
case 2:x=d.gahE()
break
case 3:x=d.gahB()
break
case 4:x=d.gahD()
break
case 5:x=d.gahF()
break
default:x=null}return x},
bRE(d,e){var x
switch(e.a){case 0:x=d.gahN()
break
case 1:x=d.gahM()
break
case 2:x=d.gahU()
break
case 3:x=d.gahV()
break
case 4:x=d.gahP()
break
case 5:x=d.gahQ()
break
case 6:x=d.gahR()
break
case 7:x=d.gahT()
break
case 8:x=d.gahO()
break
case 9:x=d.gahS()
break
case 10:x=d.gK9()
break
case 11:x=d.gKc()
break
case 12:x=d.gKd()
break
case 13:x=d.gK8()
break
case 14:x=d.gKa()
break
case 15:x=d.gKb()
break
default:x=null}return x},
bRL(d){var x,w,v,u,t,s=y.y,r=y.S,q=A.B(s,r)
for(x=d.b,w=x.length,v=0;v<w;++v)q.ZC(x[v].a,new B.be4(),new B.be5())
u=A.B(s,r)
s=A.a([],y.t)
for(v=0;v<w;++v){t=x[v].a
s.push(q.h(0,t)===1?0:u.ZC(t,new B.be6(),new B.be7()))}return A.aX(s,r)},
bRD(d,e){var x
switch(e.a){case 0:x=d.gKa()
break
case 1:x=d.gKb()
break
case 2:x=d.gKd()
break
case 3:x=d.gK8()
break
case 4:x=d.gKc()
break
case 5:x=d.gK9()
break
case 6:x=d.gahw()
break
case 7:x=d.gahx()
break
case 8:x=d.gahv()
break
default:x=null}return x},
be4:function be4(){},
be5:function be5(){},
be6:function be6(){},
be7:function be7(){},
ZD:function ZD(d){this.a=d},
ahB:function ahB(d,e){this.b=d
this.a=e},
Kg:function Kg(d,e){this.c=d
this.a=e},
SD:function SD(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aWB:function aWB(d){this.a=d},
aWH:function aWH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWC:function aWC(){},
aWE:function aWE(d,e,f){this.a=d
this.b=e
this.c=f},
aWF:function aWF(d,e,f){this.a=d
this.b=e
this.c=f},
aWG:function aWG(d,e){this.a=d
this.b=e},
aWD:function aWD(d,e){this.a=d
this.b=e},
Ki:function Ki(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
atJ:function atJ(d,e){this.a=d
this.b=e},
bJ0(d){var x=new A.bd($.X().r,D.F,null,null,A.a([],y.v))
x.syq(D.F)
x.P(new A.eG(A.Eq(0.2,0.8,0.8,0.92,C.aDV)))
switch(d.a){case 0:x.P(new A.fQ(C.aES))
x.P(new A.fQ(C.aET))
x.P(new A.cn(0.3,0.8))
x.P(new A.az(0.36,0.42))
x.P(new A.r3(0.5,0.28,0.64,0.42))
x.P(new A.az(0.7,0.8))
x.P(new A.eq())
break
case 1:x.P(new A.cn(0.3,0.8))
x.P(new A.az(0.2,0.28))
x.P(new A.az(0.35,0.46))
x.P(new A.az(0.42,0.2))
x.P(new A.az(0.5,0.42))
x.P(new A.az(0.58,0.2))
x.P(new A.az(0.65,0.46))
x.P(new A.az(0.8,0.28))
x.P(new A.az(0.7,0.8))
x.P(new A.eq())
x.P(new A.eF(A.e6(C.aBK,0.05)))
x.P(new A.eF(A.e6(C.aBr,0.05)))
x.P(new A.eF(A.e6(C.aBv,0.05)))
x.P(new A.eF(A.e6(C.aBO,0.05)))
break
case 2:x.P(new A.cn(0.26,0.14))
x.P(new A.az(0.36,0.14))
x.P(new A.az(0.36,0.22))
x.P(new A.az(0.45,0.22))
x.P(new A.az(0.45,0.14))
x.P(new A.az(0.55,0.14))
x.P(new A.az(0.55,0.22))
x.P(new A.az(0.64,0.22))
x.P(new A.az(0.64,0.14))
x.P(new A.az(0.74,0.14))
x.P(new A.az(0.74,0.34))
x.P(new A.az(0.66,0.4))
x.P(new A.az(0.68,0.8))
x.P(new A.az(0.32,0.8))
x.P(new A.az(0.34,0.4))
x.P(new A.az(0.26,0.34))
x.P(new A.eq())
break
case 3:x.P(new A.eF(A.e6(C.aBy,0.06)))
x.P(new A.cn(0.5,0.17))
x.P(new A.pP(0.74,0.32,0.72,0.56,0.6,0.64))
x.P(new A.az(0.68,0.8))
x.P(new A.az(0.32,0.8))
x.P(new A.az(0.4,0.64))
x.P(new A.pP(0.28,0.56,0.26,0.32,0.5,0.17))
x.P(new A.eq())
break
case 4:x.P(new A.cn(0.28,0.8))
x.P(new A.az(0.72,0.8))
x.P(new A.pP(0.76,0.56,0.72,0.3,0.56,0.18))
x.P(new A.az(0.5,0.08))
x.P(new A.az(0.44,0.17))
x.P(new A.pP(0.34,0.22,0.24,0.36,0.2,0.5))
x.P(new A.az(0.27,0.58))
x.P(new A.az(0.44,0.48))
x.P(new A.pP(0.44,0.6,0.32,0.66,0.28,0.8))
x.P(new A.eq())
break
case 5:x.P(new A.eF(A.e6(C.aBw,0.14)))
x.P(new A.cn(0.42,0.42))
x.P(new A.az(0.58,0.42))
x.P(new A.r3(0.62,0.66,0.7,0.8))
x.P(new A.az(0.3,0.8))
x.P(new A.r3(0.38,0.66,0.42,0.42))
x.P(new A.eq())
break}return x},
a_h:function a_h(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bDX(d){var x,w,v,u,t,s=null,r=d.b,q=r.length
if(q===3){q=new A.bd($.X().r,D.F,s,s,A.a([],y.v))
q.P(new A.eF(A.e6(new A.n(r[0],r[1]),r[2])))
return q}x=$.X()
w=A.a([],y.v)
v=new A.bd(x.r,D.F,s,s,w)
v.syq(D.uG)
v.P(new A.cn(r[0],r[1]))
for(u=2;u<q;u+=2){x=new A.az(r[u],r[u+1])
w.push(x)
t=v.f
if(t!=null)x.c2(t)
v.dZ()}v.P(new A.eq())
return v},
atP:function atP(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g},
atQ:function atQ(d,e,f){this.a=d
this.b=e
this.c=f},
Kn:function Kn(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
atO:function atO(d,e){this.a=d
this.b=e},
bog(d){var x
A:{x=C.yw===d||C.yx===d
break A}return!x},
bof(d,e){var x,w,v,u,t,s=$.X(),r=A.a([],y.v),q=new A.bd(s.r,D.F,null,null,r),p=Math.floor(e.a/8)*8,o=Math.floor(e.b/8)*8,n=e.c+8,m=e.d+8
switch(d.a){case 0:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eF(A.e6(new A.n(w,x),1.6))
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}break
case 1:u=m-o
for(w=p-u;w<=n;w+=8){s=new A.cn(w,o)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()
s=new A.az(w+u,m)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}break
case 2:for(x=o;x<=m;x+=8){s=new A.cn(p,x)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()
s=new A.az(n,x)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}break
case 3:for(x=o;x<=m;x=t){w=p+((D.f.aG((x-o)/4)&1)===1?4:0)
t=x+4
for(;w<=n;w+=8){s=new A.fQ(new A.D(w,x,w+4,t))
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}}break
case 4:for(x=o;x<=m;x+=8){s=new A.cn(p,x)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()
s=new A.az(n,x)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}for(w=p;w<=n;w+=8){s=new A.cn(w,o)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()
s=new A.az(w,m)
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}break
case 5:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eF(A.e6(new A.n(w,x),2.4))
r.push(s)
v=q.f
if(v!=null)s.c2(v)
q.dZ()}break}return q},
pL:function pL(d,e){this.a=d
this.b=e},
iL:function iL(d,e){this.a=d
this.b=e},
a_k:function a_k(d,e,f){this.a=d
this.b=e
this.c=f},
Ko:function Ko(d,e,f){this.c=d
this.d=e
this.a=f},
SE:function SE(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
aWI:function aWI(d){this.a=d},
aWK:function aWK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWJ:function aWJ(d,e,f){this.a=d
this.b=e
this.c=f},
a_l:function a_l(d,e){this.c=d
this.a=e},
atT:function atT(d,e,f){this.a=d
this.b=e
this.c=f},
atR:function atR(d,e){this.a=d
this.b=e},
atS:function atS(d,e){this.a=d
this.b=e},
alV:function alV(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
btj(d,e,f){return new B.aQg(d,d/e,D.f.bS(d*0.018,5,9),D.f.bS(d*0.008,2,4),Math.min(20,f.b3(D.f.bS(d*0.04,11,16))))},
bxy(d,e,f){var x=d.c,w=2*e
return new A.n(x[w]*f,x[w+1]*f)},
a9X:function a9X(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQg:function aQg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQe:function aQe(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null},
QB:function QB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aQi:function aQi(d,e){this.a=d
this.b=e},
a9V:function a9V(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
QD:function QD(d,e,f){this.c=d
this.d=e
this.a=f},
Wn:function Wn(d,e,f){var _=this
_.d=d
_.e=$
_.f=null
_.r=0
_.w=!0
_.fk$=e
_.cz$=f
_.c=_.a=null},
ba6:function ba6(d){this.a=d},
bac:function bac(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bad:function bad(d){this.a=d},
ba7:function ba7(){},
ba9:function ba9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
baa:function baa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bab:function bab(d){this.a=d},
ba8:function ba8(d){this.a=d},
XS:function XS(){},
boW(d,e){var x=y.S
return new B.mA(A.B(x,y.o),A.ei(x),null,e,d,A.B(x,y.ay))},
mA:function mA(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=null
_.a=f
_.b=null
_.c=g
_.d=h
_.e=i},
pQ:function pQ(d,e,f){this.a=d
this.b=e
this.d=f}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[10]
B.asd.prototype={
b6(){var x=0,w=A.m(y.k),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTx('{"id":"colour-path-1","version":1,"levels":[\n{"id":"cp-01","size":5,"pairs":[["pawn",6,13],["king",14,22],["knight",21,1],["rook",2,12]]},\n{"id":"cp-02","size":5,"pairs":[["bishop",16,8],["knight",9,1],["pawn",0,17],["king",12,18]]},\n{"id":"cp-03","size":5,"pairs":[["king",2,15],["bishop",20,11],["rook",6,24],["queen",19,4],["pawn",3,18]]},\n{"id":"cp-04","size":5,"pairs":[["knight",10,12],["bishop",13,17],["king",22,7],["rook",2,0]]},\n{"id":"cp-05","size":5,"pairs":[["bishop",22,15],["king",10,4],["queen",9,11],["rook",16,13],["knight",18,14]]},\n{"id":"cp-06","size":5,"pairs":[["queen",8,19],["knight",14,3],["bishop",2,20],["pawn",15,0],["rook",1,16]]},\n{"id":"cp-07","size":6,"pairs":[["bishop",23,2],["knight",1,24],["king",30,27],["rook",26,15],["queen",9,20]]},\n{"id":"cp-08","size":6,"pairs":[["queen",7,18],["pawn",19,10],["knight",16,25],["bishop",24,27],["rook",28,3]]},\n{"id":"cp-09","size":6,"pairs":[["knight",2,16],["rook",17,34],["king",28,8],["pawn",14,33],["bishop",32,19],["queen",13,18]]},\n{"id":"cp-10","size":6,"pairs":[["knight",26,30],["king",31,14],["queen",13,28],["rook",34,4],["pawn",3,18]]},\n{"id":"cp-11","size":6,"pairs":[["king",14,9],["bishop",8,11],["pawn",10,26],["knight",27,34],["queen",33,19],["rook",18,1]]},\n{"id":"cp-12","size":6,"pairs":[["pawn",25,18],["bishop",24,27],["king",21,9],["rook",15,7],["queen",13,11],["knight",17,28]]},\n{"id":"cp-13","size":7,"pairs":[["bishop",12,1],["queen",0,28],["rook",35,31],["knight",38,33],["king",26,40]]},\n{"id":"cp-14","size":7,"pairs":[["queen",40,34],["bishop",33,5],["king",4,16],["knight",23,29],["rook",36,1],["pawn",2,22]]},\n{"id":"cp-15","size":7,"pairs":[["queen",46,41],["bishop",34,31],["king",30,14],["rook",7,4],["pawn",5,11],["knight",10,8]]},\n{"id":"cp-16","size":7,"pairs":[["queen",0,35],["knight",42,25],["rook",18,4],["pawn",11,33],["king",40,32]]},\n{"id":"cp-17","size":7,"pairs":[["bishop",36,16],["king",17,12],["pawn",11,13],["rook",20,40],["knight",41,28],["queen",21,0]]},\n{"id":"cp-18","size":7,"pairs":[["queen",32,41],["pawn",40,24],["rook",31,42],["king",35,8],["bishop",9,4],["knight",3,28]]},\n{"id":"cp-19","size":8,"pairs":[["rook",63,42],["queen",41,58],["king",57,38],["pawn",46,22],["bishop",30,18],["knight",26,5]]},\n{"id":"cp-20","size":8,"pairs":[["bishop",34,59],["queen",51,53],["king",45,1],["pawn",9,20],["rook",28,39],["knight",31,21]]},\n{"id":"cp-21","size":8,"pairs":[["pawn",25,27],["knight",26,29],["queen",28,22],["bishop",14,43],["rook",51,33]]},\n{"id":"cp-22","size":8,"pairs":[["knight",45,20],["king",19,7],["rook",6,28],["queen",36,34],["bishop",42,40],["pawn",48,51]]},\n{"id":"cp-23","size":8,"pairs":[["bishop",22,44],["king",43,36],["rook",37,14],["pawn",15,9],["knight",1,33],["queen",41,24]]},\n{"id":"cp-24","size":8,"pairs":[["bishop",50,18],["pawn",10,16],["knight",24,58],["king",59,54],["queen",53,22],["rook",30,14]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.ase.prototype={
b6(){var x=0,w=A.m(y.q),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTy('{"id":"colouring-1","version":1,"canvas":240,"pictures":[\n{"id":"gc-01","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228]]},\n{"id":"gc-02","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,84,12,84,84,12,84],["square",84,12,156,12,156,84,84,84],["square",156,12,228,12,228,84,156,84],["square",12,84,84,84,84,156,12,156],["square",84,84,156,84,156,156,84,156],["square",156,84,228,84,228,156,156,156],["square",12,156,84,156,84,228,12,228],["square",84,156,156,156,156,228,84,228],["square",156,156,228,156,228,228,156,228],["circle",48,48,22],["circle",120,48,22],["circle",192,48,22],["circle",48,120,22],["circle",120,120,22],["circle",192,120,22],["circle",48,192,22],["circle",120,192,22],["circle",192,192,22]]},\n{"id":"gc-03","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["triangle",12,12,76,12,12,76],["triangle",228,12,228,76,164,12],["triangle",228,228,164,228,228,164],["triangle",12,228,12,164,76,228],["rosette",197,82,160,120,197,158,148,148,158,197,120,160,82,197,92,148,43,158,80,120,43,82,92,92,82,43,120,80,158,43,148,92],["circle",120,120,22]]},\n{"id":"gc-04","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["diamond",39,14,64,39,39,64,14,39],["diamond",93,14,118,39,93,64,68,39],["diamond",147,14,172,39,147,64,122,39],["diamond",201,14,226,39,201,64,176,39],["diamond",39,68,64,93,39,118,14,93],["diamond",93,68,118,93,93,118,68,93],["diamond",147,68,172,93,147,118,122,93],["diamond",201,68,226,93,201,118,176,93],["diamond",39,122,64,147,39,172,14,147],["diamond",93,122,118,147,93,172,68,147],["diamond",147,122,172,147,147,172,122,147],["diamond",201,122,226,147,201,172,176,147],["diamond",39,176,64,201,39,226,14,201],["diamond",93,176,118,201,93,226,68,201],["diamond",147,176,172,201,147,226,122,201],["diamond",201,176,226,201,201,226,176,201],["circle",66,66,11],["circle",120,66,11],["circle",174,66,11],["circle",66,120,11],["circle",120,120,11],["circle",174,120,11],["circle",66,174,11],["circle",120,174,11],["circle",174,174,11]]},\n{"id":"gc-05","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,84,12,48,48],["triangle",84,12,84,84,48,48],["triangle",84,84,12,84,48,48],["triangle",12,84,12,12,48,48],["triangle",84,12,156,12,120,48],["triangle",156,12,156,84,120,48],["triangle",156,84,84,84,120,48],["triangle",84,84,84,12,120,48],["triangle",156,12,228,12,192,48],["triangle",228,12,228,84,192,48],["triangle",228,84,156,84,192,48],["triangle",156,84,156,12,192,48],["triangle",12,84,84,84,48,120],["triangle",84,84,84,156,48,120],["triangle",84,156,12,156,48,120],["triangle",12,156,12,84,48,120],["triangle",84,84,156,84,120,120],["triangle",156,84,156,156,120,120],["triangle",156,156,84,156,120,120],["triangle",84,156,84,84,120,120],["triangle",156,84,228,84,192,120],["triangle",228,84,228,156,192,120],["triangle",228,156,156,156,192,120],["triangle",156,156,156,84,192,120],["triangle",12,156,84,156,48,192],["triangle",84,156,84,228,48,192],["triangle",84,228,12,228,48,192],["triangle",12,228,12,156,48,192],["triangle",84,156,156,156,120,192],["triangle",156,156,156,228,120,192],["triangle",156,228,84,228,120,192],["triangle",84,228,84,156,120,192],["triangle",156,156,228,156,192,192],["triangle",228,156,228,228,192,192],["triangle",228,228,156,228,192,192],["triangle",156,228,156,156,192,192]]},\n{"id":"gc-06","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["rook",80,179,160,179,160,166,149,161,143,102,156,92,156,61,140,61,140,74,127,74,127,61,113,61,113,74,100,74,100,61,84,61,84,92,97,102,91,161,80,166]]},\n{"id":"gc-07","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",12,156,66,156,66,192,12,192],["square",66,156,120,156,120,192,66,192],["square",120,156,174,156,174,192,120,192],["square",174,156,228,156,228,192,174,192],["square",12,192,66,192,66,228,12,228],["square",66,192,120,192,120,228,66,228],["square",120,192,174,192,174,228,120,228],["square",174,192,228,192,228,228,174,228],["pawn",27,155,59,155,59,149,53,147,49,133,53,131,53,127,49,125,51,121,52,116,49,112,46,109,40,109,37,112,34,116,35,121,37,125,33,127,33,131,37,133,33,147,27,149],["pawn",81,155,113,155,113,149,107,147,103,133,107,131,107,127,103,125,105,121,106,116,103,112,100,109,94,109,91,112,88,116,89,121,91,125,87,127,87,131,91,133,87,147,81,149],["pawn",135,155,167,155,167,149,161,147,157,133,161,131,161,127,157,125,159,121,160,116,157,112,154,109,148,109,145,112,142,116,143,121,145,125,141,127,141,131,145,133,141,147,135,149],["pawn",189,155,221,155,221,149,215,147,211,133,215,131,215,127,211,125,213,121,214,116,211,112,208,109,202,109,199,112,196,116,197,121,199,125,195,127,195,131,199,133,195,147,189,149],["circle",120,56,26]]},\n{"id":"gc-08","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",68,21,91,35,91,62,68,75,45,62,45,35],["hexagon",120,21,143,35,143,62,120,75,97,62,97,35],["hexagon",172,21,195,35,195,62,172,75,149,62,149,35],["hexagon",42,66,65,80,65,107,42,120,19,107,19,80],["hexagon",94,66,117,80,117,107,94,120,71,107,71,80],["hexagon",146,66,169,80,169,107,146,120,123,107,123,80],["hexagon",198,66,221,80,221,107,198,120,175,107,175,80],["hexagon",68,111,91,125,91,152,68,165,45,152,45,125],["hexagon",120,111,143,125,143,152,120,165,97,152,97,125],["hexagon",172,111,195,125,195,152,172,165,149,152,149,125],["hexagon",42,156,65,170,65,197,42,210,19,197,19,170],["hexagon",94,156,117,170,117,197,94,210,71,197,71,170],["hexagon",146,156,169,170,169,197,146,210,123,197,123,170],["hexagon",198,156,221,170,221,197,198,210,175,197,175,170]]},\n{"id":"gc-09","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["octagon",33,12,63,12,84,33,84,63,63,84,33,84,12,63,12,33],["octagon",105,12,135,12,156,33,156,63,135,84,105,84,84,63,84,33],["octagon",177,12,207,12,228,33,228,63,207,84,177,84,156,63,156,33],["octagon",33,84,63,84,84,105,84,135,63,156,33,156,12,135,12,105],["octagon",105,84,135,84,156,105,156,135,135,156,105,156,84,135,84,105],["octagon",177,84,207,84,228,105,228,135,207,156,177,156,156,135,156,105],["octagon",33,156,63,156,84,177,84,207,63,228,33,228,12,207,12,177],["octagon",105,156,135,156,156,177,156,207,135,228,105,228,84,207,84,177],["octagon",177,156,207,156,228,177,228,207,207,228,177,228,156,207,156,177],["diamond",84,63,105,84,84,105,63,84],["diamond",156,63,177,84,156,105,135,84],["diamond",84,135,105,156,84,177,63,156],["diamond",156,135,177,156,156,177,135,156]]},\n{"id":"gc-10","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,228,12,228,228,12,228],["diamond",120,12,228,120,120,228,12,120],["square",66,66,174,66,174,174,66,174],["diamond",120,66,174,120,120,174,66,120],["square",93,93,147,93,147,147,93,147],["circle",120,120,22]]},\n{"id":"gc-11","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",34,34,14],["circle",206,34,14],["circle",34,206,14],["circle",206,206,14],["circle",120,120,104],["circle",120,120,84],["circle",120,120,64],["queen",92,160,148,160,148,151,140,147,154,94,134,114,128,82,120,110,112,82,106,114,86,94,100,147,92,151]]},\n{"id":"gc-12","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["knight",95,168,37,168,37,158,42,154,39,132,42,113,50,96,61,86,65,74,72,84,83,90,93,102,102,117,100,126,92,130,82,124,72,120,74,132,85,145,90,158],["knight",145,168,203,168,203,158,198,154,201,132,198,113,190,96,179,86,175,74,168,84,157,90,147,102,138,117,140,126,148,130,158,124,168,120,166,132,155,145,150,158]]},\n{"id":"gc-13","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,39,12,12,66],["triangle",12,66,39,12,66,66],["triangle",39,12,93,12,66,66],["triangle",66,66,93,12,120,66],["triangle",93,12,147,12,120,66],["triangle",120,66,147,12,174,66],["triangle",147,12,201,12,174,66],["triangle",174,66,201,12,228,66],["triangle",201,12,228,12,228,66],["triangle",12,66,39,120,12,120],["triangle",12,66,66,66,39,120],["triangle",39,120,66,66,93,120],["triangle",66,66,120,66,93,120],["triangle",93,120,120,66,147,120],["triangle",120,66,174,66,147,120],["triangle",147,120,174,66,201,120],["triangle",174,66,228,66,201,120],["triangle",228,66,228,120,201,120],["triangle",12,120,39,120,12,174],["triangle",12,174,39,120,66,174],["triangle",39,120,93,120,66,174],["triangle",66,174,93,120,120,174],["triangle",93,120,147,120,120,174],["triangle",120,174,147,120,174,174],["triangle",147,120,201,120,174,174],["triangle",174,174,201,120,228,174],["triangle",201,120,228,120,228,174],["triangle",12,174,39,228,12,228],["triangle",12,174,66,174,39,228],["triangle",39,228,66,174,93,228],["triangle",66,174,120,174,93,228],["triangle",93,228,120,174,147,228],["triangle",120,174,174,174,147,228],["triangle",147,228,174,174,201,228],["triangle",174,174,228,174,201,228],["triangle",228,174,228,228,201,228]]},\n{"id":"gc-14","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",120,120,102],["petal",120,90,136,60,120,24,104,60],["petal",135,94,164,76,168,37,136,60],["petal",146,105,180,104,203,72,164,76],["petal",150,120,180,136,216,120,180,104],["petal",146,135,164,164,203,168,180,136],["petal",135,146,136,180,168,203,164,164],["petal",120,150,104,180,120,216,136,180],["petal",105,146,76,164,72,203,104,180],["petal",94,135,60,136,37,168,76,164],["petal",90,120,60,104,24,120,60,136],["petal",94,105,76,76,37,72,60,104],["petal",105,94,104,60,72,37,76,76],["circle",120,120,30]]},\n{"id":"gc-15","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,120,12,120,120,12,120],["square",120,12,228,12,228,120,120,120],["square",12,120,120,120,120,228,12,228],["square",120,120,228,120,228,228,120,228],["king",43,108,97,108,97,100,89,96,93,62,85,53,89,43,80,47,76,37,80,31,70,22,60,31,64,37,60,47,51,43,55,53,47,62,51,96,43,100],["rook",143,108,197,108,197,100,189,96,185,56,194,50,194,30,183,30,183,38,175,38,175,30,165,30,165,38,157,38,157,30,146,30,146,50,155,56,151,96,143,100],["bishop",43,208,97,208,97,200,83,195,80,182,89,171,91,158,83,146,74,136,77,130,73,123,67,123,63,130,66,136,57,146,49,158,51,171,60,182,57,195,43,200],["queen",143,208,197,208,197,200,189,196,203,145,183,164,178,133,170,160,162,133,157,164,137,145,151,196,143,200]]},\n{"id":"gc-16","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",20,20,60,20,60,60,20,60],["square",60,20,100,20,100,60,60,60],["square",100,20,140,20,140,60,100,60],["square",140,20,180,20,180,60,140,60],["square",180,20,220,20,220,60,180,60],["square",20,60,60,60,60,100,20,100],["square",60,60,100,60,100,100,60,100],["square",100,60,140,60,140,100,100,100],["square",140,60,180,60,180,100,140,100],["square",180,60,220,60,220,100,180,100],["square",20,100,60,100,60,140,20,140],["square",60,100,100,100,100,140,60,140],["square",100,100,140,100,140,140,100,140],["square",140,100,180,100,180,140,140,140],["square",180,100,220,100,220,140,180,140],["square",20,140,60,140,60,180,20,180],["square",60,140,100,140,100,180,60,180],["square",100,140,140,140,140,180,100,180],["square",140,140,180,140,180,180,140,180],["square",180,140,220,140,220,180,180,180],["square",20,180,60,180,60,220,20,220],["square",60,180,100,180,100,220,60,220],["square",100,180,140,180,140,220,100,220],["square",140,180,180,180,180,220,140,220],["square",180,180,220,180,220,220,180,220],["circle",80,40,14],["circle",160,40,14],["circle",40,80,14],["circle",200,80,14],["circle",40,160,14],["circle",200,160,14],["circle",80,200,14],["circle",160,200,14],["knight",110,136,132,136,132,132,130,130,131,122,130,114,127,108,123,104,121,100,118,103,114,106,110,110,107,116,108,120,111,121,115,119,118,117,118,122,114,127,112,132]]},\n{"id":"gc-17","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["pawn",25,223,53,223,53,219,48,217,44,205,48,203,48,199,44,198,46,195,47,190,45,186,42,184,37,184,34,186,32,190,32,195,34,198,31,199,31,203,34,205,30,217,25,219],["pawn",79,169,107,169,107,165,102,163,98,151,102,149,102,145,98,144,100,141,101,136,99,132,96,130,91,130,88,132,86,136,86,141,88,144,85,145,85,149,88,151,84,163,79,165],["pawn",133,115,161,115,161,111,156,109,152,97,156,95,156,91,152,90,154,87,155,82,153,78,150,76,145,76,142,78,140,82,140,87,142,90,139,91,139,95,142,97,138,109,133,111],["pawn",187,61,215,61,215,57,210,55,206,43,210,41,210,37,206,36,208,33,209,28,207,24,204,22,199,22,196,24,194,28,194,33,196,36,193,37,193,41,196,43,192,55,187,57]]},\n{"id":"gc-18","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",153,58,137,86,104,86,87,58,103,29,137,29],["hexagon",207,89,191,117,158,117,141,89,158,60,191,60],["hexagon",207,151,191,180,158,180,141,151,158,123,191,123],["hexagon",153,182,137,211,104,211,87,182,103,154,137,154],["hexagon",99,151,83,180,50,180,33,151,49,123,83,123],["hexagon",99,89,83,117,50,117,33,89,49,60,83,60],["hexagon",153,120,137,149,104,149,87,120,103,91,137,91]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.asf.prototype={
b6(){var x=0,w=A.m(y.a1),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTz('{"id":"star-connect-1","version":1,"canvas":240,"pictures":[\n{"id":"sc-01","figure":"knight","points":[74,202,174,202,166,168,170,118,151,76,128,41,108,64,82,83,55,118,70,141,108,122,93,168],"labels":[62,209,185,211,180,167,184,116,163,69,129,27,99,54,72,73,41,117,66,155,95,116,80,162],"details":[[105,87,5]]},\n{"id":"sc-02","figure":"knight","points":[178,202,59,202,70,176,66,141,74,106,89,76,105,53,112,30,132,49,155,64,178,87,197,114,185,137,158,133,132,122,151,164],"labels":[190,208,47,210,56,174,52,140,61,101,77,69,92,47,108,16,141,38,164,53,189,78,211,113,191,149,154,146,125,134,165,163],"details":[[135,72,5],[101,68,89,99,82,133]]},\n{"id":"sc-03","figure":"knight","points":[51,206,189,206,189,183,166,176,170,141,162,106,147,76,132,53,124,30,105,47,82,60,59,83,39,110,51,133,78,130,105,118,101,145,82,160,74,183,51,183],"labels":[41,216,199,216,200,175,178,168,184,140,175,101,159,69,145,47,128,16,97,36,74,49,48,74,25,109,44,145,82,144,92,113,110,134,68,157,66,172,41,173],"details":[[101,70,5],[135,64,147,95,155,130],[74,183,166,183]]},\n{"id":"sc-04","figure":"pawn","points":[66,202,174,202,158,176,139,141,158,126,143,106,147,80,132,53,108,53,93,80,97,106,82,126,101,141,82,176],"labels":[54,209,186,209,170,169,153,144,172,128,157,103,161,78,139,41,101,41,79,78,83,103,68,128,87,144,70,169],"details":[[82,176,158,176],[97,118,143,118]]},\n{"id":"sc-05","figure":"rook","points":[66,206,174,206,174,183,151,172,151,106,178,87,181,41,155,41,155,64,132,64,132,41,108,41,108,64,85,64,85,41,59,41,62,87,89,106,89,172,66,183],"labels":[56,216,184,216,186,176,163,165,163,112,190,94,191,31,145,31,145,54,144,71,125,29,98,31,98,54,97,71,78,29,49,31,50,94,77,112,77,165,54,176],"details":[[89,106,151,106],[89,172,151,172]]},\n{"id":"sc-06","figure":"knightMove","points":[74,191,97,191,120,191,120,168,120,145,120,122,120,99,143,99,166,99,166,76,166,53,143,53,120,53,97,53,74,53,74,76,74,99,74,122,74,145,74,168],"labels":[64,201,97,205,130,201,134,168,134,145,134,122,113,111,149,112,176,109,180,76,176,43,143,39,120,39,97,39,64,43,60,76,60,99,60,122,60,145,60,168],"details":[[74,145,120,145],[74,99,120,99],[120,53,120,99],[97,168,10],[143,76,10]]},\n{"id":"sc-07","figure":"bishop","points":[66,202,174,202,174,179,147,172,143,145,162,122,162,95,147,72,132,49,120,26,108,49,93,72,78,95,78,122,97,145,93,172,66,179],"labels":[56,212,184,212,185,170,157,163,157,143,175,127,175,91,159,64,144,42,120,12,96,42,81,64,65,91,65,127,84,149,80,168,55,170],"details":[[135,80,112,103],[97,145,143,145]]},\n{"id":"sc-08","figure":"rosette","points":[199,157,147,145,159,197,120,156,81,197,93,145,41,157,82,118,41,79,93,91,81,39,120,80,159,39,147,91,199,79,158,118],"labels":[211,164,157,155,166,209,120,170,74,209,83,155,29,164,68,118,29,72,83,81,74,27,120,66,166,27,157,81,211,72,172,118],"details":[[120,118,15]]},\n{"id":"sc-09","figure":"queen","points":[66,202,174,202,174,179,151,168,166,118,189,72,147,99,139,49,120,95,101,49,93,99,51,72,74,118,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,179,123,198,62,153,86,141,35,134,91,99,35,87,86,42,62,61,123,76,162,54,172],"details":[[74,118,166,118],[89,168,151,168]]},\n{"id":"sc-10","figure":"board","points":[43,195,82,195,120,195,158,195,197,195,197,156,197,118,197,80,197,41,158,41,120,41,82,41,43,41,43,80,43,118,43,156],"labels":[33,205,82,209,120,209,158,209,207,205,211,156,211,118,211,80,207,31,158,27,120,27,82,27,33,31,29,80,29,118,29,156],"details":[[82,41,82,195],[43,80,197,80],[120,41,120,195],[43,118,197,118],[158,41,158,195],[43,156,197,156]]},\n{"id":"sc-11","figure":"king","points":[66,202,174,202,174,179,151,168,166,114,147,87,132,68,139,41,120,26,101,41,108,68,93,87,74,114,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,180,112,158,79,146,65,152,37,120,12,88,37,94,65,82,79,60,112,76,162,54,172],"details":[[93,87,147,87],[74,114,166,114],[89,168,151,168]]},\n{"id":"sc-12","figure":"knight","points":[158,206,59,206,62,179,51,156,66,137,55,114,74,95,70,72,93,57,101,30,124,45,151,57,174,76,197,103,201,130,178,141,151,133,128,122,132,149,147,172],"labels":[169,214,49,215,48,181,37,154,52,135,41,112,61,91,57,66,82,49,96,17,131,33,158,45,184,66,210,97,213,137,179,155,146,146,119,133,126,162,160,166],"details":[[139,76,5],[185,118,3],[89,72,82,106,78,141]]},\n{"id":"sc-13","figure":"knightMove","points":[51,164,74,164,97,164,120,164,143,164,166,164,189,164,189,141,189,118,189,95,189,72,166,72,143,72,143,95,143,118,120,118,97,118,74,118,51,118,51,141],"labels":[41,174,74,178,97,178,120,178,143,178,166,178,199,174,203,141,203,118,203,95,199,62,166,58,133,62,129,95,150,106,114,105,97,104,74,104,41,108,37,141],"details":[[97,118,97,164],[143,118,143,164],[143,118,189,118],[74,141,10],[166,95,10]]},\n{"id":"sc-14","figure":"board","points":[120,206,142,184,164,162,186,140,208,118,186,96,164,74,142,52,120,30,98,52,76,74,54,96,32,118,54,140,76,162,98,184],"labels":[120,220,152,194,174,172,196,150,222,118,196,86,174,64,152,42,120,16,88,42,66,64,44,86,18,118,44,150,66,172,88,194],"details":[[142,184,54,96],[98,184,186,96],[164,162,76,74],[76,162,164,74],[186,140,98,52],[54,140,142,52]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.aOy.prototype={
M9(d){return this.b8_(d)},
b8_(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$M9=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$M9)
case 3:t=f.a.h(0,"calm_corner.colour_path."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$M9,w)},
zM(d,e){return this.axw(d,e)},
axw(d,e){var x=0,w=A.m(y.H),v=this
var $async$zM=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$zM)
case 3:x=2
return A.c(g.dq("String","calm_corner.colour_path."+d,e),$async$zM)
case 2:return A.k(null,w)}})
return A.l($async$zM,w)}}
B.aOC.prototype={
pJ(d){return this.b80(d)},
b80(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pJ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pJ)
case 3:t=f.a.h(0,"calm_corner.colouring."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pJ,w)},
mt(d,e){return this.axx(d,e)},
axx(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.dq("String","calm_corner.colouring."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.aP2.prototype={
pJ(d){return this.b81(d)},
b81(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pJ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pJ)
case 3:t=f.a.h(0,"calm_corner.star_connect."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pJ,w)},
mt(d,e){return this.axy(d,e)},
axy(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.dq("String","calm_corner.star_connect."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.kN.prototype={
F(){return"PieceShape."+this.b}}
B.Kj.prototype={
gO(){return[this.a,this.b,this.c]}}
B.x7.prototype={
gO(){return[this.a,this.b,this.c]}}
B.a_g.prototype={
gO(){return[this.a,this.b,this.c]}}
B.eK.prototype={
F(){return"ColouringShape."+this.b}}
B.Kp.prototype={
gvm(){var x=this.b
return x.length===3?x[0]-x[2]:this.HX(0)},
gzh(){var x=this.b
return x.length===3?x[1]-x[2]:this.HX(1)},
gav7(){var x=this.b
return x.length===3?x[0]+x[2]:this.HQ(0)},
gagN(){var x=this.b
return x.length===3?x[1]+x[2]:this.HQ(1)},
b1X(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b,j=k.length
if(j===3){x=e-k[0]
w=f-k[1]
v=k[2]
return x*x+w*w<=v*v}if(e<l.gvm()||e>l.gav7()||f<l.gzh()||f>l.gagN())return!1
u=j/2|0
for(t=u-1,s=!1,r=0;r<u;q=r+1,t=r,r=q){j=2*r
p=k[j]
o=k[j+1]
j=2*t
n=k[j]
m=k[j+1]
if(o>f!==m>f&&e<(n-p)*(f-o)/(m-o)+p)s=!s}return s},
HX(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v<t)t=v}return t},
HQ(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v>t)t=v}return t},
gO(){return[this.a,this.b]}}
B.x8.prototype={
bcg(d,e){var x,w
for(x=this.b,w=x.length-1;w>=0;--w)if(x[w].b1X(0,d,e))return w
return-1},
gO(){return[this.a,this.b]}}
B.a_i.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.j6.prototype={
F(){return"StarFigure."+this.b}}
B.zN.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d,x.e]}}
B.a9Y.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.atH.prototype={
aE7(d){var x,w,v,u,t
for(x=this.a.c,w=x.length,v=this.c,u=0;u<w;++u){t=x[u]
v[t.b]=u
v[t.c]=u}},
gacv(){var x=this.f
if(x==null||this.d[x].length===0)return null
return D.b.gar(this.d[x])},
rw(d){var x,w,v,u=this.d[d]
if(u.length<2)return!1
x=this.a.c[d]
w=D.b.gar(u)
v=x.b
if(w===(D.b.ga7(u)===v?x.c:v))w=D.b.ga7(u)===v||D.b.ga7(u)===x.c
else w=!1
return w},
gjm(){var x,w,v
for(x=this.d.length,w=0,v=0;v<x;++v)if(this.rw(v))++w
return w},
adf(d,e){var x=this.a.b,w=D.e.dX(d,x),v=D.e.dX(e,x)
if(w===v)return Math.abs(d-e)===1
return Math.abs(w-v)===1&&D.e.T(d,x)===D.e.T(e,x)},
CQ(d){var x,w=this,v=w.c[d]
if(v!==-1){w.PT(v)
w.a3M(v,d)
w.f=v;++w.r
return!0}x=w.b[d]
if(x!==-1){w.aaY(x,D.b.e7(w.d[x],d))
w.f=x;++w.r
return!0}return!1},
Lk(d){var x,w,v,u=this,t=u.f
if(t==null)return!1
x=u.d[t]
if(x.length===0||D.b.gar(x)===d)return!1
w=D.b.e7(x,d)
if(w>=0){u.aaY(t,w);++u.r
return!0}if(!u.adf(D.b.gar(x),d)||u.rw(t))return!1
if(u.b[d]!==-1)return!1
v=u.c[d]
if(v!==-1&&v!==t)return!1
u.a3M(t,d);++u.r
return!0},
b51(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i==null||j.d[i].length===0)return!1
x=j.d[i]
if(D.b.l(x,d))return j.Lk(d)
w=j.a.b
for(v=2*w,u=j.b,t=!1,s=0;s<v;++s,t=!0){r=D.b.gar(x)
if(r===d)break
q=D.e.dX(d,w)-D.e.dX(r,w)
if(q>0)p=1
else p=q<0?-1:q
o=D.e.T(d,w)-D.e.T(r,w)
if(o>0)n=1
else n=o<0?-1:o
m=Math.abs(q)>=Math.abs(o)
if(m)l=p!==0?r+p*w:r+n
else l=n!==0?r+n:r+p*w
if(u[l]!==i&&j.Lk(l))continue
k=m?r+n:r+p*w
if(k!==r&&k!==l&&j.adf(r,k)&&u[k]!==i&&j.Lk(k))continue
break}return t},
Zn(d){var x,w=this,v=w.f
if(v!=null){if(w.Lk(d)){if(w.rw(v))w.f=null
return!0}x=w.d[v]
if(x.length===1&&D.b.ga7(x)===d){w.PT(v)
if(w.f===v)w.f=null;++w.r
return!0}}if(w.CQ(d))return!0
if(w.f!=null){w.f=null;++w.r
return!0}return!1},
VK(){if(this.f!=null){this.f=null;++this.r}},
b1z(){var x,w,v=this
for(x=v.d.length,w=0;w<x;++w)v.PT(w)
v.f=null;++v.r},
a3M(d,e){this.d[d].push(e)
this.b[e]=d;++this.e},
aaY(d,e){var x,w,v=this.d[d]
for(x=e+1,w=this.b;v.length>x;){w[v.pop()]=-1;--this.e}},
PT(d){var x,w=this.d[d]
for(x=this.b;w.length!==0;){x[w.pop()]=-1;--this.e}}}
B.atK.prototype={
nh(d){if(d>=6)throw A.d(A.cY(d,0,5,"swatch",null))
if(d===this.d)return!1
this.d=d;++this.f
return!0},
al8(d){var x,w=this,v=w.b
A.biz(d,v.length,v,null,"region")
x=v[d]
if(x===w.d)return!1
w.a3P(A.a([new A.a5(d,x)],y.u))
w.Q1(d,w.d);++w.f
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
this.Q1(r,t)}++this.f
return!0},
a1(d){var x,w,v,u,t,s,r,q,p=this
if(p.e===0)return!1
x=A.a([],y.u)
for(w=p.b,v=w.length,u=0;u<v;++u){t=w[u]
if(t!==-1)x.push(new A.a5(u,t))}p.a3P(x)
for(w=x.length,s=0;s<x.length;x.length===w||(0,A.C)(x),++s){r=x[s].a
q=r
p.Q1(q,-1)}++p.f
return!0},
a3P(d){var x=this.c
x.push(d)
if(x.length>100)D.b.mq(x,0)},
Q1(d,e){var x=this.b,w=x[d]
if(w===e)return
if(w===-1)++this.e
else if(e===-1)--this.e
x[d]=e}}
B.aQd.prototype={
bA(d,e){var x=this.b
if(e!==(x===(this.a.c.length/2|0)?-1:x))return!1
this.b=x+1
return!0},
b7S(d,e,f,g,h){var x,w,v,u,t,s=this,r=s.a.c,q=f-d,p=g-e,o=q*q+p*p,n=r.length/2|0,m=0
for(;;){x=s.b
w=x===n
if(!((w?-1:x)>=0))break
if(w)x=-1
w=2*x
v=r[w]
u=r[w+1]
t=o===0?0:D.f.bS(((v-d)*q+(u-e)*p)/o,0,1)
if(!s.aaV(x,d+t*q,e+t*p,h))break
s.bA(0,x);++m}return m},
aaV(d,e,f,g){var x,w,v=this.aa8(d,e,f)
if(v>g*g)return!1
for(x=this.a.c.length/2|0,w=0;w<x;++w)if(w!==d&&this.aa8(w,e,f)<v)return!1
return!0},
aa8(d,e,f){var x=this.a.c,w=2*d,v=e-x[w],u=f-x[w+1]
return v*v+u*u}}
B.a_f.prototype={
gkz(){var x=this.a
x=x==null?null:x.r
if(x==null)x=0
return x+(this.b?1073741824:0)},
sEi(d){var x,w=this
if(w.b)return
w.b=!0
x=w.a
if(x!=null)x.VK()
w.xb()
w.ag()},
nj(){var x=this,w=x.a
if(w==null||x.b)return
w.b1z()
x.xb()
x.ag()},
avd(d){var x=this.a
if(x==null||this.b)return
if(x.Zn(d))this.ag()},
bbl(d){var x,w=this,v=w.a,u=w.c
if(v==null||w.b||u==null||d==null)return
if(d===w.d)return
w.d=d
x=!w.e
if(x){w.e=!0
if(v.gacv()!==u&&!v.CQ(u)){w.c=null
return}}if(v.b51(d)?!0:x)w.ag()},
bbn(){var x=this,w=x.a,v=x.c,u=x.e
x.xb()
if(w==null||x.b)return
if(!u){if(v!=null)x.avd(v)
return}if(w.f!=null){w.VK()
x.ag()}},
xb(){this.d=this.c=null
this.e=!1}}
B.kj.prototype={}
B.Kh.prototype={
gO(){return D.b1}}
B.Kk.prototype={
gO(){return D.b1}}
B.ty.prototype={
gO(){return[this.a,this.b,this.c]}}
B.nU.prototype={
cT(){return this.aze()},
aze(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gaX().c&4)===0)s.V(C.Xl)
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
return A.c(s.y.M9(s.z),$async$cT)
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
case 11:if((s.gaX().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.M_(n.c,new B.atI(o))
s.a3O(p<0?0:D.e.T(p+1,n.c.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iH(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.ty))return
this.a3O(D.e.T(w.a+1,x.c.length))},
nj(){return this.as.nj()},
a3O(d){var x,w=this.Q.c[d]
this.V(new B.ty(d,w,!1))
x=this.as
x.a=B.bDW(w)
x.b=!1
x.xb()
x.ag()},
aHw(){var x,w,v=this,u=v.c,t=!0
if(u instanceof B.ty)if(!u.c){t=v.as.a
if(t==null)t=null
else{x=t.e
w=t.a.b
t=x===w*w&&t.gjm()===t.d.length}t=t!==!0}if(t)return
t=u.a
x=u.b
v.V(new B.ty(t,x,!0))
v.GF(x.a)
v.as.sEi(!0)},
GF(d){return this.aVC(d)},
aVC(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$GF=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.zM(t.z,d),$async$GF)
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
return A.l($async$GF,w)},
a9(){var x=this.as
x.S(this.ga3N())
x.ak$=$.au()
x.X$=0
return this.ly()}}
B.Kl.prototype={
gkz(){var x=this.a
x=x==null?null:x.f
if(x==null)x=0
return x+(this.b?1073741824:0)},
gai2(){if(!this.b){var x=this.a
x=x==null?null:x.e===0
x=x===!1}else x=!1
return x},
sEi(d){if(this.b)return
this.b=!0
this.ag()},
nh(d){var x=this.a
if(x!=null&&!this.b&&x.nh(d))this.ag()},
q2(){var x=this.a
if(x!=null&&!this.b&&x.q2())this.ag()},
a1(d){var x=this.a
if(x!=null&&!this.b&&x.a1(0))this.ag()}}
B.kk.prototype={}
B.Km.prototype={
gO(){return D.b1}}
B.Kq.prototype={
gO(){return D.b1}}
B.tz.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.nV.prototype={
cT(){return this.azf()},
azf(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gaX().c&4)===0)s.V(C.Xn)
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
return A.c(s.y.pJ(s.z),$async$cT)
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
case 11:if((s.gaX().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.M_(n.d,new B.atL(o))
s.a3Q(p<0?0:D.e.T(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
b5l(){var x,w,v=this,u=v.c
if(!(u instanceof B.tz)||u.d||!v.as.gai2())return
v.as.sEi(!0)
x=u.a
w=u.b
v.V(new B.tz(x,w,u.c,!0))
v.GG(w.a)},
iH(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tz))return
this.a3Q(D.e.T(w.a+1,x.d.length))},
a3Q(d){var x=this.Q,w=x.d[d],v=this.as,u=v.a,t=u==null?null:u.d
if(t==null)t=0
u=A.a([],y.c)
u=new B.atK(w,A.bG(w.b.length,-1,!1,y.S),u)
u.nh(t)
v.a=u
v.b=!1
v.ag()
this.V(new B.tz(d,w,x.c,!1))},
GG(d){return this.aVD(d)},
aVD(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$GG=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$GG)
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
return A.l($async$GG,w)},
a9(){var x=this.as
x.ak$=$.au()
x.X$=0
return this.ly()}}
B.Qz.prototype={
gaoX(){var x=this.a
x=x==null?null:x.b===(x.a.c.length/2|0)
return x===!0},
gkz(){var x,w=this.c,v=this.a
v=v==null?null:v.b
if(v==null)v=0
x=this.b?512:0
return w*1024+v+x},
sEi(d){var x=this
if(x.b)return
x.b=!0
x.d=null
x.e.sp(null)
x.ag()},
bbk(d,e){var x,w,v=this,u=v.a
if(u==null||v.b)return
v.d=d
x=u.b
if(x===(u.a.c.length/2|0))x=-1
w=x>=0&&u.aaV(x,d.a,d.b,e)&&u.bA(0,x)
v.aaa(d)
if(w)v.ag()},
bbm(d,e){var x,w=this,v=w.a,u=w.d
if(v==null||w.b||u==null)return
w.d=d
x=v.b7S(u.a,u.b,d.a,d.b,e)
w.aaa(d)
if(x>0)w.ag()},
aaa(d){var x=this.a,w=x.b
w=w>0&&w!==(x.a.c.length/2|0)&&!this.b?d:null
this.e.sp(w)},
m(){var x=this.e
x.ak$=$.au()
x.X$=0
this.eS()}}
B.kT.prototype={}
B.QA.prototype={
gO(){return D.b1}}
B.QC.prototype={
gO(){return D.b1}}
B.vl.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.oZ.prototype={
cT(){return this.azk()},
azk(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b6(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gaX().c&4)===0)s.V(C.YK)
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
return A.c(s.y.pJ(s.z),$async$cT)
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
case 11:if((s.gaX().c&4)!==0){x=1
break}s.Q=n
p=q==null?-1:D.b.M_(n.d,new B.aQf(o))
s.aab(p<0?0:D.e.T(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iH(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.vl))return
this.aab(D.e.T(w.a+1,x.d.length))},
aab(d){var x,w=this.Q,v=w.d[d]
this.V(new B.vl(d,v,w.c,!1))
x=this.as
x.a=new B.aQd(v)
x.b=!1;++x.c
x.d=null
x.e.sp(null)
x.ag()},
aRH(){var x,w,v=this,u=v.c
if(!(u instanceof B.vl)||u.d||!v.as.gaoX())return
x=u.a
w=u.b
v.V(new B.vl(x,w,u.c,!0))
v.IB(w.a)
v.as.sEi(!0)},
IB(d){return this.aVE(d)},
aVE(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$IB=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$IB)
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
return A.l($async$IB,w)},
a9(){var x,w=this.as
w.S(this.ga7G())
x=w.e
x.ak$=$.au()
x.X$=0
w.eS()
return this.ly()}}
B.BJ.prototype={
C(d){var x=this,w=null,v=A.a4(d,D.m,y.J)
v.toString
return A.dM(A.dH(w,w,A.o(v.gUM(),w,w,w,w,w,w,w,w,w)),A.cP(!0,A.hQ(A.a([C.lr,D.a0,new B.Gw(C.a6K,v.gUI(),v.gahj(),x.d,w),D.Z,new B.Gw(C.a6q,v.gUJ(),v.gaho(),x.e,w),D.Z,new B.Gw(C.a72,v.gUK(),v.gahZ(),x.f,w),D.aG,new B.wS(x.c,w)],y.p),C.ma,w,!1),D.O,!0))}}
B.Gw.prototype={
C(d){var x=this,w=null,v=A.cX(x.c,w,w,w),u=A.o(x.d,w,w,w,w,w,w,w,w,w)
return A.dI(A.dL(!1,C.a3w,w,w,!0,w,w,w,!0,w,w,v,w,w,w,w,x.f,!1,w,w,w,w,A.o(x.e,w,w,w,w,w,w,w,w,w),w,u,w,w,w),D.bv,w,w,w,w)}}
B.ZE.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.asp(this,x),y.Z,y.x)}}
B.aiL.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.z(d)
return A.hP(new B.b6k(this,A.ad(d,!1,y.Z),w,x.ok))}}
B.a_j.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.atN(this,x),y.Y,y.P)}}
B.aep.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.z(d)
return A.hP(new B.aWM(this,A.ad(d,!1,y.Y),w,x.ok))}}
B.a9W.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.aQh(this,x),y.Q,y.bh)}}
B.alM.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.z(d)
return A.hP(new B.ba5(this,A.ad(d,!1,y.Q),w,x.ok))}}
B.ZC.prototype={
C(d){var x,w,v=null,u=A.a4(d,D.m,y.J)
u.toString
x=A.z(d).ok
w=y.p
return A.cl(A.a([C.Zo,D.dp,A.cN(A.b1(A.a([A.o(u.gnM(),v,v,v,v,v,x.w,v,v,v),A.o(u.gUL(),v,v,v,v,v,x.z,v,v,v)],w),D.aZ,v,D.q,D.z),1)],w),D.D,D.q,D.z,0)}}
B.wS.prototype={
C(d){var x=null,w=A.a4(d,D.m,y.J)
w.toString
return A.o(w.ahp(D.e.k(this.c),w.gnM()),x,x,x,x,x,A.z(d).ok.Q,D.I,x,x)}}
B.BK.prototype={
C(d){var x,w=null,v=A.a4(d,D.m,y.J)
v.toString
x=y.p
return A.b1(A.a([A.ae(w,w,A.o(v.gai1(),w,w,w,w,w,A.z(d).ok.f,D.I,w,w),!1,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w),D.aA,A.hY(D.ez,A.a([A.ch(A.o(v.gahz(),w,w,w,w,w,w,w,w,w),w,this.c,w),A.lJ(A.o(v.gah8(),w,w,w,w,w,w,w,w,w),w,this.d,w)],x),D.bO,8,12)],x),D.D,w,D.q,D.z)}}
B.ZD.prototype={
C(d){var x=null
return new A.ju(!0,A.eg(x,x,x,new B.ahB(A.z(d).ax.a===D.aw?C.yt:C.ys,x),new A.E(44,44)),x)}}
B.ahB.prototype={
aL(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=e.gdm(),g=h/2
$.X()
x=A.af()
w=d.c
J.b0(w.save())
v=0+h
u=h*0.18
w.clipRRect(A.tc(A.hr(new A.D(0,0,v,v),new A.aV(u,u))),$.ps(),!0)
for(v=this.b,u=v.b,t=v.a,s=0;s<4;++s){r=D.e.aF(s,2)
q=D.e.T(s,2)
x.r=((r+q&1)===0?t:u).gp()
q*=g
r*=g
d.dO(new A.D(q,r,q+g,r+g),x)}w.restore()
p=v.f[2]
u=$.X()
o=A.af()
o.r=p.gp()
o.b=D.aa
o.d=D.ci
o.e=D.dq
o.c=h*0.16
n=new A.bd(u.r,D.F,null,null,A.a([],y.v))
u=g*0.5
n.P(new A.cn(u,u))
t=g*1.5
n.P(new A.az(t,u))
n.P(new A.az(t,t))
d.cP(n,o)
m=A.af()
m.r=v.d.gp()
m.b=D.aa
m.c=0.05
for(u=[new A.n(u,u),new A.n(t,t)],t=u.length,v=v.c,r=g*0.42,q=g*0.36,l=g*0.72,k=0;k<t;++k){j=u[k]
x.r=v.gp()
d.cZ(j,r,x)
x.r=p.gp()
J.b0(w.save())
w.translate(j.a-q,j.b-q)
w.scale(l,l)
i=$.blY()
d.cP(i[5],x)
d.cP(i[5],m)
w.restore()}},
dW(d){return d.b!==this.b}}
B.Kg.prototype={
a2(){return new B.SD()}}
B.SD.prototype={
aD(){var x,w=this
w.aZ()
x=w.a.c
w.e=x.gkz()
x.am(w.gQ0())},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gQ0()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gQ0())
this.aI()},
aHv(){var x=this
if(!$.oS.gnA().a||x.a.c.gkz()===x.e)return
x.Y(new B.aWB(x))},
a37(d,e){var x,w,v,u=this.a.c.a,t=u==null?null:u.a.b
if(t==null||e<=0)return null
x=e/t
w=D.f.eW(d.a/x)
v=D.f.eW(d.b/x)
if(w<0||w>=t||v<0||v>=t)return null
return v*t+w},
C(d){var x,w,v,u,t=null,s=A.a4(d,D.m,y.J)
s.toString
x=d.aB(y.I).w
w=A.z(d).ax.a===D.aw?C.yt:C.ys
v=this.a.c
u=s.gah9()
return A.ae(t,t,A.js(A.hP(new B.aWH(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.Ki.prototype={
a51(d,e){var x,w,v,u,t,s,r,q=this
if(d.j(0,q.z)&&e===q.Q)return
q.z=d
q.Q=e
x=d.gdm()/e
q.ay=x
x=0+x*e
q.ax=new A.D(0,0,x,x)
w=e*e
v=J.a3F(w,y.z)
for(x=q.ay,u=0;u<w;++u){t=D.e.T(u,e)*x
s=D.e.dX(u,e)*x
v[u]=new A.D(t,s,t+x,s+x)}q.as=v
v=J.a3F(w,y.n)
for(x=q.as,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
v[u]=new A.n(s+(t.c-s)/2,r+(t.d-r)/2)}q.at=v},
aL(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.b.a
if(a2==null)return
x=a2.a
w=x.b
a1.a51(a4,w)
v=x.c
u=w*w
for(x=a1.r,t=a2.b,s=a1.c,r=s.b,q=s.a,p=s.r,o=0;o<u;++o){x.r=((D.e.dX(o,w)+D.e.T(o,w)&1)===0?q:r).gp()
a3.dO(a1.as[o],x)
n=t[o]
if(n>=0){x.r=p[v[n].a.a].gp()
a3.dO(a1.as[o],x)}}t=a1.x
t.r=s.e.gp()
t.c=1
a3.dO(a1.ax,t)
r=a1.w
r.c=a1.ay*0.34
for(q=v.length,p=a2.d,m=s.f,l=0;l<q;++l){k=p[l].length
if(k<2)continue
r.r=m[v[l].a.a].gp()
for(j=1;j<k;++j){i=a1.at
h=p[l]
a3.hE(i[h[j-1]],i[h[j]],r)}}g=a2.f
f=a2.gacv()
r=g!=null
e=r&&p[g].length>0?p[g][0]:null
if(r&&f!=null&&a2.c[f]<0){t.r=m[v[g].a.a].gp()
r=a1.ay
t.c=r*0.12
a3.cZ(a1.at[f],r*0.36,t)
x.r=s.d.gp()
a3.cZ(a1.at[f],a1.ay*0.08,x)}for(l=0;l<q;++l){d=v[l]
a0=a2.rw(l)
x=d.b
t=d.a
a1.a8_(a3,x,t,a1.a95(x,e,a0))
x=d.c
a1.a8_(a3,x,t,a1.a95(x,e,a0))}},
a95(d,e,f){if(d===e)return 0.12
return f?0.06:0},
a8_(d,e,f,g){var x,w,v,u,t,s=this,r=s.at[e],q=s.c,p=f.a,o=q.f[p],n=s.r
n.r=q.c.gp()
d.cZ(r,s.ay*0.44,n)
if(g>0){x=s.x
x.r=o.gp()
w=s.ay
x.c=w*g
d.cZ(r,w*0.44,x)}v=s.as[e]
x=s.ay
w=d.c
J.b0(w.save())
u=s.ay
w.translate(v.a+u*0.09,v.b+u*0.08)
d.b3(x*0.82)
n.r=o.gp()
x=s.y
x.r=q.d.gp()
t=$.blY()[p]
d.cP(t,n)
d.cP(t,x)
w.restore()},
gtr(){return this.gaHx()},
aHy(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.a
if(e==null)return D.k_
x=e.a.b
h.a51(d,x)
w=f.b
v=e.f
f=A.a([],y.s)
for(u=x*x,t=h.d,s=v!=null,r=y.a,q=h.e,p=e.b,o=e.c,n=0;n<u;++n){m=h.as[n]
l=B.bRC(t,e,n)
if(s)k=p[n]===v||o[n]===v
else k=!1
j=w?g:new B.atJ(h,n)
i=w?g:new A.zB(t.gahe(),g)
f.push(new B.pQ(new A.ac(n,r),m,new A.oT(g,g,g,g,g,k,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g,g,g,g,g,i,q,g,g,g,j,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,D.n,g,g,g,g)))}return f},
dW(d){return d.b!==this.b||d.c!==this.c},
wc(d){var x=this
return d.f!==x.f||d.b!==x.b||d.d!==x.d||d.e!==x.e}}
B.a_h.prototype={}
B.atP.prototype={
b91(d,e,f){this.H6(d)
return this.e.cc(e*6+f.a,new B.atQ(this,f,e))},
H6(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===n.a)return
n.a=d
n.e.a1(0)
x=A.a([],y.D)
for(w=d.b,v=w.length,u=0;u<v;++u)x.push(B.bDX(w[u]))
n.b=A.aX(x,y.i)
x=A.a([],y.A)
for(u=0;u<v;++u){t=w[u]
s=t.b
r=s.length===3
q=r?s[0]-s[2]:t.HX(0)
p=r?s[1]-s[2]:t.HX(1)
o=r?s[0]+s[2]:t.HQ(0)
x.push(new A.D(q,p,o,r?s[1]+s[2]:t.HQ(1)))}n.c=A.aX(x,y.z)
n.d=B.bRL(d)}}
B.Kn.prototype={
aL(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b.a
if(e==null||a0.gah(0))return
x=e.a
w=a0.gdm()/f.d
v=f.c
v.H6(x)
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
d.cP(k,o)}else{i=n[j]
h=C.jW[j]
o.r=i.a.gp()
p.r=i.b.gp()
p.b=B.bog(h)?D.aa:D.aO
p.c=1.4
d.cP(k,o)
J.b0(r.save())
g=k.e
if(g==null)g=k.e=new A.tu(k.glB().a.snapshot())
r.clipPath(g.a,$.ps(),!0)
d.cP(v.b91(x,l,h),p)
r.restore()}d.cP(k,t)}r.restore()},
gtr(){return this.gaHz()},
aHA(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.a
if(a2==null||a3.gah(0))return D.k_
x=a2.a
w=a3.gdm()/d.d
v=d.c
v.H6(x)
u=v.c
v.H6(x)
t=v.d
s=a1.b
a1=d.f
v=a2.d
r=a1.ahL(a1.Ke(B.apg(a1,C.jX[v]),B.bkV(a1,C.jW[v])))
v=A.a([],y.s)
for(q=x.b,p=q.length,o=d.r,n=y.a,m=a2.b,l=0;l<p;++l){k=u[l]
j=t[l]
i=B.bRE(a1,q[l].a)
h=m[l]
g=h===-1?a1.gahJ():a1.Ke(B.apg(a1,C.jX[h]),B.bkV(a1,C.jW[h]))
j=j===0?a1.ahK(i,g):a1.ahI(i,j,g)
f=s?a0:new B.atO(d,l)
e=s?a0:new A.zB(r,a0)
v.push(new B.pQ(new A.ac(l,n),new A.D(k.a*w,k.b*w,k.c*w,k.d*w),new A.oT(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,e,o,a0,a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.n,a0,a0,a0,a0)))}return v},
dW(d){return d.b!==this.b||d.e!==this.e||d.d!==this.d},
wc(d){var x=this
return d.w!==x.w||d.b!==x.b||d.f!==x.f||d.r!==x.r}}
B.pL.prototype={
F(){return"ColouringPattern."+this.b}}
B.iL.prototype={}
B.a_k.prototype={}
B.Ko.prototype={
a2(){return new B.SE(new B.atP(C.aij,D.k1,D.bj,A.B(y.S,y.i)))}}
B.SE.prototype={
aD(){var x,w=this
w.aZ()
x=w.a.c
w.e=x.gkz()
x.am(w.gQ2())},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gQ2()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gQ2())
this.aI()},
aHB(){var x=this
if(!$.oS.gnA().a||x.a.c.gkz()===x.e)return
x.Y(new B.aWI(x))},
C(d){var x,w,v,u,t=null,s=A.a4(d,D.m,y.J)
s.toString
x=d.aB(y.I).w
w=A.z(d).ax.a===D.aw?C.yu:C.yv
v=this.a.c
u=s.gahH()
return A.ae(t,t,A.js(A.hP(new B.aWK(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.a_l.prototype={
C(d){var x,w=null,v=A.a4(d,D.m,y.J)
v.toString
x=A.z(d).ax.a===D.aw?C.yu:C.yv
return A.ae(w,w,new A.mT(new B.atT(this,v,x),w,this.c,w),!0,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,v.gahA(),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w)}}
B.alV.prototype={
aL(d,e){var x,w,v,u,t,s=this,r=e.gdm()/40,q=s.e,p=q?18:15,o=new A.bd($.X().r,D.F,null,null,A.a([],y.v))
o.P(new A.eF(A.e6(C.uw,p)))
x=d.c
J.b0(x.save())
d.b3(r)
w=A.af()
v=s.b
w.r=v.a.gp()
d.cP(o,w)
J.b0(x.save())
d.Kn(o)
w=s.c
u=B.bof(w,A.e6(C.uw,p))
t=A.af()
t.r=v.b.gp()
t.b=B.bog(w)?D.aa:D.aO
t.c=1.4
d.cP(u,t)
x.restore()
v=A.af()
u=s.d
v.r=u.gp()
v.b=D.aa
v.c=(q?3.5:1.2)/r
d.cP(o,v)
if(q){q=A.af()
q.r=u.gp()
q.b=D.aa
q.c=1.2/r
d.cZ(C.uw,p+2.4,q)}x.restore()},
dW(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.j(0,x.d)||d.e!==x.e}}
B.a9X.prototype={}
B.aQg.prototype={}
B.aQe.prototype={
aac(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(d===m.a)return
m.a=d
x=y.v
w=new A.bd($.X().r,D.F,l,l,A.a([],x))
v=y.g
u=A.a([],v)
for(t=d.c,s=t.length/2|0,r=0;r<s;++r){q=2*r
u.push(new A.n(t[q],t[q+1]))}t=y.n
u=A.a1(u,t)
w.P(new A.Ba(u,!0))
m.b=w
w=$.X().r
m.c=new A.bd(w,D.F,l,l,A.a([],x))
m.d=new A.bd(w,D.F,l,l,A.a([],x))
m.e=new A.bd(w,D.F,l,l,A.a([],x))
for(x=d.e,w=x.length,p=0;p<w;++p){o=x[p]
u=J.aI(o)
if(u.gD(o)===3){n=A.e6(new A.n(u.h(o,0),u.h(o,1)),u.h(o,2))
u=u.h(o,2)<=6?m.d:m.e
s=new A.eF(n)
u.r.push(s)
q=u.f
if(q!=null)s.c2(q)
u.dZ()}else{s=m.c
q=A.a([],v)
for(r=0;r<u.gD(o);r+=2)q.push(new A.n(u.h(o,r),u.h(o,r+1)))
u=A.a1(q,t)
u=new A.Ba(u,!1)
s.r.push(u)
q=s.f
if(q!=null)u.c2(q)
s.dZ()}}m.PS()},
b9r(d,e,f,g,h){var x,w,v,u,t=this,s=null
t.aac(d)
if(!J.e(t.r,new A.AD([e,f,h,g]))){t.PS()
t.r=new A.AD([e,f,h,g])
for(x=d.c.length/2|0,w=t.f,v=0;v<x;){++v
u=new A.vq(new A.fn(""+v,s,s,D.bc,s,s,s,s,s,s,new A.J(!0,f,s,h,g,s,e,D.mE,s,s,s,s,1,s,s,s,s,s,s,s,s,s,s,s,s,s)),D.b3,D.j,new A.iD(1),s,s,s,s,D.aX,s,D.ce)
u.vl()
w.push(u)}}return t.f},
PS(){var x,w,v
for(x=this.f,w=x.length,v=0;v<x.length;x.length===w||(0,A.C)(x),++v)x[v].m()
D.b.a1(x)
this.r=null}}
B.QB.prototype={
aL(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.d.a
if(a0==null||a2.gah(0))return
x=a0.a
w=B.btj(a2.gdm(),d.f,d.w)
v=w.a
u=v/8
t=d.Q
t.b=D.aO
s=d.r
t.r=s.b.gp()
v=0+v
a1.dO(new A.D(0,0,v,v),t)
t.r=s.c.gp()
for(r=0;r<64;++r){v=D.e.aF(r,8)
q=D.e.T(r,8)
if((v+q&1)===1){q*=u
v*=u
a1.dO(new A.D(q,v,q+u,v+u),t)}}v=d.e
v.aac(x)
q=a0.b
p=x.c
o=p.length/2|0
if(q===o){q=a1.c
J.b0(q.save())
p=w.b
a1.b3(p)
t.b=D.aO
t.r=s.f.gp()
a1.cP(v.b,t)
o=v.d
t.r=s.d.gp()
a1.cP(o,t)
t.b=D.aa
t.e=D.dq
t.d=D.ci
o=w.d
t.c=o*0.8/p
a1.cP(v.c,t)
a1.cP(v.e,t)
v=v.b
t.c=o*1.2/p
a1.cP(v,t)
q.restore()
return}n=s.d
t.r=n.gp()
t.b=D.aa
m=w.d
t.c=m
t.d=D.ci
t.e=D.dq
if(q>1){l=new A.bd($.X().r,D.F,null,null,A.a([],y.v))
k=A.a([],y.g)
for(j=w.b,r=0;r<q;++r){i=2*r
k.push(new A.n(p[i]*j,p[i+1]*j))}k=A.a1(k,y.n)
l.P(new A.Ba(k,!1))
a1.cP(l,t)}h=v.b9r(x,w.e,n,d.c,d.b)
for(v=w.c,m*=0.7,l=x.d,k=w.b,s=s.a,r=0;r<o;++r){j=2*r
i=j+1
g=new A.n(p[j]*k,p[i]*k)
t.b=D.aO
t.r=(r<q?n:s).gp()
a1.cZ(g,v,t)
t.b=D.aa
t.c=Math.max(1.5,m)
t.r=n.gp()
a1.cZ(g,v,t)
f=h[r]
j=l[j]*k
i=l[i]*k
t.b=D.aO
t.r=s.bf(0.85).gp()
a1.cZ(new A.n(j,i),f.b.c/2+3,t)
e=f.b
f.aL(a1,new A.n(j-e.c/2,i-e.a.c.gca()/2))}},
gtr(){return this.gaIP()},
aIQ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=h.a
if(g==null||d.gah(0)||g.b===(g.a.c.length/2|0))return D.k_
x=g.a
w=d.gdm()/j.f
v=x.c
u=v.length/2|0
t=A.a([],y.s)
for(s=j.y,r=j.x,q=y.a,p=0;p<u;++p){o=2*p
o=A.e6(new A.n(v[o]*w,v[o+1]*w),28)
n=g.b
if(p<n)n=r.ahs(p+1,u)
else{if(n===u)n=-1
m=p+1
n=p===n?r.aht(m,u):r.ahr(m,u)}m=g.b
l=m===u
k=p===(l?-1:m)&&!h.b?new B.aQi(j,p):i
m=p===(l?-1:m)?new A.zB(r.gahu(),i):i
t.push(new B.pQ(new A.ac(p,q),o,new A.oT(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,n,i,i,i,i,i,i,i,i,i,i,i,m,s,new A.uy(p,i),i,i,k,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,D.n,i,i,i,i)))}return t},
dW(d){var x=this
return d.d!==x.d||d.r!==x.r||!d.w.j(0,x.w)||d.f!==x.f||d.b!=x.b},
wc(d){var x=this
return d.z!==x.z||d.d!==x.d||d.x!==x.x||d.y!==x.y}}
B.a9V.prototype={
aL(d,e){var x,w,v,u,t,s=this,r=s.b,q=r.a
if(q==null||e.gah(0)||q.b===(q.a.c.length/2|0)||r.b)return
x=B.btj(e.gdm(),s.d,D.at)
w=r.e.a
if(w!=null&&q.b>0){r=s.f
r.r=s.e.d.bf(0.45).gp()
r.c=x.d*0.75
v=x.b
d.hE(B.bxy(q.a,q.b-1,v),w.ao(0,v),r)}r=s.c.x
r===$&&A.b()
v=s.f
v.r=s.e.e.bf(0.9-0.4*r).gp()
v.c=Math.max(2,x.d*0.9)
u=q.a
t=q.b
if(t===(u.c.length/2|0))t=-1
d.cZ(B.bxy(u,t,x.b),x.c+4+5*r,v)},
dW(d){var x=this
return d.b!==x.b||d.c!==x.c||d.e!==x.e||d.d!==x.d}}
B.QD.prototype={
a2(){var x=null,w=$.X().r,v=y.v
return new B.Wn(new B.aQe(new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),A.a([],y.B)),x,x)}}
B.Wn.prototype={
gx4(){var x,w=this,v=w.e
if(v===$){x=A.bL(null,C.a2V,null,0.5,w)
w.e!==$&&A.ao()
w.e=x
v=x}return v},
aD(){var x,w=this
w.aZ()
x=w.a.c
w.r=x.gkz()
x.am(w.gSq())},
c9(){var x,w=this
w.e5()
x=w.c
x.toString
w.w=!A.bO(x,D.UB,y.E).w.ax
w.TQ()},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gSq()
x.S(w)
v.a.c.am(w)
v.r=v.a.c.gkz()
v.TQ()}},
m(){var x=this
x.a.c.S(x.gSq())
x.gx4().m()
x.d.PS()
x.aDU()},
TQ(){var x,w,v=this
if(v.w){x=v.a.c
w=!x.b&&!x.gaoX()&&v.a.c.a!=null}else w=!1
if(w){x=v.gx4().r
x=!(x!=null&&x.a!=null)}else x=!1
if(x)v.gx4().auK(!0)
else{if(!w){x=v.gx4().r
x=x!=null&&x.a!=null}else x=!1
if(x){x=v.gx4()
x.df()
x.sp(0.5)}}},
aRJ(){var x=this
x.TQ()
if(!$.oS.gnA().a||x.a.c.gkz()===x.r)return
x.Y(new B.ba6(x))},
C(d){var x,w,v,u,t,s=null,r=A.a4(d,D.m,y.J)
r.toString
x=d.aB(y.I).w
w=A.bE(d,D.b5)
v=w==null?s:w.gd2()
if(v==null)v=D.at
u=A.z(d).ax.a===D.aw?C.aIB:C.aIA
t=this.a.c
w=r.gahX()
return A.ae(s,s,A.js(A.hP(new B.bac(this,t,u,v,r,x)),D.j),!0,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.n,s)},
a8K(d){var x
if(d===this.f){this.f=null
x=this.a.c
x.d=null
x.e.sp(null)}}}
B.XS.prototype={
m(){var x=this,w=x.cz$
if(w!=null)w.S(x.giw())
x.cz$=null
x.aI()},
cr(){this.dw()
this.dj()
this.ix()}}
B.mA.prototype={
kT(d){this.Ac(d)
this.W(D.df)
this.lv(d.gco())},
ya(d){},
jG(d){}}
B.pQ.prototype={}
var z=a.updateTypes(["~()","M<pQ>(E)","~(mA)","BJ(r)","dd<nU>(r)","nU(r)","dd<nV>(r)","nV(r)","dd<oZ>(r)","oZ(r)","w(kN)","w(eK)","w(j6)","w(x7)","w(x8)","w(zN)","lV(r,kj)","lV(r,kk)","lV(r,kT)","~(bR)","mA({allowedButtonsFilter:w(t),supportedDevices:bb<lO>?})"])
B.bg_.prototype={
$0(){var x,w=this.a
if(!w.bn().gmY())return
x=this.b
x.bbr(new B.bg0(w))
x.es()},
$S:0}
B.bg0.prototype={
$1(d){return d===this.a.bn()},
$S:162}
B.bg2.prototype={
$1(d){if(this.a.bn().gjl())this.b.dE(A.dy(d,null,y.H))},
$S:882}
B.bg1.prototype={
$1(d){var x=this,w=x.a,v=x.b,u=x.e,t=x.f
return new B.BJ(w,new B.bfX(v,x.c,x.d,u,w,t),new B.bfY(v,x.r,x.w,u,w,t),new B.bfZ(v,x.x,x.y,u,w,t),null)},
$S:z+3}
B.bfX.prototype={
$0(){var x=this
return x.a.$1(new B.bfW(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bfW.prototype={
$1(d){var x=this
return A.he(new B.ZE(x.d,x.e,null),new B.bfT(x.a,x.b,x.c),null,y.Z)},
$S:z+4}
B.bfT.prototype={
$1(d){var x=new B.a_f($.au()),w=new B.nU(this.a,this.b,this.c,x,$.e2,C.Xk)
x.am(w.ga3N())
w.cT()
return w},
$S:z+5}
B.bfY.prototype={
$0(){var x=this
return x.a.$1(new B.bfV(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bfV.prototype={
$1(d){var x=this
return A.he(new B.a_j(x.d,x.e,null),new B.bfS(x.a,x.b,x.c),null,y.Y)},
$S:z+6}
B.bfS.prototype={
$1(d){var x=new B.nV(this.a,this.b,this.c,new B.Kl($.au()),$.e2,C.Xm)
x.cT()
return x},
$S:z+7}
B.bfZ.prototype={
$0(){var x=this
return x.a.$1(new B.bfU(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bfU.prototype={
$1(d){var x=this
return A.he(new B.a9W(x.d,x.e,null),new B.bfR(x.a,x.b,x.c),null,y.Q)},
$S:z+8}
B.bfR.prototype={
$1(d){var x,w=$.au()
w=new B.Qz(new A.cm(null,w),w)
x=new B.oZ(this.a,this.b,this.c,w,$.e2,C.YJ)
w.am(x.ga7G())
x.cT()
return x},
$S:z+9}
B.bdE.prototype={
$1(d){return d.b===this.a},
$S:z+10}
B.bdG.prototype={
$1(d){return d.b===this.a},
$S:z+11}
B.bdF.prototype={
$1(d){return d.b===this.a.h(0,"figure")},
$S:z+12}
B.atI.prototype={
$1(d){return d.a===this.a.a},
$S:z+13}
B.atL.prototype={
$1(d){return d.a===this.a.a},
$S:z+14}
B.aQf.prototype={
$1(d){return d.a===this.a.a},
$S:z+15}
B.asp.prototype={
$2(d,e){var x,w=null,v=e instanceof B.ty,u=v&&!e.c,t=this.b,s=A.o(t.gUI(),w,w,w,w,w,w,w,w,w),r=A.a([],y.p)
if(u){x=t.gai_()
r.push(A.hm(w,w,w,C.a7m,w,w,A.ad(d,!1,y.Z).gazl(),w,w,w,x,w))}s=A.dH(r,w,s)
A:{if(e instanceof B.Kh){v=D.bD
break A}if(e instanceof B.Kk){v=A.c3(new A.aj(D.ec,A.o(t.gKf(),w,w,w,w,w,w,D.I,w,w),w),w,w)
break A}if(v){v=this.a
v=new B.aiL(e,v.c,v.d,w)
break A}v=w}return A.dM(s,A.cP(!0,v,D.O,!0))},
$S:z+16}
B.b6k.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.a([C.lr,D.a0,A.c3(A.j4(new B.Kg(v.as,C.aPg),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],y.p),t=x.a
if(t.c.c)u.push(new B.BK(v.ghu(),t.e,w))
else u.push(A.o(x.c.gahy(),w,w,w,w,w,x.d.z,D.I,w,w))
u.push(D.aG)
u.push(new B.wS(t.d,w))
return A.jP(A.b1(u,D.a8,w,D.q,D.z),C.ma)},
$S:127}
B.atN.prototype={
$2(d,e){var x=null,w=e instanceof B.tz,v=w&&!e.d,u=A.ad(d,!1,y.Y).as,t=this.b,s=A.o(t.gUJ(),x,x,x,x,x,x,x,x,x),r=A.a([],y.p)
if(v)r.push(new A.mT(new B.atM(t,u),x,u,x))
s=A.dH(r,x,s)
A:{if(e instanceof B.Km){w=D.bD
break A}if(e instanceof B.Kq){w=A.c3(new A.aj(D.ec,A.o(t.gKf(),x,x,x,x,x,x,D.I,x,x),x),x,x)
break A}if(w){w=this.a
w=new B.aep(e,w.c,w.d,x)
break A}w=x}return A.dM(s,A.cP(!0,w,D.O,!0))},
$S:z+17}
B.atM.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.gai0(),t=this.b
if(!t.b){x=t.a
x=x==null?w:x.c.length!==0
x=x===!0}else x=!1
u=A.hm(w,w,w,D.Bn,w,w,x?t.gvU():w,w,w,w,u,w)
v=v.gahf()
if(!t.b){x=t.a
x=x==null?w:x.e===0
x=x===!1}else x=!1
return A.cl(A.a([u,A.hm(w,w,w,C.a7y,w,w,x?t.gaih(t):w,w,w,w,v,w)],y.p),D.D,D.q,D.am,0)},
$S:884}
B.aWM.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=v.as,t=x.a,s=t.c,r=y.p,q=A.a([C.lr,D.a0,A.c3(A.j4(new B.Ko(u,s.c,C.aQ_),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],r)
if(s.d)q.push(new B.BK(v.ghu(),t.e,w))
else{s=x.c
D.b.M(q,A.a([new B.a_l(u,w),D.aA,A.c3(new A.mT(new B.aWL(v,s),w,u,w),w,w),D.aA,A.o(s.gahn(),w,w,w,w,w,x.d.z,D.I,w,w)],r))}q.push(D.aG)
q.push(new B.wS(t.d,w))
return A.jP(A.b1(q,D.a8,w,D.q,D.z),C.ma)},
$S:127}
B.aWL.prototype={
$2(d,e){var x=null,w=this.a
w=w.as.gai2()?w.gb5k():x
return A.ch(A.o(this.b.gahq(),x,x,x,x,x,x,x,x,x),x,w,x)},
$S:885}
B.aQh.prototype={
$2(d,e){var x=null,w=this.b,v=A.dH(x,x,A.o(w.gUK(),x,x,x,x,x,x,x,x,x))
A:{if(e instanceof B.QA){w=D.bD
break A}if(e instanceof B.QC){w=A.c3(new A.aj(D.ec,A.o(w.gKf(),x,x,x,x,x,x,D.I,x,x),x),x,x)
break A}if(e instanceof B.vl){w=this.a
w=new B.alM(e,w.c,w.d,x)
break A}w=x}return A.dM(v,A.cP(!0,w,D.O,!0))},
$S:z+18}
B.ba5.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.c,s=y.p,r=A.a([C.lr,D.a0,A.c3(A.j4(new B.QD(v.as,t.c,C.aQ0),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],s),q=x.c,p=x.d
if(t.d){t=A.o(q.ahY(B.bRD(q,t.b.b)),w,w,w,w,w,p.w,D.I,w,w)
D.b.M(r,A.a([t,D.Z,new B.BK(v.ghu(),u.e,w)],s))}else r.push(A.o(q.gahW(),w,w,w,w,w,p.z,D.I,w,w))
r.push(D.aG)
r.push(new B.wS(u.d,w))
return A.jP(A.b1(r,D.a8,w,D.q,D.z),C.ma)},
$S:127}
B.be4.prototype={
$1(d){return d+1},
$S:58}
B.be5.prototype={
$0(){return 1},
$S:54}
B.be6.prototype={
$1(d){return d+1},
$S:58}
B.be7.prototype={
$0(){return 1},
$S:54}
B.aWB.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aWH.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),q=A.T([C.U4,new A.cS(B.bwM(),new B.aWC(),y._)],y.w,y.U),p=t.a,o=t.b,n=p.e
$.X()
x=A.af()
x.b=D.aO
w=A.af()
w.b=D.aa
w.d=D.ci
w.e=D.dq
v=A.af()
v.b=D.aa
u=A.af()
u.b=D.aa
u.e=D.dq
u.c=0.035
return new A.is(A.uf(D.cA,new A.eN(A.eg(s,s,s,new B.Ki(o,t.c,t.d,t.e,n,x,w,v,u,D.a_,D.k1,C.aik,D.aq,o),new A.E(r,r)),s),new B.aWD(p,o),new B.aWE(p,o,r),new B.aWF(p,o,r),s,s,new B.aWG(p,o)),q,s,!1,s)},
$S:284}
B.aWC.prototype={
$1(d){},
$S:z+2}
B.aWE.prototype={
$1(d){var x,w=this.a
if(w.d!=null)return
w.d=d.gco()
x=this.b
w=w.a37(d.gel(),this.c)
x.xb()
x.d=x.c=w},
$S:64}
B.aWF.prototype={
$1(d){var x=this.a
if(d.gco()===x.d)this.b.bbl(x.a37(d.gel(),this.c))},
$S:188}
B.aWG.prototype={
$1(d){var x=this.a
if(d.gco()===x.d){x.d=null
this.b.bbn()}},
$S:111}
B.aWD.prototype={
$1(d){var x,w,v=this.a
if(d.gco()===v.d){v.d=null
v=this.b
x=v.e
v.xb()
w=v.a
if(x&&w!=null&&w.f!=null){w.VK()
v.ag()}}},
$S:167}
B.atJ.prototype={
$0(){return this.a.b.avd(this.b)},
$S:0}
B.atQ.prototype={
$0(){return B.bof(this.b,this.a.c[this.c])},
$S:889}
B.atO.prototype={
$0(){var x=this.a.b,w=x.a
if(w!=null&&!x.b&&w.al8(this.b))x.ag()
return null},
$S:0}
B.aWI.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aWK.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),r=u.a,q=u.b,p=r.a.d,o=r.e
$.X()
x=A.af()
x.b=D.aO
w=A.af()
w.d=D.To
w.f=!0
v=A.af()
v.b=D.aa
v.e=D.dq
return A.lu(D.b7,new A.eN(A.eg(t,t,t,new B.Kn(q,r.d,p,u.c,u.d,u.e,o,x,w,v,q),new A.E(s,s)),t),D.b_,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.aWJ(r,s,q),t,t,t,t,t,t)},
$S:890}
B.aWJ.prototype={
$1(d){var x,w,v,u,t,s=this.b
if(s<=0)return
x=this.a.a.d/s
s=this.c
w=d.b
v=s.a
u=!1
if(v!=null)if(!s.b){t=v.a.bcg(w.a*x,w.b*x)
w=t>=0&&v.al8(t)}else w=u
else w=u
if(w)s.ag()},
$S:46}
B.atT.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.c.a,l=m==null?o:m.d
if(l==null)l=0
m=A.a([],y.p)
for(x=y.W,w=this.b,v=this.c,u=v.c,v=v.b,t=0;t<6;++t){s=t===l
r=w.Ke(B.apg(w,C.jX[t]),B.bkV(w,C.jW[t]))
q=u[t]
p=C.jW[t]
m.push(new A.iu(new A.oT(o,o,o,o,o,s,!0,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.atR(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,D.n,o,o,o,o),!1,!1,o,!0,!1,new A.Db(new A.cB(52,52,new A.xf(new B.alV(q,p,v,s,o),o,D.a_,o,o),o),new B.atS(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!1,D.j_,28,o,o,o,o,o,o,o,o,!0,!1,o,!1,o,!0,o,o,o),new A.ac("calm_corner.swatch."+t,x)))}return A.hY(D.ez,m,D.bO,4,4)},
$S:891}
B.atR.prototype={
$0(){return this.a.c.nh(this.b)},
$S:0}
B.atS.prototype={
$0(){return this.a.c.nh(this.b)},
$S:0}
B.aQi.prototype={
$0(){var x=this.a.d,w=x.a
if(w!=null&&!x.b&&w.bA(0,this.b))x.ag()
return null},
$S:0}
B.ba6.prototype={
$0(){var x=this.a
return x.r=x.a.c.gkz()},
$S:0}
B.bac.prototype={
$2(d,e){var x,w=this,v=null,u=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),t=u>0?w.a.a.d/u:0,s=28*t,r=new B.bad(t),q=A.T([C.U4,new A.cS(B.bwM(),new B.ba7(),y._)],y.w,y.U),p=w.a,o=w.b,n=p.a.d,m=w.c,l=p.r,k=y.X,j=d.aB(k)
if(j==null)j=D.m5
k=d.aB(k)
k=(k==null?D.m5:k).w.ghY()
$.X()
x=A.af()
x.f=!0
x=A.eg(v,v,v,new B.QB(j.w.d,k,o,p.d,n,m,w.d,w.e,w.f,l,x,o),new A.E(u,u))
l=p.gx4()
n=p.a.d
k=A.af()
k.b=D.aa
k.d=D.ci
k.f=!0
return new A.is(A.uf(D.cA,A.hT(D.bZ,A.a([new A.eN(x,v),new A.eN(A.eg(v,v,v,new B.a9V(o,l,n,m,k,new A.rS(A.a([o,o.e,l],y.M))),new A.E(u,u)),v)],y.p),D.a4,D.ca,v),new B.ba8(p),new B.ba9(p,u,o,r,s),new B.baa(p,o,r,s),v,v,new B.bab(p)),q,v,!1,v)},
$S:284}
B.bad.prototype={
$1(d){return d.ao(0,this.a)},
$S:85}
B.ba7.prototype={
$1(d){},
$S:z+2}
B.ba9.prototype={
$1(d){var x=this,w=x.a
if(w.f!=null||x.b<=0)return
w.f=d.gco()
x.c.bbk(x.d.$1(d.gel()),x.e)},
$S:64}
B.baa.prototype={
$1(d){var x=this
if(d.gco()===x.a.f)x.b.bbm(x.c.$1(d.gel()),x.d)},
$S:188}
B.bab.prototype={
$1(d){return this.a.a8K(d.gco())},
$S:111}
B.ba8.prototype={
$1(d){return this.a.a8K(d.gco())},
$S:167};(function aliases(){var x=B.XS.prototype
x.aDU=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_0i,v=a._instance_1u,u=a.installStaticTearOff
var t
x(t=B.nU.prototype,"ghu","iH",0)
x(t,"gazl","nj",0)
x(t,"ga3N","aHw",0)
x(t=B.Kl.prototype,"gvU","q2",0)
w(t,"gaih","a1",0)
x(t=B.nV.prototype,"gb5k","b5l",0)
x(t,"ghu","iH",0)
x(B.Qz.prototype,"gex","m",0)
x(t=B.oZ.prototype,"ghu","iH",0)
x(t,"ga7G","aRH",0)
x(B.SD.prototype,"gQ0","aHv",0)
v(B.Ki.prototype,"gaHx","aHy",1)
v(B.Kn.prototype,"gaHz","aHA",1)
x(B.SE.prototype,"gQ2","aHB",0)
v(B.QB.prototype,"gaIP","aIQ",1)
x(B.Wn.prototype,"gSq","aRJ",0)
u(B,"bwM",0,function(){return{allowedButtonsFilter:A.B2(),supportedDevices:null}},["$2$allowedButtonsFilter$supportedDevices","$0"],["boW",function(){return B.boW(A.B2(),null)}],20,0)
v(B.mA.prototype,"grq","jG",19)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.tv,[B.bg_,B.bfX,B.bfY,B.bfZ,B.be5,B.be7,B.aWB,B.atJ,B.atQ,B.atO,B.aWI,B.atR,B.atS,B.aQi,B.ba6])
w(A.lf,[B.bg0,B.bg2,B.bg1,B.bfW,B.bfT,B.bfV,B.bfS,B.bfU,B.bfR,B.bdE,B.bdG,B.bdF,B.atI,B.atL,B.aQf,B.be4,B.be6,B.aWC,B.aWE,B.aWF,B.aWG,B.aWD,B.aWJ,B.bad,B.ba7,B.ba9,B.baa,B.bab,B.ba8])
w(A.N,[B.asd,B.ase,B.asf,B.aOy,B.aOC,B.aP2,B.atH,B.atK,B.aQd,B.a_h,B.atP,B.iL,B.a_k,B.a9X,B.aQg,B.aQe,B.pQ])
w(A.Aj,[B.kN,B.eK,B.j6,B.pL])
w(A.q0,[B.Kj,B.x7,B.a_g,B.Kp,B.x8,B.a_i,B.zN,B.a9Y,B.kj,B.kk,B.kT])
w(A.i9,[B.a_f,B.Kl,B.Qz])
w(B.kj,[B.Kh,B.Kk,B.ty])
w(A.tC,[B.nU,B.nV,B.oZ])
w(B.kk,[B.Km,B.Kq,B.tz])
w(B.kT,[B.QA,B.QC,B.vl])
w(A.Y,[B.BJ,B.Gw,B.ZE,B.aiL,B.a_j,B.aep,B.a9W,B.alM,B.ZC,B.wS,B.BK,B.ZD,B.a_l])
w(A.tw,[B.asp,B.b6k,B.atN,B.atM,B.aWM,B.aWL,B.aQh,B.ba5,B.aWH,B.aWK,B.atT,B.bac])
w(A.Cl,[B.ahB,B.Ki,B.Kn,B.alV,B.QB,B.a9V])
w(A.V,[B.Kg,B.Ko,B.QD])
w(A.a_,[B.SD,B.SE,B.XS])
v(B.Wn,B.XS)
v(B.mA,A.E_)
x(B.XS,A.h6)})()
A.anf(b.typeUniverse,JSON.parse('{"a_f":{"al":[]},"nU":{"bt":["kj"],"ds":["kj"],"cZ":["kj"],"bt.0":"kj"},"Kh":{"kj":[]},"Kk":{"kj":[]},"ty":{"kj":[]},"Kl":{"al":[]},"nV":{"bt":["kk"],"ds":["kk"],"cZ":["kk"],"bt.0":"kk"},"Km":{"kk":[]},"Kq":{"kk":[]},"tz":{"kk":[]},"Qz":{"al":[]},"oZ":{"bt":["kT"],"ds":["kT"],"cZ":["kT"],"bt.0":"kT"},"QA":{"kT":[]},"QC":{"kT":[]},"vl":{"kT":[]},"BJ":{"Y":[],"f":[]},"Gw":{"Y":[],"f":[]},"ZE":{"Y":[],"f":[]},"aiL":{"Y":[],"f":[]},"a_j":{"Y":[],"f":[]},"aep":{"Y":[],"f":[]},"a9W":{"Y":[],"f":[]},"alM":{"Y":[],"f":[]},"ZC":{"Y":[],"f":[]},"wS":{"Y":[],"f":[]},"BK":{"Y":[],"f":[]},"ZD":{"Y":[],"f":[]},"ahB":{"al":[]},"Kg":{"V":[],"f":[]},"SD":{"a_":["Kg"]},"Ki":{"al":[]},"Kn":{"al":[]},"Ko":{"V":[],"f":[]},"SE":{"a_":["Ko"]},"a_l":{"Y":[],"f":[]},"alV":{"al":[]},"QB":{"al":[]},"a9V":{"al":[]},"QD":{"V":[],"f":[]},"Wn":{"a_":["QD"]},"mA":{"dJ":[],"dT":[]}}'))
var y=(function rtii(){var x=A.a3
return{J:x("kb"),Z:x("nU"),K:x("x7"),k:x("a_g"),V:x("Kj"),x:x("kj"),Y:x("nV"),q:x("a_i"),F:x("x8"),m:x("Kp"),y:x("eK"),P:x("kk"),X:x("tJ"),I:x("hj"),o:x("xV"),_:x("cS<mA>"),U:x("tX<dJ>"),O:x("x<A>"),h:x("x<x7>"),l:x("x<Kj>"),d:x("x<x8>"),e:x("x<Kp>"),G:x("x<iL>"),s:x("x<pQ>"),c:x("x<M<+(t,t)>>"),r:x("x<M<t>>"),M:x("x<al>"),g:x("x<n>"),D:x("x<uE>"),v:x("x<cT>"),u:x("x<+(t,t)>"),A:x("x<D>"),R:x("x<zN>"),B:x("x<vq>"),p:x("x<f>"),t:x("x<t>"),j:x("M<@>"),L:x("M<t>"),f:x("bc<p,N?>"),E:x("iV"),n:x("n"),i:x("uE"),aU:x("kN"),z:x("D"),Q:x("oZ"),bh:x("kT"),a1:x("a9Y"),bI:x("zN"),N:x("p"),w:x("iz"),W:x("ac<p>"),a:x("ac<t>"),b:x("aw<eK>"),bE:x("aw<kN>"),C:x("aw<j6>"),ay:x("HG"),S:x("t"),T:x("p?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.Xe=new B.asd()
C.Xf=new B.ase()
C.Xg=new B.asf()
C.Xk=new B.Kh()
C.Xl=new B.Kk()
C.Xm=new B.Km()
C.Xn=new B.Kq()
C.YJ=new B.QA()
C.YK=new B.QC()
C.lr=new B.ZC(null)
C.Zo=new B.ZD(null)
C.a07=new A.A(1,0.9568627450980393,0.9254901960784314,0.8627450980392157,D.h)
C.a0T=new A.A(1,0.8784313725490196,0.8117647058823529,0.6823529411764706,D.h)
C.qt=new A.A(1,1,0.9921568627450981,0.9725490196078431,D.h)
C.qR=new A.A(1,0.23137254901960785,0.1843137254901961,0.1450980392156863,D.h)
C.a1g=new A.A(1,0.5411764705882353,0.4549019607843137,0.34509803921568627,D.h)
C.a0J=new A.A(1,0,0.4117647058823529,0.3607843137254902,D.h)
C.a0b=new A.A(1,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.yi=new A.A(1,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a_B=new A.A(1,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_g=new A.A(1,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.aev=x([C.a0J,C.a0b,C.yi,C.a_B,C.a_g,D.qG],y.O)
C.a16=new A.A(0.1411764705882353,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_l=new A.A(0.1411764705882353,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.a0N=new A.A(0.1411764705882353,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a0p=new A.A(0.1411764705882353,0.6588235294117647,0.2627450980392157,0,D.h)
C.a04=new A.A(0.1411764705882353,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.a_s=new A.A(0.1411764705882353,0.7019607843137254,0.14901960784313725,0.11764705882352941,D.h)
C.al9=x([C.a16,C.a_l,C.a0N,C.a0p,C.a04,C.a_s],y.O)
C.ys=new B.a_h(C.a07,C.a0T,C.qt,C.qR,C.a1g,C.aev,C.al9)
C.a_E=new A.A(1,0.2196078431372549,0.24313725490196078,0.2823529411764706,D.h)
C.a0i=new A.A(1,0.17254901960784313,0.18823529411764706,0.21568627450980393,D.h)
C.a1e=new A.A(1,0.10196078431372549,0.11372549019607843,0.13333333333333333,D.h)
C.qO=new A.A(1,0.9490196078431372,0.9333333333333333,0.9019607843137255,D.h)
C.a_p=new A.A(1,0.4196078431372549,0.45098039215686275,0.5019607843137255,D.h)
C.a_J=new A.A(1,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_f=new A.A(1,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.yr=new A.A(1,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a_0=new A.A(1,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0X=new A.A(1,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a_z=new A.A(1,1,0.5411764705882353,0.5019607843137255,D.h)
C.abX=x([C.a_J,C.a_f,C.yr,C.a_0,C.a0X,C.a_z],y.O)
C.a_A=new A.A(0.2,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_C=new A.A(0.2,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.a1f=new A.A(0.2,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a1b=new A.A(0.2,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0S=new A.A(0.2,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a13=new A.A(0.2,1,0.5411764705882353,0.5019607843137255,D.h)
C.a9Y=x([C.a_A,C.a_C,C.a1f,C.a1b,C.a0S,C.a13],y.O)
C.yt=new B.a_h(C.a_E,C.a0i,C.a1e,C.qO,C.a_p,C.abX,C.a9Y)
C.y8=new A.A(1,0.14901960784313725,0.16470588235294117,0.19215686274509805,D.h)
C.a_G=new A.A(1,0.09019607843137255,0.33725490196078434,0.30980392156862746,D.h)
C.a_D=new A.A(1,0.6235294117647059,0.9098039215686274,0.8666666666666667,D.h)
C.a1Q=new B.iL(C.a_G,C.a_D)
C.a0x=new A.A(1,0.35294117647058826,0.17647058823529413,0.4196078431372549,D.h)
C.a_W=new A.A(1,0.9019607843137255,0.7764705882352941,0.9411764705882353,D.h)
C.a1J=new B.iL(C.a0x,C.a_W)
C.a0g=new A.A(1,0.13725490196078433,0.25882352941176473,0.43137254901960786,D.h)
C.a_i=new A.A(1,0.7372549019607844,0.8313725490196079,0.9803921568627451,D.h)
C.a1O=new B.iL(C.a0g,C.a_i)
C.a_k=new A.A(1,0.43137254901960786,0.22745098039215686,0.07058823529411765,D.h)
C.a0D=new A.A(1,1,0.8235294117647058,0.6588235294117647,D.h)
C.a1P=new B.iL(C.a_k,C.a0D)
C.a_e=new A.A(1,0.15294117647058825,0.3215686274509804,0.16862745098039217,D.h)
C.a_7=new A.A(1,0.7490196078431373,0.9098039215686274,0.7254901960784313,D.h)
C.a1L=new B.iL(C.a_e,C.a_7)
C.a10=new A.A(1,0.4392156862745098,0.1450980392156863,0.13333333333333333,D.h)
C.a0e=new A.A(1,1,0.7607843137254902,0.7372549019607844,D.h)
C.a1F=new B.iL(C.a10,C.a0e)
C.aki=x([C.a1Q,C.a1J,C.a1O,C.a1P,C.a1L,C.a1F],y.G)
C.yu=new B.a_k(C.y8,C.qO,C.aki)
C.a0o=new A.A(1,0.5607843137254902,0.8274509803921568,0.7843137254901961,D.h)
C.a1h=new A.A(1,0,0.32941176470588235,0.2901960784313726,D.h)
C.a1I=new B.iL(C.a0o,C.a1h)
C.a00=new A.A(1,0.8274509803921568,0.6901960784313725,0.8784313725490196,D.h)
C.a_h=new A.A(1,0.3686274509803922,0.09019607843137255,0.5019607843137255,D.h)
C.a1H=new B.iL(C.a00,C.a_h)
C.a_q=new A.A(1,0.6627450980392157,0.7686274509803922,0.9254901960784314,D.h)
C.a0k=new A.A(1,0.09019607843137255,0.24705882352941178,0.47843137254901963,D.h)
C.a1G=new B.iL(C.a_q,C.a0k)
C.a_I=new A.A(1,0.9647058823529412,0.7529411764705882,0.5568627450980392,D.h)
C.a_9=new A.A(1,0.47843137254901963,0.18823529411764706,0,D.h)
C.a1N=new B.iL(C.a_I,C.a_9)
C.a_b=new A.A(1,0.6862745098039216,0.8470588235294118,0.6509803921568628,D.h)
C.a_P=new A.A(1,0.11372549019607843,0.3215686274509804,0.12156862745098039,D.h)
C.a1K=new B.iL(C.a_b,C.a_P)
C.a_R=new A.A(1,0.9529411764705882,0.6666666666666666,0.6392156862745098,D.h)
C.a_N=new A.A(1,0.5411764705882353,0.10980392156862745,0.08235294117647059,D.h)
C.a1M=new B.iL(C.a_R,C.a_N)
C.a96=x([C.a1I,C.a1H,C.a1G,C.a1N,C.a1K,C.a1M],y.G)
C.yv=new B.a_k(C.qt,C.qR,C.a96)
C.yw=new B.pL(0,"dots")
C.yx=new B.pL(3,"checks")
C.a2V=new A.aP(14e5)
C.ma=new A.bj(16,12,16,16)
C.a3w=new A.bj(16,8,12,8)
C.a4w=new A.ct("Pack has no levels",null,null)
C.a4A=new A.ct("Pack has no pictures",null,null)
C.a4C=new A.ct("Level must be a JSON object",null,null)
C.zQ=new A.ct("Picture must be a JSON object",null,null)
C.a4E=new A.ct("Pack needs id, version and levels",null,null)
C.zR=new A.ct("Pack needs id, version, canvas and pictures",null,null)
C.t6=new A.ct("Pack must be a JSON object",null,null)
C.a6q=new A.aT(58033,"MaterialIcons",!1)
C.a6K=new A.aT(58977,"MaterialIcons",!1)
C.a72=new A.aT(62264,"MaterialIcons",!1)
C.a6F=new A.aT(58673,"MaterialIcons",!1)
C.a7m=new A.bT(C.a6F,null,null,null,null)
C.a6X=new A.aT(61782,"MaterialIcons",!1)
C.a7y=new A.bT(C.a6X,null,null,null,null)
C.a1l=new B.pL(1,"stripes")
C.a1m=new B.pL(2,"lines")
C.a1n=new B.pL(4,"grid")
C.a1o=new B.pL(5,"rings")
C.jW=x([C.yw,C.a1l,C.a1m,C.yx,C.a1n,C.a1o],A.a3("x<pL>"))
C.aCR=new B.kN(0,"king")
C.aCS=new B.kN(1,"queen")
C.aCT=new B.kN(2,"rook")
C.aCU=new B.kN(3,"bishop")
C.aCV=new B.kN(4,"knight")
C.aCW=new B.kN(5,"pawn")
C.jX=x([C.aCR,C.aCS,C.aCT,C.aCU,C.aCV,C.aCW],A.a3("x<kN>"))
C.aik=x([],y.g)
C.aij=x([],y.D)
C.aIC=new B.j6(0,"knight")
C.aID=new B.j6(1,"pawn")
C.aIE=new B.j6(2,"rook")
C.aIF=new B.j6(3,"bishop")
C.aIG=new B.j6(4,"queen")
C.aIH=new B.j6(5,"king")
C.aII=new B.j6(6,"knightMove")
C.aIJ=new B.j6(7,"rosette")
C.aIK=new B.j6(8,"board")
C.atn=x([C.aIC,C.aID,C.aIE,C.aIF,C.aIG,C.aIH,C.aII,C.aIJ,C.aIK],A.a3("x<j6>"))
C.a1p=new B.eK(0,"border")
C.a1q=new B.eK(1,"background")
C.a1x=new B.eK(2,"square")
C.a1y=new B.eK(3,"triangle")
C.a1z=new B.eK(4,"diamond")
C.a1A=new B.eK(5,"hexagon")
C.a1B=new B.eK(6,"octagon")
C.a1C=new B.eK(7,"rosette")
C.a1D=new B.eK(8,"circle")
C.a1E=new B.eK(9,"petal")
C.a1r=new B.eK(10,"king")
C.a1s=new B.eK(11,"queen")
C.a1t=new B.eK(12,"rook")
C.a1u=new B.eK(13,"bishop")
C.a1v=new B.eK(14,"knight")
C.a1w=new B.eK(15,"pawn")
C.ats=x([C.a1p,C.a1q,C.a1x,C.a1y,C.a1z,C.a1A,C.a1B,C.a1C,C.a1D,C.a1E,C.a1r,C.a1s,C.a1t,C.a1u,C.a1v,C.a1w],A.a3("x<eK>"))
C.uw=new A.n(20,20)
C.aBr=new A.n(0.42,0.15)
C.aBv=new A.n(0.58,0.15)
C.aBw=new A.n(0.5,0.3)
C.aBy=new A.n(0.5,0.11)
C.aBK=new A.n(0.2,0.24)
C.aBO=new A.n(0.8,0.24)
C.aDV=new A.aV(0.04,0.04)
C.aES=new A.D(0.46,0.06,0.54,0.3)
C.aET=new A.D(0.37,0.12,0.63,0.2)
C.a_X=new A.A(1,0.9725490196078431,0.9490196078431372,0.9058823529411765,D.h)
C.a0s=new A.A(1,0.9372549019607843,0.8980392156862745,0.8274509803921568,D.h)
C.a_3=new A.A(1,0.8274509803921568,0.9019607843137255,0.8392156862745098,D.h)
C.aIA=new B.a9X(C.qt,C.a_X,C.a0s,C.qR,C.yi,C.a_3)
C.a12=new A.A(1,0.17647058823529413,0.19607843137254902,0.2235294117647059,D.h)
C.a1j=new A.A(1,0.13725490196078433,0.15294117647058825,0.17647058823529413,D.h)
C.a_1=new A.A(1,0.1803921568627451,0.2901960784313726,0.2235294117647059,D.h)
C.aIB=new B.a9X(C.y8,C.a12,C.a1j,C.qO,C.yr,C.a_1)
C.U4=A.b_("mA")
C.aPg=new A.ac("calm_corner.board",y.W)
C.aQ_=new A.ac("calm_corner.picture",y.W)
C.aQ0=new A.ac("calm_corner.star_picture",y.W)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bXL","blY",()=>{var w,v=A.a([],y.D)
for(w=0;w<6;++w)v.push(B.bJ0(C.jX[w]))
return v})})()};
(a=>{a["0DaMTTTHoh6lwIJysIrsiCkyWo4="]=a.current})($__dart_deferred_initializers__);
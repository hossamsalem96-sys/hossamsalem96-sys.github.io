((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bxo(d,e){var x=null,w=new B.aOK(A.ed()),v=new B.aOO(A.ed()),u=new B.aPj(A.ed()),t=A.o1(),s=A.c7()
s.sf5(A.dJ(new B.bgk(A.cp(t),new B.bgl(s,d),C.X5,w,e,new B.bgi(s,d),C.X6,v,C.X7,u),x,y.H))
return d.dQ(s.bp())},
bgi:function bgi(d,e){this.a=d
this.b=e},
bgj:function bgj(d){this.a=d},
bgl:function bgl(d,e){this.a=d
this.b=e},
bgk:function bgk(d,e,f,g,h,i,j,k,l,m){var _=this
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
bgf:function bgf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bge:function bge(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgb:function bgb(d,e,f){this.a=d
this.b=e
this.c=f},
bgg:function bgg(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgd:function bgd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bga:function bga(d,e,f){this.a=d
this.b=e
this.c=f},
bgh:function bgh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgc:function bgc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bg9:function bg9(d,e,f){this.a=d
this.b=e
this.c=f},
bTJ(d){var x,w,v,u,t,s,r=D.F.dr(d,null)
if(!y.f.b(r))throw A.d(C.rY)
x=r.h(0,"id")
w=r.h(0,"version")
v=r.h(0,"levels")
if(typeof x!="string"||x.length===0||!A.bA(w)||!y.j.b(v))throw A.d(C.a4s)
u=J.aJ(v)
if(u.gak(v))throw A.d(C.a4k)
t=A.aq(y.N)
s=A.a([],y.h)
for(u=u.gX(v);u.q();)s.push(B.bQE(u.gK(),t))
return new B.a_k(x,w,A.aX(s,y.K))},
bQE(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
if(!y.f.b(d))throw A.d(C.a4q)
x=d.h(0,"id")
w=d.h(0,"size")
v=d.h(0,"pairs")
if(typeof x!="string"||x.length===0||!e.v(0,x))throw A.d(A.bf("Level id missing or repeated: "+A.u(x),f,f))
if(!A.bA(w)||w<5||w>8)throw A.d(A.bf("Level "+x+": size "+A.u(w),f,f))
u=y.j
if(u.b(v)){t=J.aJ(v)
t=t.gD(v)<2||t.gD(v)>6}else t=!0
if(t)throw A.d(A.bf("Level "+x+": needs 2\u20136 pairs",f,f))
s=A.aq(y.aU)
r=A.aq(y.S)
q=A.a([],y.l)
for(t=J.aK(v),p=w*w,o=y.bE;t.q();){n=t.gK()
if(!u.b(n)||J.bx(n)!==3)throw A.d(A.bf("Level "+x+": a pair is [shape, cell, cell]",f,f))
m=J.aJ(n)
l=m.h(n,0)
k=m.h(n,1)
j=m.h(n,2)
i=A.u8(new A.at(C.jX,new B.bdZ(l),o))
if(i==null||!s.v(0,i))throw A.d(A.bf("Level "+x+": unknown or repeated shape "+A.u(l),f,f))
for(m=[k,j],h=0;h<2;++h){g=m[h]
if(!A.bA(g)||g<0||g>=p||!r.v(0,g))throw A.d(A.bf("Level "+x+": bad or shared cell "+A.u(g),f,f))}k.toString
A.d2(k)
j.toString
q.push(new B.Kn(i,k,A.d2(j)))}return new B.x6(x,w,A.aX(q,y.V))},
asn:function asn(){},
bdZ:function bdZ(d){this.a=d},
bTK(d){var x,w,v,u,t,s,r,q=D.F.dr(d,null)
if(!y.f.b(q))throw A.d(C.rY)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.bA(w)||!A.bA(v)||v<=0||!y.j.b(u))throw A.d(C.zM)
t=J.aJ(u)
if(t.gak(u))throw A.d(C.a4o)
s=A.aq(y.N)
r=A.a([],y.d)
for(t=t.gX(u);t.q();)r.push(B.bQG(t.gK(),v,s))
return new B.a_m(x,w,v,A.aX(r,y.F))},
bQG(d,e,f){var x,w,v,u,t=null
if(!y.f.b(d))throw A.d(C.zL)
x=d.h(0,"id")
w=d.h(0,"regions")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bf("Picture id missing or repeated: "+A.u(x),t,t))
if(y.j.b(w)){v=J.aJ(w)
v=v.gD(w)<2||v.gD(w)>64}else v=!0
if(v)throw A.d(A.bf("Picture "+x+": needs 2\u201364 regions",t,t))
v=A.a([],y.e)
for(u=J.aK(w);u.q();)v.push(B.bQH(u.gK(),e,x))
return new B.x7(x,A.aX(v,y.m))},
bQH(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(!y.j.b(d)||J.i5(d))throw A.d(A.bf("Picture "+f+": a region is [shape, numbers]",p,p))
x=J.cy(d)
w=x.ga8(d)
v=A.u8(new A.at(C.atc,new B.be0(w),y.b))
if(v==null)throw A.d(A.bf("Picture "+f+": unknown shape "+A.u(w),p,p))
u=A.a([],y.t)
for(x=x.iV(d,1),t=x.$ti,x=new A.bs(x,x.gD(0),t.i("bs<aN.E>")),t=t.i("aN.E");x.q();){s=x.d
if(s==null)s=t.a(s)
if(!A.bA(s))throw A.d(A.bf("Picture "+f+": "+A.u(w)+" has a bad number",p,p))
u.push(s)}x=A.aX(u,y.S)
r=new B.Kt(v,x)
t=u.length
q=t>=6&&(t&1)===0
x=x.length===3
if(!x&&!q)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" is not a circle or polygon",p,p))
if(x&&u[2]<=0)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" has no radius",p,p))
if(r.gvj()<0||r.gzb()<0||r.gavg()>e||r.gagu()>e)throw A.d(A.bf("Picture "+f+": "+A.u(w)+" leaves the grid",p,p))
return r},
aso:function aso(){},
be0:function be0(d){this.a=d},
bTL(d){var x,w,v,u,t,s,r,q=D.F.dr(d,null)
if(!y.f.b(q))throw A.d(C.rY)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.bA(w)||!A.bA(v)||v<=0||!y.j.b(u)||J.i5(u))throw A.d(C.zM)
t=A.aq(y.N)
s=A.a([],y.R)
for(r=J.aK(u);r.q();)s.push(B.bQF(r.gK(),v,t))
return new B.aa4(x,w,v,A.aX(s,y.bI))},
bQF(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(!y.f.b(d))throw A.d(C.zL)
x=d.h(0,"id")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.bf("Picture id missing or repeated: "+A.u(x),h,h))
w=A.u8(new A.at(C.at7,new B.be_(d),y.C))
if(w==null)throw A.d(A.bf("Picture "+x+": unknown figure "+A.u(d.h(0,"figure")),h,h))
v=B.bl_(d.h(0,"points"),e,x)
u=B.bl_(d.h(0,"labels"),e,x)
t=v.length
s=t/2|0
if((t&1)===1||s<3||s>40)throw A.d(A.bf("Picture "+x+": needs 3\u201340 dots",h,h))
if(u.length!==t)throw A.d(A.bf("Picture "+x+": one number place per dot",h,h))
r=d.h(0,"details")
if(r==null)r=D.aU
if(!y.j.b(r))throw A.d(A.bf("Picture "+x+": details must be a list",h,h))
t=A.a([],y.r)
for(q=J.aK(r),p="Picture "+x,o=p+": a detail is a polyline or a circle",p+=": a circle leaves the grid";q.q();){n=B.bl_(q.gK(),e,x)
m=n.length
l=m===3&&n[2]>0
k=m>=4&&(m&1)===0
if(!l&&!k)A.W(A.bf(o,h,h))
if(l){m=n[0]
j=n[2]
if(m-j>=0){i=n[1]
m=i-j<0||m+j>e||i+j>e}else m=!0}else m=!1
if(m)A.W(A.bf(p,h,h))
t.push(n)}return new B.zP(x,w,v,u,A.aX(t,y.L))},
bl_(d,e,f){var x,w,v,u=null
if(!y.j.b(d))throw A.d(A.bf("Picture "+f+": numbers must be a list",u,u))
x=A.a([],y.t)
for(w=J.aK(d);w.q();){v=w.gK()
if(!A.bA(v)||v<0||v>e)throw A.d(A.bf("Picture "+f+": "+A.u(v)+" is not on the grid",u,u))
x.push(v)}return A.aX(x,y.S)},
asp:function asp(){},
be_:function be_(d){this.a=d},
aOK:function aOK(d){this.a=d},
aOO:function aOO(d){this.a=d},
aPj:function aPj(d){this.a=d},
kR:function kR(d,e){this.a=d
this.b=e},
Kn:function Kn(d,e,f){this.a=d
this.b=e
this.c=f},
x6:function x6(d,e,f){this.a=d
this.b=e
this.c=f},
a_k:function a_k(d,e,f){this.a=d
this.b=e
this.c=f},
eJ:function eJ(d,e){this.a=d
this.b=e},
Kt:function Kt(d,e){this.a=d
this.b=e},
x7:function x7(d,e){this.a=d
this.b=e},
a_m:function a_m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
j8:function j8(d,e){this.a=d
this.b=e},
zP:function zP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aa4:function aa4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bE3(d){var x,w,v,u,t,s=d.b
s*=s
x=y.S
w=A.bH(s,-1,!1,x)
x=A.bH(s,-1,!1,x)
v=d.c.length
u=J.a3J(v,y.L)
for(s=y.t,t=0;t<v;++t)u[t]=A.a([],s)
s=new B.atQ(d,w,x,u)
s.aEp(d)
return s},
atQ:function atQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=null
_.r=0},
atT:function atT(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
aQs:function aQs(d){this.a=d
this.b=0},
a_j:function a_j(d){var _=this
_.a=null
_.b=!1
_.d=_.c=null
_.e=!1
_.T$=0
_.af$=d
_.aY$=_.b8$=0},
kn:function kn(){},
Kl:function Kl(){},
Ko:function Ko(){},
tB:function tB(d,e,f){this.a=d
this.b=e
this.c=f},
nS:function nS(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
atR:function atR(d){this.a=d},
Kp:function Kp(d){var _=this
_.a=null
_.b=!1
_.T$=0
_.af$=d
_.aY$=_.b8$=0},
ko:function ko(){},
Kq:function Kq(){},
Ku:function Ku(){},
tC:function tC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
nT:function nT(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
atU:function atU(d){this.a=d},
QH:function QH(d,e){var _=this
_.a=null
_.b=!1
_.c=0
_.d=null
_.e=d
_.T$=0
_.af$=e
_.aY$=_.b8$=0},
kX:function kX(){},
QI:function QI(){},
QK:function QK(){},
vl:function vl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
p6:function p6(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
aQu:function aQu(d){this.a=d},
BM:function BM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
GB:function GB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ZI:function ZI(d,e,f){this.c=d
this.d=e
this.a=f},
asz:function asz(d,e){this.a=d
this.b=e},
aiP:function aiP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b6E:function b6E(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_n:function a_n(d,e,f){this.c=d
this.d=e
this.a=f},
atW:function atW(d,e){this.a=d
this.b=e},
atV:function atV(d,e){this.a=d
this.b=e},
aet:function aet(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aWV:function aWV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aWU:function aWU(d,e){this.a=d
this.b=e},
aa2:function aa2(d,e,f){this.c=d
this.d=e
this.a=f},
aQw:function aQw(d,e){this.a=d
this.b=e},
alT:function alT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bap:function bap(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZG:function ZG(d){this.a=d},
wR:function wR(d,e){this.c=d
this.a=e},
BN:function BN(d,e,f){this.c=d
this.d=e
this.a=f},
bwJ(d,e){var x
switch(e.a){case 0:x=d.gK2()
break
case 1:x=d.gK5()
break
case 2:x=d.gK6()
break
case 3:x=d.gK1()
break
case 4:x=d.gK3()
break
case 5:x=d.gK4()
break
default:x=null}return x},
apo(d,e){var x
switch(e.a){case 0:x=d.gah3()
break
case 1:x=d.gah1()
break
case 2:x=d.gagY()
break
case 3:x=d.gah_()
break
case 4:x=d.gagZ()
break
case 5:x=d.gah2()
break
default:x=null}return x},
bRN(d,e,f){var x,w,v,u,t=e.a,s=t.b,r=D.e.dX(f,s)+1,q=D.e.U(f,s)+1,p=e.c[f]
if(p>=0){x=t.c[p].a
w=B.bwJ(d,x)
v=B.apo(d,x)
return e.rC(p)?d.agT(w,v,r,q):d.agS(w,v,r,q)}u=e.b[f]
if(u>=0){x=t.c[u].a
return d.agV(B.bwJ(d,x),B.apo(d,x),r,q)}return d.agU(r,q)},
bl5(d,e){var x
switch(e.a){case 0:x=d.gahj()
break
case 1:x=d.gahn()
break
case 2:x=d.gahl()
break
case 3:x=d.gahi()
break
case 4:x=d.gahk()
break
case 5:x=d.gahm()
break
default:x=null}return x},
bRP(d,e){var x
switch(e.a){case 0:x=d.gahu()
break
case 1:x=d.gaht()
break
case 2:x=d.gahB()
break
case 3:x=d.gahC()
break
case 4:x=d.gahw()
break
case 5:x=d.gahx()
break
case 6:x=d.gahy()
break
case 7:x=d.gahA()
break
case 8:x=d.gahv()
break
case 9:x=d.gahz()
break
case 10:x=d.gK2()
break
case 11:x=d.gK5()
break
case 12:x=d.gK6()
break
case 13:x=d.gK1()
break
case 14:x=d.gK3()
break
case 15:x=d.gK4()
break
default:x=null}return x},
bRW(d){var x,w,v,u,t,s=y.y,r=y.S,q=A.B(s,r)
for(x=d.b,w=x.length,v=0;v<w;++v)q.Zk(x[v].a,new B.bep(),new B.beq())
u=A.B(s,r)
s=A.a([],y.t)
for(v=0;v<w;++v){t=x[v].a
s.push(q.h(0,t)===1?0:u.Zk(t,new B.ber(),new B.bes()))}return A.aX(s,r)},
bRO(d,e){var x
switch(e.a){case 0:x=d.gK3()
break
case 1:x=d.gK4()
break
case 2:x=d.gK6()
break
case 3:x=d.gK1()
break
case 4:x=d.gK5()
break
case 5:x=d.gK2()
break
case 6:x=d.gahd()
break
case 7:x=d.gahe()
break
case 8:x=d.gahc()
break
default:x=null}return x},
bep:function bep(){},
beq:function beq(){},
ber:function ber(){},
bes:function bes(){},
ZH:function ZH(d){this.a=d},
ahH:function ahH(d,e){this.b=d
this.a=e},
Kk:function Kk(d,e){this.c=d
this.a=e},
SI:function SI(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aWK:function aWK(d){this.a=d},
aWQ:function aWQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWL:function aWL(){},
aWN:function aWN(d,e,f){this.a=d
this.b=e
this.c=f},
aWO:function aWO(d,e,f){this.a=d
this.b=e
this.c=f},
aWP:function aWP(d,e){this.a=d
this.b=e},
aWM:function aWM(d,e){this.a=d
this.b=e},
Km:function Km(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
atS:function atS(d,e){this.a=d
this.b=e},
bJf(d){var x=new A.ba($.X().r,D.G,null,null,A.a([],y.v))
x.syk(D.G)
x.P(new A.eF(A.Et(0.2,0.8,0.8,0.92,C.aDH)))
switch(d.a){case 0:x.P(new A.fT(C.aEE))
x.P(new A.fT(C.aEF))
x.P(new A.co(0.3,0.8))
x.P(new A.aA(0.36,0.42))
x.P(new A.rd(0.5,0.28,0.64,0.42))
x.P(new A.aA(0.7,0.8))
x.P(new A.ep())
break
case 1:x.P(new A.co(0.3,0.8))
x.P(new A.aA(0.2,0.28))
x.P(new A.aA(0.35,0.46))
x.P(new A.aA(0.42,0.2))
x.P(new A.aA(0.5,0.42))
x.P(new A.aA(0.58,0.2))
x.P(new A.aA(0.65,0.46))
x.P(new A.aA(0.8,0.28))
x.P(new A.aA(0.7,0.8))
x.P(new A.ep())
x.P(new A.eE(A.e7(C.aBv,0.05)))
x.P(new A.eE(A.e7(C.aBc,0.05)))
x.P(new A.eE(A.e7(C.aBg,0.05)))
x.P(new A.eE(A.e7(C.aBz,0.05)))
break
case 2:x.P(new A.co(0.26,0.14))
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
x.P(new A.ep())
break
case 3:x.P(new A.eE(A.e7(C.aBj,0.06)))
x.P(new A.co(0.5,0.17))
x.P(new A.pZ(0.74,0.32,0.72,0.56,0.6,0.64))
x.P(new A.aA(0.68,0.8))
x.P(new A.aA(0.32,0.8))
x.P(new A.aA(0.4,0.64))
x.P(new A.pZ(0.28,0.56,0.26,0.32,0.5,0.17))
x.P(new A.ep())
break
case 4:x.P(new A.co(0.28,0.8))
x.P(new A.aA(0.72,0.8))
x.P(new A.pZ(0.76,0.56,0.72,0.3,0.56,0.18))
x.P(new A.aA(0.5,0.08))
x.P(new A.aA(0.44,0.17))
x.P(new A.pZ(0.34,0.22,0.24,0.36,0.2,0.5))
x.P(new A.aA(0.27,0.58))
x.P(new A.aA(0.44,0.48))
x.P(new A.pZ(0.44,0.6,0.32,0.66,0.28,0.8))
x.P(new A.ep())
break
case 5:x.P(new A.eE(A.e7(C.aBh,0.14)))
x.P(new A.co(0.42,0.42))
x.P(new A.aA(0.58,0.42))
x.P(new A.rd(0.62,0.66,0.7,0.8))
x.P(new A.aA(0.3,0.8))
x.P(new A.rd(0.38,0.66,0.42,0.42))
x.P(new A.ep())
break}return x},
a_l:function a_l(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bE4(d){var x,w,v,u,t,s=null,r=d.b,q=r.length
if(q===3){q=new A.ba($.X().r,D.G,s,s,A.a([],y.v))
q.P(new A.eE(A.e7(new A.n(r[0],r[1]),r[2])))
return q}x=$.X()
w=A.a([],y.v)
v=new A.ba(x.r,D.G,s,s,w)
v.syk(D.uy)
v.P(new A.co(r[0],r[1]))
for(u=2;u<q;u+=2){x=new A.aA(r[u],r[u+1])
w.push(x)
t=v.f
if(t!=null)x.c1(t)
v.dZ()}v.P(new A.ep())
return v},
atY:function atY(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g},
atZ:function atZ(d,e,f){this.a=d
this.b=e
this.c=f},
Kr:function Kr(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
atX:function atX(d,e){this.a=d
this.b=e},
boo(d){var x
A:{x=C.ys===d||C.yt===d
break A}return!x},
bon(d,e){var x,w,v,u,t,s=$.X(),r=A.a([],y.v),q=new A.ba(s.r,D.G,null,null,r),p=Math.floor(e.a/8)*8,o=Math.floor(e.b/8)*8,n=e.c+8,m=e.d+8
switch(d.a){case 0:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eE(A.e7(new A.n(w,x),1.6))
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}break
case 1:u=m-o
for(w=p-u;w<=n;w+=8){s=new A.co(w,o)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()
s=new A.aA(w+u,m)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}break
case 2:for(x=o;x<=m;x+=8){s=new A.co(p,x)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()
s=new A.aA(n,x)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}break
case 3:for(x=o;x<=m;x=t){w=p+((D.f.aG((x-o)/4)&1)===1?4:0)
t=x+4
for(;w<=n;w+=8){s=new A.fT(new A.D(w,x,w+4,t))
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}}break
case 4:for(x=o;x<=m;x+=8){s=new A.co(p,x)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()
s=new A.aA(n,x)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}for(w=p;w<=n;w+=8){s=new A.co(w,o)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()
s=new A.aA(w,m)
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}break
case 5:for(x=o;x<=m;x+=8)for(w=p;w<=n;w+=8){s=new A.eE(A.e7(new A.n(w,x),2.4))
r.push(s)
v=q.f
if(v!=null)s.c1(v)
q.dZ()}break}return q},
pV:function pV(d,e){this.a=d
this.b=e},
iN:function iN(d,e){this.a=d
this.b=e},
a_o:function a_o(d,e,f){this.a=d
this.b=e
this.c=f},
Ks:function Ks(d,e,f){this.c=d
this.d=e
this.a=f},
SJ:function SJ(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
aWR:function aWR(d){this.a=d},
aWT:function aWT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWS:function aWS(d,e,f){this.a=d
this.b=e
this.c=f},
a_p:function a_p(d,e){this.c=d
this.a=e},
au1:function au1(d,e,f){this.a=d
this.b=e
this.c=f},
au_:function au_(d,e){this.a=d
this.b=e},
au0:function au0(d,e){this.a=d
this.b=e},
am1:function am1(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
btu(d,e,f){return new B.aQv(d,d/e,D.f.c2(d*0.018,5,9),D.f.c2(d*0.008,2,4),Math.min(20,f.b4(D.f.c2(d*0.04,11,16))))},
bxL(d,e,f){var x=d.c,w=2*e
return new A.n(x[w]*f,x[w+1]*f)},
aa3:function aa3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQv:function aQv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQt:function aQt(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null},
QJ:function QJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aQx:function aQx(d,e){this.a=d
this.b=e},
aa1:function aa1(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
QL:function QL(d,e,f){this.c=d
this.d=e
this.a=f},
Wt:function Wt(d,e,f){var _=this
_.d=d
_.e=$
_.f=null
_.r=0
_.w=!0
_.fj$=e
_.cA$=f
_.c=_.a=null},
baq:function baq(d){this.a=d},
baw:function baw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bax:function bax(d){this.a=d},
bar:function bar(){},
bat:function bat(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bau:function bau(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bav:function bav(d){this.a=d},
bas:function bas(d){this.a=d},
XZ:function XZ(){},
bp3(d,e){var x=y.S
return new B.my(A.B(x,y.o),A.ej(x),null,e,d,A.B(x,y.ay))},
my:function my(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=null
_.a=f
_.b=null
_.c=g
_.d=h
_.e=i},
q_:function q_(d,e,f){this.a=d
this.b=e
this.d=f}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[10]
B.asn.prototype={
b3(){var x=0,w=A.m(y.k),v
var $async$b3=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTJ('{"id":"colour-path-1","version":1,"levels":[\n{"id":"cp-01","size":5,"pairs":[["pawn",6,13],["king",14,22],["knight",21,1],["rook",2,12]]},\n{"id":"cp-02","size":5,"pairs":[["bishop",16,8],["knight",9,1],["pawn",0,17],["king",12,18]]},\n{"id":"cp-03","size":5,"pairs":[["king",2,15],["bishop",20,11],["rook",6,24],["queen",19,4],["pawn",3,18]]},\n{"id":"cp-04","size":5,"pairs":[["knight",10,12],["bishop",13,17],["king",22,7],["rook",2,0]]},\n{"id":"cp-05","size":5,"pairs":[["bishop",22,15],["king",10,4],["queen",9,11],["rook",16,13],["knight",18,14]]},\n{"id":"cp-06","size":5,"pairs":[["queen",8,19],["knight",14,3],["bishop",2,20],["pawn",15,0],["rook",1,16]]},\n{"id":"cp-07","size":6,"pairs":[["bishop",23,2],["knight",1,24],["king",30,27],["rook",26,15],["queen",9,20]]},\n{"id":"cp-08","size":6,"pairs":[["queen",7,18],["pawn",19,10],["knight",16,25],["bishop",24,27],["rook",28,3]]},\n{"id":"cp-09","size":6,"pairs":[["knight",2,16],["rook",17,34],["king",28,8],["pawn",14,33],["bishop",32,19],["queen",13,18]]},\n{"id":"cp-10","size":6,"pairs":[["knight",26,30],["king",31,14],["queen",13,28],["rook",34,4],["pawn",3,18]]},\n{"id":"cp-11","size":6,"pairs":[["king",14,9],["bishop",8,11],["pawn",10,26],["knight",27,34],["queen",33,19],["rook",18,1]]},\n{"id":"cp-12","size":6,"pairs":[["pawn",25,18],["bishop",24,27],["king",21,9],["rook",15,7],["queen",13,11],["knight",17,28]]},\n{"id":"cp-13","size":7,"pairs":[["bishop",12,1],["queen",0,28],["rook",35,31],["knight",38,33],["king",26,40]]},\n{"id":"cp-14","size":7,"pairs":[["queen",40,34],["bishop",33,5],["king",4,16],["knight",23,29],["rook",36,1],["pawn",2,22]]},\n{"id":"cp-15","size":7,"pairs":[["queen",46,41],["bishop",34,31],["king",30,14],["rook",7,4],["pawn",5,11],["knight",10,8]]},\n{"id":"cp-16","size":7,"pairs":[["queen",0,35],["knight",42,25],["rook",18,4],["pawn",11,33],["king",40,32]]},\n{"id":"cp-17","size":7,"pairs":[["bishop",36,16],["king",17,12],["pawn",11,13],["rook",20,40],["knight",41,28],["queen",21,0]]},\n{"id":"cp-18","size":7,"pairs":[["queen",32,41],["pawn",40,24],["rook",31,42],["king",35,8],["bishop",9,4],["knight",3,28]]},\n{"id":"cp-19","size":8,"pairs":[["rook",63,42],["queen",41,58],["king",57,38],["pawn",46,22],["bishop",30,18],["knight",26,5]]},\n{"id":"cp-20","size":8,"pairs":[["bishop",34,59],["queen",51,53],["king",45,1],["pawn",9,20],["rook",28,39],["knight",31,21]]},\n{"id":"cp-21","size":8,"pairs":[["pawn",25,27],["knight",26,29],["queen",28,22],["bishop",14,43],["rook",51,33]]},\n{"id":"cp-22","size":8,"pairs":[["knight",45,20],["king",19,7],["rook",6,28],["queen",36,34],["bishop",42,40],["pawn",48,51]]},\n{"id":"cp-23","size":8,"pairs":[["bishop",22,44],["king",43,36],["rook",37,14],["pawn",15,9],["knight",1,33],["queen",41,24]]},\n{"id":"cp-24","size":8,"pairs":[["bishop",50,18],["pawn",10,16],["knight",24,58],["king",59,54],["queen",53,22],["rook",30,14]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b3,w)}}
B.aso.prototype={
b3(){var x=0,w=A.m(y.q),v
var $async$b3=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTK('{"id":"colouring-1","version":1,"canvas":240,"pictures":[\n{"id":"gc-01","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228]]},\n{"id":"gc-02","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,84,12,84,84,12,84],["square",84,12,156,12,156,84,84,84],["square",156,12,228,12,228,84,156,84],["square",12,84,84,84,84,156,12,156],["square",84,84,156,84,156,156,84,156],["square",156,84,228,84,228,156,156,156],["square",12,156,84,156,84,228,12,228],["square",84,156,156,156,156,228,84,228],["square",156,156,228,156,228,228,156,228],["circle",48,48,22],["circle",120,48,22],["circle",192,48,22],["circle",48,120,22],["circle",120,120,22],["circle",192,120,22],["circle",48,192,22],["circle",120,192,22],["circle",192,192,22]]},\n{"id":"gc-03","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["triangle",12,12,76,12,12,76],["triangle",228,12,228,76,164,12],["triangle",228,228,164,228,228,164],["triangle",12,228,12,164,76,228],["rosette",197,82,160,120,197,158,148,148,158,197,120,160,82,197,92,148,43,158,80,120,43,82,92,92,82,43,120,80,158,43,148,92],["circle",120,120,22]]},\n{"id":"gc-04","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["diamond",39,14,64,39,39,64,14,39],["diamond",93,14,118,39,93,64,68,39],["diamond",147,14,172,39,147,64,122,39],["diamond",201,14,226,39,201,64,176,39],["diamond",39,68,64,93,39,118,14,93],["diamond",93,68,118,93,93,118,68,93],["diamond",147,68,172,93,147,118,122,93],["diamond",201,68,226,93,201,118,176,93],["diamond",39,122,64,147,39,172,14,147],["diamond",93,122,118,147,93,172,68,147],["diamond",147,122,172,147,147,172,122,147],["diamond",201,122,226,147,201,172,176,147],["diamond",39,176,64,201,39,226,14,201],["diamond",93,176,118,201,93,226,68,201],["diamond",147,176,172,201,147,226,122,201],["diamond",201,176,226,201,201,226,176,201],["circle",66,66,11],["circle",120,66,11],["circle",174,66,11],["circle",66,120,11],["circle",120,120,11],["circle",174,120,11],["circle",66,174,11],["circle",120,174,11],["circle",174,174,11]]},\n{"id":"gc-05","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,84,12,48,48],["triangle",84,12,84,84,48,48],["triangle",84,84,12,84,48,48],["triangle",12,84,12,12,48,48],["triangle",84,12,156,12,120,48],["triangle",156,12,156,84,120,48],["triangle",156,84,84,84,120,48],["triangle",84,84,84,12,120,48],["triangle",156,12,228,12,192,48],["triangle",228,12,228,84,192,48],["triangle",228,84,156,84,192,48],["triangle",156,84,156,12,192,48],["triangle",12,84,84,84,48,120],["triangle",84,84,84,156,48,120],["triangle",84,156,12,156,48,120],["triangle",12,156,12,84,48,120],["triangle",84,84,156,84,120,120],["triangle",156,84,156,156,120,120],["triangle",156,156,84,156,120,120],["triangle",84,156,84,84,120,120],["triangle",156,84,228,84,192,120],["triangle",228,84,228,156,192,120],["triangle",228,156,156,156,192,120],["triangle",156,156,156,84,192,120],["triangle",12,156,84,156,48,192],["triangle",84,156,84,228,48,192],["triangle",84,228,12,228,48,192],["triangle",12,228,12,156,48,192],["triangle",84,156,156,156,120,192],["triangle",156,156,156,228,120,192],["triangle",156,228,84,228,120,192],["triangle",84,228,84,156,120,192],["triangle",156,156,228,156,192,192],["triangle",228,156,228,228,192,192],["triangle",228,228,156,228,192,192],["triangle",156,228,156,156,192,192]]},\n{"id":"gc-06","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["rook",80,179,160,179,160,166,149,161,143,102,156,92,156,61,140,61,140,74,127,74,127,61,113,61,113,74,100,74,100,61,84,61,84,92,97,102,91,161,80,166]]},\n{"id":"gc-07","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",12,156,66,156,66,192,12,192],["square",66,156,120,156,120,192,66,192],["square",120,156,174,156,174,192,120,192],["square",174,156,228,156,228,192,174,192],["square",12,192,66,192,66,228,12,228],["square",66,192,120,192,120,228,66,228],["square",120,192,174,192,174,228,120,228],["square",174,192,228,192,228,228,174,228],["pawn",27,155,59,155,59,149,53,147,49,133,53,131,53,127,49,125,51,121,52,116,49,112,46,109,40,109,37,112,34,116,35,121,37,125,33,127,33,131,37,133,33,147,27,149],["pawn",81,155,113,155,113,149,107,147,103,133,107,131,107,127,103,125,105,121,106,116,103,112,100,109,94,109,91,112,88,116,89,121,91,125,87,127,87,131,91,133,87,147,81,149],["pawn",135,155,167,155,167,149,161,147,157,133,161,131,161,127,157,125,159,121,160,116,157,112,154,109,148,109,145,112,142,116,143,121,145,125,141,127,141,131,145,133,141,147,135,149],["pawn",189,155,221,155,221,149,215,147,211,133,215,131,215,127,211,125,213,121,214,116,211,112,208,109,202,109,199,112,196,116,197,121,199,125,195,127,195,131,199,133,195,147,189,149],["circle",120,56,26]]},\n{"id":"gc-08","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",68,21,91,35,91,62,68,75,45,62,45,35],["hexagon",120,21,143,35,143,62,120,75,97,62,97,35],["hexagon",172,21,195,35,195,62,172,75,149,62,149,35],["hexagon",42,66,65,80,65,107,42,120,19,107,19,80],["hexagon",94,66,117,80,117,107,94,120,71,107,71,80],["hexagon",146,66,169,80,169,107,146,120,123,107,123,80],["hexagon",198,66,221,80,221,107,198,120,175,107,175,80],["hexagon",68,111,91,125,91,152,68,165,45,152,45,125],["hexagon",120,111,143,125,143,152,120,165,97,152,97,125],["hexagon",172,111,195,125,195,152,172,165,149,152,149,125],["hexagon",42,156,65,170,65,197,42,210,19,197,19,170],["hexagon",94,156,117,170,117,197,94,210,71,197,71,170],["hexagon",146,156,169,170,169,197,146,210,123,197,123,170],["hexagon",198,156,221,170,221,197,198,210,175,197,175,170]]},\n{"id":"gc-09","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["octagon",33,12,63,12,84,33,84,63,63,84,33,84,12,63,12,33],["octagon",105,12,135,12,156,33,156,63,135,84,105,84,84,63,84,33],["octagon",177,12,207,12,228,33,228,63,207,84,177,84,156,63,156,33],["octagon",33,84,63,84,84,105,84,135,63,156,33,156,12,135,12,105],["octagon",105,84,135,84,156,105,156,135,135,156,105,156,84,135,84,105],["octagon",177,84,207,84,228,105,228,135,207,156,177,156,156,135,156,105],["octagon",33,156,63,156,84,177,84,207,63,228,33,228,12,207,12,177],["octagon",105,156,135,156,156,177,156,207,135,228,105,228,84,207,84,177],["octagon",177,156,207,156,228,177,228,207,207,228,177,228,156,207,156,177],["diamond",84,63,105,84,84,105,63,84],["diamond",156,63,177,84,156,105,135,84],["diamond",84,135,105,156,84,177,63,156],["diamond",156,135,177,156,156,177,135,156]]},\n{"id":"gc-10","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,228,12,228,228,12,228],["diamond",120,12,228,120,120,228,12,120],["square",66,66,174,66,174,174,66,174],["diamond",120,66,174,120,120,174,66,120],["square",93,93,147,93,147,147,93,147],["circle",120,120,22]]},\n{"id":"gc-11","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",34,34,14],["circle",206,34,14],["circle",34,206,14],["circle",206,206,14],["circle",120,120,104],["circle",120,120,84],["circle",120,120,64],["queen",92,160,148,160,148,151,140,147,154,94,134,114,128,82,120,110,112,82,106,114,86,94,100,147,92,151]]},\n{"id":"gc-12","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["knight",95,168,37,168,37,158,42,154,39,132,42,113,50,96,61,86,65,74,72,84,83,90,93,102,102,117,100,126,92,130,82,124,72,120,74,132,85,145,90,158],["knight",145,168,203,168,203,158,198,154,201,132,198,113,190,96,179,86,175,74,168,84,157,90,147,102,138,117,140,126,148,130,158,124,168,120,166,132,155,145,150,158]]},\n{"id":"gc-13","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,39,12,12,66],["triangle",12,66,39,12,66,66],["triangle",39,12,93,12,66,66],["triangle",66,66,93,12,120,66],["triangle",93,12,147,12,120,66],["triangle",120,66,147,12,174,66],["triangle",147,12,201,12,174,66],["triangle",174,66,201,12,228,66],["triangle",201,12,228,12,228,66],["triangle",12,66,39,120,12,120],["triangle",12,66,66,66,39,120],["triangle",39,120,66,66,93,120],["triangle",66,66,120,66,93,120],["triangle",93,120,120,66,147,120],["triangle",120,66,174,66,147,120],["triangle",147,120,174,66,201,120],["triangle",174,66,228,66,201,120],["triangle",228,66,228,120,201,120],["triangle",12,120,39,120,12,174],["triangle",12,174,39,120,66,174],["triangle",39,120,93,120,66,174],["triangle",66,174,93,120,120,174],["triangle",93,120,147,120,120,174],["triangle",120,174,147,120,174,174],["triangle",147,120,201,120,174,174],["triangle",174,174,201,120,228,174],["triangle",201,120,228,120,228,174],["triangle",12,174,39,228,12,228],["triangle",12,174,66,174,39,228],["triangle",39,228,66,174,93,228],["triangle",66,174,120,174,93,228],["triangle",93,228,120,174,147,228],["triangle",120,174,174,174,147,228],["triangle",147,228,174,174,201,228],["triangle",174,174,228,174,201,228],["triangle",228,174,228,228,201,228]]},\n{"id":"gc-14","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",120,120,102],["petal",120,90,136,60,120,24,104,60],["petal",135,94,164,76,168,37,136,60],["petal",146,105,180,104,203,72,164,76],["petal",150,120,180,136,216,120,180,104],["petal",146,135,164,164,203,168,180,136],["petal",135,146,136,180,168,203,164,164],["petal",120,150,104,180,120,216,136,180],["petal",105,146,76,164,72,203,104,180],["petal",94,135,60,136,37,168,76,164],["petal",90,120,60,104,24,120,60,136],["petal",94,105,76,76,37,72,60,104],["petal",105,94,104,60,72,37,76,76],["circle",120,120,30]]},\n{"id":"gc-15","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,120,12,120,120,12,120],["square",120,12,228,12,228,120,120,120],["square",12,120,120,120,120,228,12,228],["square",120,120,228,120,228,228,120,228],["king",43,108,97,108,97,100,89,96,93,62,85,53,89,43,80,47,76,37,80,31,70,22,60,31,64,37,60,47,51,43,55,53,47,62,51,96,43,100],["rook",143,108,197,108,197,100,189,96,185,56,194,50,194,30,183,30,183,38,175,38,175,30,165,30,165,38,157,38,157,30,146,30,146,50,155,56,151,96,143,100],["bishop",43,208,97,208,97,200,83,195,80,182,89,171,91,158,83,146,74,136,77,130,73,123,67,123,63,130,66,136,57,146,49,158,51,171,60,182,57,195,43,200],["queen",143,208,197,208,197,200,189,196,203,145,183,164,178,133,170,160,162,133,157,164,137,145,151,196,143,200]]},\n{"id":"gc-16","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",20,20,60,20,60,60,20,60],["square",60,20,100,20,100,60,60,60],["square",100,20,140,20,140,60,100,60],["square",140,20,180,20,180,60,140,60],["square",180,20,220,20,220,60,180,60],["square",20,60,60,60,60,100,20,100],["square",60,60,100,60,100,100,60,100],["square",100,60,140,60,140,100,100,100],["square",140,60,180,60,180,100,140,100],["square",180,60,220,60,220,100,180,100],["square",20,100,60,100,60,140,20,140],["square",60,100,100,100,100,140,60,140],["square",100,100,140,100,140,140,100,140],["square",140,100,180,100,180,140,140,140],["square",180,100,220,100,220,140,180,140],["square",20,140,60,140,60,180,20,180],["square",60,140,100,140,100,180,60,180],["square",100,140,140,140,140,180,100,180],["square",140,140,180,140,180,180,140,180],["square",180,140,220,140,220,180,180,180],["square",20,180,60,180,60,220,20,220],["square",60,180,100,180,100,220,60,220],["square",100,180,140,180,140,220,100,220],["square",140,180,180,180,180,220,140,220],["square",180,180,220,180,220,220,180,220],["circle",80,40,14],["circle",160,40,14],["circle",40,80,14],["circle",200,80,14],["circle",40,160,14],["circle",200,160,14],["circle",80,200,14],["circle",160,200,14],["knight",110,136,132,136,132,132,130,130,131,122,130,114,127,108,123,104,121,100,118,103,114,106,110,110,107,116,108,120,111,121,115,119,118,117,118,122,114,127,112,132]]},\n{"id":"gc-17","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["pawn",25,223,53,223,53,219,48,217,44,205,48,203,48,199,44,198,46,195,47,190,45,186,42,184,37,184,34,186,32,190,32,195,34,198,31,199,31,203,34,205,30,217,25,219],["pawn",79,169,107,169,107,165,102,163,98,151,102,149,102,145,98,144,100,141,101,136,99,132,96,130,91,130,88,132,86,136,86,141,88,144,85,145,85,149,88,151,84,163,79,165],["pawn",133,115,161,115,161,111,156,109,152,97,156,95,156,91,152,90,154,87,155,82,153,78,150,76,145,76,142,78,140,82,140,87,142,90,139,91,139,95,142,97,138,109,133,111],["pawn",187,61,215,61,215,57,210,55,206,43,210,41,210,37,206,36,208,33,209,28,207,24,204,22,199,22,196,24,194,28,194,33,196,36,193,37,193,41,196,43,192,55,187,57]]},\n{"id":"gc-18","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",153,58,137,86,104,86,87,58,103,29,137,29],["hexagon",207,89,191,117,158,117,141,89,158,60,191,60],["hexagon",207,151,191,180,158,180,141,151,158,123,191,123],["hexagon",153,182,137,211,104,211,87,182,103,154,137,154],["hexagon",99,151,83,180,50,180,33,151,49,123,83,123],["hexagon",99,89,83,117,50,117,33,89,49,60,83,60],["hexagon",153,120,137,149,104,149,87,120,103,91,137,91]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b3,w)}}
B.asp.prototype={
b3(){var x=0,w=A.m(y.a1),v
var $async$b3=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTL('{"id":"star-connect-1","version":1,"canvas":240,"pictures":[\n{"id":"sc-01","figure":"knight","points":[74,202,174,202,166,168,170,118,151,76,128,41,108,64,82,83,55,118,70,141,108,122,93,168],"labels":[62,209,185,211,180,167,184,116,163,69,129,27,99,54,72,73,41,117,66,155,95,116,80,162],"details":[[105,87,5]]},\n{"id":"sc-02","figure":"knight","points":[178,202,59,202,70,176,66,141,74,106,89,76,105,53,112,30,132,49,155,64,178,87,197,114,185,137,158,133,132,122,151,164],"labels":[190,208,47,210,56,174,52,140,61,101,77,69,92,47,108,16,141,38,164,53,189,78,211,113,191,149,154,146,125,134,165,163],"details":[[135,72,5],[101,68,89,99,82,133]]},\n{"id":"sc-03","figure":"knight","points":[51,206,189,206,189,183,166,176,170,141,162,106,147,76,132,53,124,30,105,47,82,60,59,83,39,110,51,133,78,130,105,118,101,145,82,160,74,183,51,183],"labels":[41,216,199,216,200,175,178,168,184,140,175,101,159,69,145,47,128,16,97,36,74,49,48,74,25,109,44,145,82,144,92,113,110,134,68,157,66,172,41,173],"details":[[101,70,5],[135,64,147,95,155,130],[74,183,166,183]]},\n{"id":"sc-04","figure":"pawn","points":[66,202,174,202,158,176,139,141,158,126,143,106,147,80,132,53,108,53,93,80,97,106,82,126,101,141,82,176],"labels":[54,209,186,209,170,169,153,144,172,128,157,103,161,78,139,41,101,41,79,78,83,103,68,128,87,144,70,169],"details":[[82,176,158,176],[97,118,143,118]]},\n{"id":"sc-05","figure":"rook","points":[66,206,174,206,174,183,151,172,151,106,178,87,181,41,155,41,155,64,132,64,132,41,108,41,108,64,85,64,85,41,59,41,62,87,89,106,89,172,66,183],"labels":[56,216,184,216,186,176,163,165,163,112,190,94,191,31,145,31,145,54,144,71,125,29,98,31,98,54,97,71,78,29,49,31,50,94,77,112,77,165,54,176],"details":[[89,106,151,106],[89,172,151,172]]},\n{"id":"sc-06","figure":"knightMove","points":[74,191,97,191,120,191,120,168,120,145,120,122,120,99,143,99,166,99,166,76,166,53,143,53,120,53,97,53,74,53,74,76,74,99,74,122,74,145,74,168],"labels":[64,201,97,205,130,201,134,168,134,145,134,122,113,111,149,112,176,109,180,76,176,43,143,39,120,39,97,39,64,43,60,76,60,99,60,122,60,145,60,168],"details":[[74,145,120,145],[74,99,120,99],[120,53,120,99],[97,168,10],[143,76,10]]},\n{"id":"sc-07","figure":"bishop","points":[66,202,174,202,174,179,147,172,143,145,162,122,162,95,147,72,132,49,120,26,108,49,93,72,78,95,78,122,97,145,93,172,66,179],"labels":[56,212,184,212,185,170,157,163,157,143,175,127,175,91,159,64,144,42,120,12,96,42,81,64,65,91,65,127,84,149,80,168,55,170],"details":[[135,80,112,103],[97,145,143,145]]},\n{"id":"sc-08","figure":"rosette","points":[199,157,147,145,159,197,120,156,81,197,93,145,41,157,82,118,41,79,93,91,81,39,120,80,159,39,147,91,199,79,158,118],"labels":[211,164,157,155,166,209,120,170,74,209,83,155,29,164,68,118,29,72,83,81,74,27,120,66,166,27,157,81,211,72,172,118],"details":[[120,118,15]]},\n{"id":"sc-09","figure":"queen","points":[66,202,174,202,174,179,151,168,166,118,189,72,147,99,139,49,120,95,101,49,93,99,51,72,74,118,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,179,123,198,62,153,86,141,35,134,91,99,35,87,86,42,62,61,123,76,162,54,172],"details":[[74,118,166,118],[89,168,151,168]]},\n{"id":"sc-10","figure":"board","points":[43,195,82,195,120,195,158,195,197,195,197,156,197,118,197,80,197,41,158,41,120,41,82,41,43,41,43,80,43,118,43,156],"labels":[33,205,82,209,120,209,158,209,207,205,211,156,211,118,211,80,207,31,158,27,120,27,82,27,33,31,29,80,29,118,29,156],"details":[[82,41,82,195],[43,80,197,80],[120,41,120,195],[43,118,197,118],[158,41,158,195],[43,156,197,156]]},\n{"id":"sc-11","figure":"king","points":[66,202,174,202,174,179,151,168,166,114,147,87,132,68,139,41,120,26,101,41,108,68,93,87,74,114,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,180,112,158,79,146,65,152,37,120,12,88,37,94,65,82,79,60,112,76,162,54,172],"details":[[93,87,147,87],[74,114,166,114],[89,168,151,168]]},\n{"id":"sc-12","figure":"knight","points":[158,206,59,206,62,179,51,156,66,137,55,114,74,95,70,72,93,57,101,30,124,45,151,57,174,76,197,103,201,130,178,141,151,133,128,122,132,149,147,172],"labels":[169,214,49,215,48,181,37,154,52,135,41,112,61,91,57,66,82,49,96,17,131,33,158,45,184,66,210,97,213,137,179,155,146,146,119,133,126,162,160,166],"details":[[139,76,5],[185,118,3],[89,72,82,106,78,141]]},\n{"id":"sc-13","figure":"knightMove","points":[51,164,74,164,97,164,120,164,143,164,166,164,189,164,189,141,189,118,189,95,189,72,166,72,143,72,143,95,143,118,120,118,97,118,74,118,51,118,51,141],"labels":[41,174,74,178,97,178,120,178,143,178,166,178,199,174,203,141,203,118,203,95,199,62,166,58,133,62,129,95,150,106,114,105,97,104,74,104,41,108,37,141],"details":[[97,118,97,164],[143,118,143,164],[143,118,189,118],[74,141,10],[166,95,10]]},\n{"id":"sc-14","figure":"board","points":[120,206,142,184,164,162,186,140,208,118,186,96,164,74,142,52,120,30,98,52,76,74,54,96,32,118,54,140,76,162,98,184],"labels":[120,220,152,194,174,172,196,150,222,118,196,86,174,64,152,42,120,16,88,42,66,64,44,86,18,118,44,150,66,172,88,194],"details":[[142,184,54,96],[98,184,186,96],[164,162,76,74],[76,162,164,74],[186,140,98,52],[54,140,142,52]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b3,w)}}
B.aOK.prototype={
M_(d){return this.b8e(d)},
b8e(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$M_=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$M_)
case 3:t=f.a.h(0,"calm_corner.colour_path."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$M_,w)},
zG(d,e){return this.axJ(d,e)},
axJ(d,e){var x=0,w=A.m(y.H),v=this
var $async$zG=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$zG)
case 3:x=2
return A.c(g.dv("String","calm_corner.colour_path."+d,e),$async$zG)
case 2:return A.k(null,w)}})
return A.l($async$zG,w)}}
B.aOO.prototype={
pM(d){return this.b8f(d)},
b8f(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pM=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pM)
case 3:t=f.a.h(0,"calm_corner.colouring."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pM,w)},
mu(d,e){return this.axK(d,e)},
axK(d,e){var x=0,w=A.m(y.H),v=this
var $async$mu=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mu)
case 3:x=2
return A.c(g.dv("String","calm_corner.colouring."+d,e),$async$mu)
case 2:return A.k(null,w)}})
return A.l($async$mu,w)}}
B.aPj.prototype={
pM(d){return this.b8g(d)},
b8g(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pM=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pM)
case 3:t=f.a.h(0,"calm_corner.star_connect."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pM,w)},
mu(d,e){return this.axL(d,e)},
axL(d,e){var x=0,w=A.m(y.H),v=this
var $async$mu=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mu)
case 3:x=2
return A.c(g.dv("String","calm_corner.star_connect."+d,e),$async$mu)
case 2:return A.k(null,w)}})
return A.l($async$mu,w)}}
B.kR.prototype={
F(){return"PieceShape."+this.b}}
B.Kn.prototype={
gO(){return[this.a,this.b,this.c]}}
B.x6.prototype={
gO(){return[this.a,this.b,this.c]}}
B.a_k.prototype={
gO(){return[this.a,this.b,this.c]}}
B.eJ.prototype={
F(){return"ColouringShape."+this.b}}
B.Kt.prototype={
gvj(){var x=this.b
return x.length===3?x[0]-x[2]:this.HP(0)},
gzb(){var x=this.b
return x.length===3?x[1]-x[2]:this.HP(1)},
gavg(){var x=this.b
return x.length===3?x[0]+x[2]:this.HJ(0)},
gagu(){var x=this.b
return x.length===3?x[1]+x[2]:this.HJ(1)},
b2f(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b,j=k.length
if(j===3){x=e-k[0]
w=f-k[1]
v=k[2]
return x*x+w*w<=v*v}if(e<l.gvj()||e>l.gavg()||f<l.gzb()||f>l.gagu())return!1
u=j/2|0
for(t=u-1,s=!1,r=0;r<u;q=r+1,t=r,r=q){j=2*r
p=k[j]
o=k[j+1]
j=2*t
n=k[j]
m=k[j+1]
if(o>f!==m>f&&e<(n-p)*(f-o)/(m-o)+p)s=!s}return s},
HP(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v<t)t=v}return t},
HJ(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v>t)t=v}return t},
gO(){return[this.a,this.b]}}
B.x7.prototype={
bcr(d,e){var x,w
for(x=this.b,w=x.length-1;w>=0;--w)if(x[w].b2f(0,d,e))return w
return-1},
gO(){return[this.a,this.b]}}
B.a_m.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.j8.prototype={
F(){return"StarFigure."+this.b}}
B.zP.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d,x.e]}}
B.aa4.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.atQ.prototype={
aEp(d){var x,w,v,u,t
for(x=this.a.c,w=x.length,v=this.c,u=0;u<w;++u){t=x[u]
v[t.b]=u
v[t.c]=u}},
gacn(){var x=this.f
if(x==null||this.d[x].length===0)return null
return D.b.gar(this.d[x])},
rC(d){var x,w,v,u=this.d[d]
if(u.length<2)return!1
x=this.a.c[d]
w=D.b.gar(u)
v=x.b
if(w===(D.b.ga8(u)===v?x.c:v))w=D.b.ga8(u)===v||D.b.ga8(u)===x.c
else w=!1
return w},
gjj(){var x,w,v
for(x=this.d.length,w=0,v=0;v<x;++v)if(this.rC(v))++w
return w},
ad6(d,e){var x=this.a.b,w=D.e.dX(d,x),v=D.e.dX(e,x)
if(w===v)return Math.abs(d-e)===1
return Math.abs(w-v)===1&&D.e.U(d,x)===D.e.U(e,x)},
CF(d){var x,w=this,v=w.c[d]
if(v!==-1){w.PH(v)
w.a3y(v,d)
w.f=v;++w.r
return!0}x=w.b[d]
if(x!==-1){w.aaS(x,D.b.e7(w.d[x],d))
w.f=x;++w.r
return!0}return!1},
Lb(d){var x,w,v,u=this,t=u.f
if(t==null)return!1
x=u.d[t]
if(x.length===0||D.b.gar(x)===d)return!1
w=D.b.e7(x,d)
if(w>=0){u.aaS(t,w);++u.r
return!0}if(!u.ad6(D.b.gar(x),d)||u.rC(t))return!1
if(u.b[d]!==-1)return!1
v=u.c[d]
if(v!==-1&&v!==t)return!1
u.a3y(t,d);++u.r
return!0},
b5j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i==null||j.d[i].length===0)return!1
x=j.d[i]
if(D.b.l(x,d))return j.Lb(d)
w=j.a.b
for(v=2*w,u=j.b,t=!1,s=0;s<v;++s,t=!0){r=D.b.gar(x)
if(r===d)break
q=D.e.dX(d,w)-D.e.dX(r,w)
if(q>0)p=1
else p=q<0?-1:q
o=D.e.U(d,w)-D.e.U(r,w)
if(o>0)n=1
else n=o<0?-1:o
m=Math.abs(q)>=Math.abs(o)
if(m)l=p!==0?r+p*w:r+n
else l=n!==0?r+n:r+p*w
if(u[l]!==i&&j.Lb(l))continue
k=m?r+n:r+p*w
if(k!==r&&k!==l&&j.ad6(r,k)&&u[k]!==i&&j.Lb(k))continue
break}return t},
Z6(d){var x,w=this,v=w.f
if(v!=null){if(w.Lb(d)){if(w.rC(v))w.f=null
return!0}x=w.d[v]
if(x.length===1&&D.b.ga8(x)===d){w.PH(v)
if(w.f===v)w.f=null;++w.r
return!0}}if(w.CF(d))return!0
if(w.f!=null){w.f=null;++w.r
return!0}return!1},
Vr(){if(this.f!=null){this.f=null;++this.r}},
b1S(){var x,w,v=this
for(x=v.d.length,w=0;w<x;++w)v.PH(w)
v.f=null;++v.r},
a3y(d,e){this.d[d].push(e)
this.b[e]=d;++this.e},
aaS(d,e){var x,w,v=this.d[d]
for(x=e+1,w=this.b;v.length>x;){w[v.pop()]=-1;--this.e}},
PH(d){var x,w=this.d[d]
for(x=this.b;w.length!==0;){x[w.pop()]=-1;--this.e}}}
B.atT.prototype={
ne(d){if(d>=6)throw A.d(A.cY(d,0,5,"swatch",null))
if(d===this.d)return!1
this.d=d;++this.f
return!0},
akO(d){var x,w=this,v=w.b
A.biN(d,v.length,v,null,"region")
x=v[d]
if(x===w.d)return!1
w.a3B(A.a([new A.a4(d,x)],y.u))
w.PQ(d,w.d);++w.f
return!0},
q4(){var x,w,v,u,t,s,r,q=this.c
if(q.length===0)return!1
x=q.pop()
for(q=x.length,w=0;w<x.length;x.length===q||(0,A.C)(x),++w){v=x[w]
u=v.a
t=null
s=v.b
t=s
r=u
this.PQ(r,t)}++this.f
return!0},
a1(d){var x,w,v,u,t,s,r,q,p=this
if(p.e===0)return!1
x=A.a([],y.u)
for(w=p.b,v=w.length,u=0;u<v;++u){t=w[u]
if(t!==-1)x.push(new A.a4(u,t))}p.a3B(x)
for(w=x.length,s=0;s<x.length;x.length===w||(0,A.C)(x),++s){r=x[s].a
q=r
p.PQ(q,-1)}++p.f
return!0},
a3B(d){var x=this.c
x.push(d)
if(x.length>100)D.b.mr(x,0)},
PQ(d,e){var x=this.b,w=x[d]
if(w===e)return
if(w===-1)++this.e
else if(e===-1)--this.e
x[d]=e}}
B.aQs.prototype={
bw(d,e){var x=this.b
if(e!==(x===(this.a.c.length/2|0)?-1:x))return!1
this.b=x+1
return!0},
b86(d,e,f,g,h){var x,w,v,u,t,s=this,r=s.a.c,q=f-d,p=g-e,o=q*q+p*p,n=r.length/2|0,m=0
for(;;){x=s.b
w=x===n
if(!((w?-1:x)>=0))break
if(w)x=-1
w=2*x
v=r[w]
u=r[w+1]
t=o===0?0:D.f.c2(((v-d)*q+(u-e)*p)/o,0,1)
if(!s.aaP(x,d+t*q,e+t*p,h))break
s.bw(0,x);++m}return m},
aaP(d,e,f,g){var x,w,v=this.aa5(d,e,f)
if(v>g*g)return!1
for(x=this.a.c.length/2|0,w=0;w<x;++w)if(w!==d&&this.aa5(w,e,f)<v)return!1
return!0},
aa5(d,e,f){var x=this.a.c,w=2*d,v=e-x[w],u=f-x[w+1]
return v*v+u*u}}
B.a_j.prototype={
gkB(){var x=this.a
x=x==null?null:x.r
if(x==null)x=0
return x+(this.b?1073741824:0)},
sE6(d){var x,w=this
if(w.b)return
w.b=!0
x=w.a
if(x!=null)x.Vr()
w.xa()
w.ah()},
ng(){var x=this,w=x.a
if(w==null||x.b)return
w.b1S()
x.xa()
x.ah()},
avm(d){var x=this.a
if(x==null||this.b)return
if(x.Z6(d))this.ah()},
bbx(d){var x,w=this,v=w.a,u=w.c
if(v==null||w.b||u==null||d==null)return
if(d===w.d)return
w.d=d
x=!w.e
if(x){w.e=!0
if(v.gacn()!==u&&!v.CF(u)){w.c=null
return}}if(v.b5j(d)?!0:x)w.ah()},
bbz(){var x=this,w=x.a,v=x.c,u=x.e
x.xa()
if(w==null||x.b)return
if(!u){if(v!=null)x.avm(v)
return}if(w.f!=null){w.Vr()
x.ah()}},
xa(){this.d=this.c=null
this.e=!1}}
B.kn.prototype={}
B.Kl.prototype={
gO(){return D.aU}}
B.Ko.prototype={
gO(){return D.aU}}
B.tB.prototype={
gO(){return[this.a,this.b,this.c]}}
B.nS.prototype={
cT(){return this.azs()},
azs(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b3(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a0(C.Xc)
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
return A.c(s.y.M_(s.z),$async$cT)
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
p=q==null?-1:D.b.LR(n.c,new B.atR(o))
s.a3A(p<0?0:D.e.U(p+1,n.c.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tB))return
this.a3A(D.e.U(w.a+1,x.c.length))},
ng(){return this.as.ng()},
a3A(d){var x,w=this.Q.c[d]
this.a0(new B.tB(d,w,!1))
x=this.as
x.a=B.bE3(w)
x.b=!1
x.xa()
x.ah()},
aHG(){var x,w,v=this,u=v.c,t=!0
if(u instanceof B.tB)if(!u.c){t=v.as.a
if(t==null)t=null
else{x=t.e
w=t.a.b
t=x===w*w&&t.gjj()===t.d.length}t=t!==!0}if(t)return
t=u.a
x=u.b
v.a0(new B.tB(t,x,!0))
v.Gw(x.a)
v.as.sE6(!0)},
Gw(d){return this.aVV(d)},
aVV(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Gw=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.zG(t.z,d),$async$Gw)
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
return A.l($async$Gw,w)},
ai(){var x=this.as
x.S(this.ga3z())
x.af$=$.ar()
x.T$=0
return this.nh()}}
B.Kp.prototype={
gkB(){var x=this.a
x=x==null?null:x.f
if(x==null)x=0
return x+(this.b?1073741824:0)},
gahK(){if(!this.b){var x=this.a
x=x==null?null:x.e===0
x=x===!1}else x=!1
return x},
sE6(d){if(this.b)return
this.b=!0
this.ah()},
ne(d){var x=this.a
if(x!=null&&!this.b&&x.ne(d))this.ah()},
q4(){var x=this.a
if(x!=null&&!this.b&&x.q4())this.ah()},
a1(d){var x=this.a
if(x!=null&&!this.b&&x.a1(0))this.ah()}}
B.ko.prototype={}
B.Kq.prototype={
gO(){return D.aU}}
B.Ku.prototype={
gO(){return D.aU}}
B.tC.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.nT.prototype={
cT(){return this.azt()},
azt(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b3(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a0(C.Xe)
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
return A.c(s.y.pM(s.z),$async$cT)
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
p=q==null?-1:D.b.LR(n.d,new B.atU(o))
s.a3C(p<0?0:D.e.U(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
W9(){var x,w,v=this,u=v.c
if(!(u instanceof B.tC)||u.d||!v.as.gahK())return
v.as.sE6(!0)
x=u.a
w=u.b
v.a0(new B.tC(x,w,u.c,!0))
v.Gx(w.a)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tC))return
this.a3C(D.e.U(w.a+1,x.d.length))},
a3C(d){var x=this.Q,w=x.d[d],v=this.as,u=v.a,t=u==null?null:u.d
if(t==null)t=0
u=A.a([],y.c)
u=new B.atT(w,A.bH(w.b.length,-1,!1,y.S),u)
u.ne(t)
v.a=u
v.b=!1
v.ah()
this.a0(new B.tC(d,w,x.c,!1))},
Gx(d){return this.aVW(d)},
aVW(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Gx=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mu(t.z,d),$async$Gx)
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
return A.l($async$Gx,w)},
ai(){var x=this.as
x.af$=$.ar()
x.T$=0
return this.nh()}}
B.QH.prototype={
gaoC(){var x=this.a
x=x==null?null:x.b===(x.a.c.length/2|0)
return x===!0},
gkB(){var x,w=this.c,v=this.a
v=v==null?null:v.b
if(v==null)v=0
x=this.b?512:0
return w*1024+v+x},
sE6(d){var x=this
if(x.b)return
x.b=!0
x.d=null
x.e.sp(null)
x.ah()},
bbw(d,e){var x,w,v=this,u=v.a
if(u==null||v.b)return
v.d=d
x=u.b
if(x===(u.a.c.length/2|0))x=-1
w=x>=0&&u.aaP(x,d.a,d.b,e)&&u.bw(0,x)
v.aa7(d)
if(w)v.ah()},
bby(d,e){var x,w=this,v=w.a,u=w.d
if(v==null||w.b||u==null)return
w.d=d
x=v.b86(u.a,u.b,d.a,d.b,e)
w.aa7(d)
if(x>0)w.ah()},
aa7(d){var x=this.a,w=x.b
w=w>0&&w!==(x.a.c.length/2|0)&&!this.b?d:null
this.e.sp(w)},
m(){var x=this.e
x.af$=$.ar()
x.T$=0
this.eS()}}
B.kX.prototype={}
B.QI.prototype={
gO(){return D.aU}}
B.QK.prototype={
gO(){return D.aU}}
B.vl.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.p6.prototype={
cT(){return this.azy()},
azy(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$cT=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o={}
n=null
u=4
x=7
return A.c(s.x.b3(),$async$cT)
case 7:n=e
u=2
x=6
break
case 4:u=3
m=t.pop()
if((s.gbh().c&4)===0)s.a0(C.YC)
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
return A.c(s.y.pM(s.z),$async$cT)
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
p=q==null?-1:D.b.LR(n.d,new B.aQu(o))
s.aa8(p<0?0:D.e.U(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.vl))return
this.aa8(D.e.U(w.a+1,x.d.length))},
aa8(d){var x,w=this.Q,v=w.d[d]
this.a0(new B.vl(d,v,w.c,!1))
x=this.as
x.a=new B.aQs(v)
x.b=!1;++x.c
x.d=null
x.e.sp(null)
x.ah()},
aRU(){var x,w,v=this,u=v.c
if(!(u instanceof B.vl)||u.d||!v.as.gaoC())return
x=u.a
w=u.b
v.a0(new B.vl(x,w,u.c,!0))
v.Iv(w.a)
v.as.sE6(!0)},
Iv(d){return this.aVX(d)},
aVX(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$Iv=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mu(t.z,d),$async$Iv)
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
return A.l($async$Iv,w)},
ai(){var x,w=this.as
w.S(this.ga7A())
x=w.e
x.af$=$.ar()
x.T$=0
w.eS()
return this.nh()}}
B.BM.prototype={
C(d){var x=this,w=null,v=A.a5(d,D.m,y.J)
v.toString
return A.dK(A.dF(w,!0,w,A.o(v.gUt(),w,w,w,w,w,w,w,w,w)),A.cH(!0,A.iX(A.a([C.lr,D.a0,new B.GB(C.a6s,v.gUp(),v.gah0(),x.d,w),D.Z,new B.GB(C.a68,v.gUq(),v.gah5(),x.e,w),D.Z,new B.GB(C.a6J,v.gUr(),v.gahG(),x.f,w),D.aG,new B.wR(x.c,w)],y.p),C.ma,w,!1),D.M,!0))}}
B.GB.prototype={
C(d){var x=this,w=null,v=A.d_(x.c,w,w,w),u=A.o(x.d,w,w,w,w,w,w,w,w,w)
return A.e1(A.e4(!1,C.a3m,w,w,!0,w,w,w,!0,w,w,v,w,w,w,w,x.f,!1,w,w,w,w,A.o(x.e,w,w,w,w,w,w,w,w,w),w,u,w,w,w),D.bE,w,w,w,w)}}
B.ZI.prototype={
C(d){var x=A.a5(d,D.m,y.J)
x.toString
return A.eG(null,null,new B.asz(this,x),y.Z,y.x)}}
B.aiP.prototype={
C(d){var x,w=A.a5(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hP(new B.b6E(this,A.ac(d,!1,y.Z),w,x.ok))}}
B.a_n.prototype={
C(d){var x=A.a5(d,D.m,y.J)
x.toString
return A.eG(null,null,new B.atW(this,x),y.Y,y.P)}}
B.aet.prototype={
C(d){var x,w=A.a5(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hP(new B.aWV(this,A.ac(d,!1,y.Y),w,x.ok))}}
B.aa2.prototype={
C(d){var x=A.a5(d,D.m,y.J)
x.toString
return A.eG(null,null,new B.aQw(this,x),y.Q,y.bh)}}
B.alT.prototype={
C(d){var x,w=A.a5(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hP(new B.bap(this,A.ac(d,!1,y.Q),w,x.ok))}}
B.ZG.prototype={
C(d){var x,w,v=null,u=A.a5(d,D.m,y.J)
u.toString
x=A.y(d).ok
w=y.p
return A.cm(A.a([C.Zg,D.dm,A.cF(A.b3(A.a([A.o(u.gnL(),v,v,v,v,v,x.w,v,v,v),A.o(u.gUs(),v,v,v,v,v,x.z,v,v,v)],w),D.b0,v,D.q,D.z),1)],w),D.H,D.q,D.z,0)}}
B.wR.prototype={
C(d){var x=null,w=A.a5(d,D.m,y.J)
w.toString
return A.o(w.ah6(D.e.k(this.c),w.gnL()),x,x,x,x,x,A.y(d).ok.Q,D.E,x,x)}}
B.BN.prototype={
C(d){var x,w=null,v=A.a5(d,D.m,y.J)
v.toString
x=y.p
return A.b3(A.a([A.ag(w,w,A.o(v.gahJ(),w,w,w,w,w,A.y(d).ok.f,D.E,w,w),!1,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w),D.as,A.fM(D.eB,A.a([A.c4(A.o(v.gahg(),w,w,w,w,w,w,w,w,w),w,this.c,w),A.hR(A.o(v.gagQ(),w,w,w,w,w,w,w,w,w),w,this.d,w)],x),D.bw,8,12)],x),D.H,w,D.q,D.z)}}
B.ZH.prototype={
C(d){var x=null
return new A.jw(!0,A.eh(x,x,x,new B.ahH(A.y(d).ax.a===D.ax?C.yp:C.yo,x),new A.E(44,44)),x)}}
B.ahH.prototype={
aK(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=e.gdm(),g=h/2
$.X()
x=A.ae()
w=d.c
J.b0(w.save())
v=0+h
u=h*0.18
w.clipRRect(A.tg(A.hr(new A.D(0,0,v,v),new A.aU(u,u))),$.pB(),!0)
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
o.d=D.ci
o.e=D.dn
o.c=h*0.16
n=new A.ba(u.r,D.G,null,null,A.a([],y.v))
u=g*0.5
n.P(new A.co(u,u))
t=g*1.5
n.P(new A.aA(t,u))
n.P(new A.aA(t,t))
d.cN(n,o)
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
i=$.bm8()
d.cN(i[5],x)
d.cN(i[5],m)
w.restore()}},
dW(d){return d.b!==this.b}}
B.Kk.prototype={
a4(){return new B.SI()}}
B.SI.prototype={
aD(){var x,w=this
w.b0()
x=w.a.c
w.e=x.gkB()
x.am(w.gPP())},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gPP()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkB()}},
m(){this.a.c.S(this.gPP())
this.aF()},
aHF(){var x=this
if(!$.oY.gny().a||x.a.c.gkB()===x.e)return
x.a_(new B.aWK(x))},
a2U(d,e){var x,w,v,u=this.a.c.a,t=u==null?null:u.a.b
if(t==null||e<=0)return null
x=e/t
w=D.f.fl(d.a/x)
v=D.f.fl(d.b/x)
if(w<0||w>=t||v<0||v>=t)return null
return v*t+w},
C(d){var x,w,v,u,t=null,s=A.a5(d,D.m,y.J)
s.toString
x=d.aA(y.I).w
w=A.y(d).ax.a===D.ax?C.yp:C.yo
v=this.a.c
u=s.gagR()
return A.ag(t,t,A.ju(A.hP(new B.aWQ(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.Km.prototype={
a4P(d,e){var x,w,v,u,t,s,r,q=this
if(d.j(0,q.z)&&e===q.Q)return
q.z=d
q.Q=e
x=d.gdm()/e
q.ay=x
x=0+x*e
q.ax=new A.D(0,0,x,x)
w=e*e
v=J.a3J(w,y.z)
for(x=q.ay,u=0;u<w;++u){t=D.e.U(u,e)*x
s=D.e.dX(u,e)*x
v[u]=new A.D(t,s,t+x,s+x)}q.as=v
v=J.a3J(w,y.n)
for(x=q.as,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
v[u]=new A.n(s+(t.c-s)/2,r+(t.d-r)/2)}q.at=v},
aK(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.b.a
if(a2==null)return
x=a2.a
w=x.b
a1.a4P(a4,w)
v=x.c
u=w*w
for(x=a1.r,t=a2.b,s=a1.c,r=s.b,q=s.a,p=s.r,o=0;o<u;++o){x.r=((D.e.dX(o,w)+D.e.U(o,w)&1)===0?q:r).gp()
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
a3.hG(i[h[j-1]],i[h[j]],r)}}g=a2.f
f=a2.gacn()
r=g!=null
e=r&&p[g].length>0?p[g][0]:null
if(r&&f!=null&&a2.c[f]<0){t.r=m[v[g].a.a].gp()
r=a1.ay
t.c=r*0.12
a3.d_(a1.at[f],r*0.36,t)
x.r=s.d.gp()
a3.d_(a1.at[f],a1.ay*0.08,x)}for(l=0;l<q;++l){d=v[l]
a0=a2.rC(l)
x=d.b
t=d.a
a1.a7U(a3,x,t,a1.a9_(x,e,a0))
x=d.c
a1.a7U(a3,x,t,a1.a9_(x,e,a0))}},
a9_(d,e,f){if(d===e)return 0.12
return f?0.06:0},
a7U(d,e,f,g){var x,w,v,u,t,s=this,r=s.at[e],q=s.c,p=f.a,o=q.f[p],n=s.r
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
d.b4(x*0.82)
n.r=o.gp()
x=s.y
x.r=q.d.gp()
t=$.bm8()[p]
d.cN(t,n)
d.cN(t,x)
w.restore()},
gtq(){return this.gaHH()},
aHI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.a
if(e==null)return D.k_
x=e.a.b
h.a4P(d,x)
w=f.b
v=e.f
f=A.a([],y.s)
for(u=x*x,t=h.d,s=v!=null,r=y.a,q=h.e,p=e.b,o=e.c,n=0;n<u;++n){m=h.as[n]
l=B.bRN(t,e,n)
if(s)k=p[n]===v||o[n]===v
else k=!1
j=w?g:new B.atS(h,n)
i=w?g:new A.zD(t.gagW(),g)
f.push(new B.q_(new A.ad(n,r),m,new A.oZ(g,g,g,g,g,k,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g,g,g,g,g,i,q,g,g,g,j,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,D.n,g,g,g,g)))}return f},
dW(d){return d.b!==this.b||d.c!==this.c},
wa(d){var x=this
return d.f!==x.f||d.b!==x.b||d.d!==x.d||d.e!==x.e}}
B.a_l.prototype={}
B.atY.prototype={
b9f(d,e,f){this.GY(d)
return this.e.cc(e*6+f.a,new B.atZ(this,f,e))},
GY(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===n.a)return
n.a=d
n.e.a1(0)
x=A.a([],y.D)
for(w=d.b,v=w.length,u=0;u<v;++u)x.push(B.bE4(w[u]))
n.b=A.aX(x,y.i)
x=A.a([],y.A)
for(u=0;u<v;++u){t=w[u]
s=t.b
r=s.length===3
q=r?s[0]-s[2]:t.HP(0)
p=r?s[1]-s[2]:t.HP(1)
o=r?s[0]+s[2]:t.HJ(0)
x.push(new A.D(q,p,o,r?s[1]+s[2]:t.HJ(1)))}n.c=A.aX(x,y.z)
n.d=B.bRW(d)}}
B.Kr.prototype={
aK(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b.a
if(e==null||a0.gak(0))return
x=e.a
w=a0.gdm()/f.d
v=f.c
v.GY(x)
u=v.b
t=f.z
s=f.e
t.r=s.b.gp()
t.c=1.5/w
r=d.c
J.b0(r.save())
d.b4(w)
for(q=u.length,p=f.y,o=f.x,n=s.c,m=e.b,s=s.a,l=0;l<q;++l){k=u[l]
j=m[l]
if(j===-1){o.r=s.gp()
d.cN(k,o)}else{i=n[j]
h=C.jW[j]
o.r=i.a.gp()
p.r=i.b.gp()
p.b=B.boo(h)?D.aa:D.aO
p.c=1.4
d.cN(k,o)
J.b0(r.save())
g=k.e
if(g==null)g=k.e=new A.tx(k.glD().a.snapshot())
r.clipPath(g.a,$.pB(),!0)
d.cN(v.b9f(x,l,h),p)
r.restore()}d.cN(k,t)}r.restore()},
gtq(){return this.gaHJ()},
aHK(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.a
if(a2==null||a3.gak(0))return D.k_
x=a2.a
w=a3.gdm()/d.d
v=d.c
v.GY(x)
u=v.c
v.GY(x)
t=v.d
s=a1.b
a1=d.f
v=a2.d
r=a1.ahs(a1.K7(B.apo(a1,C.jX[v]),B.bl5(a1,C.jW[v])))
v=A.a([],y.s)
for(q=x.b,p=q.length,o=d.r,n=y.a,m=a2.b,l=0;l<p;++l){k=u[l]
j=t[l]
i=B.bRP(a1,q[l].a)
h=m[l]
g=h===-1?a1.gahq():a1.K7(B.apo(a1,C.jX[h]),B.bl5(a1,C.jW[h]))
j=j===0?a1.ahr(i,g):a1.ahp(i,j,g)
f=s?a0:new B.atX(d,l)
e=s?a0:new A.zD(r,a0)
v.push(new B.q_(new A.ad(l,n),new A.D(k.a*w,k.b*w,k.c*w,k.d*w),new A.oZ(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,e,o,a0,a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.n,a0,a0,a0,a0)))}return v},
dW(d){return d.b!==this.b||d.e!==this.e||d.d!==this.d},
wa(d){var x=this
return d.w!==x.w||d.b!==x.b||d.f!==x.f||d.r!==x.r}}
B.pV.prototype={
F(){return"ColouringPattern."+this.b}}
B.iN.prototype={}
B.a_o.prototype={}
B.Ks.prototype={
a4(){return new B.SJ(new B.atY(C.ai2,D.k1,D.bj,A.B(y.S,y.i)))}}
B.SJ.prototype={
aD(){var x,w=this
w.b0()
x=w.a.c
w.e=x.gkB()
x.am(w.gPR())},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gPR()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkB()}},
m(){this.a.c.S(this.gPR())
this.aF()},
aHL(){var x=this
if(!$.oY.gny().a||x.a.c.gkB()===x.e)return
x.a_(new B.aWR(x))},
C(d){var x,w,v,u,t=null,s=A.a5(d,D.m,y.J)
s.toString
x=d.aA(y.I).w
w=A.y(d).ax.a===D.ax?C.yq:C.yr
v=this.a.c
u=s.gaho()
return A.ag(t,t,A.ju(A.hP(new B.aWT(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.a_p.prototype={
C(d){var x,w=null,v=A.a5(d,D.m,y.J)
v.toString
x=A.y(d).ax.a===D.ax?C.yq:C.yr
return A.ag(w,w,new A.mT(new B.au1(this,v,x),w,this.c,w),!0,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,v.gahh(),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w)}}
B.am1.prototype={
aK(d,e){var x,w,v,u,t,s=this,r=e.gdm()/40,q=s.e,p=q?18:15,o=new A.ba($.X().r,D.G,null,null,A.a([],y.v))
o.P(new A.eE(A.e7(C.uo,p)))
x=d.c
J.b0(x.save())
d.b4(r)
w=A.ae()
v=s.b
w.r=v.a.gp()
d.cN(o,w)
J.b0(x.save())
d.Kg(o)
w=s.c
u=B.bon(w,A.e7(C.uo,p))
t=A.ae()
t.r=v.b.gp()
t.b=B.boo(w)?D.aa:D.aO
t.c=1.4
d.cN(u,t)
x.restore()
v=A.ae()
u=s.d
v.r=u.gp()
v.b=D.aa
v.c=(q?3.5:1.2)/r
d.cN(o,v)
if(q){q=A.ae()
q.r=u.gp()
q.b=D.aa
q.c=1.2/r
d.d_(C.uo,p+2.4,q)}x.restore()},
dW(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.j(0,x.d)||d.e!==x.e}}
B.aa3.prototype={}
B.aQv.prototype={}
B.aQt.prototype={
aa9(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(d===m.a)return
m.a=d
x=y.v
w=new A.ba($.X().r,D.G,l,l,A.a([],x))
v=y.g
u=A.a([],v)
for(t=d.c,s=t.length/2|0,r=0;r<s;++r){q=2*r
u.push(new A.n(t[q],t[q+1]))}t=y.n
u=A.a_(u,t)
w.P(new A.Be(u,!0))
m.b=w
w=$.X().r
m.c=new A.ba(w,D.G,l,l,A.a([],x))
m.d=new A.ba(w,D.G,l,l,A.a([],x))
m.e=new A.ba(w,D.G,l,l,A.a([],x))
for(x=d.e,w=x.length,p=0;p<w;++p){o=x[p]
u=J.aJ(o)
if(u.gD(o)===3){n=A.e7(new A.n(u.h(o,0),u.h(o,1)),u.h(o,2))
u=u.h(o,2)<=6?m.d:m.e
s=new A.eE(n)
u.r.push(s)
q=u.f
if(q!=null)s.c1(q)
u.dZ()}else{s=m.c
q=A.a([],v)
for(r=0;r<u.gD(o);r+=2)q.push(new A.n(u.h(o,r),u.h(o,r+1)))
u=A.a_(q,t)
u=new A.Be(u,!1)
s.r.push(u)
q=s.f
if(q!=null)u.c1(q)
s.dZ()}}m.PG()},
b9F(d,e,f,g,h){var x,w,v,u,t=this,s=null
t.aa9(d)
if(!J.f(t.r,new A.AI([e,f,h,g]))){t.PG()
t.r=new A.AI([e,f,h,g])
for(x=d.c.length/2|0,w=t.f,v=0;v<x;){++v
u=new A.vq(new A.fm(""+v,s,s,D.bc,s,s,s,s,s,s,new A.J(!0,f,s,h,g,s,e,D.mC,s,s,s,s,1,s,s,s,s,s,s,s,s,s,s,s,s,s)),D.aY,D.j,new A.iF(1),s,s,s,s,D.aZ,s,D.ce)
u.vi()
w.push(u)}}return t.f},
PG(){var x,w,v
for(x=this.f,w=x.length,v=0;v<x.length;x.length===w||(0,A.C)(x),++v)x[v].m()
D.b.a1(x)
this.r=null}}
B.QJ.prototype={
aK(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.d.a
if(a0==null||a2.gak(0))return
x=a0.a
w=B.btu(a2.gdm(),d.f,d.w)
v=w.a
u=v/8
t=d.Q
t.b=D.aO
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
v.aa9(x)
q=a0.b
p=x.c
o=p.length/2|0
if(q===o){q=a1.c
J.b0(q.save())
p=w.b
a1.b4(p)
t.b=D.aO
t.r=s.f.gp()
a1.cN(v.b,t)
o=v.d
t.r=s.d.gp()
a1.cN(o,t)
t.b=D.aa
t.e=D.dn
t.d=D.ci
o=w.d
t.c=o*0.8/p
a1.cN(v.c,t)
a1.cN(v.e,t)
v=v.b
t.c=o*1.2/p
a1.cN(v,t)
q.restore()
return}n=s.d
t.r=n.gp()
t.b=D.aa
m=w.d
t.c=m
t.d=D.ci
t.e=D.dn
if(q>1){l=new A.ba($.X().r,D.G,null,null,A.a([],y.v))
k=A.a([],y.g)
for(j=w.b,r=0;r<q;++r){i=2*r
k.push(new A.n(p[i]*j,p[i+1]*j))}k=A.a_(k,y.n)
l.P(new A.Be(k,!1))
a1.cN(l,t)}h=v.b9F(x,w.e,n,d.c,d.b)
for(v=w.c,m*=0.7,l=x.d,k=w.b,s=s.a,r=0;r<o;++r){j=2*r
i=j+1
g=new A.n(p[j]*k,p[i]*k)
t.b=D.aO
t.r=(r<q?n:s).gp()
a1.d_(g,v,t)
t.b=D.aa
t.c=Math.max(1.5,m)
t.r=n.gp()
a1.d_(g,v,t)
f=h[r]
j=l[j]*k
i=l[i]*k
t.b=D.aO
t.r=s.bi(0.85).gp()
a1.d_(new A.n(j,i),f.b.c/2+3,t)
e=f.b
f.aK(a1,new A.n(j-e.c/2,i-e.a.c.gc9()/2))}},
gtq(){return this.gaIZ()},
aJ_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=h.a
if(g==null||d.gak(0)||g.b===(g.a.c.length/2|0))return D.k_
x=g.a
w=d.gdm()/j.f
v=x.c
u=v.length/2|0
t=A.a([],y.s)
for(s=j.y,r=j.x,q=y.a,p=0;p<u;++p){o=2*p
o=A.e7(new A.n(v[o]*w,v[o+1]*w),28)
n=g.b
if(p<n)n=r.ah9(p+1,u)
else{if(n===u)n=-1
m=p+1
n=p===n?r.aha(m,u):r.ah8(m,u)}m=g.b
l=m===u
k=p===(l?-1:m)&&!h.b?new B.aQx(j,p):i
m=p===(l?-1:m)?new A.zD(r.gahb(),i):i
t.push(new B.q_(new A.ad(p,q),o,new A.oZ(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,n,i,i,i,i,i,i,i,i,i,i,i,m,s,new A.uy(p,i),i,i,k,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,D.n,i,i,i,i)))}return t},
dW(d){var x=this
return d.d!==x.d||d.r!==x.r||!d.w.j(0,x.w)||d.f!==x.f||d.b!=x.b},
wa(d){var x=this
return d.z!==x.z||d.d!==x.d||d.x!==x.x||d.y!==x.y}}
B.aa1.prototype={
aK(d,e){var x,w,v,u,t,s=this,r=s.b,q=r.a
if(q==null||e.gak(0)||q.b===(q.a.c.length/2|0)||r.b)return
x=B.btu(e.gdm(),s.d,D.au)
w=r.e.a
if(w!=null&&q.b>0){r=s.f
r.r=s.e.d.bi(0.45).gp()
r.c=x.d*0.75
v=x.b
d.hG(B.bxL(q.a,q.b-1,v),w.ao(0,v),r)}r=s.c.x
r===$&&A.b()
v=s.f
v.r=s.e.e.bi(0.9-0.4*r).gp()
v.c=Math.max(2,x.d*0.9)
u=q.a
t=q.b
if(t===(u.c.length/2|0))t=-1
d.d_(B.bxL(u,t,x.b),x.c+4+5*r,v)},
dW(d){var x=this
return d.b!==x.b||d.c!==x.c||d.e!==x.e||d.d!==x.d}}
B.QL.prototype={
a4(){var x=null,w=$.X().r,v=y.v
return new B.Wt(new B.aQt(new A.ba(w,D.G,x,x,A.a([],v)),new A.ba(w,D.G,x,x,A.a([],v)),new A.ba(w,D.G,x,x,A.a([],v)),new A.ba(w,D.G,x,x,A.a([],v)),A.a([],y.B)),x,x)}}
B.Wt.prototype={
gx0(){var x,w=this,v=w.e
if(v===$){x=A.bM(null,C.a2L,null,0.5,w)
w.e!==$&&A.ao()
w.e=x
v=x}return v},
aD(){var x,w=this
w.b0()
x=w.a.c
w.r=x.gkB()
x.am(w.gSb())},
ca(){var x,w=this
w.ea()
x=w.c
x.toString
w.w=!A.bG(x,D.Uv,y.E).w.ax
w.Tz()},
b1(d){var x,w,v=this
v.bv(d)
x=d.c
if(x!==v.a.c){w=v.gSb()
x.S(w)
v.a.c.am(w)
v.r=v.a.c.gkB()
v.Tz()}},
m(){var x=this
x.a.c.S(x.gSb())
x.gx0().m()
x.d.PG()
x.aEb()},
Tz(){var x,w,v=this
if(v.w){x=v.a.c
w=!x.b&&!x.gaoC()&&v.a.c.a!=null}else w=!1
if(w){x=v.gx0().r
x=!(x!=null&&x.a!=null)}else x=!1
if(x)v.gx0().auQ(!0)
else{if(!w){x=v.gx0().r
x=x!=null&&x.a!=null}else x=!1
if(x){x=v.gx0()
x.dK()
x.sp(0.5)}}},
aRW(){var x=this
x.Tz()
if(!$.oY.gny().a||x.a.c.gkB()===x.r)return
x.a_(new B.baq(x))},
C(d){var x,w,v,u,t,s=null,r=A.a5(d,D.m,y.J)
r.toString
x=d.aA(y.I).w
w=A.bE(d,D.b6)
v=w==null?s:w.gd3()
if(v==null)v=D.au
u=A.y(d).ax.a===D.ax?C.aIo:C.aIn
t=this.a.c
w=r.gahE()
return A.ag(s,s,A.ju(A.hP(new B.baw(this,t,u,v,r,x)),D.j),!0,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.n,s)},
a8F(d){var x
if(d===this.f){this.f=null
x=this.a.c
x.d=null
x.e.sp(null)}}}
B.XZ.prototype={
m(){var x=this,w=x.cA$
if(w!=null)w.S(x.gix())
x.cA$=null
x.aF()},
cu(){this.du()
this.dj()
this.iy()}}
B.my.prototype={
kW(d){this.A5(d)
this.W(D.dd)
this.lz(d.gcr())},
y4(d){},
jH(d){}}
B.q_.prototype={}
var z=a.updateTypes(["~()","M<q_>(E)","~(my)","BM(q)","cZ<nS>(q)","nS(q)","cZ<nT>(q)","nT(q)","cZ<p6>(q)","p6(q)","w(kR)","w(eJ)","w(j8)","w(x6)","w(x7)","w(zP)","jN(q,kn)","jN(q,ko)","jN(q,kX)","~(bR)","my({allowedButtonsFilter:w(t),supportedDevices:b8<lP>?})"])
B.bgi.prototype={
$0(){var x,w=this.a
if(!w.bp().gmX())return
x=this.b
x.bbD(new B.bgj(w))
x.dV()},
$S:0}
B.bgj.prototype={
$1(d){return d===this.a.bp()},
$S:270}
B.bgl.prototype={
$1(d){if(this.a.bp().gib())this.b.dQ(A.dJ(d,null,y.H))},
$S:883}
B.bgk.prototype={
$1(d){var x=this,w=x.a,v=x.b,u=x.e,t=x.f
return new B.BM(w,new B.bgf(v,x.c,x.d,u,w,t),new B.bgg(v,x.r,x.w,u,w,t),new B.bgh(v,x.x,x.y,u,w,t),null)},
$S:z+3}
B.bgf.prototype={
$0(){var x=this
return x.a.$1(new B.bge(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bge.prototype={
$1(d){var x=this
return A.fy(new B.ZI(x.d,x.e,null),new B.bgb(x.a,x.b,x.c),null,y.Z)},
$S:z+4}
B.bgb.prototype={
$1(d){var x=new B.a_j($.ar()),w=new B.nS(this.a,this.b,this.c,x,$.e0,C.Xb)
x.am(w.ga3z())
w.cT()
return w},
$S:z+5}
B.bgg.prototype={
$0(){var x=this
return x.a.$1(new B.bgd(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bgd.prototype={
$1(d){var x=this
return A.fy(new B.a_n(x.d,x.e,null),new B.bga(x.a,x.b,x.c),null,y.Y)},
$S:z+6}
B.bga.prototype={
$1(d){var x=new B.nT(this.a,this.b,this.c,new B.Kp($.ar()),$.e0,C.Xd)
x.cT()
return x},
$S:z+7}
B.bgh.prototype={
$0(){var x=this
return x.a.$1(new B.bgc(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bgc.prototype={
$1(d){var x=this
return A.fy(new B.aa2(x.d,x.e,null),new B.bg9(x.a,x.b,x.c),null,y.Q)},
$S:z+8}
B.bg9.prototype={
$1(d){var x,w=$.ar()
w=new B.QH(new A.cl(null,w),w)
x=new B.p6(this.a,this.b,this.c,w,$.e0,C.YB)
w.am(x.ga7A())
x.cT()
return x},
$S:z+9}
B.bdZ.prototype={
$1(d){return d.b===this.a},
$S:z+10}
B.be0.prototype={
$1(d){return d.b===this.a},
$S:z+11}
B.be_.prototype={
$1(d){return d.b===this.a.h(0,"figure")},
$S:z+12}
B.atR.prototype={
$1(d){return d.a===this.a.a},
$S:z+13}
B.atU.prototype={
$1(d){return d.a===this.a.a},
$S:z+14}
B.aQu.prototype={
$1(d){return d.a===this.a.a},
$S:z+15}
B.asz.prototype={
$2(d,e){var x,w=null,v=e instanceof B.tB,u=v&&!e.c,t=this.b,s=A.o(t.gUp(),w,w,w,w,w,w,w,w,w),r=A.a([],y.p)
if(u){x=t.gahH()
r.push(A.hK(w,w,w,C.a73,w,w,A.ac(d,!1,y.Z).gazz(),w,w,w,x,w))}s=A.dF(r,!0,w,s)
A:{if(e instanceof B.Kl){v=D.bD
break A}if(e instanceof B.Ko){v=A.ca(new A.aj(D.eb,A.o(t.gK8(),w,w,w,w,w,w,D.E,w,w),w),w,w)
break A}if(v){v=this.a
v=new B.aiP(e,v.c,v.d,w)
break A}v=w}return A.dK(s,A.cH(!0,v,D.M,!0))},
$S:z+16}
B.b6E.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.a([C.lr,D.a0,A.ca(A.jU(new B.Kk(v.as,C.aP3),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],y.p),t=x.a
if(t.c.c)u.push(new B.BN(v.ghw(),t.e,w))
else u.push(A.o(x.c.gahf(),w,w,w,w,w,x.d.z,D.E,w,w))
u.push(D.aG)
u.push(new B.wR(t.d,w))
return A.iw(A.b3(u,D.a7,w,D.q,D.z),C.ma)},
$S:125}
B.atW.prototype={
$2(d,e){var x=null,w=e instanceof B.tC,v=w&&!e.d,u=A.ac(d,!1,y.Y).as,t=this.b,s=A.o(t.gUq(),x,x,x,x,x,x,x,x,x),r=A.a([],y.p)
if(v)r.push(new A.mT(new B.atV(t,u),x,u,x))
s=A.dF(r,!0,x,s)
A:{if(e instanceof B.Kq){w=D.bD
break A}if(e instanceof B.Ku){w=A.ca(new A.aj(D.eb,A.o(t.gK8(),x,x,x,x,x,x,D.E,x,x),x),x,x)
break A}if(w){w=this.a
w=new B.aet(e,w.c,w.d,x)
break A}w=x}return A.dK(s,A.cH(!0,w,D.M,!0))},
$S:z+17}
B.atV.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.gahI(),t=this.b
if(!t.b){x=t.a
x=x==null?w:x.c.length!==0
x=x===!0}else x=!1
u=A.hK(w,w,w,D.Bh,w,w,x?t.gvS():w,w,w,w,u,w)
v=v.gagX()
if(!t.b){x=t.a
x=x==null?w:x.e===0
x=x===!1}else x=!1
return A.cm(A.a([u,A.hK(w,w,w,C.a7d,w,w,x?t.gahZ(t):w,w,w,w,v,w)],y.p),D.H,D.q,D.am,0)},
$S:885}
B.aWV.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=v.as,t=x.a,s=t.c,r=y.p,q=A.a([C.lr,D.a0,A.ca(A.jU(new B.Ks(u,s.c,C.aPN),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],r)
if(s.d)q.push(new B.BN(v.ghw(),t.e,w))
else{s=x.c
D.b.M(q,A.a([new B.a_p(u,w),D.as,A.ca(new A.mT(new B.aWU(v,s),w,u,w),w,w),D.as,A.o(s.gah4(),w,w,w,w,w,x.d.z,D.E,w,w)],r))}q.push(D.aG)
q.push(new B.wR(t.d,w))
return A.iw(A.b3(q,D.a7,w,D.q,D.z),C.ma)},
$S:125}
B.aWU.prototype={
$2(d,e){var x=null,w=this.a
w=w.as.gahK()?w.gW8():x
return A.c4(A.o(this.b.gah7(),x,x,x,x,x,x,x,x,x),x,w,x)},
$S:886}
B.aQw.prototype={
$2(d,e){var x=null,w=this.b,v=A.dF(x,!0,x,A.o(w.gUr(),x,x,x,x,x,x,x,x,x))
A:{if(e instanceof B.QI){w=D.bD
break A}if(e instanceof B.QK){w=A.ca(new A.aj(D.eb,A.o(w.gK8(),x,x,x,x,x,x,D.E,x,x),x),x,x)
break A}if(e instanceof B.vl){w=this.a
w=new B.alT(e,w.c,w.d,x)
break A}w=x}return A.dK(v,A.cH(!0,w,D.M,!0))},
$S:z+18}
B.bap.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.c,s=y.p,r=A.a([C.lr,D.a0,A.ca(A.jU(new B.QL(v.as,t.c,C.aPO),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a0],s),q=x.c,p=x.d
if(t.d){t=A.o(q.ahF(B.bRO(q,t.b.b)),w,w,w,w,w,p.w,D.E,w,w)
D.b.M(r,A.a([t,D.Z,new B.BN(v.ghw(),u.e,w)],s))}else r.push(A.o(q.gahD(),w,w,w,w,w,p.z,D.E,w,w))
r.push(D.aG)
r.push(new B.wR(u.d,w))
return A.iw(A.b3(r,D.a7,w,D.q,D.z),C.ma)},
$S:125}
B.bep.prototype={
$1(d){return d+1},
$S:63}
B.beq.prototype={
$0(){return 1},
$S:53}
B.ber.prototype={
$1(d){return d+1},
$S:63}
B.bes.prototype={
$0(){return 1},
$S:53}
B.aWK.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkB()},
$S:0}
B.aWQ.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),q=A.T([C.TZ,new A.cS(B.bwX(),new B.aWL(),y._)],y.w,y.U),p=t.a,o=t.b,n=p.e
$.X()
x=A.ae()
x.b=D.aO
w=A.ae()
w.b=D.aa
w.d=D.ci
w.e=D.dn
v=A.ae()
v.b=D.aa
u=A.ae()
u.b=D.aa
u.e=D.dn
u.c=0.035
return new A.is(A.yo(D.cU,new A.eN(A.eh(s,s,s,new B.Km(o,t.c,t.d,t.e,n,x,w,v,u,D.a_,D.k1,C.ai3,D.ap,o),new A.E(r,r)),s),new B.aWM(p,o),new B.aWN(p,o,r),new B.aWO(p,o,r),s,s,new B.aWP(p,o)),q,s,!1,s)},
$S:279}
B.aWL.prototype={
$1(d){},
$S:z+2}
B.aWN.prototype={
$1(d){var x,w=this.a
if(w.d!=null)return
w.d=d.gcr()
x=this.b
w=w.a2U(d.gem(),this.c)
x.xa()
x.d=x.c=w},
$S:67}
B.aWO.prototype={
$1(d){var x=this.a
if(d.gcr()===x.d)this.b.bbx(x.a2U(d.gem(),this.c))},
$S:291}
B.aWP.prototype={
$1(d){var x=this.a
if(d.gcr()===x.d){x.d=null
this.b.bbz()}},
$S:146}
B.aWM.prototype={
$1(d){var x,w,v=this.a
if(d.gcr()===v.d){v.d=null
v=this.b
x=v.e
v.xa()
w=v.a
if(x&&w!=null&&w.f!=null){w.Vr()
v.ah()}}},
$S:292}
B.atS.prototype={
$0(){return this.a.b.avm(this.b)},
$S:0}
B.atZ.prototype={
$0(){return B.bon(this.b,this.a.c[this.c])},
$S:890}
B.atX.prototype={
$0(){var x=this.a.b,w=x.a
if(w!=null&&!x.b&&w.akO(this.b))x.ah()
return null},
$S:0}
B.aWR.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkB()},
$S:0}
B.aWT.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),r=u.a,q=u.b,p=r.a.d,o=r.e
$.X()
x=A.ae()
x.b=D.aO
w=A.ae()
w.d=D.Tj
w.f=!0
v=A.ae()
v.b=D.aa
v.e=D.dn
return A.lw(D.b2,new A.eN(A.eh(t,t,t,new B.Kr(q,r.d,p,u.c,u.d,u.e,o,x,w,v,q),new A.E(s,s)),t),D.aW,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.aWS(r,s,q),t,t,t,t,t,t)},
$S:891}
B.aWS.prototype={
$1(d){var x,w,v,u,t,s=this.b
if(s<=0)return
x=this.a.a.d/s
s=this.c
w=d.b
v=s.a
u=!1
if(v!=null)if(!s.b){t=v.a.bcr(w.a*x,w.b*x)
w=t>=0&&v.akO(t)}else w=u
else w=u
if(w)s.ah()},
$S:49}
B.au1.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.c.a,l=m==null?o:m.d
if(l==null)l=0
m=A.a([],y.p)
for(x=y.W,w=this.b,v=this.c,u=v.c,v=v.b,t=0;t<6;++t){s=t===l
r=w.K7(B.apo(w,C.jX[t]),B.bl5(w,C.jW[t]))
q=u[t]
p=C.jW[t]
m.push(new A.iu(new A.oZ(o,o,o,o,o,s,!0,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.au_(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,D.n,o,o,o,o),!1,!1,o,!0,!1,new A.De(new A.cB(52,52,new A.xe(new B.am1(q,p,v,s,o),o,D.a_,o,o),o),new B.au0(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!1,D.iZ,28,o,o,o,o,o,o,o,o,!0,!1,o,!1,o,!0,o,o,o),new A.ad("calm_corner.swatch."+t,x)))}return A.fM(D.eB,m,D.bw,4,4)},
$S:892}
B.au_.prototype={
$0(){return this.a.c.ne(this.b)},
$S:0}
B.au0.prototype={
$0(){return this.a.c.ne(this.b)},
$S:0}
B.aQx.prototype={
$0(){var x=this.a.d,w=x.a
if(w!=null&&!x.b&&w.bw(0,this.b))x.ah()
return null},
$S:0}
B.baq.prototype={
$0(){var x=this.a
return x.r=x.a.c.gkB()},
$S:0}
B.baw.prototype={
$2(d,e){var x,w=this,v=null,u=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),t=u>0?w.a.a.d/u:0,s=28*t,r=new B.bax(t),q=A.T([C.TZ,new A.cS(B.bwX(),new B.bar(),y._)],y.w,y.U),p=w.a,o=w.b,n=p.a.d,m=w.c,l=p.r,k=y.X,j=d.aA(k)
if(j==null)j=D.m5
k=d.aA(k)
k=(k==null?D.m5:k).w.ghY()
$.X()
x=A.ae()
x.f=!0
x=A.eh(v,v,v,new B.QJ(j.w.d,k,o,p.d,n,m,w.d,w.e,w.f,l,x,o),new A.E(u,u))
l=p.gx0()
n=p.a.d
k=A.ae()
k.b=D.aa
k.d=D.ci
k.f=!0
return new A.is(A.yo(D.cU,A.hT(D.bY,A.a([new A.eN(x,v),new A.eN(A.eh(v,v,v,new B.aa1(o,l,n,m,k,new A.rX(A.a([o,o.e,l],y.M))),new A.E(u,u)),v)],y.p),D.a4,D.ca,v),new B.bas(p),new B.bat(p,u,o,r,s),new B.bau(p,o,r,s),v,v,new B.bav(p)),q,v,!1,v)},
$S:279}
B.bax.prototype={
$1(d){return d.ao(0,this.a)},
$S:89}
B.bar.prototype={
$1(d){},
$S:z+2}
B.bat.prototype={
$1(d){var x=this,w=x.a
if(w.f!=null||x.b<=0)return
w.f=d.gcr()
x.c.bbw(x.d.$1(d.gem()),x.e)},
$S:67}
B.bau.prototype={
$1(d){var x=this
if(d.gcr()===x.a.f)x.b.bby(x.c.$1(d.gem()),x.d)},
$S:291}
B.bav.prototype={
$1(d){return this.a.a8F(d.gcr())},
$S:146}
B.bas.prototype={
$1(d){return this.a.a8F(d.gcr())},
$S:292};(function aliases(){var x=B.XZ.prototype
x.aEb=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_0i,v=a._instance_1u,u=a.installStaticTearOff
var t
x(t=B.nS.prototype,"ghw","iI",0)
x(t,"gazz","ng",0)
x(t,"ga3z","aHG",0)
x(t=B.Kp.prototype,"gvS","q4",0)
w(t,"gahZ","a1",0)
x(t=B.nT.prototype,"gW8","W9",0)
x(t,"ghw","iI",0)
x(B.QH.prototype,"gex","m",0)
x(t=B.p6.prototype,"ghw","iI",0)
x(t,"ga7A","aRU",0)
x(B.SI.prototype,"gPP","aHF",0)
v(B.Km.prototype,"gaHH","aHI",1)
v(B.Kr.prototype,"gaHJ","aHK",1)
x(B.SJ.prototype,"gPR","aHL",0)
v(B.QJ.prototype,"gaIZ","aJ_",1)
x(B.Wt.prototype,"gSb","aRW",0)
u(B,"bwX",0,function(){return{allowedButtonsFilter:A.B6(),supportedDevices:null}},["$2$allowedButtonsFilter$supportedDevices","$0"],["bp3",function(){return B.bp3(A.B6(),null)}],20,0)
v(B.my.prototype,"gru","jH",19)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ty,[B.bgi,B.bgf,B.bgg,B.bgh,B.beq,B.bes,B.aWK,B.atS,B.atZ,B.atX,B.aWR,B.au_,B.au0,B.aQx,B.baq])
w(A.li,[B.bgj,B.bgl,B.bgk,B.bge,B.bgb,B.bgd,B.bga,B.bgc,B.bg9,B.bdZ,B.be0,B.be_,B.atR,B.atU,B.aQu,B.bep,B.ber,B.aWL,B.aWN,B.aWO,B.aWP,B.aWM,B.aWS,B.bax,B.bar,B.bat,B.bau,B.bav,B.bas])
w(A.L,[B.asn,B.aso,B.asp,B.aOK,B.aOO,B.aPj,B.atQ,B.atT,B.aQs,B.a_l,B.atY,B.iN,B.a_o,B.aa3,B.aQv,B.aQt,B.q_])
w(A.An,[B.kR,B.eJ,B.j8,B.pV])
w(A.qa,[B.Kn,B.x6,B.a_k,B.Kt,B.x7,B.a_m,B.zP,B.aa4,B.kn,B.ko,B.kX])
w(A.i9,[B.a_j,B.Kp,B.QH])
w(B.kn,[B.Kl,B.Ko,B.tB])
w(A.tF,[B.nS,B.nT,B.p6])
w(B.ko,[B.Kq,B.Ku,B.tC])
w(B.kX,[B.QI,B.QK,B.vl])
w(A.Y,[B.BM,B.GB,B.ZI,B.aiP,B.a_n,B.aet,B.aa2,B.alT,B.ZG,B.wR,B.BN,B.ZH,B.a_p])
w(A.tz,[B.asz,B.b6E,B.atW,B.atV,B.aWV,B.aWU,B.aQw,B.bap,B.aWQ,B.aWT,B.au1,B.baw])
w(A.Co,[B.ahH,B.Km,B.Kr,B.am1,B.QJ,B.aa1])
w(A.V,[B.Kk,B.Ks,B.QL])
w(A.a1,[B.SI,B.SJ,B.XZ])
v(B.Wt,B.XZ)
v(B.my,A.E1)
x(B.XZ,A.h9)})()
A.anm(b.typeUniverse,JSON.parse('{"a_j":{"al":[]},"nS":{"bt":["kn"],"dt":["kn"],"d0":["kn"],"bt.0":"kn"},"Kl":{"kn":[]},"Ko":{"kn":[]},"tB":{"kn":[]},"Kp":{"al":[]},"nT":{"bt":["ko"],"dt":["ko"],"d0":["ko"],"bt.0":"ko"},"Kq":{"ko":[]},"Ku":{"ko":[]},"tC":{"ko":[]},"QH":{"al":[]},"p6":{"bt":["kX"],"dt":["kX"],"d0":["kX"],"bt.0":"kX"},"QI":{"kX":[]},"QK":{"kX":[]},"vl":{"kX":[]},"BM":{"Y":[],"e":[]},"GB":{"Y":[],"e":[]},"ZI":{"Y":[],"e":[]},"aiP":{"Y":[],"e":[]},"a_n":{"Y":[],"e":[]},"aet":{"Y":[],"e":[]},"aa2":{"Y":[],"e":[]},"alT":{"Y":[],"e":[]},"ZG":{"Y":[],"e":[]},"wR":{"Y":[],"e":[]},"BN":{"Y":[],"e":[]},"ZH":{"Y":[],"e":[]},"ahH":{"al":[]},"Kk":{"V":[],"e":[]},"SI":{"a1":["Kk"]},"Km":{"al":[]},"Kr":{"al":[]},"Ks":{"V":[],"e":[]},"SJ":{"a1":["Ks"]},"a_p":{"Y":[],"e":[]},"am1":{"al":[]},"QJ":{"al":[]},"aa1":{"al":[]},"QL":{"V":[],"e":[]},"Wt":{"a1":["QL"]},"my":{"dH":[],"dS":[]}}'))
var y=(function rtii(){var x=A.a3
return{J:x("ke"),Z:x("nS"),K:x("x6"),k:x("a_k"),V:x("Kn"),x:x("kn"),Y:x("nT"),q:x("a_m"),F:x("x7"),m:x("Kt"),y:x("eJ"),P:x("ko"),X:x("tM"),I:x("hk"),o:x("xT"),_:x("cS<my>"),U:x("u_<dH>"),O:x("x<A>"),h:x("x<x6>"),l:x("x<Kn>"),d:x("x<x7>"),e:x("x<Kt>"),G:x("x<iN>"),s:x("x<q_>"),c:x("x<M<+(t,t)>>"),r:x("x<M<t>>"),M:x("x<al>"),g:x("x<n>"),D:x("x<uD>"),v:x("x<cT>"),u:x("x<+(t,t)>"),A:x("x<D>"),R:x("x<zP>"),B:x("x<vq>"),p:x("x<e>"),t:x("x<t>"),j:x("M<@>"),L:x("M<t>"),f:x("bg<p,L?>"),E:x("iY"),n:x("n"),i:x("uD"),aU:x("kR"),z:x("D"),Q:x("p6"),bh:x("kX"),a1:x("aa4"),bI:x("zP"),N:x("p"),w:x("iA"),W:x("ad<p>"),a:x("ad<t>"),b:x("at<eJ>"),bE:x("at<kR>"),C:x("at<j8>"),ay:x("HL"),S:x("t"),T:x("p?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.X5=new B.asn()
C.X6=new B.aso()
C.X7=new B.asp()
C.Xb=new B.Kl()
C.Xc=new B.Ko()
C.Xd=new B.Kq()
C.Xe=new B.Ku()
C.YB=new B.QI()
C.YC=new B.QK()
C.lr=new B.ZG(null)
C.Zg=new B.ZH(null)
C.a_Y=new A.A(1,0.9568627450980393,0.9254901960784314,0.8627450980392157,D.h)
C.a0J=new A.A(1,0.8784313725490196,0.8117647058823529,0.6823529411764706,D.h)
C.qj=new A.A(1,1,0.9921568627450981,0.9725490196078431,D.h)
C.qH=new A.A(1,0.23137254901960785,0.1843137254901961,0.1450980392156863,D.h)
C.a16=new A.A(1,0.5411764705882353,0.4549019607843137,0.34509803921568627,D.h)
C.a0z=new A.A(1,0,0.4117647058823529,0.3607843137254902,D.h)
C.a01=new A.A(1,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.ye=new A.A(1,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a_r=new A.A(1,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_6=new A.A(1,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.aee=x([C.a0z,C.a01,C.ye,C.a_r,C.a_6,D.qw],y.O)
C.a0X=new A.A(0.1411764705882353,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_b=new A.A(0.1411764705882353,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.a0D=new A.A(0.1411764705882353,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a0f=new A.A(0.1411764705882353,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_V=new A.A(0.1411764705882353,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.a_i=new A.A(0.1411764705882353,0.7019607843137254,0.14901960784313725,0.11764705882352941,D.h)
C.akT=x([C.a0X,C.a_b,C.a0D,C.a0f,C.a_V,C.a_i],y.O)
C.yo=new B.a_l(C.a_Y,C.a0J,C.qj,C.qH,C.a16,C.aee,C.akT)
C.a_u=new A.A(1,0.2196078431372549,0.24313725490196078,0.2823529411764706,D.h)
C.a08=new A.A(1,0.17254901960784313,0.18823529411764706,0.21568627450980393,D.h)
C.a14=new A.A(1,0.10196078431372549,0.11372549019607843,0.13333333333333333,D.h)
C.qE=new A.A(1,0.9490196078431372,0.9333333333333333,0.9019607843137255,D.h)
C.a_f=new A.A(1,0.4196078431372549,0.45098039215686275,0.5019607843137255,D.h)
C.a_z=new A.A(1,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_5=new A.A(1,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.yn=new A.A(1,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.ZR=new A.A(1,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0N=new A.A(1,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a_p=new A.A(1,1,0.5411764705882353,0.5019607843137255,D.h)
C.abG=x([C.a_z,C.a_5,C.yn,C.ZR,C.a0N,C.a_p],y.O)
C.a_q=new A.A(0.2,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_s=new A.A(0.2,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.a15=new A.A(0.2,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a11=new A.A(0.2,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0I=new A.A(0.2,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a0U=new A.A(0.2,1,0.5411764705882353,0.5019607843137255,D.h)
C.a9I=x([C.a_q,C.a_s,C.a15,C.a11,C.a0I,C.a0U],y.O)
C.yp=new B.a_l(C.a_u,C.a08,C.a14,C.qE,C.a_f,C.abG,C.a9I)
C.y4=new A.A(1,0.14901960784313725,0.16470588235294117,0.19215686274509805,D.h)
C.a_w=new A.A(1,0.09019607843137255,0.33725490196078434,0.30980392156862746,D.h)
C.a_t=new A.A(1,0.6235294117647059,0.9098039215686274,0.8666666666666667,D.h)
C.a1G=new B.iN(C.a_w,C.a_t)
C.a0n=new A.A(1,0.35294117647058826,0.17647058823529413,0.4196078431372549,D.h)
C.a_M=new A.A(1,0.9019607843137255,0.7764705882352941,0.9411764705882353,D.h)
C.a1z=new B.iN(C.a0n,C.a_M)
C.a06=new A.A(1,0.13725490196078433,0.25882352941176473,0.43137254901960786,D.h)
C.a_8=new A.A(1,0.7372549019607844,0.8313725490196079,0.9803921568627451,D.h)
C.a1E=new B.iN(C.a06,C.a_8)
C.a_a=new A.A(1,0.43137254901960786,0.22745098039215686,0.07058823529411765,D.h)
C.a0t=new A.A(1,1,0.8235294117647058,0.6588235294117647,D.h)
C.a1F=new B.iN(C.a_a,C.a0t)
C.a_4=new A.A(1,0.15294117647058825,0.3215686274509804,0.16862745098039217,D.h)
C.ZY=new A.A(1,0.7490196078431373,0.9098039215686274,0.7254901960784313,D.h)
C.a1B=new B.iN(C.a_4,C.ZY)
C.a0R=new A.A(1,0.4392156862745098,0.1450980392156863,0.13333333333333333,D.h)
C.a04=new A.A(1,1,0.7607843137254902,0.7372549019607844,D.h)
C.a1v=new B.iN(C.a0R,C.a04)
C.ak1=x([C.a1G,C.a1z,C.a1E,C.a1F,C.a1B,C.a1v],y.G)
C.yq=new B.a_o(C.y4,C.qE,C.ak1)
C.a0e=new A.A(1,0.5607843137254902,0.8274509803921568,0.7843137254901961,D.h)
C.a17=new A.A(1,0,0.32941176470588235,0.2901960784313726,D.h)
C.a1y=new B.iN(C.a0e,C.a17)
C.a_R=new A.A(1,0.8274509803921568,0.6901960784313725,0.8784313725490196,D.h)
C.a_7=new A.A(1,0.3686274509803922,0.09019607843137255,0.5019607843137255,D.h)
C.a1x=new B.iN(C.a_R,C.a_7)
C.a_g=new A.A(1,0.6627450980392157,0.7686274509803922,0.9254901960784314,D.h)
C.a0a=new A.A(1,0.09019607843137255,0.24705882352941178,0.47843137254901963,D.h)
C.a1w=new B.iN(C.a_g,C.a0a)
C.a_y=new A.A(1,0.9647058823529412,0.7529411764705882,0.5568627450980392,D.h)
C.a__=new A.A(1,0.47843137254901963,0.18823529411764706,0,D.h)
C.a1D=new B.iN(C.a_y,C.a__)
C.a_1=new A.A(1,0.6862745098039216,0.8470588235294118,0.6509803921568628,D.h)
C.a_F=new A.A(1,0.11372549019607843,0.3215686274509804,0.12156862745098039,D.h)
C.a1A=new B.iN(C.a_1,C.a_F)
C.a_H=new A.A(1,0.9529411764705882,0.6666666666666666,0.6392156862745098,D.h)
C.a_D=new A.A(1,0.5411764705882353,0.10980392156862745,0.08235294117647059,D.h)
C.a1C=new B.iN(C.a_H,C.a_D)
C.a8S=x([C.a1y,C.a1x,C.a1w,C.a1D,C.a1A,C.a1C],y.G)
C.yr=new B.a_o(C.qj,C.qH,C.a8S)
C.ys=new B.pV(0,"dots")
C.yt=new B.pV(3,"checks")
C.a2L=new A.aP(14e5)
C.ma=new A.bj(16,12,16,16)
C.a3m=new A.bj(16,8,12,8)
C.a4k=new A.cG("Pack has no levels",null,null)
C.a4o=new A.cG("Pack has no pictures",null,null)
C.a4q=new A.cG("Level must be a JSON object",null,null)
C.zL=new A.cG("Picture must be a JSON object",null,null)
C.a4s=new A.cG("Pack needs id, version and levels",null,null)
C.zM=new A.cG("Pack needs id, version, canvas and pictures",null,null)
C.rY=new A.cG("Pack must be a JSON object",null,null)
C.a68=new A.aW(58033,"MaterialIcons",!1)
C.a6s=new A.aW(58977,"MaterialIcons",!1)
C.a6J=new A.aW(62264,"MaterialIcons",!1)
C.a6n=new A.aW(58673,"MaterialIcons",!1)
C.a73=new A.c1(C.a6n,null,null,null,null)
C.a6C=new A.aW(61782,"MaterialIcons",!1)
C.a7d=new A.c1(C.a6C,null,null,null,null)
C.a1b=new B.pV(1,"stripes")
C.a1c=new B.pV(2,"lines")
C.a1d=new B.pV(4,"grid")
C.a1e=new B.pV(5,"rings")
C.jW=x([C.ys,C.a1b,C.a1c,C.yt,C.a1d,C.a1e],A.a3("x<pV>"))
C.aCD=new B.kR(0,"king")
C.aCE=new B.kR(1,"queen")
C.aCF=new B.kR(2,"rook")
C.aCG=new B.kR(3,"bishop")
C.aCH=new B.kR(4,"knight")
C.aCI=new B.kR(5,"pawn")
C.jX=x([C.aCD,C.aCE,C.aCF,C.aCG,C.aCH,C.aCI],A.a3("x<kR>"))
C.ai3=x([],y.g)
C.ai2=x([],y.D)
C.aIp=new B.j8(0,"knight")
C.aIq=new B.j8(1,"pawn")
C.aIr=new B.j8(2,"rook")
C.aIs=new B.j8(3,"bishop")
C.aIt=new B.j8(4,"queen")
C.aIu=new B.j8(5,"king")
C.aIv=new B.j8(6,"knightMove")
C.aIw=new B.j8(7,"rosette")
C.aIx=new B.j8(8,"board")
C.at7=x([C.aIp,C.aIq,C.aIr,C.aIs,C.aIt,C.aIu,C.aIv,C.aIw,C.aIx],A.a3("x<j8>"))
C.a1f=new B.eJ(0,"border")
C.a1g=new B.eJ(1,"background")
C.a1n=new B.eJ(2,"square")
C.a1o=new B.eJ(3,"triangle")
C.a1p=new B.eJ(4,"diamond")
C.a1q=new B.eJ(5,"hexagon")
C.a1r=new B.eJ(6,"octagon")
C.a1s=new B.eJ(7,"rosette")
C.a1t=new B.eJ(8,"circle")
C.a1u=new B.eJ(9,"petal")
C.a1h=new B.eJ(10,"king")
C.a1i=new B.eJ(11,"queen")
C.a1j=new B.eJ(12,"rook")
C.a1k=new B.eJ(13,"bishop")
C.a1l=new B.eJ(14,"knight")
C.a1m=new B.eJ(15,"pawn")
C.atc=x([C.a1f,C.a1g,C.a1n,C.a1o,C.a1p,C.a1q,C.a1r,C.a1s,C.a1t,C.a1u,C.a1h,C.a1i,C.a1j,C.a1k,C.a1l,C.a1m],A.a3("x<eJ>"))
C.uo=new A.n(20,20)
C.aBc=new A.n(0.42,0.15)
C.aBg=new A.n(0.58,0.15)
C.aBh=new A.n(0.5,0.3)
C.aBj=new A.n(0.5,0.11)
C.aBv=new A.n(0.2,0.24)
C.aBz=new A.n(0.8,0.24)
C.aDH=new A.aU(0.04,0.04)
C.aEE=new A.D(0.46,0.06,0.54,0.3)
C.aEF=new A.D(0.37,0.12,0.63,0.2)
C.a_N=new A.A(1,0.9725490196078431,0.9490196078431372,0.9058823529411765,D.h)
C.a0i=new A.A(1,0.9372549019607843,0.8980392156862745,0.8274509803921568,D.h)
C.ZU=new A.A(1,0.8274509803921568,0.9019607843137255,0.8392156862745098,D.h)
C.aIn=new B.aa3(C.qj,C.a_N,C.a0i,C.qH,C.ye,C.ZU)
C.a0T=new A.A(1,0.17647058823529413,0.19607843137254902,0.2235294117647059,D.h)
C.a19=new A.A(1,0.13725490196078433,0.15294117647058825,0.17647058823529413,D.h)
C.ZS=new A.A(1,0.1803921568627451,0.2901960784313726,0.2235294117647059,D.h)
C.aIo=new B.aa3(C.y4,C.a0T,C.a19,C.qE,C.yn,C.ZS)
C.TZ=A.b_("my")
C.aP3=new A.ad("calm_corner.board",y.W)
C.aPN=new A.ad("calm_corner.picture",y.W)
C.aPO=new A.ad("calm_corner.star_picture",y.W)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bXW","bm8",()=>{var w,v=A.a([],y.D)
for(w=0;w<6;++w)v.push(B.bJf(C.jX[w]))
return v})})()};
(a=>{a["Zbj3AcNsQNKhsbLmlVjiNC9KfQ4="]=a.current})($__dart_deferred_initializers__);
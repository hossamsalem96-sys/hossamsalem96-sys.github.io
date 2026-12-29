((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
bxw(d,e){var x=null,w=new B.aOI(A.eb()),v=new B.aOM(A.eb()),u=new B.aPc(A.eb()),t=A.o3(),s=A.c7()
s.sf5(A.dy(new B.bgn(A.co(t),new B.bgo(s,d),C.Xe,w,e,new B.bgl(s,d),C.Xf,v,C.Xg,u),x,y.H))
return d.dE(s.bn())},
bgl:function bgl(d,e){this.a=d
this.b=e},
bgm:function bgm(d){this.a=d},
bgo:function bgo(d,e){this.a=d
this.b=e},
bgn:function bgn(d,e,f,g,h,i,j,k,l,m){var _=this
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
bgi:function bgi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgh:function bgh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bge:function bge(d,e,f){this.a=d
this.b=e
this.c=f},
bgj:function bgj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgg:function bgg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgd:function bgd(d,e,f){this.a=d
this.b=e
this.c=f},
bgk:function bgk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgf:function bgf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bgc:function bgc(d,e,f){this.a=d
this.b=e
this.c=f},
bTV(d){var x,w,v,u,t,s,r=D.G.dA(d,null)
if(!y.f.b(r))throw A.d(C.t6)
x=r.h(0,"id")
w=r.h(0,"version")
v=r.h(0,"levels")
if(typeof x!="string"||x.length===0||!A.bz(w)||!y.j.b(v))throw A.d(C.a4E)
u=J.aI(v)
if(u.gah(v))throw A.d(C.a4w)
t=A.aq(y.N)
s=A.a([],y.h)
for(u=u.ga0(v);u.q();)s.push(B.bQP(u.gK(),t))
return new B.a_l(x,w,A.aX(s,y.K))},
bQP(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null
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
i=A.y8(new A.aw(C.jZ,new B.be_(l),o))
if(i==null||!s.v(0,i))throw A.d(A.b6("Level "+x+": unknown or repeated shape "+A.v(l),f,f))
for(m=[k,j],h=0;h<2;++h){g=m[h]
if(!A.bz(g)||g<0||g>=p||!r.v(0,g))throw A.d(A.b6("Level "+x+": bad or shared cell "+A.v(g),f,f))}k.toString
A.dc(k)
j.toString
q.push(new B.Kl(i,k,A.dc(j)))}return new B.x7(x,w,A.aX(q,y.V))},
asj:function asj(){},
be_:function be_(d){this.a=d},
bTW(d){var x,w,v,u,t,s,r,q=D.G.dA(d,null)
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
for(t=t.ga0(u);t.q();)r.push(B.bQR(t.gK(),v,s))
return new B.a_n(x,w,v,A.aX(r,y.F))},
bQR(d,e,f){var x,w,v,u,t=null
if(!y.f.b(d))throw A.d(C.zQ)
x=d.h(0,"id")
w=d.h(0,"regions")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.b6("Picture id missing or repeated: "+A.v(x),t,t))
if(y.j.b(w)){v=J.aI(w)
v=v.gD(w)<2||v.gD(w)>64}else v=!0
if(v)throw A.d(A.b6("Picture "+x+": needs 2\u201364 regions",t,t))
v=A.a([],y.e)
for(u=J.aL(w);u.q();)v.push(B.bQS(u.gK(),e,x))
return new B.x8(x,A.aX(v,y.m))},
bQS(d,e,f){var x,w,v,u,t,s,r,q,p=null
if(!y.j.b(d)||J.i6(d))throw A.d(A.b6("Picture "+f+": a region is [shape, numbers]",p,p))
x=J.cE(d)
w=x.ga7(d)
v=A.y8(new A.aw(C.atu,new B.be1(w),y.b))
if(v==null)throw A.d(A.b6("Picture "+f+": unknown shape "+A.v(w),p,p))
u=A.a([],y.t)
for(x=x.iW(d,1),t=x.$ti,x=new A.bj(x,x.gD(0),t.i("bj<aN.E>")),t=t.i("aN.E");x.q();){s=x.d
if(s==null)s=t.a(s)
if(!A.bz(s))throw A.d(A.b6("Picture "+f+": "+A.v(w)+" has a bad number",p,p))
u.push(s)}x=A.aX(u,y.S)
r=new B.Kr(v,x)
t=u.length
q=t>=6&&(t&1)===0
x=x.length===3
if(!x&&!q)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" is not a circle or polygon",p,p))
if(x&&u[2]<=0)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" has no radius",p,p))
if(r.gvm()<0||r.gzi()<0||r.gavo()>e||r.gagR()>e)throw A.d(A.b6("Picture "+f+": "+A.v(w)+" leaves the grid",p,p))
return r},
ask:function ask(){},
be1:function be1(d){this.a=d},
bTX(d){var x,w,v,u,t,s,r,q=D.G.dA(d,null)
if(!y.f.b(q))throw A.d(C.t6)
x=q.h(0,"id")
w=q.h(0,"version")
v=q.h(0,"canvas")
u=q.h(0,"pictures")
if(typeof x!="string"||x.length===0||!A.bz(w)||!A.bz(v)||v<=0||!y.j.b(u)||J.i6(u))throw A.d(C.zR)
t=A.aq(y.N)
s=A.a([],y.R)
for(r=J.aL(u);r.q();)s.push(B.bQQ(r.gK(),v,t))
return new B.aa1(x,w,v,A.aX(s,y.bI))},
bQQ(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
if(!y.f.b(d))throw A.d(C.zQ)
x=d.h(0,"id")
if(typeof x!="string"||x.length===0||!f.v(0,x))throw A.d(A.b6("Picture id missing or repeated: "+A.v(x),h,h))
w=A.y8(new A.aw(C.atp,new B.be0(d),y.C))
if(w==null)throw A.d(A.b6("Picture "+x+": unknown figure "+A.v(d.h(0,"figure")),h,h))
v=B.bl9(d.h(0,"points"),e,x)
u=B.bl9(d.h(0,"labels"),e,x)
t=v.length
s=t/2|0
if((t&1)===1||s<3||s>40)throw A.d(A.b6("Picture "+x+": needs 3\u201340 dots",h,h))
if(u.length!==t)throw A.d(A.b6("Picture "+x+": one number place per dot",h,h))
r=d.h(0,"details")
if(r==null)r=D.b2
if(!y.j.b(r))throw A.d(A.b6("Picture "+x+": details must be a list",h,h))
t=A.a([],y.r)
for(q=J.aL(r),p="Picture "+x,o=p+": a detail is a polyline or a circle",p+=": a circle leaves the grid";q.q();){n=B.bl9(q.gK(),e,x)
m=n.length
l=m===3&&n[2]>0
k=m>=4&&(m&1)===0
if(!l&&!k)A.V(A.b6(o,h,h))
if(l){m=n[0]
j=n[2]
if(m-j>=0){i=n[1]
m=i-j<0||m+j>e||i+j>e}else m=!0}else m=!1
if(m)A.V(A.b6(p,h,h))
t.push(n)}return new B.zO(x,w,v,u,A.aX(t,y.L))},
bl9(d,e,f){var x,w,v,u=null
if(!y.j.b(d))throw A.d(A.b6("Picture "+f+": numbers must be a list",u,u))
x=A.a([],y.t)
for(w=J.aL(d);w.q();){v=w.gK()
if(!A.bz(v)||v<0||v>e)throw A.d(A.b6("Picture "+f+": "+A.v(v)+" is not on the grid",u,u))
x.push(v)}return A.aX(x,y.S)},
asl:function asl(){},
be0:function be0(d){this.a=d},
aOI:function aOI(d){this.a=d},
aOM:function aOM(d){this.a=d},
aPc:function aPc(d){this.a=d},
kP:function kP(d,e){this.a=d
this.b=e},
Kl:function Kl(d,e,f){this.a=d
this.b=e
this.c=f},
x7:function x7(d,e,f){this.a=d
this.b=e
this.c=f},
a_l:function a_l(d,e,f){this.a=d
this.b=e
this.c=f},
eK:function eK(d,e){this.a=d
this.b=e},
Kr:function Kr(d,e){this.a=d
this.b=e},
x8:function x8(d,e){this.a=d
this.b=e},
a_n:function a_n(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
j9:function j9(d,e){this.a=d
this.b=e},
zO:function zO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aa1:function aa1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bEe(d){var x,w,v,u,t,s=d.b
s*=s
x=y.S
w=A.bH(s,-1,!1,x)
x=A.bH(s,-1,!1,x)
v=d.c.length
u=J.a3K(v,y.L)
for(s=y.t,t=0;t<v;++t)u[t]=A.a([],s)
s=new B.atN(d,w,x,u)
s.aEn(d)
return s},
atN:function atN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=null
_.r=0},
atQ:function atQ(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
aQn:function aQn(d){this.a=d
this.b=0},
a_k:function a_k(d){var _=this
_.a=null
_.b=!1
_.d=_.c=null
_.e=!1
_.Y$=0
_.ai$=d
_.b0$=_.bc$=0},
kl:function kl(){},
Kj:function Kj(){},
Km:function Km(){},
tB:function tB(d,e,f){this.a=d
this.b=e
this.c=f},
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
atO:function atO(d){this.a=d},
Kn:function Kn(d){var _=this
_.a=null
_.b=!1
_.Y$=0
_.ai$=d
_.b0$=_.bc$=0},
km:function km(){},
Ko:function Ko(){},
Ks:function Ks(){},
tC:function tC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
nW:function nW(d,e,f,g,h,i){var _=this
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
QC:function QC(d,e){var _=this
_.a=null
_.b=!1
_.c=0
_.d=null
_.e=d
_.Y$=0
_.ai$=e
_.b0$=_.bc$=0},
kW:function kW(){},
QD:function QD(){},
QF:function QF(){},
vm:function vm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
p_:function p_(d,e,f,g,h,i){var _=this
_.x=d
_.y=e
_.z=f
_.Q=null
_.as=g
_.a=h
_.b=$
_.c=i
_.d=!1},
aQp:function aQp(d){this.a=d},
BN:function BN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Gy:function Gy(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ZJ:function ZJ(d,e,f){this.c=d
this.d=e
this.a=f},
asv:function asv(d,e){this.a=d
this.b=e},
aiR:function aiR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b6F:function b6F(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_o:function a_o(d,e,f){this.c=d
this.d=e
this.a=f},
atT:function atT(d,e){this.a=d
this.b=e},
atS:function atS(d,e){this.a=d
this.b=e},
aeu:function aeu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aWY:function aWY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aWX:function aWX(d,e){this.a=d
this.b=e},
aa_:function aa_(d,e,f){this.c=d
this.d=e
this.a=f},
aQr:function aQr(d,e){this.a=d
this.b=e},
alS:function alS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
baq:function baq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ZH:function ZH(d){this.a=d},
wS:function wS(d,e){this.c=d
this.a=e},
BO:function BO(d,e,f){this.c=d
this.d=e
this.a=f},
bwS(d,e){var x
switch(e.a){case 0:x=d.gKb()
break
case 1:x=d.gKe()
break
case 2:x=d.gKf()
break
case 3:x=d.gKa()
break
case 4:x=d.gKc()
break
case 5:x=d.gKd()
break
default:x=null}return x},
apm(d,e){var x
switch(e.a){case 0:x=d.gahq()
break
case 1:x=d.gaho()
break
case 2:x=d.gahk()
break
case 3:x=d.gahm()
break
case 4:x=d.gahl()
break
case 5:x=d.gahp()
break
default:x=null}return x},
bRZ(d,e,f){var x,w,v,u,t=e.a,s=t.b,r=D.e.dX(f,s)+1,q=D.e.T(f,s)+1,p=e.c[f]
if(p>=0){x=t.c[p].a
w=B.bwS(d,x)
v=B.apm(d,x)
return e.rw(p)?d.ahf(w,v,r,q):d.ahe(w,v,r,q)}u=e.b[f]
if(u>=0){x=t.c[u].a
return d.ahh(B.bwS(d,x),B.apm(d,x),r,q)}return d.ahg(r,q)},
blf(d,e){var x
switch(e.a){case 0:x=d.gahG()
break
case 1:x=d.gahK()
break
case 2:x=d.gahI()
break
case 3:x=d.gahF()
break
case 4:x=d.gahH()
break
case 5:x=d.gahJ()
break
default:x=null}return x},
bS0(d,e){var x
switch(e.a){case 0:x=d.gahR()
break
case 1:x=d.gahQ()
break
case 2:x=d.gahY()
break
case 3:x=d.gahZ()
break
case 4:x=d.gahT()
break
case 5:x=d.gahU()
break
case 6:x=d.gahV()
break
case 7:x=d.gahX()
break
case 8:x=d.gahS()
break
case 9:x=d.gahW()
break
case 10:x=d.gKb()
break
case 11:x=d.gKe()
break
case 12:x=d.gKf()
break
case 13:x=d.gKa()
break
case 14:x=d.gKc()
break
case 15:x=d.gKd()
break
default:x=null}return x},
bS7(d){var x,w,v,u,t,s=y.y,r=y.S,q=A.B(s,r)
for(x=d.b,w=x.length,v=0;v<w;++v)q.ZF(x[v].a,new B.beq(),new B.ber())
u=A.B(s,r)
s=A.a([],y.t)
for(v=0;v<w;++v){t=x[v].a
s.push(q.h(0,t)===1?0:u.ZF(t,new B.bes(),new B.bet()))}return A.aX(s,r)},
bS_(d,e){var x
switch(e.a){case 0:x=d.gKc()
break
case 1:x=d.gKd()
break
case 2:x=d.gKf()
break
case 3:x=d.gKa()
break
case 4:x=d.gKe()
break
case 5:x=d.gKb()
break
case 6:x=d.gahA()
break
case 7:x=d.gahB()
break
case 8:x=d.gahz()
break
default:x=null}return x},
beq:function beq(){},
ber:function ber(){},
bes:function bes(){},
bet:function bet(){},
ZI:function ZI(d){this.a=d},
ahH:function ahH(d,e){this.b=d
this.a=e},
Ki:function Ki(d,e){this.c=d
this.a=e},
SG:function SG(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aWN:function aWN(d){this.a=d},
aWT:function aWT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWO:function aWO(){},
aWQ:function aWQ(d,e,f){this.a=d
this.b=e
this.c=f},
aWR:function aWR(d,e,f){this.a=d
this.b=e
this.c=f},
aWS:function aWS(d,e){this.a=d
this.b=e},
aWP:function aWP(d,e){this.a=d
this.b=e},
Kk:function Kk(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
atP:function atP(d,e){this.a=d
this.b=e},
bJm(d){var x=new A.bd($.X().r,D.F,null,null,A.a([],y.v))
x.syq(D.F)
x.P(new A.eG(A.Et(0.2,0.8,0.8,0.92,C.aDX)))
switch(d.a){case 0:x.P(new A.fQ(C.aEU))
x.P(new A.fQ(C.aEV))
x.P(new A.cn(0.3,0.8))
x.P(new A.az(0.36,0.42))
x.P(new A.r5(0.5,0.28,0.64,0.42))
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
x.P(new A.eF(A.e6(C.aBM,0.05)))
x.P(new A.eF(A.e6(C.aBt,0.05)))
x.P(new A.eF(A.e6(C.aBx,0.05)))
x.P(new A.eF(A.e6(C.aBQ,0.05)))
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
case 3:x.P(new A.eF(A.e6(C.aBA,0.06)))
x.P(new A.cn(0.5,0.17))
x.P(new A.pQ(0.74,0.32,0.72,0.56,0.6,0.64))
x.P(new A.az(0.68,0.8))
x.P(new A.az(0.32,0.8))
x.P(new A.az(0.4,0.64))
x.P(new A.pQ(0.28,0.56,0.26,0.32,0.5,0.17))
x.P(new A.eq())
break
case 4:x.P(new A.cn(0.28,0.8))
x.P(new A.az(0.72,0.8))
x.P(new A.pQ(0.76,0.56,0.72,0.3,0.56,0.18))
x.P(new A.az(0.5,0.08))
x.P(new A.az(0.44,0.17))
x.P(new A.pQ(0.34,0.22,0.24,0.36,0.2,0.5))
x.P(new A.az(0.27,0.58))
x.P(new A.az(0.44,0.48))
x.P(new A.pQ(0.44,0.6,0.32,0.66,0.28,0.8))
x.P(new A.eq())
break
case 5:x.P(new A.eF(A.e6(C.aBy,0.14)))
x.P(new A.cn(0.42,0.42))
x.P(new A.az(0.58,0.42))
x.P(new A.r5(0.62,0.66,0.7,0.8))
x.P(new A.az(0.3,0.8))
x.P(new A.r5(0.38,0.66,0.42,0.42))
x.P(new A.eq())
break}return x},
a_m:function a_m(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bEf(d){var x,w,v,u,t,s=null,r=d.b,q=r.length
if(q===3){q=new A.bd($.X().r,D.F,s,s,A.a([],y.v))
q.P(new A.eF(A.e6(new A.n(r[0],r[1]),r[2])))
return q}x=$.X()
w=A.a([],y.v)
v=new A.bd(x.r,D.F,s,s,w)
v.syq(D.uH)
v.P(new A.cn(r[0],r[1]))
for(u=2;u<q;u+=2){x=new A.az(r[u],r[u+1])
w.push(x)
t=v.f
if(t!=null)x.c2(t)
v.dZ()}v.P(new A.eq())
return v},
atV:function atV(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g},
atW:function atW(d,e,f){this.a=d
this.b=e
this.c=f},
Kp:function Kp(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
atU:function atU(d,e){this.a=d
this.b=e},
boC(d){var x
A:{x=C.yx===d||C.yy===d
break A}return!x},
boB(d,e){var x,w,v,u,t,s=$.X(),r=A.a([],y.v),q=new A.bd(s.r,D.F,null,null,r),p=Math.floor(e.a/8)*8,o=Math.floor(e.b/8)*8,n=e.c+8,m=e.d+8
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
pM:function pM(d,e){this.a=d
this.b=e},
iM:function iM(d,e){this.a=d
this.b=e},
a_p:function a_p(d,e,f){this.a=d
this.b=e
this.c=f},
Kq:function Kq(d,e,f){this.c=d
this.d=e
this.a=f},
SH:function SH(d){var _=this
_.d=d
_.e=0
_.c=_.a=null},
aWU:function aWU(d){this.a=d},
aWW:function aWW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWV:function aWV(d,e,f){this.a=d
this.b=e
this.c=f},
a_q:function a_q(d,e){this.c=d
this.a=e},
atZ:function atZ(d,e,f){this.a=d
this.b=e
this.c=f},
atX:function atX(d,e){this.a=d
this.b=e},
atY:function atY(d,e){this.a=d
this.b=e},
am0:function am0(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
btF(d,e,f){return new B.aQq(d,d/e,D.f.bS(d*0.018,5,9),D.f.bS(d*0.008,2,4),Math.min(20,f.b3(D.f.bS(d*0.04,11,16))))},
bxS(d,e,f){var x=d.c,w=2*e
return new A.n(x[w]*f,x[w+1]*f)},
aa0:function aa0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aQq:function aQq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aQo:function aQo(d,e,f,g,h){var _=this
_.a=null
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null},
QE:function QE(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aQs:function aQs(d,e){this.a=d
this.b=e},
a9Z:function a9Z(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.a=i},
QG:function QG(d,e,f){this.c=d
this.d=e
this.a=f},
Wr:function Wr(d,e,f){var _=this
_.d=d
_.e=$
_.f=null
_.r=0
_.w=!0
_.fk$=e
_.cB$=f
_.c=_.a=null},
bar:function bar(d){this.a=d},
bax:function bax(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bay:function bay(d){this.a=d},
bas:function bas(){},
bau:function bau(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bav:function bav(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
baw:function baw(d){this.a=d},
bat:function bat(d){this.a=d},
XY:function XY(){},
bph(d,e){var x=y.S
return new B.mB(A.B(x,y.o),A.ei(x),null,e,d,A.B(x,y.ay))},
mB:function mB(d,e,f,g,h,i){var _=this
_.f=d
_.r=e
_.w=null
_.a=f
_.b=null
_.c=g
_.d=h
_.e=i},
pR:function pR(d,e,f){this.a=d
this.b=e
this.d=f}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[3],B)
C=c[10]
B.asj.prototype={
b6(){var x=0,w=A.m(y.k),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTV('{"id":"colour-path-1","version":1,"levels":[\n{"id":"cp-01","size":5,"pairs":[["pawn",6,13],["king",14,22],["knight",21,1],["rook",2,12]]},\n{"id":"cp-02","size":5,"pairs":[["bishop",16,8],["knight",9,1],["pawn",0,17],["king",12,18]]},\n{"id":"cp-03","size":5,"pairs":[["king",2,15],["bishop",20,11],["rook",6,24],["queen",19,4],["pawn",3,18]]},\n{"id":"cp-04","size":5,"pairs":[["knight",10,12],["bishop",13,17],["king",22,7],["rook",2,0]]},\n{"id":"cp-05","size":5,"pairs":[["bishop",22,15],["king",10,4],["queen",9,11],["rook",16,13],["knight",18,14]]},\n{"id":"cp-06","size":5,"pairs":[["queen",8,19],["knight",14,3],["bishop",2,20],["pawn",15,0],["rook",1,16]]},\n{"id":"cp-07","size":6,"pairs":[["bishop",23,2],["knight",1,24],["king",30,27],["rook",26,15],["queen",9,20]]},\n{"id":"cp-08","size":6,"pairs":[["queen",7,18],["pawn",19,10],["knight",16,25],["bishop",24,27],["rook",28,3]]},\n{"id":"cp-09","size":6,"pairs":[["knight",2,16],["rook",17,34],["king",28,8],["pawn",14,33],["bishop",32,19],["queen",13,18]]},\n{"id":"cp-10","size":6,"pairs":[["knight",26,30],["king",31,14],["queen",13,28],["rook",34,4],["pawn",3,18]]},\n{"id":"cp-11","size":6,"pairs":[["king",14,9],["bishop",8,11],["pawn",10,26],["knight",27,34],["queen",33,19],["rook",18,1]]},\n{"id":"cp-12","size":6,"pairs":[["pawn",25,18],["bishop",24,27],["king",21,9],["rook",15,7],["queen",13,11],["knight",17,28]]},\n{"id":"cp-13","size":7,"pairs":[["bishop",12,1],["queen",0,28],["rook",35,31],["knight",38,33],["king",26,40]]},\n{"id":"cp-14","size":7,"pairs":[["queen",40,34],["bishop",33,5],["king",4,16],["knight",23,29],["rook",36,1],["pawn",2,22]]},\n{"id":"cp-15","size":7,"pairs":[["queen",46,41],["bishop",34,31],["king",30,14],["rook",7,4],["pawn",5,11],["knight",10,8]]},\n{"id":"cp-16","size":7,"pairs":[["queen",0,35],["knight",42,25],["rook",18,4],["pawn",11,33],["king",40,32]]},\n{"id":"cp-17","size":7,"pairs":[["bishop",36,16],["king",17,12],["pawn",11,13],["rook",20,40],["knight",41,28],["queen",21,0]]},\n{"id":"cp-18","size":7,"pairs":[["queen",32,41],["pawn",40,24],["rook",31,42],["king",35,8],["bishop",9,4],["knight",3,28]]},\n{"id":"cp-19","size":8,"pairs":[["rook",63,42],["queen",41,58],["king",57,38],["pawn",46,22],["bishop",30,18],["knight",26,5]]},\n{"id":"cp-20","size":8,"pairs":[["bishop",34,59],["queen",51,53],["king",45,1],["pawn",9,20],["rook",28,39],["knight",31,21]]},\n{"id":"cp-21","size":8,"pairs":[["pawn",25,27],["knight",26,29],["queen",28,22],["bishop",14,43],["rook",51,33]]},\n{"id":"cp-22","size":8,"pairs":[["knight",45,20],["king",19,7],["rook",6,28],["queen",36,34],["bishop",42,40],["pawn",48,51]]},\n{"id":"cp-23","size":8,"pairs":[["bishop",22,44],["king",43,36],["rook",37,14],["pawn",15,9],["knight",1,33],["queen",41,24]]},\n{"id":"cp-24","size":8,"pairs":[["bishop",50,18],["pawn",10,16],["knight",24,58],["king",59,54],["queen",53,22],["rook",30,14]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.ask.prototype={
b6(){var x=0,w=A.m(y.q),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTW('{"id":"colouring-1","version":1,"canvas":240,"pictures":[\n{"id":"gc-01","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228]]},\n{"id":"gc-02","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,84,12,84,84,12,84],["square",84,12,156,12,156,84,84,84],["square",156,12,228,12,228,84,156,84],["square",12,84,84,84,84,156,12,156],["square",84,84,156,84,156,156,84,156],["square",156,84,228,84,228,156,156,156],["square",12,156,84,156,84,228,12,228],["square",84,156,156,156,156,228,84,228],["square",156,156,228,156,228,228,156,228],["circle",48,48,22],["circle",120,48,22],["circle",192,48,22],["circle",48,120,22],["circle",120,120,22],["circle",192,120,22],["circle",48,192,22],["circle",120,192,22],["circle",192,192,22]]},\n{"id":"gc-03","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["triangle",12,12,76,12,12,76],["triangle",228,12,228,76,164,12],["triangle",228,228,164,228,228,164],["triangle",12,228,12,164,76,228],["rosette",197,82,160,120,197,158,148,148,158,197,120,160,82,197,92,148,43,158,80,120,43,82,92,92,82,43,120,80,158,43,148,92],["circle",120,120,22]]},\n{"id":"gc-04","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["diamond",39,14,64,39,39,64,14,39],["diamond",93,14,118,39,93,64,68,39],["diamond",147,14,172,39,147,64,122,39],["diamond",201,14,226,39,201,64,176,39],["diamond",39,68,64,93,39,118,14,93],["diamond",93,68,118,93,93,118,68,93],["diamond",147,68,172,93,147,118,122,93],["diamond",201,68,226,93,201,118,176,93],["diamond",39,122,64,147,39,172,14,147],["diamond",93,122,118,147,93,172,68,147],["diamond",147,122,172,147,147,172,122,147],["diamond",201,122,226,147,201,172,176,147],["diamond",39,176,64,201,39,226,14,201],["diamond",93,176,118,201,93,226,68,201],["diamond",147,176,172,201,147,226,122,201],["diamond",201,176,226,201,201,226,176,201],["circle",66,66,11],["circle",120,66,11],["circle",174,66,11],["circle",66,120,11],["circle",120,120,11],["circle",174,120,11],["circle",66,174,11],["circle",120,174,11],["circle",174,174,11]]},\n{"id":"gc-05","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,84,12,48,48],["triangle",84,12,84,84,48,48],["triangle",84,84,12,84,48,48],["triangle",12,84,12,12,48,48],["triangle",84,12,156,12,120,48],["triangle",156,12,156,84,120,48],["triangle",156,84,84,84,120,48],["triangle",84,84,84,12,120,48],["triangle",156,12,228,12,192,48],["triangle",228,12,228,84,192,48],["triangle",228,84,156,84,192,48],["triangle",156,84,156,12,192,48],["triangle",12,84,84,84,48,120],["triangle",84,84,84,156,48,120],["triangle",84,156,12,156,48,120],["triangle",12,156,12,84,48,120],["triangle",84,84,156,84,120,120],["triangle",156,84,156,156,120,120],["triangle",156,156,84,156,120,120],["triangle",84,156,84,84,120,120],["triangle",156,84,228,84,192,120],["triangle",228,84,228,156,192,120],["triangle",228,156,156,156,192,120],["triangle",156,156,156,84,192,120],["triangle",12,156,84,156,48,192],["triangle",84,156,84,228,48,192],["triangle",84,228,12,228,48,192],["triangle",12,228,12,156,48,192],["triangle",84,156,156,156,120,192],["triangle",156,156,156,228,120,192],["triangle",156,228,84,228,120,192],["triangle",84,228,84,156,120,192],["triangle",156,156,228,156,192,192],["triangle",228,156,228,228,192,192],["triangle",228,228,156,228,192,192],["triangle",156,228,156,156,192,192]]},\n{"id":"gc-06","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["rook",80,179,160,179,160,166,149,161,143,102,156,92,156,61,140,61,140,74,127,74,127,61,113,61,113,74,100,74,100,61,84,61,84,92,97,102,91,161,80,166]]},\n{"id":"gc-07","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",12,156,66,156,66,192,12,192],["square",66,156,120,156,120,192,66,192],["square",120,156,174,156,174,192,120,192],["square",174,156,228,156,228,192,174,192],["square",12,192,66,192,66,228,12,228],["square",66,192,120,192,120,228,66,228],["square",120,192,174,192,174,228,120,228],["square",174,192,228,192,228,228,174,228],["pawn",27,155,59,155,59,149,53,147,49,133,53,131,53,127,49,125,51,121,52,116,49,112,46,109,40,109,37,112,34,116,35,121,37,125,33,127,33,131,37,133,33,147,27,149],["pawn",81,155,113,155,113,149,107,147,103,133,107,131,107,127,103,125,105,121,106,116,103,112,100,109,94,109,91,112,88,116,89,121,91,125,87,127,87,131,91,133,87,147,81,149],["pawn",135,155,167,155,167,149,161,147,157,133,161,131,161,127,157,125,159,121,160,116,157,112,154,109,148,109,145,112,142,116,143,121,145,125,141,127,141,131,145,133,141,147,135,149],["pawn",189,155,221,155,221,149,215,147,211,133,215,131,215,127,211,125,213,121,214,116,211,112,208,109,202,109,199,112,196,116,197,121,199,125,195,127,195,131,199,133,195,147,189,149],["circle",120,56,26]]},\n{"id":"gc-08","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",68,21,91,35,91,62,68,75,45,62,45,35],["hexagon",120,21,143,35,143,62,120,75,97,62,97,35],["hexagon",172,21,195,35,195,62,172,75,149,62,149,35],["hexagon",42,66,65,80,65,107,42,120,19,107,19,80],["hexagon",94,66,117,80,117,107,94,120,71,107,71,80],["hexagon",146,66,169,80,169,107,146,120,123,107,123,80],["hexagon",198,66,221,80,221,107,198,120,175,107,175,80],["hexagon",68,111,91,125,91,152,68,165,45,152,45,125],["hexagon",120,111,143,125,143,152,120,165,97,152,97,125],["hexagon",172,111,195,125,195,152,172,165,149,152,149,125],["hexagon",42,156,65,170,65,197,42,210,19,197,19,170],["hexagon",94,156,117,170,117,197,94,210,71,197,71,170],["hexagon",146,156,169,170,169,197,146,210,123,197,123,170],["hexagon",198,156,221,170,221,197,198,210,175,197,175,170]]},\n{"id":"gc-09","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["octagon",33,12,63,12,84,33,84,63,63,84,33,84,12,63,12,33],["octagon",105,12,135,12,156,33,156,63,135,84,105,84,84,63,84,33],["octagon",177,12,207,12,228,33,228,63,207,84,177,84,156,63,156,33],["octagon",33,84,63,84,84,105,84,135,63,156,33,156,12,135,12,105],["octagon",105,84,135,84,156,105,156,135,135,156,105,156,84,135,84,105],["octagon",177,84,207,84,228,105,228,135,207,156,177,156,156,135,156,105],["octagon",33,156,63,156,84,177,84,207,63,228,33,228,12,207,12,177],["octagon",105,156,135,156,156,177,156,207,135,228,105,228,84,207,84,177],["octagon",177,156,207,156,228,177,228,207,207,228,177,228,156,207,156,177],["diamond",84,63,105,84,84,105,63,84],["diamond",156,63,177,84,156,105,135,84],["diamond",84,135,105,156,84,177,63,156],["diamond",156,135,177,156,156,177,135,156]]},\n{"id":"gc-10","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,228,12,228,228,12,228],["diamond",120,12,228,120,120,228,12,120],["square",66,66,174,66,174,174,66,174],["diamond",120,66,174,120,120,174,66,120],["square",93,93,147,93,147,147,93,147],["circle",120,120,22]]},\n{"id":"gc-11","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",34,34,14],["circle",206,34,14],["circle",34,206,14],["circle",206,206,14],["circle",120,120,104],["circle",120,120,84],["circle",120,120,64],["queen",92,160,148,160,148,151,140,147,154,94,134,114,128,82,120,110,112,82,106,114,86,94,100,147,92,151]]},\n{"id":"gc-12","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["knight",95,168,37,168,37,158,42,154,39,132,42,113,50,96,61,86,65,74,72,84,83,90,93,102,102,117,100,126,92,130,82,124,72,120,74,132,85,145,90,158],["knight",145,168,203,168,203,158,198,154,201,132,198,113,190,96,179,86,175,74,168,84,157,90,147,102,138,117,140,126,148,130,158,124,168,120,166,132,155,145,150,158]]},\n{"id":"gc-13","regions":[["border",0,0,240,0,240,240,0,240],["triangle",12,12,39,12,12,66],["triangle",12,66,39,12,66,66],["triangle",39,12,93,12,66,66],["triangle",66,66,93,12,120,66],["triangle",93,12,147,12,120,66],["triangle",120,66,147,12,174,66],["triangle",147,12,201,12,174,66],["triangle",174,66,201,12,228,66],["triangle",201,12,228,12,228,66],["triangle",12,66,39,120,12,120],["triangle",12,66,66,66,39,120],["triangle",39,120,66,66,93,120],["triangle",66,66,120,66,93,120],["triangle",93,120,120,66,147,120],["triangle",120,66,174,66,147,120],["triangle",147,120,174,66,201,120],["triangle",174,66,228,66,201,120],["triangle",228,66,228,120,201,120],["triangle",12,120,39,120,12,174],["triangle",12,174,39,120,66,174],["triangle",39,120,93,120,66,174],["triangle",66,174,93,120,120,174],["triangle",93,120,147,120,120,174],["triangle",120,174,147,120,174,174],["triangle",147,120,201,120,174,174],["triangle",174,174,201,120,228,174],["triangle",201,120,228,120,228,174],["triangle",12,174,39,228,12,228],["triangle",12,174,66,174,39,228],["triangle",39,228,66,174,93,228],["triangle",66,174,120,174,93,228],["triangle",93,228,120,174,147,228],["triangle",120,174,174,174,147,228],["triangle",147,228,174,174,201,228],["triangle",174,174,228,174,201,228],["triangle",228,174,228,228,201,228]]},\n{"id":"gc-14","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["circle",120,120,102],["petal",120,90,136,60,120,24,104,60],["petal",135,94,164,76,168,37,136,60],["petal",146,105,180,104,203,72,164,76],["petal",150,120,180,136,216,120,180,104],["petal",146,135,164,164,203,168,180,136],["petal",135,146,136,180,168,203,164,164],["petal",120,150,104,180,120,216,136,180],["petal",105,146,76,164,72,203,104,180],["petal",94,135,60,136,37,168,76,164],["petal",90,120,60,104,24,120,60,136],["petal",94,105,76,76,37,72,60,104],["petal",105,94,104,60,72,37,76,76],["circle",120,120,30]]},\n{"id":"gc-15","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,120,12,120,120,12,120],["square",120,12,228,12,228,120,120,120],["square",12,120,120,120,120,228,12,228],["square",120,120,228,120,228,228,120,228],["king",43,108,97,108,97,100,89,96,93,62,85,53,89,43,80,47,76,37,80,31,70,22,60,31,64,37,60,47,51,43,55,53,47,62,51,96,43,100],["rook",143,108,197,108,197,100,189,96,185,56,194,50,194,30,183,30,183,38,175,38,175,30,165,30,165,38,157,38,157,30,146,30,146,50,155,56,151,96,143,100],["bishop",43,208,97,208,97,200,83,195,80,182,89,171,91,158,83,146,74,136,77,130,73,123,67,123,63,130,66,136,57,146,49,158,51,171,60,182,57,195,43,200],["queen",143,208,197,208,197,200,189,196,203,145,183,164,178,133,170,160,162,133,157,164,137,145,151,196,143,200]]},\n{"id":"gc-16","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["square",20,20,60,20,60,60,20,60],["square",60,20,100,20,100,60,60,60],["square",100,20,140,20,140,60,100,60],["square",140,20,180,20,180,60,140,60],["square",180,20,220,20,220,60,180,60],["square",20,60,60,60,60,100,20,100],["square",60,60,100,60,100,100,60,100],["square",100,60,140,60,140,100,100,100],["square",140,60,180,60,180,100,140,100],["square",180,60,220,60,220,100,180,100],["square",20,100,60,100,60,140,20,140],["square",60,100,100,100,100,140,60,140],["square",100,100,140,100,140,140,100,140],["square",140,100,180,100,180,140,140,140],["square",180,100,220,100,220,140,180,140],["square",20,140,60,140,60,180,20,180],["square",60,140,100,140,100,180,60,180],["square",100,140,140,140,140,180,100,180],["square",140,140,180,140,180,180,140,180],["square",180,140,220,140,220,180,180,180],["square",20,180,60,180,60,220,20,220],["square",60,180,100,180,100,220,60,220],["square",100,180,140,180,140,220,100,220],["square",140,180,180,180,180,220,140,220],["square",180,180,220,180,220,220,180,220],["circle",80,40,14],["circle",160,40,14],["circle",40,80,14],["circle",200,80,14],["circle",40,160,14],["circle",200,160,14],["circle",80,200,14],["circle",160,200,14],["knight",110,136,132,136,132,132,130,130,131,122,130,114,127,108,123,104,121,100,118,103,114,106,110,110,107,116,108,120,111,121,115,119,118,117,118,122,114,127,112,132]]},\n{"id":"gc-17","regions":[["border",0,0,240,0,240,240,0,240],["square",12,12,66,12,66,66,12,66],["square",66,12,120,12,120,66,66,66],["square",120,12,174,12,174,66,120,66],["square",174,12,228,12,228,66,174,66],["square",12,66,66,66,66,120,12,120],["square",66,66,120,66,120,120,66,120],["square",120,66,174,66,174,120,120,120],["square",174,66,228,66,228,120,174,120],["square",12,120,66,120,66,174,12,174],["square",66,120,120,120,120,174,66,174],["square",120,120,174,120,174,174,120,174],["square",174,120,228,120,228,174,174,174],["square",12,174,66,174,66,228,12,228],["square",66,174,120,174,120,228,66,228],["square",120,174,174,174,174,228,120,228],["square",174,174,228,174,228,228,174,228],["pawn",25,223,53,223,53,219,48,217,44,205,48,203,48,199,44,198,46,195,47,190,45,186,42,184,37,184,34,186,32,190,32,195,34,198,31,199,31,203,34,205,30,217,25,219],["pawn",79,169,107,169,107,165,102,163,98,151,102,149,102,145,98,144,100,141,101,136,99,132,96,130,91,130,88,132,86,136,86,141,88,144,85,145,85,149,88,151,84,163,79,165],["pawn",133,115,161,115,161,111,156,109,152,97,156,95,156,91,152,90,154,87,155,82,153,78,150,76,145,76,142,78,140,82,140,87,142,90,139,91,139,95,142,97,138,109,133,111],["pawn",187,61,215,61,215,57,210,55,206,43,210,41,210,37,206,36,208,33,209,28,207,24,204,22,199,22,196,24,194,28,194,33,196,36,193,37,193,41,196,43,192,55,187,57]]},\n{"id":"gc-18","regions":[["border",0,0,240,0,240,240,0,240],["background",12,12,228,12,228,228,12,228],["hexagon",153,58,137,86,104,86,87,58,103,29,137,29],["hexagon",207,89,191,117,158,117,141,89,158,60,191,60],["hexagon",207,151,191,180,158,180,141,151,158,123,191,123],["hexagon",153,182,137,211,104,211,87,182,103,154,137,154],["hexagon",99,151,83,180,50,180,33,151,49,123,83,123],["hexagon",99,89,83,117,50,117,33,89,49,60,83,60],["hexagon",153,120,137,149,104,149,87,120,103,91,137,91]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.asl.prototype={
b6(){var x=0,w=A.m(y.a1),v
var $async$b6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v=B.bTX('{"id":"star-connect-1","version":1,"canvas":240,"pictures":[\n{"id":"sc-01","figure":"knight","points":[74,202,174,202,166,168,170,118,151,76,128,41,108,64,82,83,55,118,70,141,108,122,93,168],"labels":[62,209,185,211,180,167,184,116,163,69,129,27,99,54,72,73,41,117,66,155,95,116,80,162],"details":[[105,87,5]]},\n{"id":"sc-02","figure":"knight","points":[178,202,59,202,70,176,66,141,74,106,89,76,105,53,112,30,132,49,155,64,178,87,197,114,185,137,158,133,132,122,151,164],"labels":[190,208,47,210,56,174,52,140,61,101,77,69,92,47,108,16,141,38,164,53,189,78,211,113,191,149,154,146,125,134,165,163],"details":[[135,72,5],[101,68,89,99,82,133]]},\n{"id":"sc-03","figure":"knight","points":[51,206,189,206,189,183,166,176,170,141,162,106,147,76,132,53,124,30,105,47,82,60,59,83,39,110,51,133,78,130,105,118,101,145,82,160,74,183,51,183],"labels":[41,216,199,216,200,175,178,168,184,140,175,101,159,69,145,47,128,16,97,36,74,49,48,74,25,109,44,145,82,144,92,113,110,134,68,157,66,172,41,173],"details":[[101,70,5],[135,64,147,95,155,130],[74,183,166,183]]},\n{"id":"sc-04","figure":"pawn","points":[66,202,174,202,158,176,139,141,158,126,143,106,147,80,132,53,108,53,93,80,97,106,82,126,101,141,82,176],"labels":[54,209,186,209,170,169,153,144,172,128,157,103,161,78,139,41,101,41,79,78,83,103,68,128,87,144,70,169],"details":[[82,176,158,176],[97,118,143,118]]},\n{"id":"sc-05","figure":"rook","points":[66,206,174,206,174,183,151,172,151,106,178,87,181,41,155,41,155,64,132,64,132,41,108,41,108,64,85,64,85,41,59,41,62,87,89,106,89,172,66,183],"labels":[56,216,184,216,186,176,163,165,163,112,190,94,191,31,145,31,145,54,144,71,125,29,98,31,98,54,97,71,78,29,49,31,50,94,77,112,77,165,54,176],"details":[[89,106,151,106],[89,172,151,172]]},\n{"id":"sc-06","figure":"knightMove","points":[74,191,97,191,120,191,120,168,120,145,120,122,120,99,143,99,166,99,166,76,166,53,143,53,120,53,97,53,74,53,74,76,74,99,74,122,74,145,74,168],"labels":[64,201,97,205,130,201,134,168,134,145,134,122,113,111,149,112,176,109,180,76,176,43,143,39,120,39,97,39,64,43,60,76,60,99,60,122,60,145,60,168],"details":[[74,145,120,145],[74,99,120,99],[120,53,120,99],[97,168,10],[143,76,10]]},\n{"id":"sc-07","figure":"bishop","points":[66,202,174,202,174,179,147,172,143,145,162,122,162,95,147,72,132,49,120,26,108,49,93,72,78,95,78,122,97,145,93,172,66,179],"labels":[56,212,184,212,185,170,157,163,157,143,175,127,175,91,159,64,144,42,120,12,96,42,81,64,65,91,65,127,84,149,80,168,55,170],"details":[[135,80,112,103],[97,145,143,145]]},\n{"id":"sc-08","figure":"rosette","points":[199,157,147,145,159,197,120,156,81,197,93,145,41,157,82,118,41,79,93,91,81,39,120,80,159,39,147,91,199,79,158,118],"labels":[211,164,157,155,166,209,120,170,74,209,83,155,29,164,68,118,29,72,83,81,74,27,120,66,166,27,157,81,211,72,172,118],"details":[[120,118,15]]},\n{"id":"sc-09","figure":"queen","points":[66,202,174,202,174,179,151,168,166,118,189,72,147,99,139,49,120,95,101,49,93,99,51,72,74,118,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,179,123,198,62,153,86,141,35,134,91,99,35,87,86,42,62,61,123,76,162,54,172],"details":[[74,118,166,118],[89,168,151,168]]},\n{"id":"sc-10","figure":"board","points":[43,195,82,195,120,195,158,195,197,195,197,156,197,118,197,80,197,41,158,41,120,41,82,41,43,41,43,80,43,118,43,156],"labels":[33,205,82,209,120,209,158,209,207,205,211,156,211,118,211,80,207,31,158,27,120,27,82,27,33,31,29,80,29,118,29,156],"details":[[82,41,82,195],[43,80,197,80],[120,41,120,195],[43,118,197,118],[158,41,158,195],[43,156,197,156]]},\n{"id":"sc-11","figure":"king","points":[66,202,174,202,174,179,151,168,166,114,147,87,132,68,139,41,120,26,101,41,108,68,93,87,74,114,89,168,66,179],"labels":[56,212,184,212,186,172,164,162,180,112,158,79,146,65,152,37,120,12,88,37,94,65,82,79,60,112,76,162,54,172],"details":[[93,87,147,87],[74,114,166,114],[89,168,151,168]]},\n{"id":"sc-12","figure":"knight","points":[158,206,59,206,62,179,51,156,66,137,55,114,74,95,70,72,93,57,101,30,124,45,151,57,174,76,197,103,201,130,178,141,151,133,128,122,132,149,147,172],"labels":[169,214,49,215,48,181,37,154,52,135,41,112,61,91,57,66,82,49,96,17,131,33,158,45,184,66,210,97,213,137,179,155,146,146,119,133,126,162,160,166],"details":[[139,76,5],[185,118,3],[89,72,82,106,78,141]]},\n{"id":"sc-13","figure":"knightMove","points":[51,164,74,164,97,164,120,164,143,164,166,164,189,164,189,141,189,118,189,95,189,72,166,72,143,72,143,95,143,118,120,118,97,118,74,118,51,118,51,141],"labels":[41,174,74,178,97,178,120,178,143,178,166,178,199,174,203,141,203,118,203,95,199,62,166,58,133,62,129,95,150,106,114,105,97,104,74,104,41,108,37,141],"details":[[97,118,97,164],[143,118,143,164],[143,118,189,118],[74,141,10],[166,95,10]]},\n{"id":"sc-14","figure":"board","points":[120,206,142,184,164,162,186,140,208,118,186,96,164,74,142,52,120,30,98,52,76,74,54,96,32,118,54,140,76,162,98,184],"labels":[120,220,152,194,174,172,196,150,222,118,196,86,174,64,152,42,120,16,88,42,66,64,44,86,18,118,44,150,66,172,88,194],"details":[[142,184,54,96],[98,184,186,96],[164,162,76,74],[76,162,164,74],[186,140,98,52],[54,140,142,52]]}\n]}')
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$b6,w)}}
B.aOI.prototype={
Mb(d){return this.b8i(d)},
b8i(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$Mb=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$Mb)
case 3:t=f.a.h(0,"calm_corner.colour_path."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Mb,w)},
zN(d,e){return this.axM(d,e)},
axM(d,e){var x=0,w=A.m(y.H),v=this
var $async$zN=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$zN)
case 3:x=2
return A.c(g.dq("String","calm_corner.colour_path."+d,e),$async$zN)
case 2:return A.k(null,w)}})
return A.l($async$zN,w)}}
B.aOM.prototype={
pJ(d){return this.b8j(d)},
b8j(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pJ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pJ)
case 3:t=f.a.h(0,"calm_corner.colouring."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pJ,w)},
mt(d,e){return this.axN(d,e)},
axN(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.dq("String","calm_corner.colouring."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.aPc.prototype={
pJ(d){return this.b8k(d)},
b8k(d){var x=0,w=A.m(y.T),v,u=this,t
var $async$pJ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.c(u.a.$0(),$async$pJ)
case 3:t=f.a.h(0,"calm_corner.star_connect."+d)
v=typeof t=="string"&&t.length!==0?t:null
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$pJ,w)},
mt(d,e){return this.axO(d,e)},
axO(d,e){var x=0,w=A.m(y.H),v=this
var $async$mt=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.c(v.a.$0(),$async$mt)
case 3:x=2
return A.c(g.dq("String","calm_corner.star_connect."+d,e),$async$mt)
case 2:return A.k(null,w)}})
return A.l($async$mt,w)}}
B.kP.prototype={
F(){return"PieceShape."+this.b}}
B.Kl.prototype={
gO(){return[this.a,this.b,this.c]}}
B.x7.prototype={
gO(){return[this.a,this.b,this.c]}}
B.a_l.prototype={
gO(){return[this.a,this.b,this.c]}}
B.eK.prototype={
F(){return"ColouringShape."+this.b}}
B.Kr.prototype={
gvm(){var x=this.b
return x.length===3?x[0]-x[2]:this.HY(0)},
gzi(){var x=this.b
return x.length===3?x[1]-x[2]:this.HY(1)},
gavo(){var x=this.b
return x.length===3?x[0]+x[2]:this.HR(0)},
gagR(){var x=this.b
return x.length===3?x[1]+x[2]:this.HR(1)},
b2f(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b,j=k.length
if(j===3){x=e-k[0]
w=f-k[1]
v=k[2]
return x*x+w*w<=v*v}if(e<l.gvm()||e>l.gavo()||f<l.gzi()||f>l.gagR())return!1
u=j/2|0
for(t=u-1,s=!1,r=0;r<u;q=r+1,t=r,r=q){j=2*r
p=k[j]
o=k[j+1]
j=2*t
n=k[j]
m=k[j+1]
if(o>f!==m>f&&e<(n-p)*(f-o)/(m-o)+p)s=!s}return s},
HY(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v<t)t=v}return t},
HR(d){var x,w,v,u=this.b,t=u[d]
for(x=d+2,w=u.length;x<w;x+=2){v=u[x]
if(v>t)t=v}return t},
gO(){return[this.a,this.b]}}
B.x8.prototype={
bcA(d,e){var x,w
for(x=this.b,w=x.length-1;w>=0;--w)if(x[w].b2f(0,d,e))return w
return-1},
gO(){return[this.a,this.b]}}
B.a_n.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.j9.prototype={
F(){return"StarFigure."+this.b}}
B.zO.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d,x.e]}}
B.aa1.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.atN.prototype={
aEn(d){var x,w,v,u,t
for(x=this.a.c,w=x.length,v=this.c,u=0;u<w;++u){t=x[u]
v[t.b]=u
v[t.c]=u}},
gacz(){var x=this.f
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
adj(d,e){var x=this.a.b,w=D.e.dX(d,x),v=D.e.dX(e,x)
if(w===v)return Math.abs(d-e)===1
return Math.abs(w-v)===1&&D.e.T(d,x)===D.e.T(e,x)},
CQ(d){var x,w=this,v=w.c[d]
if(v!==-1){w.PX(v)
w.a3P(v,d)
w.f=v;++w.r
return!0}x=w.b[d]
if(x!==-1){w.ab3(x,D.b.e7(w.d[x],d))
w.f=x;++w.r
return!0}return!1},
Lm(d){var x,w,v,u=this,t=u.f
if(t==null)return!1
x=u.d[t]
if(x.length===0||D.b.gar(x)===d)return!1
w=D.b.e7(x,d)
if(w>=0){u.ab3(t,w);++u.r
return!0}if(!u.adj(D.b.gar(x),d)||u.rw(t))return!1
if(u.b[d]!==-1)return!1
v=u.c[d]
if(v!==-1&&v!==t)return!1
u.a3P(t,d);++u.r
return!0},
b5k(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.f
if(i==null||j.d[i].length===0)return!1
x=j.d[i]
if(D.b.l(x,d))return j.Lm(d)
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
if(u[l]!==i&&j.Lm(l))continue
k=m?r+n:r+p*w
if(k!==r&&k!==l&&j.adj(r,k)&&u[k]!==i&&j.Lm(k))continue
break}return t},
Zq(d){var x,w=this,v=w.f
if(v!=null){if(w.Lm(d)){if(w.rw(v))w.f=null
return!0}x=w.d[v]
if(x.length===1&&D.b.ga7(x)===d){w.PX(v)
if(w.f===v)w.f=null;++w.r
return!0}}if(w.CQ(d))return!0
if(w.f!=null){w.f=null;++w.r
return!0}return!1},
VN(){if(this.f!=null){this.f=null;++this.r}},
b1S(){var x,w,v=this
for(x=v.d.length,w=0;w<x;++w)v.PX(w)
v.f=null;++v.r},
a3P(d,e){this.d[d].push(e)
this.b[e]=d;++this.e},
ab3(d,e){var x,w,v=this.d[d]
for(x=e+1,w=this.b;v.length>x;){w[v.pop()]=-1;--this.e}},
PX(d){var x,w=this.d[d]
for(x=this.b;w.length!==0;){x[w.pop()]=-1;--this.e}}}
B.atQ.prototype={
nh(d){if(d>=6)throw A.d(A.cZ(d,0,5,"swatch",null))
if(d===this.d)return!1
this.d=d;++this.f
return!0},
alc(d){var x,w=this,v=w.b
A.biV(d,v.length,v,null,"region")
x=v[d]
if(x===w.d)return!1
w.a3S(A.a([new A.a5(d,x)],y.u))
w.Q5(d,w.d);++w.f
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
this.Q5(r,t)}++this.f
return!0},
a2(d){var x,w,v,u,t,s,r,q,p=this
if(p.e===0)return!1
x=A.a([],y.u)
for(w=p.b,v=w.length,u=0;u<v;++u){t=w[u]
if(t!==-1)x.push(new A.a5(u,t))}p.a3S(x)
for(w=x.length,s=0;s<x.length;x.length===w||(0,A.C)(x),++s){r=x[s].a
q=r
p.Q5(q,-1)}++p.f
return!0},
a3S(d){var x=this.c
x.push(d)
if(x.length>100)D.b.mq(x,0)},
Q5(d,e){var x=this.b,w=x[d]
if(w===e)return
if(w===-1)++this.e
else if(e===-1)--this.e
x[d]=e}}
B.aQn.prototype={
bv(d,e){var x=this.b
if(e!==(x===(this.a.c.length/2|0)?-1:x))return!1
this.b=x+1
return!0},
b8a(d,e,f,g,h){var x,w,v,u,t,s=this,r=s.a.c,q=f-d,p=g-e,o=q*q+p*p,n=r.length/2|0,m=0
for(;;){x=s.b
w=x===n
if(!((w?-1:x)>=0))break
if(w)x=-1
w=2*x
v=r[w]
u=r[w+1]
t=o===0?0:D.f.bS(((v-d)*q+(u-e)*p)/o,0,1)
if(!s.ab0(x,d+t*q,e+t*p,h))break
s.bv(0,x);++m}return m},
ab0(d,e,f,g){var x,w,v=this.aai(d,e,f)
if(v>g*g)return!1
for(x=this.a.c.length/2|0,w=0;w<x;++w)if(w!==d&&this.aai(w,e,f)<v)return!1
return!0},
aai(d,e,f){var x=this.a.c,w=2*d,v=e-x[w],u=f-x[w+1]
return v*v+u*u}}
B.a_k.prototype={
gkz(){var x=this.a
x=x==null?null:x.r
if(x==null)x=0
return x+(this.b?1073741824:0)},
sEi(d){var x,w=this
if(w.b)return
w.b=!0
x=w.a
if(x!=null)x.VN()
w.xb()
w.ag()},
nj(){var x=this,w=x.a
if(w==null||x.b)return
w.b1S()
x.xb()
x.ag()},
avu(d){var x=this.a
if(x==null||this.b)return
if(x.Zq(d))this.ag()},
bbF(d){var x,w=this,v=w.a,u=w.c
if(v==null||w.b||u==null||d==null)return
if(d===w.d)return
w.d=d
x=!w.e
if(x){w.e=!0
if(v.gacz()!==u&&!v.CQ(u)){w.c=null
return}}if(v.b5k(d)?!0:x)w.ag()},
bbH(){var x=this,w=x.a,v=x.c,u=x.e
x.xb()
if(w==null||x.b)return
if(!u){if(v!=null)x.avu(v)
return}if(w.f!=null){w.VN()
x.ag()}},
xb(){this.d=this.c=null
this.e=!1}}
B.kl.prototype={}
B.Kj.prototype={
gO(){return D.b2}}
B.Km.prototype={
gO(){return D.b2}}
B.tB.prototype={
gO(){return[this.a,this.b,this.c]}}
B.nV.prototype={
cT(){return this.azu()},
azu(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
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
if((s.gaX().c&4)===0)s.W(C.Xl)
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
return A.c(s.y.Mb(s.z),$async$cT)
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
p=q==null?-1:D.b.M1(n.c,new B.atO(o))
s.a3R(p<0?0:D.e.T(p+1,n.c.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tB))return
this.a3R(D.e.T(w.a+1,x.c.length))},
nj(){return this.as.nj()},
a3R(d){var x,w=this.Q.c[d]
this.W(new B.tB(d,w,!1))
x=this.as
x.a=B.bEe(w)
x.b=!1
x.xb()
x.ag()},
aHG(){var x,w,v=this,u=v.c,t=!0
if(u instanceof B.tB)if(!u.c){t=v.as.a
if(t==null)t=null
else{x=t.e
w=t.a.b
t=x===w*w&&t.gjm()===t.d.length}t=t!==!0}if(t)return
t=u.a
x=u.b
v.W(new B.tB(t,x,!0))
v.GG(x.a)
v.as.sEi(!0)},
GG(d){return this.aVS(d)},
aVS(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$GG=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.zN(t.z,d),$async$GG)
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
x.S(this.ga3Q())
x.ai$=$.au()
x.Y$=0
return this.ly()}}
B.Kn.prototype={
gkz(){var x=this.a
x=x==null?null:x.f
if(x==null)x=0
return x+(this.b?1073741824:0)},
gai6(){if(!this.b){var x=this.a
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
a2(d){var x=this.a
if(x!=null&&!this.b&&x.a2(0))this.ag()}}
B.km.prototype={}
B.Ko.prototype={
gO(){return D.b2}}
B.Ks.prototype={
gO(){return D.b2}}
B.tC.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.nW.prototype={
cT(){return this.azv()},
azv(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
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
if((s.gaX().c&4)===0)s.W(C.Xn)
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
p=q==null?-1:D.b.M1(n.d,new B.atR(o))
s.a3T(p<0?0:D.e.T(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
b5E(){var x,w,v=this,u=v.c
if(!(u instanceof B.tC)||u.d||!v.as.gai6())return
v.as.sEi(!0)
x=u.a
w=u.b
v.W(new B.tC(x,w,u.c,!0))
v.GH(w.a)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.tC))return
this.a3T(D.e.T(w.a+1,x.d.length))},
a3T(d){var x=this.Q,w=x.d[d],v=this.as,u=v.a,t=u==null?null:u.d
if(t==null)t=0
u=A.a([],y.c)
u=new B.atQ(w,A.bH(w.b.length,-1,!1,y.S),u)
u.nh(t)
v.a=u
v.b=!1
v.ag()
this.W(new B.tC(d,w,x.c,!1))},
GH(d){return this.aVT(d)},
aVT(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$GH=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$GH)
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
return A.l($async$GH,w)},
a9(){var x=this.as
x.ai$=$.au()
x.Y$=0
return this.ly()}}
B.QC.prototype={
gap0(){var x=this.a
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
bbE(d,e){var x,w,v=this,u=v.a
if(u==null||v.b)return
v.d=d
x=u.b
if(x===(u.a.c.length/2|0))x=-1
w=x>=0&&u.ab0(x,d.a,d.b,e)&&u.bv(0,x)
v.aak(d)
if(w)v.ag()},
bbG(d,e){var x,w=this,v=w.a,u=w.d
if(v==null||w.b||u==null)return
w.d=d
x=v.b8a(u.a,u.b,d.a,d.b,e)
w.aak(d)
if(x>0)w.ag()},
aak(d){var x=this.a,w=x.b
w=w>0&&w!==(x.a.c.length/2|0)&&!this.b?d:null
this.e.sp(w)},
m(){var x=this.e
x.ai$=$.au()
x.Y$=0
this.eS()}}
B.kW.prototype={}
B.QD.prototype={
gO(){return D.b2}}
B.QF.prototype={
gO(){return D.b2}}
B.vm.prototype={
gO(){var x=this
return[x.a,x.b,x.c,x.d]}}
B.p_.prototype={
cT(){return this.azA()},
azA(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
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
if((s.gaX().c&4)===0)s.W(C.YK)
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
p=q==null?-1:D.b.M1(n.d,new B.aQp(o))
s.aal(p<0?0:D.e.T(p+1,n.d.length))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$cT,w)},
iI(){var x=this.Q,w=this.c
if(x==null||!(w instanceof B.vm))return
this.aal(D.e.T(w.a+1,x.d.length))},
aal(d){var x,w=this.Q,v=w.d[d]
this.W(new B.vm(d,v,w.c,!1))
x=this.as
x.a=new B.aQn(v)
x.b=!1;++x.c
x.d=null
x.e.sp(null)
x.ag()},
aRR(){var x,w,v=this,u=v.c
if(!(u instanceof B.vm)||u.d||!v.as.gap0())return
x=u.a
w=u.b
v.W(new B.vm(x,w,u.c,!0))
v.ID(w.a)
v.as.sEi(!0)},
ID(d){return this.aVU(d)},
aVU(d){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r
var $async$ID=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.c(t.y.mt(t.z,d),$async$ID)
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
return A.l($async$ID,w)},
a9(){var x,w=this.as
w.S(this.ga7P())
x=w.e
x.ai$=$.au()
x.Y$=0
w.eS()
return this.ly()}}
B.BN.prototype={
C(d){var x=this,w=null,v=A.a4(d,D.m,y.J)
v.toString
return A.dM(A.dH(w,w,A.o(v.gUP(),w,w,w,w,w,w,w,w,w)),A.cH(!0,A.hR(A.a([C.lr,D.a_,new B.Gy(C.a6K,v.gUL(),v.gahn(),x.d,w),D.Z,new B.Gy(C.a6q,v.gUM(),v.gahs(),x.e,w),D.Z,new B.Gy(C.a72,v.gUN(),v.gai2(),x.f,w),D.aG,new B.wS(x.c,w)],y.p),C.ma,w,!1),D.M,!0))}}
B.Gy.prototype={
C(d){var x=this,w=null,v=A.cT(x.c,w,w,w),u=A.o(x.d,w,w,w,w,w,w,w,w,w)
return A.dI(A.dL(!1,C.a3w,w,w,!0,w,w,w,!0,w,w,v,w,w,w,w,x.f,!1,w,w,w,w,A.o(x.e,w,w,w,w,w,w,w,w,w),w,u,w,w,w),D.bv,w,w,w,w)}}
B.ZJ.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.asv(this,x),y.Z,y.x)}}
B.aiR.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hQ(new B.b6F(this,A.ad(d,!1,y.Z),w,x.ok))}}
B.a_o.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.atT(this,x),y.Y,y.P)}}
B.aeu.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hQ(new B.aWY(this,A.ad(d,!1,y.Y),w,x.ok))}}
B.aa_.prototype={
C(d){var x=A.a4(d,D.m,y.J)
x.toString
return A.eH(null,null,new B.aQr(this,x),y.Q,y.bh)}}
B.alS.prototype={
C(d){var x,w=A.a4(d,D.m,y.J)
w.toString
x=A.y(d)
return A.hQ(new B.baq(this,A.ad(d,!1,y.Q),w,x.ok))}}
B.ZH.prototype={
C(d){var x,w,v=null,u=A.a4(d,D.m,y.J)
u.toString
x=A.y(d).ok
w=y.p
return A.cl(A.a([C.Zo,D.dp,A.cL(A.b_(A.a([A.o(u.gnM(),v,v,v,v,v,x.w,v,v,v),A.o(u.gUO(),v,v,v,v,v,x.z,v,v,v)],w),D.b_,v,D.q,D.z),1)],w),D.D,D.q,D.z,0)}}
B.wS.prototype={
C(d){var x=null,w=A.a4(d,D.m,y.J)
w.toString
return A.o(w.aht(D.e.k(this.c),w.gnM()),x,x,x,x,x,A.y(d).ok.Q,D.I,x,x)}}
B.BO.prototype={
C(d){var x,w=null,v=A.a4(d,D.m,y.J)
v.toString
x=y.p
return A.b_(A.a([A.ae(w,w,A.o(v.gai5(),w,w,w,w,w,A.y(d).ok.f,D.I,w,w),!1,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w),D.au,A.hb(D.eB,A.a([A.ce(A.o(v.gahD(),w,w,w,w,w,w,w,w,w),w,this.c,w),A.im(A.o(v.gahc(),w,w,w,w,w,w,w,w,w),w,this.d,w)],x),D.bA,8,12)],x),D.D,w,D.q,D.z)}}
B.ZI.prototype={
C(d){var x=null
return new A.jy(!0,A.eg(x,x,x,new B.ahH(A.y(d).ax.a===D.ax?C.yu:C.yt,x),new A.E(44,44)),x)}}
B.ahH.prototype={
aL(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=e.gdm(),g=h/2
$.X()
x=A.af()
w=d.c
J.b1(w.save())
v=0+h
u=h*0.18
w.clipRRect(A.tf(A.hs(new A.D(0,0,v,v),new A.aV(u,u))),$.pt(),!0)
for(v=this.b,u=v.b,t=v.a,s=0;s<4;++s){r=D.e.aI(s,2)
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
J.b1(w.save())
w.translate(j.a-q,j.b-q)
w.scale(l,l)
i=$.bmi()
d.cP(i[5],x)
d.cP(i[5],m)
w.restore()}},
dW(d){return d.b!==this.b}}
B.Ki.prototype={
a1(){return new B.SG()}}
B.SG.prototype={
aD(){var x,w=this
w.aZ()
x=w.a.c
w.e=x.gkz()
x.am(w.gQ4())},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gQ4()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gQ4())
this.aH()},
aHF(){var x=this
if(!$.oT.gnA().a||x.a.c.gkz()===x.e)return
x.V(new B.aWN(x))},
a3a(d,e){var x,w,v,u=this.a.c.a,t=u==null?null:u.a.b
if(t==null||e<=0)return null
x=e/t
w=D.f.eW(d.a/x)
v=D.f.eW(d.b/x)
if(w<0||w>=t||v<0||v>=t)return null
return v*t+w},
C(d){var x,w,v,u,t=null,s=A.a4(d,D.m,y.J)
s.toString
x=d.aB(y.I).w
w=A.y(d).ax.a===D.ax?C.yu:C.yt
v=this.a.c
u=s.gahd()
return A.ae(t,t,A.jw(A.hQ(new B.aWT(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.Kk.prototype={
a55(d,e){var x,w,v,u,t,s,r,q=this
if(d.j(0,q.z)&&e===q.Q)return
q.z=d
q.Q=e
x=d.gdm()/e
q.ay=x
x=0+x*e
q.ax=new A.D(0,0,x,x)
w=e*e
v=J.a3K(w,y.z)
for(x=q.ay,u=0;u<w;++u){t=D.e.T(u,e)*x
s=D.e.dX(u,e)*x
v[u]=new A.D(t,s,t+x,s+x)}q.as=v
v=J.a3K(w,y.n)
for(x=q.as,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
v[u]=new A.n(s+(t.c-s)/2,r+(t.d-r)/2)}q.at=v},
aL(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=a1.b.a
if(a2==null)return
x=a2.a
w=x.b
a1.a55(a4,w)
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
a3.hF(i[h[j-1]],i[h[j]],r)}}g=a2.f
f=a2.gacz()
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
a1.a88(a3,x,t,a1.a9e(x,e,a0))
x=d.c
a1.a88(a3,x,t,a1.a9e(x,e,a0))}},
a9e(d,e,f){if(d===e)return 0.12
return f?0.06:0},
a88(d,e,f,g){var x,w,v,u,t,s=this,r=s.at[e],q=s.c,p=f.a,o=q.f[p],n=s.r
n.r=q.c.gp()
d.cZ(r,s.ay*0.44,n)
if(g>0){x=s.x
x.r=o.gp()
w=s.ay
x.c=w*g
d.cZ(r,w*0.44,x)}v=s.as[e]
x=s.ay
w=d.c
J.b1(w.save())
u=s.ay
w.translate(v.a+u*0.09,v.b+u*0.08)
d.b3(x*0.82)
n.r=o.gp()
x=s.y
x.r=q.d.gp()
t=$.bmi()[p]
d.cP(t,n)
d.cP(t,x)
w.restore()},
gtr(){return this.gaHH()},
aHI(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.a
if(e==null)return D.k1
x=e.a.b
h.a55(d,x)
w=f.b
v=e.f
f=A.a([],y.s)
for(u=x*x,t=h.d,s=v!=null,r=y.a,q=h.e,p=e.b,o=e.c,n=0;n<u;++n){m=h.as[n]
l=B.bRZ(t,e,n)
if(s)k=p[n]===v||o[n]===v
else k=!1
j=w?g:new B.atP(h,n)
i=w?g:new A.zC(t.gahi(),g)
f.push(new B.pR(new A.ac(n,r),m,new A.oU(g,g,g,g,g,k,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g,g,g,g,g,i,q,g,g,g,j,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,D.n,g,g,g,g)))}return f},
dW(d){return d.b!==this.b||d.c!==this.c},
wc(d){var x=this
return d.f!==x.f||d.b!==x.b||d.d!==x.d||d.e!==x.e}}
B.a_m.prototype={}
B.atV.prototype={
b9l(d,e,f){this.H7(d)
return this.e.cc(e*6+f.a,new B.atW(this,f,e))},
H7(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===n.a)return
n.a=d
n.e.a2(0)
x=A.a([],y.D)
for(w=d.b,v=w.length,u=0;u<v;++u)x.push(B.bEf(w[u]))
n.b=A.aX(x,y.i)
x=A.a([],y.A)
for(u=0;u<v;++u){t=w[u]
s=t.b
r=s.length===3
q=r?s[0]-s[2]:t.HY(0)
p=r?s[1]-s[2]:t.HY(1)
o=r?s[0]+s[2]:t.HR(0)
x.push(new A.D(q,p,o,r?s[1]+s[2]:t.HR(1)))}n.c=A.aX(x,y.z)
n.d=B.bS7(d)}}
B.Kp.prototype={
aL(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.b.a
if(e==null||a0.gah(0))return
x=e.a
w=a0.gdm()/f.d
v=f.c
v.H7(x)
u=v.b
t=f.z
s=f.e
t.r=s.b.gp()
t.c=1.5/w
r=d.c
J.b1(r.save())
d.b3(w)
for(q=u.length,p=f.y,o=f.x,n=s.c,m=e.b,s=s.a,l=0;l<q;++l){k=u[l]
j=m[l]
if(j===-1){o.r=s.gp()
d.cP(k,o)}else{i=n[j]
h=C.jY[j]
o.r=i.a.gp()
p.r=i.b.gp()
p.b=B.boC(h)?D.aa:D.aO
p.c=1.4
d.cP(k,o)
J.b1(r.save())
g=k.e
if(g==null)g=k.e=new A.tx(k.glB().a.snapshot())
r.clipPath(g.a,$.pt(),!0)
d.cP(v.b9l(x,l,h),p)
r.restore()}d.cP(k,t)}r.restore()},
gtr(){return this.gaHJ()},
aHK(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=d.b,a2=a1.a
if(a2==null||a3.gah(0))return D.k1
x=a2.a
w=a3.gdm()/d.d
v=d.c
v.H7(x)
u=v.c
v.H7(x)
t=v.d
s=a1.b
a1=d.f
v=a2.d
r=a1.ahP(a1.Kg(B.apm(a1,C.jZ[v]),B.blf(a1,C.jY[v])))
v=A.a([],y.s)
for(q=x.b,p=q.length,o=d.r,n=y.a,m=a2.b,l=0;l<p;++l){k=u[l]
j=t[l]
i=B.bS0(a1,q[l].a)
h=m[l]
g=h===-1?a1.gahN():a1.Kg(B.apm(a1,C.jZ[h]),B.blf(a1,C.jY[h]))
j=j===0?a1.ahO(i,g):a1.ahM(i,j,g)
f=s?a0:new B.atU(d,l)
e=s?a0:new A.zC(r,a0)
v.push(new B.pR(new A.ac(l,n),new A.D(k.a*w,k.b*w,k.c*w,k.d*w),new A.oU(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,e,o,a0,a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,D.n,a0,a0,a0,a0)))}return v},
dW(d){return d.b!==this.b||d.e!==this.e||d.d!==this.d},
wc(d){var x=this
return d.w!==x.w||d.b!==x.b||d.f!==x.f||d.r!==x.r}}
B.pM.prototype={
F(){return"ColouringPattern."+this.b}}
B.iM.prototype={}
B.a_p.prototype={}
B.Kq.prototype={
a1(){return new B.SH(new B.atV(C.ail,D.k3,D.bj,A.B(y.S,y.i)))}}
B.SH.prototype={
aD(){var x,w=this
w.aZ()
x=w.a.c
w.e=x.gkz()
x.am(w.gQ6())},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gQ6()
x.S(w)
v.a.c.am(w)
v.e=v.a.c.gkz()}},
m(){this.a.c.S(this.gQ6())
this.aH()},
aHL(){var x=this
if(!$.oT.gnA().a||x.a.c.gkz()===x.e)return
x.V(new B.aWU(x))},
C(d){var x,w,v,u,t=null,s=A.a4(d,D.m,y.J)
s.toString
x=d.aB(y.I).w
w=A.y(d).ax.a===D.ax?C.yv:C.yw
v=this.a.c
u=s.gahL()
return A.ae(t,t,A.jw(A.hQ(new B.aWW(this,v,w,s,x)),D.j),!0,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,u,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.n,t)}}
B.a_q.prototype={
C(d){var x,w=null,v=A.a4(d,D.m,y.J)
v.toString
x=A.y(d).ax.a===D.ax?C.yv:C.yw
return A.ae(w,w,new A.mV(new B.atZ(this,v,x),w,this.c,w),!0,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,v.gahE(),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.n,w)}}
B.am0.prototype={
aL(d,e){var x,w,v,u,t,s=this,r=e.gdm()/40,q=s.e,p=q?18:15,o=new A.bd($.X().r,D.F,null,null,A.a([],y.v))
o.P(new A.eF(A.e6(C.uw,p)))
x=d.c
J.b1(x.save())
d.b3(r)
w=A.af()
v=s.b
w.r=v.a.gp()
d.cP(o,w)
J.b1(x.save())
d.Kp(o)
w=s.c
u=B.boB(w,A.e6(C.uw,p))
t=A.af()
t.r=v.b.gp()
t.b=B.boC(w)?D.aa:D.aO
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
B.aa0.prototype={}
B.aQq.prototype={}
B.aQo.prototype={
aam(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(d===m.a)return
m.a=d
x=y.v
w=new A.bd($.X().r,D.F,l,l,A.a([],x))
v=y.g
u=A.a([],v)
for(t=d.c,s=t.length/2|0,r=0;r<s;++r){q=2*r
u.push(new A.n(t[q],t[q+1]))}t=y.n
u=A.a1(u,t)
w.P(new A.Bd(u,!0))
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
u=new A.Bd(u,!1)
s.r.push(u)
q=s.f
if(q!=null)u.c2(q)
s.dZ()}}m.PW()},
b9L(d,e,f,g,h){var x,w,v,u,t=this,s=null
t.aam(d)
if(!J.f(t.r,new A.AG([e,f,h,g]))){t.PW()
t.r=new A.AG([e,f,h,g])
for(x=d.c.length/2|0,w=t.f,v=0;v<x;){++v
u=new A.vq(new A.fn(""+v,s,s,D.bc,s,s,s,s,s,s,new A.J(!0,f,s,h,g,s,e,D.mE,s,s,s,s,1,s,s,s,s,s,s,s,s,s,s,s,s,s)),D.aX,D.j,new A.iE(1),s,s,s,s,D.aY,s,D.ce)
u.vl()
w.push(u)}}return t.f},
PW(){var x,w,v
for(x=this.f,w=x.length,v=0;v<x.length;x.length===w||(0,A.C)(x),++v)x[v].m()
D.b.a2(x)
this.r=null}}
B.QE.prototype={
aL(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=d.d.a
if(a0==null||a2.gah(0))return
x=a0.a
w=B.btF(a2.gdm(),d.f,d.w)
v=w.a
u=v/8
t=d.Q
t.b=D.aO
s=d.r
t.r=s.b.gp()
v=0+v
a1.dO(new A.D(0,0,v,v),t)
t.r=s.c.gp()
for(r=0;r<64;++r){v=D.e.aI(r,8)
q=D.e.T(r,8)
if((v+q&1)===1){q*=u
v*=u
a1.dO(new A.D(q,v,q+u,v+u),t)}}v=d.e
v.aam(x)
q=a0.b
p=x.c
o=p.length/2|0
if(q===o){q=a1.c
J.b1(q.save())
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
l.P(new A.Bd(k,!1))
a1.cP(l,t)}h=v.b9L(x,w.e,n,d.c,d.b)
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
gtr(){return this.gaIZ()},
aJ_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.d,g=h.a
if(g==null||d.gah(0)||g.b===(g.a.c.length/2|0))return D.k1
x=g.a
w=d.gdm()/j.f
v=x.c
u=v.length/2|0
t=A.a([],y.s)
for(s=j.y,r=j.x,q=y.a,p=0;p<u;++p){o=2*p
o=A.e6(new A.n(v[o]*w,v[o+1]*w),28)
n=g.b
if(p<n)n=r.ahw(p+1,u)
else{if(n===u)n=-1
m=p+1
n=p===n?r.ahx(m,u):r.ahv(m,u)}m=g.b
l=m===u
k=p===(l?-1:m)&&!h.b?new B.aQs(j,p):i
m=p===(l?-1:m)?new A.zC(r.gahy(),i):i
t.push(new B.pR(new A.ac(p,q),o,new A.oU(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,n,i,i,i,i,i,i,i,i,i,i,i,m,s,new A.uz(p,i),i,i,k,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,D.n,i,i,i,i)))}return t},
dW(d){var x=this
return d.d!==x.d||d.r!==x.r||!d.w.j(0,x.w)||d.f!==x.f||d.b!=x.b},
wc(d){var x=this
return d.z!==x.z||d.d!==x.d||d.x!==x.x||d.y!==x.y}}
B.a9Z.prototype={
aL(d,e){var x,w,v,u,t,s=this,r=s.b,q=r.a
if(q==null||e.gah(0)||q.b===(q.a.c.length/2|0)||r.b)return
x=B.btF(e.gdm(),s.d,D.at)
w=r.e.a
if(w!=null&&q.b>0){r=s.f
r.r=s.e.d.bf(0.45).gp()
r.c=x.d*0.75
v=x.b
d.hF(B.bxS(q.a,q.b-1,v),w.ao(0,v),r)}r=s.c.x
r===$&&A.b()
v=s.f
v.r=s.e.e.bf(0.9-0.4*r).gp()
v.c=Math.max(2,x.d*0.9)
u=q.a
t=q.b
if(t===(u.c.length/2|0))t=-1
d.cZ(B.bxS(u,t,x.b),x.c+4+5*r,v)},
dW(d){var x=this
return d.b!==x.b||d.c!==x.c||d.e!==x.e||d.d!==x.d}}
B.QG.prototype={
a1(){var x=null,w=$.X().r,v=y.v
return new B.Wr(new B.aQo(new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),new A.bd(w,D.F,x,x,A.a([],v)),A.a([],y.B)),x,x)}}
B.Wr.prototype={
gx4(){var x,w=this,v=w.e
if(v===$){x=A.bM(null,C.a2V,null,0.5,w)
w.e!==$&&A.ao()
w.e=x
v=x}return v},
aD(){var x,w=this
w.aZ()
x=w.a.c
w.r=x.gkz()
x.am(w.gSr())},
c9(){var x,w=this
w.e5()
x=w.c
x.toString
w.w=!A.bG(x,D.UB,y.E).w.ax
w.TS()},
b2(d){var x,w,v=this
v.bt(d)
x=d.c
if(x!==v.a.c){w=v.gSr()
x.S(w)
v.a.c.am(w)
v.r=v.a.c.gkz()
v.TS()}},
m(){var x=this
x.a.c.S(x.gSr())
x.gx4().m()
x.d.PW()
x.aE9()},
TS(){var x,w,v=this
if(v.w){x=v.a.c
w=!x.b&&!x.gap0()&&v.a.c.a!=null}else w=!1
if(w){x=v.gx4().r
x=!(x!=null&&x.a!=null)}else x=!1
if(x)v.gx4().av_(!0)
else{if(!w){x=v.gx4().r
x=x!=null&&x.a!=null}else x=!1
if(x){x=v.gx4()
x.df()
x.sp(0.5)}}},
aRT(){var x=this
x.TS()
if(!$.oT.gnA().a||x.a.c.gkz()===x.r)return
x.V(new B.bar(x))},
C(d){var x,w,v,u,t,s=null,r=A.a4(d,D.m,y.J)
r.toString
x=d.aB(y.I).w
w=A.bE(d,D.b5)
v=w==null?s:w.gd2()
if(v==null)v=D.at
u=A.y(d).ax.a===D.ax?C.aID:C.aIC
t=this.a.c
w=r.gai0()
return A.ae(s,s,A.jw(A.hQ(new B.bax(this,t,u,v,r,x)),D.j),!0,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.n,s)},
a8U(d){var x
if(d===this.f){this.f=null
x=this.a.c
x.d=null
x.e.sp(null)}}}
B.XY.prototype={
m(){var x=this,w=x.cB$
if(w!=null)w.S(x.gix())
x.cB$=null
x.aH()},
cs(){this.dw()
this.dj()
this.iy()}}
B.mB.prototype={
kT(d){this.Ad(d)
this.X(D.df)
this.lv(d.gcp())},
ya(d){},
jG(d){}}
B.pR.prototype={}
var z=a.updateTypes(["~()","N<pR>(E)","~(mB)","BN(q)","de<nV>(q)","nV(q)","de<nW>(q)","nW(q)","de<p_>(q)","p_(q)","w(kP)","w(eK)","w(j9)","w(x7)","w(x8)","w(zO)","lW(q,kl)","lW(q,km)","lW(q,kW)","~(bR)","mB({allowedButtonsFilter:w(t),supportedDevices:bb<lP>?})"])
B.bgl.prototype={
$0(){var x,w=this.a
if(!w.bn().gmY())return
x=this.b
x.bbL(new B.bgm(w))
x.e9()},
$S:0}
B.bgm.prototype={
$1(d){return d===this.a.bn()},
$S:167}
B.bgo.prototype={
$1(d){if(this.a.bn().gic())this.b.dE(A.dy(d,null,y.H))},
$S:884}
B.bgn.prototype={
$1(d){var x=this,w=x.a,v=x.b,u=x.e,t=x.f
return new B.BN(w,new B.bgi(v,x.c,x.d,u,w,t),new B.bgj(v,x.r,x.w,u,w,t),new B.bgk(v,x.x,x.y,u,w,t),null)},
$S:z+3}
B.bgi.prototype={
$0(){var x=this
return x.a.$1(new B.bgh(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bgh.prototype={
$1(d){var x=this
return A.hf(new B.ZJ(x.d,x.e,null),new B.bge(x.a,x.b,x.c),null,y.Z)},
$S:z+4}
B.bge.prototype={
$1(d){var x=new B.a_k($.au()),w=new B.nV(this.a,this.b,this.c,x,$.e2,C.Xk)
x.am(w.ga3Q())
w.cT()
return w},
$S:z+5}
B.bgj.prototype={
$0(){var x=this
return x.a.$1(new B.bgg(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bgg.prototype={
$1(d){var x=this
return A.hf(new B.a_o(x.d,x.e,null),new B.bgd(x.a,x.b,x.c),null,y.Y)},
$S:z+6}
B.bgd.prototype={
$1(d){var x=new B.nW(this.a,this.b,this.c,new B.Kn($.au()),$.e2,C.Xm)
x.cT()
return x},
$S:z+7}
B.bgk.prototype={
$0(){var x=this
return x.a.$1(new B.bgf(x.b,x.c,x.d,x.e,x.f))},
$S:0}
B.bgf.prototype={
$1(d){var x=this
return A.hf(new B.aa_(x.d,x.e,null),new B.bgc(x.a,x.b,x.c),null,y.Q)},
$S:z+8}
B.bgc.prototype={
$1(d){var x,w=$.au()
w=new B.QC(new A.cm(null,w),w)
x=new B.p_(this.a,this.b,this.c,w,$.e2,C.YJ)
w.am(x.ga7P())
x.cT()
return x},
$S:z+9}
B.be_.prototype={
$1(d){return d.b===this.a},
$S:z+10}
B.be1.prototype={
$1(d){return d.b===this.a},
$S:z+11}
B.be0.prototype={
$1(d){return d.b===this.a.h(0,"figure")},
$S:z+12}
B.atO.prototype={
$1(d){return d.a===this.a.a},
$S:z+13}
B.atR.prototype={
$1(d){return d.a===this.a.a},
$S:z+14}
B.aQp.prototype={
$1(d){return d.a===this.a.a},
$S:z+15}
B.asv.prototype={
$2(d,e){var x,w=null,v=e instanceof B.tB,u=v&&!e.c,t=this.b,s=A.o(t.gUL(),w,w,w,w,w,w,w,w,w),r=A.a([],y.p)
if(u){x=t.gai3()
r.push(A.hn(w,w,w,C.a7n,w,w,A.ad(d,!1,y.Z).gazB(),w,w,w,x,w))}s=A.dH(r,w,s)
A:{if(e instanceof B.Kj){v=D.bE
break A}if(e instanceof B.Km){v=A.c4(new A.aj(D.ec,A.o(t.gKh(),w,w,w,w,w,w,D.I,w,w),w),w,w)
break A}if(v){v=this.a
v=new B.aiR(e,v.c,v.d,w)
break A}v=w}return A.dM(s,A.cH(!0,v,D.M,!0))},
$S:z+16}
B.b6F.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=A.a([C.lr,D.a_,A.c4(A.j7(new B.Ki(v.as,C.aPi),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a_],y.p),t=x.a
if(t.c.c)u.push(new B.BO(v.ghv(),t.e,w))
else u.push(A.o(x.c.gahC(),w,w,w,w,w,x.d.z,D.I,w,w))
u.push(D.aG)
u.push(new B.wS(t.d,w))
return A.j6(A.b_(u,D.a7,w,D.q,D.z),C.ma)},
$S:159}
B.atT.prototype={
$2(d,e){var x=null,w=e instanceof B.tC,v=w&&!e.d,u=A.ad(d,!1,y.Y).as,t=this.b,s=A.o(t.gUM(),x,x,x,x,x,x,x,x,x),r=A.a([],y.p)
if(v)r.push(new A.mV(new B.atS(t,u),x,u,x))
s=A.dH(r,x,s)
A:{if(e instanceof B.Ko){w=D.bE
break A}if(e instanceof B.Ks){w=A.c4(new A.aj(D.ec,A.o(t.gKh(),x,x,x,x,x,x,D.I,x,x),x),x,x)
break A}if(w){w=this.a
w=new B.aeu(e,w.c,w.d,x)
break A}w=x}return A.dM(s,A.cH(!0,w,D.M,!0))},
$S:z+17}
B.atS.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.gai4(),t=this.b
if(!t.b){x=t.a
x=x==null?w:x.c.length!==0
x=x===!0}else x=!1
u=A.hn(w,w,w,D.Bn,w,w,x?t.gvU():w,w,w,w,u,w)
v=v.gahj()
if(!t.b){x=t.a
x=x==null?w:x.e===0
x=x===!1}else x=!1
return A.cl(A.a([u,A.hn(w,w,w,C.a7z,w,w,x?t.gail(t):w,w,w,w,v,w)],y.p),D.D,D.q,D.am,0)},
$S:886}
B.aWY.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=v.as,t=x.a,s=t.c,r=y.p,q=A.a([C.lr,D.a_,A.c4(A.j7(new B.Kq(u,s.c,C.aQ1),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a_],r)
if(s.d)q.push(new B.BO(v.ghv(),t.e,w))
else{s=x.c
D.b.M(q,A.a([new B.a_q(u,w),D.au,A.c4(new A.mV(new B.aWX(v,s),w,u,w),w,w),D.au,A.o(s.gahr(),w,w,w,w,w,x.d.z,D.I,w,w)],r))}q.push(D.aG)
q.push(new B.wS(t.d,w))
return A.j6(A.b_(q,D.a7,w,D.q,D.z),C.ma)},
$S:159}
B.aWX.prototype={
$2(d,e){var x=null,w=this.a
w=w.as.gai6()?w.gb5D():x
return A.ce(A.o(this.b.gahu(),x,x,x,x,x,x,x,x,x),x,w,x)},
$S:887}
B.aQr.prototype={
$2(d,e){var x=null,w=this.b,v=A.dH(x,x,A.o(w.gUN(),x,x,x,x,x,x,x,x,x))
A:{if(e instanceof B.QD){w=D.bE
break A}if(e instanceof B.QF){w=A.c4(new A.aj(D.ec,A.o(w.gKh(),x,x,x,x,x,x,D.I,x,x),x),x,x)
break A}if(e instanceof B.vm){w=this.a
w=new B.alS(e,w.c,w.d,x)
break A}w=x}return A.dM(v,A.cH(!0,w,D.M,!0))},
$S:z+18}
B.baq.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.c,s=y.p,r=A.a([C.lr,D.a_,A.c4(A.j7(new B.QG(v.as,t.c,C.aQ2),Math.max(160,Math.min(560,Math.min(e.b,e.d)-32))),w,w),D.a_],s),q=x.c,p=x.d
if(t.d){t=A.o(q.ai1(B.bS_(q,t.b.b)),w,w,w,w,w,p.w,D.I,w,w)
D.b.M(r,A.a([t,D.Z,new B.BO(v.ghv(),u.e,w)],s))}else r.push(A.o(q.gai_(),w,w,w,w,w,p.z,D.I,w,w))
r.push(D.aG)
r.push(new B.wS(u.d,w))
return A.j6(A.b_(r,D.a7,w,D.q,D.z),C.ma)},
$S:159}
B.beq.prototype={
$1(d){return d+1},
$S:59}
B.ber.prototype={
$0(){return 1},
$S:51}
B.bes.prototype={
$1(d){return d+1},
$S:59}
B.bet.prototype={
$0(){return 1},
$S:51}
B.aWN.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aWT.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),q=A.T([C.U4,new A.cS(B.bx5(),new B.aWO(),y._)],y.w,y.U),p=t.a,o=t.b,n=p.e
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
return new A.it(A.uh(D.cB,new A.eN(A.eg(s,s,s,new B.Kk(o,t.c,t.d,t.e,n,x,w,v,u,D.a0,D.k3,C.aim,D.aq,o),new A.E(r,r)),s),new B.aWP(p,o),new B.aWQ(p,o,r),new B.aWR(p,o,r),s,s,new B.aWS(p,o)),q,s,!1,s)},
$S:161}
B.aWO.prototype={
$1(d){},
$S:z+2}
B.aWQ.prototype={
$1(d){var x,w=this.a
if(w.d!=null)return
w.d=d.gcp()
x=this.b
w=w.a3a(d.gem(),this.c)
x.xb()
x.d=x.c=w},
$S:66}
B.aWR.prototype={
$1(d){var x=this.a
if(d.gcp()===x.d)this.b.bbF(x.a3a(d.gem(),this.c))},
$S:215}
B.aWS.prototype={
$1(d){var x=this.a
if(d.gcp()===x.d){x.d=null
this.b.bbH()}},
$S:116}
B.aWP.prototype={
$1(d){var x,w,v=this.a
if(d.gcp()===v.d){v.d=null
v=this.b
x=v.e
v.xb()
w=v.a
if(x&&w!=null&&w.f!=null){w.VN()
v.ag()}}},
$S:239}
B.atP.prototype={
$0(){return this.a.b.avu(this.b)},
$S:0}
B.atW.prototype={
$0(){return B.boB(this.b,this.a.c[this.c])},
$S:891}
B.atU.prototype={
$0(){var x=this.a.b,w=x.a
if(w!=null&&!x.b&&w.alc(this.b))x.ag()
return null},
$S:0}
B.aWU.prototype={
$0(){var x=this.a
return x.e=x.a.c.gkz()},
$S:0}
B.aWW.prototype={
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
return A.lw(D.b7,new A.eN(A.eg(t,t,t,new B.Kp(q,r.d,p,u.c,u.d,u.e,o,x,w,v,q),new A.E(s,s)),t),D.b0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new B.aWV(r,s,q),t,t,t,t,t,t)},
$S:892}
B.aWV.prototype={
$1(d){var x,w,v,u,t,s=this.b
if(s<=0)return
x=this.a.a.d/s
s=this.c
w=d.b
v=s.a
u=!1
if(v!=null)if(!s.b){t=v.a.bcA(w.a*x,w.b*x)
w=t>=0&&v.alc(t)}else w=u
else w=u
if(w)s.ag()},
$S:50}
B.atZ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=this.a,m=n.c.a,l=m==null?o:m.d
if(l==null)l=0
m=A.a([],y.p)
for(x=y.W,w=this.b,v=this.c,u=v.c,v=v.b,t=0;t<6;++t){s=t===l
r=w.Kg(B.apm(w,C.jZ[t]),B.blf(w,C.jY[t]))
q=u[t]
p=C.jY[t]
m.push(new A.iv(new A.oU(o,o,o,o,o,s,!0,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new B.atX(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,D.n,o,o,o,o),!1,!1,o,!0,!1,new A.Df(new A.cB(52,52,new A.xf(new B.am0(q,p,v,s,o),o,D.a0,o,o),o),new B.atY(n,t),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!1,D.j1,28,o,o,o,o,o,o,o,o,!0,!1,o,!1,o,!0,o,o,o),new A.ac("calm_corner.swatch."+t,x)))}return A.hb(D.eB,m,D.bA,4,4)},
$S:893}
B.atX.prototype={
$0(){return this.a.c.nh(this.b)},
$S:0}
B.atY.prototype={
$0(){return this.a.c.nh(this.b)},
$S:0}
B.aQs.prototype={
$0(){var x=this.a.d,w=x.a
if(w!=null&&!x.b&&w.bv(0,this.b))x.ag()
return null},
$S:0}
B.bar.prototype={
$0(){var x=this.a
return x.r=x.a.c.gkz()},
$S:0}
B.bax.prototype={
$2(d,e){var x,w=this,v=null,u=new A.E(A.F(1/0,e.a,e.b),A.F(1/0,e.c,e.d)).gdm(),t=u>0?w.a.a.d/u:0,s=28*t,r=new B.bay(t),q=A.T([C.U4,new A.cS(B.bx5(),new B.bas(),y._)],y.w,y.U),p=w.a,o=w.b,n=p.a.d,m=w.c,l=p.r,k=y.X,j=d.aB(k)
if(j==null)j=D.m5
k=d.aB(k)
k=(k==null?D.m5:k).w.ghY()
$.X()
x=A.af()
x.f=!0
x=A.eg(v,v,v,new B.QE(j.w.d,k,o,p.d,n,m,w.d,w.e,w.f,l,x,o),new A.E(u,u))
l=p.gx4()
n=p.a.d
k=A.af()
k.b=D.aa
k.d=D.ci
k.f=!0
return new A.it(A.uh(D.cB,A.hV(D.bZ,A.a([new A.eN(x,v),new A.eN(A.eg(v,v,v,new B.a9Z(o,l,n,m,k,new A.rV(A.a([o,o.e,l],y.M))),new A.E(u,u)),v)],y.p),D.a4,D.ca,v),new B.bat(p),new B.bau(p,u,o,r,s),new B.bav(p,o,r,s),v,v,new B.baw(p)),q,v,!1,v)},
$S:161}
B.bay.prototype={
$1(d){return d.ao(0,this.a)},
$S:83}
B.bas.prototype={
$1(d){},
$S:z+2}
B.bau.prototype={
$1(d){var x=this,w=x.a
if(w.f!=null||x.b<=0)return
w.f=d.gcp()
x.c.bbE(x.d.$1(d.gem()),x.e)},
$S:66}
B.bav.prototype={
$1(d){var x=this
if(d.gcp()===x.a.f)x.b.bbG(x.c.$1(d.gem()),x.d)},
$S:215}
B.baw.prototype={
$1(d){return this.a.a8U(d.gcp())},
$S:116}
B.bat.prototype={
$1(d){return this.a.a8U(d.gcp())},
$S:239};(function aliases(){var x=B.XY.prototype
x.aE9=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a._instance_0i,v=a._instance_1u,u=a.installStaticTearOff
var t
x(t=B.nV.prototype,"ghv","iI",0)
x(t,"gazB","nj",0)
x(t,"ga3Q","aHG",0)
x(t=B.Kn.prototype,"gvU","q2",0)
w(t,"gail","a2",0)
x(t=B.nW.prototype,"gb5D","b5E",0)
x(t,"ghv","iI",0)
x(B.QC.prototype,"gex","m",0)
x(t=B.p_.prototype,"ghv","iI",0)
x(t,"ga7P","aRR",0)
x(B.SG.prototype,"gQ4","aHF",0)
v(B.Kk.prototype,"gaHH","aHI",1)
v(B.Kp.prototype,"gaHJ","aHK",1)
x(B.SH.prototype,"gQ6","aHL",0)
v(B.QE.prototype,"gaIZ","aJ_",1)
x(B.Wr.prototype,"gSr","aRT",0)
u(B,"bx5",0,function(){return{allowedButtonsFilter:A.B5(),supportedDevices:null}},["$2$allowedButtonsFilter$supportedDevices","$0"],["bph",function(){return B.bph(A.B5(),null)}],20,0)
v(B.mB.prototype,"grq","jG",19)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ty,[B.bgl,B.bgi,B.bgj,B.bgk,B.ber,B.bet,B.aWN,B.atP,B.atW,B.atU,B.aWU,B.atX,B.atY,B.aQs,B.bar])
w(A.lh,[B.bgm,B.bgo,B.bgn,B.bgh,B.bge,B.bgg,B.bgd,B.bgf,B.bgc,B.be_,B.be1,B.be0,B.atO,B.atR,B.aQp,B.beq,B.bes,B.aWO,B.aWQ,B.aWR,B.aWS,B.aWP,B.aWV,B.bay,B.bas,B.bau,B.bav,B.baw,B.bat])
w(A.M,[B.asj,B.ask,B.asl,B.aOI,B.aOM,B.aPc,B.atN,B.atQ,B.aQn,B.a_m,B.atV,B.iM,B.a_p,B.aa0,B.aQq,B.aQo,B.pR])
w(A.Al,[B.kP,B.eK,B.j9,B.pM])
w(A.q1,[B.Kl,B.x7,B.a_l,B.Kr,B.x8,B.a_n,B.zO,B.aa1,B.kl,B.km,B.kW])
w(A.ia,[B.a_k,B.Kn,B.QC])
w(B.kl,[B.Kj,B.Km,B.tB])
w(A.tF,[B.nV,B.nW,B.p_])
w(B.km,[B.Ko,B.Ks,B.tC])
w(B.kW,[B.QD,B.QF,B.vm])
w(A.Y,[B.BN,B.Gy,B.ZJ,B.aiR,B.a_o,B.aeu,B.aa_,B.alS,B.ZH,B.wS,B.BO,B.ZI,B.a_q])
w(A.tz,[B.asv,B.b6F,B.atT,B.atS,B.aWY,B.aWX,B.aQr,B.baq,B.aWT,B.aWW,B.atZ,B.bax])
w(A.Cp,[B.ahH,B.Kk,B.Kp,B.am0,B.QE,B.a9Z])
w(A.U,[B.Ki,B.Kq,B.QG])
w(A.a_,[B.SG,B.SH,B.XY])
v(B.Wr,B.XY)
v(B.mB,A.E2)
x(B.XY,A.h6)})()
A.anl(b.typeUniverse,JSON.parse('{"a_k":{"al":[]},"nV":{"bt":["kl"],"ds":["kl"],"d_":["kl"],"bt.0":"kl"},"Kj":{"kl":[]},"Km":{"kl":[]},"tB":{"kl":[]},"Kn":{"al":[]},"nW":{"bt":["km"],"ds":["km"],"d_":["km"],"bt.0":"km"},"Ko":{"km":[]},"Ks":{"km":[]},"tC":{"km":[]},"QC":{"al":[]},"p_":{"bt":["kW"],"ds":["kW"],"d_":["kW"],"bt.0":"kW"},"QD":{"kW":[]},"QF":{"kW":[]},"vm":{"kW":[]},"BN":{"Y":[],"e":[]},"Gy":{"Y":[],"e":[]},"ZJ":{"Y":[],"e":[]},"aiR":{"Y":[],"e":[]},"a_o":{"Y":[],"e":[]},"aeu":{"Y":[],"e":[]},"aa_":{"Y":[],"e":[]},"alS":{"Y":[],"e":[]},"ZH":{"Y":[],"e":[]},"wS":{"Y":[],"e":[]},"BO":{"Y":[],"e":[]},"ZI":{"Y":[],"e":[]},"ahH":{"al":[]},"Ki":{"U":[],"e":[]},"SG":{"a_":["Ki"]},"Kk":{"al":[]},"Kp":{"al":[]},"Kq":{"U":[],"e":[]},"SH":{"a_":["Kq"]},"a_q":{"Y":[],"e":[]},"am0":{"al":[]},"QE":{"al":[]},"a9Z":{"al":[]},"QG":{"U":[],"e":[]},"Wr":{"a_":["QG"]},"mB":{"dJ":[],"dU":[]}}'))
var y=(function rtii(){var x=A.a3
return{J:x("kd"),Z:x("nV"),K:x("x7"),k:x("a_l"),V:x("Kl"),x:x("kl"),Y:x("nW"),q:x("a_n"),F:x("x8"),m:x("Kr"),y:x("eK"),P:x("km"),X:x("tM"),I:x("hk"),o:x("xV"),_:x("cS<mB>"),U:x("u_<dJ>"),O:x("x<A>"),h:x("x<x7>"),l:x("x<Kl>"),d:x("x<x8>"),e:x("x<Kr>"),G:x("x<iM>"),s:x("x<pR>"),c:x("x<N<+(t,t)>>"),r:x("x<N<t>>"),M:x("x<al>"),g:x("x<n>"),D:x("x<uF>"),v:x("x<cU>"),u:x("x<+(t,t)>"),A:x("x<D>"),R:x("x<zO>"),B:x("x<vq>"),p:x("x<e>"),t:x("x<t>"),j:x("N<@>"),L:x("N<t>"),f:x("bc<p,M?>"),E:x("iX"),n:x("n"),i:x("uF"),aU:x("kP"),z:x("D"),Q:x("p_"),bh:x("kW"),a1:x("aa1"),bI:x("zO"),N:x("p"),w:x("iA"),W:x("ac<p>"),a:x("ac<t>"),b:x("aw<eK>"),bE:x("aw<kP>"),C:x("aw<j9>"),ay:x("HI"),S:x("t"),T:x("p?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.Xe=new B.asj()
C.Xf=new B.ask()
C.Xg=new B.asl()
C.Xk=new B.Kj()
C.Xl=new B.Km()
C.Xm=new B.Ko()
C.Xn=new B.Ks()
C.YJ=new B.QD()
C.YK=new B.QF()
C.lr=new B.ZH(null)
C.Zo=new B.ZI(null)
C.a07=new A.A(1,0.9568627450980393,0.9254901960784314,0.8627450980392157,D.h)
C.a0T=new A.A(1,0.8784313725490196,0.8117647058823529,0.6823529411764706,D.h)
C.qs=new A.A(1,1,0.9921568627450981,0.9725490196078431,D.h)
C.qQ=new A.A(1,0.23137254901960785,0.1843137254901961,0.1450980392156863,D.h)
C.a1g=new A.A(1,0.5411764705882353,0.4549019607843137,0.34509803921568627,D.h)
C.a0J=new A.A(1,0,0.4117647058823529,0.3607843137254902,D.h)
C.a0b=new A.A(1,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.yj=new A.A(1,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a_B=new A.A(1,0.6588235294117647,0.2627450980392157,0,D.h)
C.a_g=new A.A(1,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.aex=x([C.a0J,C.a0b,C.yj,C.a_B,C.a_g,D.qF],y.O)
C.a16=new A.A(0.1411764705882353,0,0.4117647058823529,0.3607843137254902,D.h)
C.a_l=new A.A(0.1411764705882353,0.4823529411764706,0.12156862745098039,0.6352941176470588,D.h)
C.a0N=new A.A(0.1411764705882353,0.11764705882352941,0.33725490196078434,0.6274509803921569,D.h)
C.a0p=new A.A(0.1411764705882353,0.6588235294117647,0.2627450980392157,0,D.h)
C.a04=new A.A(0.1411764705882353,0.15294117647058825,0.4196078431372549,0.16862745098039217,D.h)
C.a_s=new A.A(0.1411764705882353,0.7019607843137254,0.14901960784313725,0.11764705882352941,D.h)
C.alb=x([C.a16,C.a_l,C.a0N,C.a0p,C.a04,C.a_s],y.O)
C.yt=new B.a_m(C.a07,C.a0T,C.qs,C.qQ,C.a1g,C.aex,C.alb)
C.a_E=new A.A(1,0.2196078431372549,0.24313725490196078,0.2823529411764706,D.h)
C.a0i=new A.A(1,0.17254901960784313,0.18823529411764706,0.21568627450980393,D.h)
C.a1e=new A.A(1,0.10196078431372549,0.11372549019607843,0.13333333333333333,D.h)
C.qN=new A.A(1,0.9490196078431372,0.9333333333333333,0.9019607843137255,D.h)
C.a_p=new A.A(1,0.4196078431372549,0.45098039215686275,0.5019607843137255,D.h)
C.a_J=new A.A(1,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_f=new A.A(1,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.ys=new A.A(1,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a_0=new A.A(1,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0X=new A.A(1,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a_z=new A.A(1,1,0.5411764705882353,0.5019607843137255,D.h)
C.abZ=x([C.a_J,C.a_f,C.ys,C.a_0,C.a0X,C.a_z],y.O)
C.a_A=new A.A(0.2,0.30196078431372547,0.8156862745098039,0.7568627450980392,D.h)
C.a_C=new A.A(0.2,0.8431372549019608,0.6509803921568628,0.8901960784313725,D.h)
C.a1f=new A.A(0.2,0.5411764705882353,0.7058823529411765,0.9725490196078431,D.h)
C.a1b=new A.A(0.2,1,0.7215686274509804,0.4392156862745098,D.h)
C.a0S=new A.A(0.2,0.611764705882353,0.8392156862745098,0.6235294117647059,D.h)
C.a13=new A.A(0.2,1,0.5411764705882353,0.5019607843137255,D.h)
C.a9Z=x([C.a_A,C.a_C,C.a1f,C.a1b,C.a0S,C.a13],y.O)
C.yu=new B.a_m(C.a_E,C.a0i,C.a1e,C.qN,C.a_p,C.abZ,C.a9Z)
C.y9=new A.A(1,0.14901960784313725,0.16470588235294117,0.19215686274509805,D.h)
C.a_G=new A.A(1,0.09019607843137255,0.33725490196078434,0.30980392156862746,D.h)
C.a_D=new A.A(1,0.6235294117647059,0.9098039215686274,0.8666666666666667,D.h)
C.a1Q=new B.iM(C.a_G,C.a_D)
C.a0x=new A.A(1,0.35294117647058826,0.17647058823529413,0.4196078431372549,D.h)
C.a_W=new A.A(1,0.9019607843137255,0.7764705882352941,0.9411764705882353,D.h)
C.a1J=new B.iM(C.a0x,C.a_W)
C.a0g=new A.A(1,0.13725490196078433,0.25882352941176473,0.43137254901960786,D.h)
C.a_i=new A.A(1,0.7372549019607844,0.8313725490196079,0.9803921568627451,D.h)
C.a1O=new B.iM(C.a0g,C.a_i)
C.a_k=new A.A(1,0.43137254901960786,0.22745098039215686,0.07058823529411765,D.h)
C.a0D=new A.A(1,1,0.8235294117647058,0.6588235294117647,D.h)
C.a1P=new B.iM(C.a_k,C.a0D)
C.a_e=new A.A(1,0.15294117647058825,0.3215686274509804,0.16862745098039217,D.h)
C.a_7=new A.A(1,0.7490196078431373,0.9098039215686274,0.7254901960784313,D.h)
C.a1L=new B.iM(C.a_e,C.a_7)
C.a10=new A.A(1,0.4392156862745098,0.1450980392156863,0.13333333333333333,D.h)
C.a0e=new A.A(1,1,0.7607843137254902,0.7372549019607844,D.h)
C.a1F=new B.iM(C.a10,C.a0e)
C.akk=x([C.a1Q,C.a1J,C.a1O,C.a1P,C.a1L,C.a1F],y.G)
C.yv=new B.a_p(C.y9,C.qN,C.akk)
C.a0o=new A.A(1,0.5607843137254902,0.8274509803921568,0.7843137254901961,D.h)
C.a1h=new A.A(1,0,0.32941176470588235,0.2901960784313726,D.h)
C.a1I=new B.iM(C.a0o,C.a1h)
C.a00=new A.A(1,0.8274509803921568,0.6901960784313725,0.8784313725490196,D.h)
C.a_h=new A.A(1,0.3686274509803922,0.09019607843137255,0.5019607843137255,D.h)
C.a1H=new B.iM(C.a00,C.a_h)
C.a_q=new A.A(1,0.6627450980392157,0.7686274509803922,0.9254901960784314,D.h)
C.a0k=new A.A(1,0.09019607843137255,0.24705882352941178,0.47843137254901963,D.h)
C.a1G=new B.iM(C.a_q,C.a0k)
C.a_I=new A.A(1,0.9647058823529412,0.7529411764705882,0.5568627450980392,D.h)
C.a_9=new A.A(1,0.47843137254901963,0.18823529411764706,0,D.h)
C.a1N=new B.iM(C.a_I,C.a_9)
C.a_b=new A.A(1,0.6862745098039216,0.8470588235294118,0.6509803921568628,D.h)
C.a_P=new A.A(1,0.11372549019607843,0.3215686274509804,0.12156862745098039,D.h)
C.a1K=new B.iM(C.a_b,C.a_P)
C.a_R=new A.A(1,0.9529411764705882,0.6666666666666666,0.6392156862745098,D.h)
C.a_N=new A.A(1,0.5411764705882353,0.10980392156862745,0.08235294117647059,D.h)
C.a1M=new B.iM(C.a_R,C.a_N)
C.a97=x([C.a1I,C.a1H,C.a1G,C.a1N,C.a1K,C.a1M],y.G)
C.yw=new B.a_p(C.qs,C.qQ,C.a97)
C.yx=new B.pM(0,"dots")
C.yy=new B.pM(3,"checks")
C.a2V=new A.aP(14e5)
C.ma=new A.bk(16,12,16,16)
C.a3w=new A.bk(16,8,12,8)
C.a4w=new A.ct("Pack has no levels",null,null)
C.a4A=new A.ct("Pack has no pictures",null,null)
C.a4C=new A.ct("Level must be a JSON object",null,null)
C.zQ=new A.ct("Picture must be a JSON object",null,null)
C.a4E=new A.ct("Pack needs id, version and levels",null,null)
C.zR=new A.ct("Pack needs id, version, canvas and pictures",null,null)
C.t6=new A.ct("Pack must be a JSON object",null,null)
C.a6q=new A.aU(58033,"MaterialIcons",!1)
C.a6K=new A.aU(58977,"MaterialIcons",!1)
C.a72=new A.aU(62264,"MaterialIcons",!1)
C.a6F=new A.aU(58673,"MaterialIcons",!1)
C.a7n=new A.bT(C.a6F,null,null,null,null)
C.a6X=new A.aU(61782,"MaterialIcons",!1)
C.a7z=new A.bT(C.a6X,null,null,null,null)
C.a1l=new B.pM(1,"stripes")
C.a1m=new B.pM(2,"lines")
C.a1n=new B.pM(4,"grid")
C.a1o=new B.pM(5,"rings")
C.jY=x([C.yx,C.a1l,C.a1m,C.yy,C.a1n,C.a1o],A.a3("x<pM>"))
C.aCT=new B.kP(0,"king")
C.aCU=new B.kP(1,"queen")
C.aCV=new B.kP(2,"rook")
C.aCW=new B.kP(3,"bishop")
C.aCX=new B.kP(4,"knight")
C.aCY=new B.kP(5,"pawn")
C.jZ=x([C.aCT,C.aCU,C.aCV,C.aCW,C.aCX,C.aCY],A.a3("x<kP>"))
C.aim=x([],y.g)
C.ail=x([],y.D)
C.aIE=new B.j9(0,"knight")
C.aIF=new B.j9(1,"pawn")
C.aIG=new B.j9(2,"rook")
C.aIH=new B.j9(3,"bishop")
C.aII=new B.j9(4,"queen")
C.aIJ=new B.j9(5,"king")
C.aIK=new B.j9(6,"knightMove")
C.aIL=new B.j9(7,"rosette")
C.aIM=new B.j9(8,"board")
C.atp=x([C.aIE,C.aIF,C.aIG,C.aIH,C.aII,C.aIJ,C.aIK,C.aIL,C.aIM],A.a3("x<j9>"))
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
C.atu=x([C.a1p,C.a1q,C.a1x,C.a1y,C.a1z,C.a1A,C.a1B,C.a1C,C.a1D,C.a1E,C.a1r,C.a1s,C.a1t,C.a1u,C.a1v,C.a1w],A.a3("x<eK>"))
C.uw=new A.n(20,20)
C.aBt=new A.n(0.42,0.15)
C.aBx=new A.n(0.58,0.15)
C.aBy=new A.n(0.5,0.3)
C.aBA=new A.n(0.5,0.11)
C.aBM=new A.n(0.2,0.24)
C.aBQ=new A.n(0.8,0.24)
C.aDX=new A.aV(0.04,0.04)
C.aEU=new A.D(0.46,0.06,0.54,0.3)
C.aEV=new A.D(0.37,0.12,0.63,0.2)
C.a_X=new A.A(1,0.9725490196078431,0.9490196078431372,0.9058823529411765,D.h)
C.a0s=new A.A(1,0.9372549019607843,0.8980392156862745,0.8274509803921568,D.h)
C.a_3=new A.A(1,0.8274509803921568,0.9019607843137255,0.8392156862745098,D.h)
C.aIC=new B.aa0(C.qs,C.a_X,C.a0s,C.qQ,C.yj,C.a_3)
C.a12=new A.A(1,0.17647058823529413,0.19607843137254902,0.2235294117647059,D.h)
C.a1j=new A.A(1,0.13725490196078433,0.15294117647058825,0.17647058823529413,D.h)
C.a_1=new A.A(1,0.1803921568627451,0.2901960784313726,0.2235294117647059,D.h)
C.aID=new B.aa0(C.y9,C.a12,C.a1j,C.qN,C.ys,C.a_1)
C.U4=A.b0("mB")
C.aPi=new A.ac("calm_corner.board",y.W)
C.aQ1=new A.ac("calm_corner.picture",y.W)
C.aQ2=new A.ac("calm_corner.star_picture",y.W)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"bY8","bmi",()=>{var w,v=A.a([],y.D)
for(w=0;w<6;++w)v.push(B.bJm(C.jZ[w]))
return v})})()};
(a=>{a["Rz8tjCcJdRtaAN3dCkfQnLejSAQ="]=a.current})($__dart_deferred_initializers__);
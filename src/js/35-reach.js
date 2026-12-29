/* ---------- the truth of iron ----------
   How far every weapon really goes at the moment of contact, measured on the bodies themselves, with half a body of him who is struck.
   The blow, the sign on the ground and the spring forward all take the number from here. */
for(const[n,r]of Object.entries({b1:1.85,b2:1.8,g1:2.6,s1:1.6,f1:2.3,f2:2.4,k1:2.6,k2:2.7,w1:3.0,w2:3.1,w3:3.0,c1:2.8,c2:2.75,c3:1.45,v1:1.85,v2:1.45,l2:1.8,i1:3.0,i2:1.45,
 d1:2.95,d2:2.95,o1:1.85,o2:1.5,j1:2.8,be2:2.15,gg2:4.8,gg3:4.7,gg4:4.8,gg5:2.25,iq1:2.6,iq2:2.6,kg1:2.9,kg2:2.85,lr1:3.05,lr2:3.1,lr3:3.35,lr5:3.15}))if(AT[n]&&AT[n].reach)AT[n].reach=r;
/* those with long shafts and those who ram with a shield make the lost distance good with a longer spring */
for(const[n,v]of Object.entries({i1:16,j1:16,c1:15,c2:14,v2:16,o2:16,d1:14,k1:14,gg2:16,gg3:15,gg4:16}))if(AT[n])AT[n].lun=v;

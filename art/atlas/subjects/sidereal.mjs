// 天仪。针轴、铰链、摆长与风向由各张静帧的物理支点决定。
import {arc,field,point,ripple,seeds,shine,star,tau} from './stellar-light.mjs'
export default {
    starmilla(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('铜环绕着玉珠交错转动。小太阳先绕过黄道环的背面，转到近侧时，金光沿刻度次第亮起。','黄道转动','日过近侧','玉珠映光',[.23,.53,.78])
        const sky=[270,58,273,171,'#011025','#030e17','#051823']
        const gold='#ffdf90',bronze='#85501c'
        patch(oval(268,115,56.1,55.5),sky)
        field(api,null,721,66,r=>[...point(268,114,55*Math.sqrt(r()),53*Math.sqrt(r()),tau*r()),.1+r()*.38],['#beffe2b8','#adbfe7fa'])
        line(null,'M268 60 L268 170','#72481d',1.8)
        line(null,'M267.7 60 L267.7 170','#d69845',.45)
        // Split each orbit about its own line of nodes so that the sphere eclipses
        // the far side. The moving sun follows the ellipse in the inclined frame.
        const equator=part('equator',268,115,{sy:[1,1.9,1.4,.59,1],r:[0,12,-5,-12,0]})
        const ecliptic=part('ecliptic',268,115,{r:[0,19,40,23,-7,0],axis:-36,sy:[1,.65,1,.96,1.38,1]})
        function band(g,ry,tilt,front){
            const from=front?0:Math.PI
            const d=arc(268,115,55.4,ry,from,from+Math.PI,tilt)
            line(g,d,front?'#56280f':'#583717',4.32)
            line(g,d,[224,99,313,133,...(front?['#ffd573','#915728','#f5cc71','#8c4c18']:['#905422','#d89743','#7b4321','#4e3218','#a87532'])],3.71)
            line(g,arc(268,115,55.4,ry+1.62,from,from+Math.PI,tilt),front?gold:'#bea267',.43)
            let scale=''
            for(let i=1;i<24;i++){
                const a=from+i*Math.PI/24
                scale+='M'+point(268,115,55.4,ry+1.6,a,tilt)+'L'+point(268,115,55.4,ry+(i%3?.36:-1),a,tilt)
            }
            line(g,scale,'#79451a',.47)
        }
        const tilt=-.628
        band(ecliptic,16.3,tilt,false)
        band(equator,8.7,0,false)
        const pos=t=>point(268,115,55.4,16.3,t*tau-.46,tilt)
        function sun(front){
            const body=part(front?'day':'night',294,80,{x:t=>pos(t)[0]-294,y:t=>pos(t)[1]-80,
                a:t=>.5+.5*Math.tanh((front?20:-20)*Math.sin(tau*t-.46))},ecliptic)
            const fire=part(front?'flame':'ember',294,80,{r:[0,60,123,208,240]},body)
            let rays=''
            for(let i=0;i<14;i++){
                const a=i*tau/14
                rays+='M'+point(294,80,3,3,a)+'L'+point(294,80,6.45,6.45,a)
            }
            line(fire,rays,gold,.69)
            paint(body,oval(294,80,8),'#37ffb027')
            paint(body,oval(294,80,4),[292,77,296,83,'#fff5a2','#ffbf48','#b15010'],'#fba332',.6)
            shine(api,body,293,78.8,2.36,'#fffddb','#ffc55a')
        }
        sun(false)
        for(const y of [92,136]){
            const jewel=part('spindle'+y,268,y,{sx:[1,.94,.65,1,.65,.94,1]})
            skin(jewel,oval(268,y,3.8,5),[264,y,272,y,'#573013','#e3b259','#562e14'],bronze,.54)
        }
        const jade=part('jade',268,115,{r:[0,11,32,52,37,15,0]})
        paint(jade,oval(268,115,13.2,13.7),[260,100,277,124,'#f1ffdf','#72c7be','#288584','#184c54'],'#c8eba4',.68)
        field(api,jade,422,46,r=>[...point(268,115,12*Math.sqrt(r()),12*Math.sqrt(r()),tau*r()),.05+r()*.43],['#60cbe6ca','#49a5ccc5'])
        line(jade,arc(268,115,10.6,10.35,2.87,4.63),'#a8e9ffed',.7)
        detail(jade,arc(268,115,10,10,3.05,4.55),null,'#f6f3c4',1.28)
        shine(api,part('gleam',264,109,{x:[0,-3,5,7,2,0],a:[.27,.63,.4,1,.27]}),264,109,4,'#f5ffff','#7eddd0')
        band(equator,8.7,0,true)
        band(ecliptic,16.3,tilt,true)
        sun(true)
        const sweep=part('measure',268,115,{r:[0,44,80,131,170,198],a:[.02,.47,.98,.33,.04]})
        line(sweep,arc(268,115,59.6,59.6,2.8,4.12),[212,116,243,63,'#00f9ba76','#efffde90'],.88)
        shine(api,sweep,...point(268,115,59.6,59.6,4.12),3.2,gold)
    },

    stclock(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('日针沿蓝色钟面追过十二颗星，月针慢半拍跟进。到整点时两针轻轻回弹，一圈金光亮起，钟底的垂饰也随之摆动。','日针启程','日月交会','整点报时',[.19,.34,.79])
        const blue=[224,60,308,151,'#0d1024','#111b3b','#132a51','#101d40','#071331']
        const metal=[243,136,283,78,'#92673a','#fed86b','#95551f','#ffce75','#ad783e']
        const gold='#ffdc89'
        patch(oval(272,107,73.3,72.3),blue)
        field(api,null,298,159,r=>{const d=Math.sqrt(r())*70;return [...point(272,107,d,d,tau*r()),.07+r()*.66]},['#6db6d3d9','#77c39564','#689792ac'])
        const plate=part('wheel',272,107,{r:[0,-21,-45,-63,-38,-16,0]})
        for(const [i,x,y] of [[0,280,92],[1,245,126]]){
            const disc=part('disc'+i,x,y,{r:i?[0,-23,-72,-126,-75,-32,0]:[0,31,70,113,67,23,0]},plate)
            // Sample clean lapis on both sides of the hands. Each dial
            // carries its own mineral veins as it turns under the pointers.
            const glaze=i?[226,99,255,158,'#071331','#152952','#10192e','#031332']:[259,71,302,123,'#123e63','#355575','#534e49','#a07e4d']
            paint(disc,oval(x,y,44),glaze,metal,.8)
            const stones=i ?
                [[-12,12],[0,-2],[0,-10],[16,-6],[28,6],[28,28],[18,40],[0,48],[-12,42],[-18,32]] :
                [[-26,-22],[-18,-42],[4,-44],[18,-38],[16,-34],[14,-12],[2,2],[0,2],[-12,0],[-26,-4]]
            // Inlay the turning glass with ten sectors cut from clear
            // portions of the same disc, avoiding ghost hands and sun rays.
            for (const [k,[dx,dy]] of stones.entries()) {
                const a=k*tau/stones.length-.003,b=(k+1)*tau/stones.length+.003
                const band=arc(x,y,43.55,43.55,a,b)+arc(x,y,15,15,b,a).replace('M','L')+'Z'
                skin(disc,band,k%2?'#15f1d985':'#1a180f28',null,0,dx,dy)
            }
            skin(disc,oval(x,y,15.3),'#0fd4cda6',null,0,0,i?18:-16)
            paint(disc,oval(x,y,43.25),i?[224,98,269,150,'#35000a1d','#37143152','#4415172d']:[250,60,306,135,'#383c6b8e','#42002050','#46365468','#72af7436'])
            line(disc,oval(x,y,43.4),metal,.99)
            line(disc,arc(x,y,42.6,42.6,.1,6.26),'#a9482b16',.45)
            field(api,disc,51+i,83,r=>{const s=40*Math.sqrt(r());return [...point(x,y,s,s,r()*tau),.24+r()*.47]},['#59c5d7f6','#8db38c47','#58709dd1'])
            let ticks=''
            for(let j=0;j<36;j++){
                const a=tau*j/36
                ticks+='M'+point(x,y,41,41,a)+'L'+point(x,y,39,39,a)
            }
            line(disc,ticks,'#95ecbd73',.49)
        }
        for(let i=0;i<12;i++){
            const a=i*tau/12-Math.PI*.5
            const [x,y]=point(272,107,64,63,a)
            const d=star(x,y,4.95,5.2)
            const m=part('hour'+i,x,y,{a:[.02,.04,.1,.88,.3,.05,.02],delay:.037*i})
            paint(null,d,metal,'#b37d36',.27)
            line(null,'M'+[x-3.2,y-3.2]+'L'+[x+3.2,y+3.2]+'M'+[x-3.2,y+3.2]+'L'+[x+3.2,y-3.2],gold,.49)
            shine(api,m,x,y,6.1,'#fff8c8','#ffcd62')
        }
        const day=part('sunArm',272,107,{r:[0,3,52,154,237,314,361.8,358.9,360,360]})
        const night=part('moonArm',272,107,{r:[0,-14,-48,-72,-95,-42,6,-1,0],delay:.059})
        function rod(g,x,y,d){
            line(g,'M272 107 L'+[x,y],'#6e3f1d',3.36)
            line(g,'M272 107 L'+[x,y],gold,1.84)
            skin(g,d,metal,'#9e5e21',.67)
        }
        rod(night,225,129,'M240 115 L226 126 L226 135 L243 122 L235 124Z')
        const moon=part('moon',215,133,{r:[0,14,48,72,95,42,-6,1,0],delay:.059},night)
        paint(moon,oval(215,133,13.2),[205,121,219,145,'#473822','#0f1620','#271b13'],gold,.78)
        skin(moon,'M218 120 C207 122 209 140 219 145 C201 150 192 120 218 120Z',[205,124,213,140,'#ffe08e','#c18430','#ffd67c','#834c1f'],'#ffe398',.5)
        detail(moon,'M206 132 L208 132 M207 135 L210 135',null,'#60360e',.52)
        rod(day,318,83,'M292 94 L309 87 L313 89 L296 98 L300 94Z')
        const sun=part('face',319,82,{r:[0,-3,-52,-154,-237,-314,-361.8,-358.9,-360,-360] },day)
        const flare=part('rays',319,82,{r:[0,42,81,135,195,286,360]},sun)
        for(let i=0;i<2;i++){
            let d=''
            for(let j=0;j<8;j++){
                const a=(j*2+i)*tau/16
                d+='M'+point(319,82,8,8,a-.2)+'Q'+[...point(319,82,11,11,a-.16),...point(319,82,20,20,a+.12)]+'Q'+[...point(319,82,13,13,a-.04),...point(319,82,8,8,a+.2)]+'Z'
            }
            paint(flare,d,i?'#d89535':'#ffdb7e','#9d590e',.29)
        }
        skin(sun,oval(319,82,9.8),[316,73,323,92,'#ffd865','#fcc470','#945720'],gold,.72)
        detail(sun,'M313 81 Q315 79 317 81 M321 81 Q323 79 325 81 M317 85 Q319 87 322 85',null,'#7a4423',.83)
        skin(null,oval(272,107,6.8),[270,100,273,114,'#ffaf54','#a60212','#660811','#3c0a0f'],gold,1)
        const bell=part('chime',272,107,{sx:[.03,.6,1,1.16],sy:[.03,.6,1,1.16],a:[0,1,.6,0],delay:.61})
        line(bell,oval(272,107,61.3,61.3),'#ffc76d',1.26)
        line(bell,oval(272,107,63,63),'#ffd68a',.56)
        patch('M266 206 L274 206 L274 220 L266 220Z','#0e0907',-8,0)
        const jewel=part('bob',271,205,{r:[0,25,-17,9,-3,0],delay:.63})
        line(jewel,'M271 204 L271 214',gold,.82)
        skin(jewel,oval(271,214,3.18,3.79),metal,gold,.41)
    },

    stpendulum(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('铜摆荡向左岸，经过最低点时掠过一束细光，再向另一侧升高。石面上的倒影追随摆锤，沿途的金柱依次点亮。','左端折返','掠过中点','向右升高',[.25,.5,.75])
        const sky=[245,106,274,160,'#260b2a','#2e0d2e','#3a1237','#55234b','#793260']
        const brass=[264,170,287,171,'#eeba64','#6d2913','#eab468','#60240f','#ffc460']
        patch('M271.8 0 L273.45 0 L273.45 101 L271.8 101Z',[272,0,272,101,'#19041e','#200a27','#2e0e33'],-8,0)
        patch('M270 96 L276 97 C288 119 311 114 300 157 L269 161 L242 156 Q236 123 270 96Z',sky)
        // Dust softens the Milky Way over the distant mountain ridge.
        for(let j=0;j<6;j++){
            line(null,'M311 93 C300 119 291 137 273 150',[303,96,282,151,'#06ce87c7','#14e390ba','#11eb8db3','#03fb9dcd'],26-j*4.5)
        }
        field(api,null,854,107,r=>{const t=r();return [267+36*t+r()*8,153-46*t+(r()-.5)*18,.1+r()*.39]},['#8ae470bf','#85d799b4'])
        patch('M230 151 L237 150 L247 155 L251 154 L263 157 L277 154 L281 153 L290 154 L298 155 L310 153 L296 169 L244 169Z',[252,150,253,168,'#3e1b3e','#25112c','#1e0d20','#1c0c1e'])
        patch('M243 164 L302 164 L296 173 L281 176 L278 184 L268 184 L262 175 L248 173Z',[276,164,276,182,'#1c0d1e','#291422','#452237','#69334d'])
        for(let x=254;x<=290;x+=6) line(null,'M'+[x,171]+'L'+[x,175],'#ab6c44',.51)
        field(api,null,88,48,r=>[239+64*r(),103+46*r(),.1+r()*.3],['#9aefacf9','#85ffcebb'])
        const angle=t=>15.2*Math.sin(tau*t)-.068*Math.sin(tau*t*3)
        const travel=t=>-143*Math.sin(angle(t)*tau/360)
        const bob=part('pendulum',272.7,-6,{r:angle})
        const shadow=part('shadow',273,187,{x:travel,sy:t=>1-.38*Math.sin(tau*t)**2,a:t=>1-.5*Math.sin(t*tau)**2})
        paint(shadow,oval(273,188,21,2.9),'#802c0e25')
        paint(shadow,oval(273,190,8,1.1),'#caef896d')
        for(let i=0;i<3;i++){
            const shimmer=part('floor'+i,273,191,{sx:[1,.46,.91,.47,1],delay:i*.062},shadow)
            paint(shimmer,'M'+[270-i,190+i*8]+'L'+[275+i,190+i*8,277+i,204+i*10,269-i,205+i*10]+'Z',[272,191,273,230,'#56ffb462','#62ffb585','#0ceed5aa'])
        }
        for(let i=0;i<7;i++){
            const x=[222,234,247,262,278,292,306][i]
            const y=[214,218,220,221,221,219,217][i]-12
            const pin=part('pin'+i,x,y,{a:t=>.035+.92*Math.exp(-(((travel(t)+273-x)/11)**2))})
            paint(pin,oval(x,y,1.2,4.8),'#bcfd953e')
            shine(api,pin,x,y-4.4,4.24,'#ffebac','#ff8946')
        }
        line(bob,'M272.7 -14 L272.7 104','#dd9842',.54)
        line(bob,oval(272.7,100.5,1.87,2.14),'#ffdc99',.49)
        skin(bob,oval(272.7,141,28.1,28.7),[256,115,279,169,'#9d592f','#fc9a69','#792843','#2b1023','#990f45','#f49047'],brass,.77)
        detail(bob,'M245 141 Q273 146 300 138 Q295 169 273 169 Q247 163 245 141Z',[277,138,276,171,'#601219','#310e21','#9a421b','#f0a747'])
        detail(bob,arc(273,142,24,19,.38,2.76),null,'#ffd299',.61)
        detail(bob,arc(273,140,26,6,0,3.05),null,'#da6d41',.73)
        field(api,bob,98,51,r=>[...point(273,142,21*Math.sqrt(r()),20*Math.sqrt(r()),r()*tau),r()*.5+.09],['#feb976','#fdb0ce'],true)
        skin(bob,'M251 123 Q267 112 272.6 101 Q277 110 294 123 Q271 114 251 123Z',brass,'#fbc37d',.65)
        detail(bob,'M258 120 Q271 110 272 116 Q275 108 286 120 M267 117 L273 105 L278 117',null,'#ffc05a',.73)
        skin(bob,'M266 168 Q273 171 278 168 L273 183Z',brass,'#ffc689',.43)
        const glass=part('reflection',273,141,{r:t=>-angle(t)*1.2,x:t=>-travel(t)*.27,sy:[1,.82,1,.82,1]},bob)
        paint(glass,oval(260,131,7,8),'#24fff6b7')
        line(glass,arc(268,140,14,16,-3.1,-1.67),'#82ffc795',1.41)
        shine(api,glass,260,131,4.72,'#fff4c9','#ffae92')
        const pulse=part('crossing',273,184,{sy:[.03,.42,1,.21,.03],a:[0,.45,.98,.34,0],delay:.16})
        shine(api,pulse,273,185,7,'#ffffce','#ff985c')
        ripple(api,'floorWave',273,186,58,11,.48,'#cfdb8958')
    },

    stsextant(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('黄铜指标臂贴着弧形刻度滑行，望远镜伸出一截。两面镜片中的星点缓缓重合，微调螺旋随即锁住。','滑动指标臂','星光对齐','旋紧螺丝',[.24,.55,.8])
        const sea=[267,62,317,199,'#020917','#020d17','#061321','#152131']
        const brass=[260,54,316,178,'#bd822b','#f5cd6a','#975a16','#ffde8a','#9b5c11','#f6c166']
        const gold='#ffdd81'
        patch('M254 53 L271 50 L317 165 L324 191 L303 198 L293 169Z',sea)
        line(null,'M262 62 L262 178 M266 56 Q293 112 321 151 M248 124 Q266 117 285 124 Q297 126 307 134 M266 159 Q269 177 302 173 M262 85 Q270 110 289 99',brass,3.6)
        line(null,'M262 59 L262 172 M266 56 Q293 112 321 151 M260 124 Q277 113 306 134 M266 159 Q269 177 302 173 M262 85 Q270 110 289 99',gold,.49)
        const lo=1.026,hi=1.51
        line(null,arc(262,55,130,130,lo,hi),[303,166,309,188,'#945120','#f1c15e','#8c541d'],11.6)
        line(null,arc(262,55,135.5,135.5,lo,hi),gold,.53)
        let graduations=''
        for(let i=0;i<=29;i++){
            const a=lo+.016*i,r=130+(i%5?1:-1)
            graduations+='M'+point(262,55,134,134,a)+'L'+point(262,55,r,r,a)
        }
        line(null,graduations,'#643610',.35)
        const arm=part('index',262,55,{r:[0,7,26,42,32,17.2,19.6,19.4,8,0]})
        skin(arm,'M256 57 L267 53 L313 165 L301 172Z',[274,102,284,98,'#7d4818','#eeb34d','#ffe7a0','#d89c38'],gold,.71)
        skin(arm,'M297 168 L312 161 L320 178 L303 185Z',brass,'#794217',.63)
        detail(arm,'M258 60 L301 174 L315 168 M262 60 L310 181',null,'#ffea9b',.57)
        const screw=part('tangent',307,172,{r:[0,0,12,86,178,231,312,360],delay:.26},arm)
        skin(screw,oval(307,172,5.37),[302,168,311,178,'#fff7bb','#71370c','#f1c963'],gold,.63)
        line(screw,'M304 174 L310 170','#60390e',.76)
        line(arm,'M306 172 L314 189','#6c4112',4.2)
        line(arm,'M307 173 L314 189','#ffe2a1',.87)
        const teeth=part('lock',314,188,{axis:-23,sx:[1,.95,.69,1,.73,1],delay:.53},arm)
        skin(teeth,'M306 187 L319 183 L322 188 L308 193Z',brass,'#bc7a34',.73)
        detail(teeth,'M309 187 L311 191 M312 186 L314 190 M315 185 L317 189',null,'#7c3f12',.71)
        patch('M232 28 L251 37 L250 70 L232 62Z','#020c17',-49,-7)
        const mirror=part('first',257,57,{r:[0,1,7,13,6,2,0],sx:[1,.88,.93,1]})
        skin(mirror,'M233 29 L262 41 L258 72 L233 64Z',[239,36,254,65,'#203349','#14656d','#172842'],'#bd822c',.92)
        const match=part('match',244,52,{x:[0,3,5,-3,0],y:[0,-2,3,0],a:[.02,.7,.33,1,.2,.02]},mirror)
        shine(api,match,244,52,5.43,'#fffdd3','#a3fff2')
        const ray=part('align',231,67,{a:[0,.19,.05,.12,1,.35,.01,0],delay:.15})
        line(ray,'M291 42 L244 52 L227 78 L340 78','#98ffd789',.61)
        shine(api,ray,227,78,5.5,'#fffcba','#9df5ea')
        const pivot=part('dial',262,55,{r:[0,12,32,72,38,0]})
        skin(pivot,oval(262,55,11.62),brass,'#ffd672',.64)
        detail(pivot,oval(262,55,6.1),brass,'#8d4d0e',1.17)
        patch('M305 70 L355 64 L355 92 L305 90Z','#020d1c',0,28)
        const focus=part('telescope',308,79,{sx:[1,.87,1.08,1.11,.98,1],x:[0,-1,1,1,0],delay:.1})
        skin(focus,'M305 72 L345 69 L345 90 L306 86Z',[323,70,323,89,'#674415','#ffcf72','#e2aa49','#5c340d','#2e1809','#d39435'],gold,.64)
        skin(focus,oval(346,79,6.75,11.3),[346,68,345,91,'#041728','#062635','#246a7d','#4adfe8','#132638'],'#d59a4f',.86)
        const sheen=part('lens',347,80,{a:[0,.21,.42,.89,.18,0],y:[0,-3,3,0],delay:.33},focus)
        shine(api,sheen,346,78,3.78,'#ffffff','#38e2e8')
        const north=part('north',291,42,{r:[0,23,36,81,90],a:[.02,.2,.82,.64,.02]})
        shine(api,north,291,42,8.3,'#ffffec','#ffee8f')
    },

    stdome(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('天文台的滑盖沿弧轨退开，镜筒仰起，在星轨下缓缓对焦。穹顶内亮起琥珀色的灯，星光在物镜里闪了一下。','穹顶开启','镜筒上仰','微调对焦',[.2,.49,.69])
        const night=[245,62,294,137,'#090e1e','#151420','#301e11','#0b0f1e']
        const zinc=[255,78,325,127,'#f9f5f2','#dce0ec','#989fbe','#4e597b','#1c233e']
        const bright='#e7e8ff',iron='#171a2d',copper='#bc8245'
        const aperture='M219 126 Q225 69 276 64 Q323 59 327 138 L240 141 L251 116Z'
        patch(aperture,night)
        for(let k=0;k<5;k++){
            const x=226+k*15
            line(null,'M'+[x,121]+'Q'+[x+7,85,x+37,73],'#b55d411f',.63)
        }
        line(null,'M218 121 Q221 67 291 65 L301 63 M236 135 L286 134 M263 73 L319 77 M258 91 L321 93','#ba905c3b',1.12)
        line(null,'M240 75 L297 123 L318 99 L294 77 L252 123 L314 126','#956f543e',.73)
        const amber=part('inside',232,129,{a:[0,.81,.35,.91,.55,.03],delay:.21})
        paint(amber,oval(232,129,9,11),'#38ffa63c')
        shine(api,amber,232,129,3.9,'#fff2bb','#ff9936')
        for(let i=0;i<8;i++){
            const r=13+13*i,a=Math.PI+(i%4)*.55
            const trail=part('polar'+i,325,45,{r:[0,16,41,58,79],a:[0,.87,.67,.18,0],delay:i*.063})
            const color=i%2?'#bcb0ff':'#aeecff'
            line(trail,arc(325,45,r,r,a-.48,a),color,.42)
            const p=point(325,45,r,r,a)
            paint(trail,oval(...p,.89),bright)
        }
        const lensBase=part('gear',260,116,{r:[0,-30,-138,-154,-76,0],delay:.08})
        skin(lensBase,oval(260,116,6.3),[256,112,264,121,'#d4cebb','#17182b','#a1a5b2'],copper,.48)
        detail(lensBase,'M260 110 L260 122 M254 116 L266 116 M256 120 L264 112 M256 112 L264 120',null,'#e8d8bc',.69)
        const tube=part('declination',260,116,{r:[0,-8,7,22,26,17,7,0],delay:.108})
        skin(tube,'M249 106 L255 98 L268 109 L266 121 L256 116Z',[251,111,257,104,'#13182f','#4b557a','#f8f7f8'],iron,.8)
        const slide=part('rack',253,103,{axis:38,sx:[1,.91,1.26,1.42,1.25,1,1],delay:.18},tube)
        skin(slide,'M231 95 L239 85 L255 98 L248 109Z',[235,100,242,91,'#121527','#595c77','#d2d5e1','#f6f7fc'],iron,.73)
        detail(slide,'M245 105 L253 96 M243 103 L251 94 M234 96 L242 87',null,'#293247',.66)
        const lens=part('eye',236,91,{r:[0,4,-5,0]},slide)
        skin(lens,'M230 96 C226 94 236 80 241 86 C246 89 232 102 230 96Z',[235,86,238,96,'#ffda89','#0d112b','#156d9d','#9ed3ef'],bright,.78)
        detail(lens,arc(235,91,6,2.4,0,tau,-.9),null,copper,.75)
        shine(api,part('focus',235,91,{a:[0,.14,.25,1,.26,0],delay:.46},lens),235,91,5.2,'#ffffff','#90e0ff')
        line(null,'M251 140 L260 116 L262 141 M244 142 L253 120 L259 117','#666b78',1.23)
        line(null,oval(260,116,3.63),'#c9c5cd',.86)
        // The shutter retracts behind the right wall. Keep the rolled edge attached
        // and let each reinforced rib meet its own stop along the circular rail.
        const cap=part('shutter',351,141,{sx:[1,.79,.63,.57,.57,.61,.83,1]})
        skin(cap,'M268 142 C267 95 279 53 300 59 C334 76 356 103 354 153 Q320 138 268 142Z',zinc,iron,.92)
        detail(cap,'M279 140 Q279 75 300 65 Q333 88 334 145 M297 141 Q298 73 296 65 Q321 77 322 142 M302 65 Q350 90 346 148',null,'#252c46',1.07)
        const edge=part('rolled',273,139,{sx:[1,1.04,1.13,1.24,1.16,1]},cap)
        skin(edge,'M267 141 Q270 53 304 59 Q283 60 276 141Z',[270,92,287,103,'#8f97b7','#f2f6ff','#545975'],iron,.86)
        detail(edge,'M269 137 L277 137 M270 120 L278 120 M272 103 L281 103 M277 86 L285 86',null,'#58637b',.54)
        line(null,'M222 148 Q285 131 354 151',iron,2.54)
        line(null,'M222 147 Q285 130 354 150',bright,.83)
        const home=part('windows',262,177,{a:[.28,.81,.22,.63,.33,.28]})
        for(const [x,y] of [[226,181],[258,173],[329,176]])paint(home,oval(x,y,5.4,7),'#49ffb24c')
    },

    stbrushriver(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('笔锋蘸着金色星屑，顺山势转腕。毫尖压弯又提起，流下的金墨在云间连成一条河，三滴余墨依次落下。','落笔','转腕提锋','金墨成河',[.16,.51,.76])
        const sky=[332,15,304,149,'#10182b','#1a2442','#232d51','#20304c','#354465']
        const gold='#ffde83'
        const wood=[277,77,294,87,'#372414','#bb812e','#ebc27d','#936032','#4c2c16','#c59159']
        patch('M266 111 L331 6 C340 -4 359 6 350 18 L284 122Z',sky)
        patch('M282 90 L307 45 L325 56 L307 85 L281 102Z',sky,-29,-11)
        patch('M346 8 Q356 14 355 33 L352 63 L344 71 Q343 103 315 102 L315 98 Q333 80 336 61 L335 47 Q352 36 346 8Z',[331,37,334,105,'#152141','#1a2342','#1d2b4e','#25365c'])
        patch('M217 195 Q227 177 233 166 L247 137 L269 109 L286 117 L271 154 Q260 174 217 195Z',[240,124,273,171,'#16203e','#152443','#213150','#4c596b','#615865'])
        patch('M216 180 Q212 147 230 147 L228 164 L220 181Z','#182846',-14,-3)
        for (let i=0;i<5;i++) line(null,'M229 173 Q262 111 280 97','#10172946',19-4*i)
        field(api,null,241,141,r=>[247+103*r(),14+118*r(),.03+r()*.47],['#e8e4d9c8','#92bddcff'])
        for(let i=0;i<5;i++)line(null,'M240 36 C254 55 330 59 330 84','#0cffdab2',20-4*i)
        field(api,null,719,237,r=>{const t=r();return [259+74*t,47+26*t+9*t*t+15*(r()-.5),r()*.76]},['#bbf9d998','#b8acd4ff','#70ffcd9a'])
        for(let i=1;i<=4;i++){
            const y=192-i*2
            const name=seeds(794+i)
            let ridge='M'+[217,y]
            for(let k=0;k<24;k++){
                const x=220+k*3
                const h=183-.33*(x-220)+6*Math.cos(.16*x+.9*i)+3.7*name()-i*1.9
                ridge+='L'+[x,h]
            }
            paint(null,ridge+'L290 157 Q242 186 218 194Z',[244,155,260,184,'#7254647c','#ad172a3f','#5d625d64','#88c69c60'])
            line(null,ridge,'#50ffc894',.36)
        }
        line(null,'M224 191 Q250 169 275 160','#89d9b17c',.54)
        line(null,'M211 198 Q249 183 254 173 Q268 171 289 158','#bda7774a',.49)
        const hand=part('shaft',338,19,{x:[0,-2,5,6,5,-1,0],y:[0,-1,-2,-3,1,1,0],r:[0,1,-1.7,-5.1,-3,0,0]})
        skin(hand,'M269 116 L313 38 L331 47 L285 118 L273 124Z',wood,'#efc675',.4)
        detail(hand,'M277 117 L318 46 M283 111 L326 44 M278 115 L319 55',null,'#6b481e',.41)
        skin(hand,'M311 43 L333 7 C335 -1 355 5 349 18 L328 49 Q322 38 311 42Z',[319,25,340,37,'#501115','#b30e12','#e19457','#8d1411','#590f12','#da6333'],gold,.51)
        detail(hand,'M312 39 Q324 34 331 45 M315 34 Q323 22 333 37 M332 8 Q346 8 348 19',null,'#ffcb68',1.32)
        const knot=part('knot',348,14,{r:[0,10,-5,-4,17,2,-5,0],delay:.09},hand)
        line(knot,'M348 14 Q355 29 346 49 M348 15 C349 27 358 22 344 53','#cc6229',.69)
        skin(knot,oval(344,53,5.6),[342,50,345,58,'#fca649','#b92e1d','#891c0c'],gold,.4)
        line(knot,'M344 55 L339 70','#a54b1f',1.14)
        const silk=part('silk',339,68,{r:[0,11,-10,30,-6,0],sy:[1,.94,1,1],delay:.127},knot)
        skin(silk,'M338 68 Q337 89 317 100 Q346 99 341 69Z',[326,84,344,91,'#f4a535','#961f13','#de7431','#a0120f'],'#b56420',.62)
        detail(silk,'M340 70 Q337 94 321 98 M340 73 Q342 95 332 99',null,gold,.54)
        skin(hand,'M251 135 L272 106 Q283 105 287 114 L273 145Z',[261,118,282,133,'#bf844e','#362423','#f5c15a','#40322b','#382c21','#f2b968'],gold,.47)
        detail(hand,'M253 133 Q268 129 275 142 M269 110 Q280 108 285 119 M259 125 C279 113 268 138 276 124',null,gold,1.11)
        const hair=part('bristle',263,137,{axis:-54,sx:[1,1.02,.86,.61,.78,.94,1],sy:[1,1.21,1,.86,.89,1.04,1],r:[0,1,-1,-4,2,2,0]},hand)
        skin(hair,'M254 134 C235 153 235 170 219 193 Q264 167 273 145 Q267 134 253 135Z',[258,134,232,191,'#1f1720','#3d3028','#cbc4ae','#ffe8ba','#ffd562'],'#d4a964',.45)
        for(let i=0;i<5;i++){
            line(hair,'M'+[254+i*4,139+i*1.6]+'Q'+[239+i*4,166,219,193],[254,135,228,190,'#4b32201c','#cafff3c1','#d4ffb653'],.46)
        }
        const pointLight=part('wet',219,193,{a:[.34,.9,.66,.99,.47,.34],sy:[1,.6,1.1,1]},hair)
        shine(api,pointLight,219,193,4.7,'#fff2b4','#ffd666')
        const current=part('stream',218,193,{a:[0,.19,.89,1,.13,0],delay:.13})
        const creek='M214 196 C238 189 250 178 270 175 C314 167 307 170 322 163 C340 151 292 155 302 147 C313 139 347 136 348 121'
        line(current,creek,'#49ffb43a',4.5)
        line(current,creek,'#ffe8a1',1.1)
        for(const [i,x,y] of [[0,221,174],[1,219,160],[2,228,149]]){
            const drop=part('ink'+i,x,y,{x:[0,-2,-6,-8],y:[-4,3,(192-y)*.56,192-y],sy:[1,1.5,.3,.08],a:[0,.88,1,0],delay:.13+i*.095})
            paint(drop,'M'+[x+1,y-3]+'Q'+[x-4,y+2,x-.4,y+3]+'Q'+[x+2,y+3,x+1,y-3]+'Z','#fbeab3')
        }
        for(const [i,x,y] of [[0,260,176],[1,292,171],[2,322,163],[3,304,148],[4,334,138],[5,349,123]]){
            const f=part('spark'+i,x,y,{a:[0,.96,.31,0],r:[0,15,69,90],delay:.38+i*.074})
            shine(api,f,x,y,4.2-i*.2,'#fff1c6','#ffbf69')
        }
    },

    stcathedral(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('彩窗中心的八芒星反向转动，八扇彩玻璃像花瓣一样逐片折起，露出背后的银河。花窗合上，琥珀色的光沿外框走完一圈。','花窗转动','彩瓣折起','星光穿窗',[.2,.48,.79])
        const midnight=[219,43,322,148,'#101044','#101744','#2f1759','#101b43','#070729']
        const brass=[204,45,300,169,'#ffdc8b','#b55c12','#ffc455','#814420']
        const outline='#2e1421'
        const cx=260,cy=99
        patch(oval(cx,cy,74.4,72.3),midnight)
        const stars=part('way',cx,cy,{r:[0,-5,-23,-11,0],a:[.28,.79,1,.59,.28]})
        for(let j=0;j<4;j++)line(stars,'M216 130 Q258 81 306 67',['#36346adb','#45f54178','#51ff73ab','#7affd3e7'][j],22-j*6.8)
        field(api,stars,493,163,r=>{const t=r(),x=211+97*t;return [x,126-66*t+(r()-.5)*24,.1+r()*.73]},['#fad9d6','#70dafa','#ec6bba'])
        const bezel=part('gold',cx,cy,{r:[0,-9,-27,-49,-45]})
        line(bezel,oval(cx,cy,71,69.2),'#4b252d',7.88)
        line(bezel,oval(cx,cy,71,69.2),[209,43,281,148,'#eda638','#ffdd79','#ce7216','#ffbf3f'],5.9)
        let ticks=''
        for(let i=0;i<32;i++){
            const a=i*tau/32
            ticks+='M'+point(cx,cy,67.4,65,a)+'L'+point(cx,cy,74.3,72.1,a)
        }
        line(bezel,ticks,'#45171a',1.65)
        const wheel=part('turn',cx,cy,{r:[0,9,26,44,28,8,0]})
        const colors=[['#1146ca','#306bfa','#10226a','#438df4'],['#651682','#dd459e','#561bbb','#fd6ba6'],['#161383','#3970cf','#008ded','#df5daf'],['#7b072b','#e81255','#8c0741','#ff5088']]
        for(let i=0;i<8;i++){
            const a=i*tau/8-tau/4
            const v=(r,w=0)=>[cx+r*Math.cos(a)-w*Math.sin(a),cy+.978*(r*Math.sin(a)+w*Math.cos(a))]
            const q=v(19),tip=v(72)
            const g=part('glass'+i,...q,{axis:i*45-90,sy:[1,.87,.31,.73,1.04,1],r:[0,3,12,3,0],delay:.046*i},wheel)
            const d='M'+v(18,-7)+'L'+v(41,-16)+'Q'+v(58,-23)+' '+v(63,-10)+'Q'+v(71,-7)+' '+tip+'Q'+v(71,8)+' '+v(63,10)+'Q'+v(57,22)+' '+v(41,16)+'L'+v(18,7)+'Z'
            skin(g,d,[...q,...tip,...colors[i%4]],outline,2.12)
            line(g,d,'#adfec169',.58)
            let lines='M'+v(19)+'L'+tip
            for(const side of [-1,1])lines+='M'+v(38)+'Q'+v(54,3*side)+' '+v(57,16*side)+'M'+v(51)+'Q'+v(61,4*side)+' '+v(63,10*side)
            detail(g,lines,null,'#361832',.81)
            const glint=part('facet'+i,...q,{a:[0,.42,.69,.17,0],delay:.18+i*.06},g)
            paint(glint,'M'+v(25,-8)+'Q'+v(45,-14)+' '+v(58,-12)+'L'+v(41,15)+'L'+v(31,11)+'Z','#6197dbff')
            shine(api,glint,...v(52),3.6,'#ebf7ff','#82c7fc')
        }
        const hub=part('star',cx,cy,{r:[0,-35,-69,-130,-179,-180],sx:[1,.91,1.21,1.04,1],sy:[1,.91,1.21,1.04,1]})
        paint(hub,oval(cx,cy,19),brass,outline,2.51)
        for(let i=0;i<8;i++){
            const a=i*tau/8,tip=point(cx,cy,29,29,a)
            const left=point(cx,cy,8,8,a-.44),right=point(cx,cy,8,8,a+.44)
            paint(hub,'M260 99 L'+left+'L'+tip+'L'+right+'Z',[260,99,...tip,'#fffcb7','#ffbd34','#d3651e'],'#753619',.65)
            paint(hub,'M260 99 L'+left+'L'+tip+'Z','#ffea91')
        }
        const light=part('flash',260,99,{a:[.19,.64,1,.14,.34,.19],r:[0,36,74,90]})
        shine(api,light,260,99,16,'#fffed4','#ffed88')
        const beam=part('beacon',260,99,{r:[0,50,150,241,329,360],a:[0,.9,.59,1,0],delay:.31})
        shine(api,beam,260,29,7.6,'#fffaba','#ffb231')
    },

    stdandelion(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('茎秆在微风里弯了弯，一团星芒轻轻抖开。绒伞一朵接一朵松开，细籽垂在下面，顺风飘向远处的星空。','花茎蓄力','绒伞离枝','随风远行',[.2,.5,.8])
        const deep=[283,33,284,151,'#0e332c','#063229','#0b3529','#0d3328']
        const green=[296,160,306,161,'#1c2821','#a9ae5e','#d3b762','#829976','#0f2920']
        const pearl='#ffebae'
        patch(oval(280,94,65,57.8),deep)
        patch('M275 102 Q307 154 282 205 L292 205 Q327 164 286 100Z',[280,133,292,204,'#173626','#0d3a2f','#073126','#0a302c'])
        for(const [x,y,w,h] of [[205,20,17,16],[177,43,12,9],[201,61,14,11],[185,81,8,7],[207,100,7.6,6]]){
            patch(oval(x,y,w,h),[163,58,216,62,'#011d18','#03241c','#052b23'])
        }
        patch('M205 21 L224 45 L221 47Z M169 65 L177 41 L179 48 L174 65Z M202 61 L220 79 L217 81Z M185 80 L197 90 L199 87Z M207 101 L214 114 L216 110Z','#052921')
        field(api,null,471,139,r=>[163+r()*64,5+r()*103,.03+r()*.32],['#65c4ecd9','#9050b680'])
        field(api,null,552,131,r=>[204+r()*130,26+142*r(),r()*.46+.07],['#67ffe9ba','#5e43cead'])
        const bend=part('stem',288,201,{r:[0,4,-5.2,-7.4,-5,1,0],sx:[1,.94,1.12,.99,1]})
        skin(bend,'M282 208 C306 161 297 143 273 102 L285 101 C308 143 314 164 289 209Z',green)
        detail(bend,'M285 207 C309 160 300 142 276 102',null,'#e7f0a8',1.4)
        const bloom=part('crown',281,106,{axis:16,r:[0,4,-5,6,-2,0],sy:[1,.93,1.03,.99,1],delay:.065},bend)
        skin(bloom,oval(280,94,64.3,55.1),[267,38,301,141,'#07484a','#116762','#2d6055','#094438'])
        detail(bloom,'M244 116 Q258 73 313 56','#2094ffff')
        detail(bloom,'M240 112 Q261 67 316 58',null,'#4944fcb4',9.88)
        detail(bloom,'M243 106 Q263 68 314 60',null,'#9c59ffd8',2.18)
        let silk='',open=''
        const rand=seeds(737)
        for(let i=0;i<68;i++){
            const a=tau*i/68,k=.94+.09*rand()
            const [x,y]=point(280,94,57*k,48*k,a,-.1)
            const p=point(281,104,10,7,a)
            silk+='M'+p+'Q'+[(x+p[0])/2+2,(y+p[1])/2-1,x,y]
            for(let j=-4;j<=4;j++){
                const r=4+rand()*5
                open+='M'+[x,y]+'L'+point(x,y,r,r,a+.35*j)
            }
            if(i%10===9||i===67){
                detail(bloom,silk,null,'#adffe3a2',.39)
                line(bloom,open,'#83e6f2e8',.39)
                silk='';open=''
            }
        }
        detail(bloom,oval(281,104,7.7,4.5),[278,101,283,110,'#fff3a5','#e2a166','#583d2e'])
        field(api,bloom,222,225,r=>{const a=tau*r(),s=.85+.2*r();return [...point(280,94,60*s,50*s,a),.15+r()*.81]},['#e1fffad3','#b0fff0d4','#96fff8d9'])
        field(api,null,144,164,r=>{const a=tau*r(),s=.82+.3*r();return [...point(280,94,66*s,55*s,a),.08+r()*.55]},['#bdffb00e','#ae8bfddd','#76e6ebbd'])
        for(let i=0;i<6;i++){
            const [x,y]=point(280,94,54,45,2.57+i*.51)
            const k=part('quiver'+i,x,y,{sx:[1,.4,1.34,1],r:[0,16,-4,0],delay:.04*i,a:[.12,.91,.26,.03,.12]},bloom)
            shine(api,k,x,y,3.16,'#ffffdf','#ddf9f7')
        }
        // Free seeds have world-space paths after leaving the receptacle. Their
        // centres drift first. Each hanging achene pivots under its own canopy.
        function parachute(i,x,y,dx,dy,scale,sway,delay,loose){
            const group=part('seed'+i,x,y,{x:[0,dx*.23,dx*.53,dx*.84,dx],y:[0,dy*.29-5,dy*.5+1.4,dy*.85-2,dy],
                r:[0,-17,8,-11,3],a:loose?[.92,1,.97,.88,0]:[0,.97,1,.94,0],delay})
            let puffs=''
            const rnd=seeds(215+i)
            for(let j=0;j<=25;j++){
                const a=Math.PI*(1.04+j/27),r=(6+rnd()*6)*scale
                puffs+='M'+[x,y]+'Q'+[x+.55*r*Math.cos(a),y+.25*r*Math.sin(a),...point(x,y,r,r*.77,a)]
            }
            line(group,puffs,'#b0e1efe9',.33)
            paint(group,oval(x,y,1.4*scale),'#d1fff3c7')
            const fruit=part('fruit'+i,x,y,{r:[sway,sway+14,sway-15,sway+7,sway],delay:.063},group)
            const h=scale*18
            line(fruit,'M'+[x,y]+'L'+[x,y+h],pearl,.45)
            paint(fruit,'M'+[x,y+.72*h]+'Q'+[x-1.6,y+.95*h,x,y+h+2]+'Q'+[x+1.5,y+.84*h,x,y+.72*h]+'Z','#bf9652',pearl,.26)
        }
        parachute(0,205,21,-29,-19,1.19,-34,0,true)
        parachute(1,177,44,-8,-25,.78,18,.04,true)
        parachute(2,202,61,-31,-35,1.03,-32,.01,true)
        parachute(3,185,80,-17,-26,.64,-45,.093,true)
        parachute(4,207,100,-32,-28,.61,-32,.16,true)
        parachute(5,224,88,-51,-42,1.02,-17,.22,false)
        parachute(6,237,57,-42,-34,.88,-21,.32,false)
        parachute(7,220,105,-41,-33,.94,-40,.44,false)
        parachute(8,249,52,-62,-32,.64,-29,.52,false)
    },

    stsilkkite(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('一根细线牵着蝴蝶纸鸢。阵风将它托起，竹骨弓起，左右两扇丝翼轮流兜住风，绸尾上的波纹一直传到末梢。','迎风起飞','双翼鼓起','绸尾翻飞',[.2,.46,.71])
        const sky=[189,21,357,103,'#060e19','#0b1220','#111623','#161721']
        const tail=[229,138,206,223,'#161926','#191b2a','#25222d','#252635']
        const red=[216,133,231,199,'#e87537','#b82d16','#ff9750','#cc5831']
        const metal='#eaac59'
        const silk=[229,48,268,68,'#9a291b','#6e602e','#526755','#ceac68','#fed875']
        patch('M178 62 C190 32 244 48 260 43 L245 34 L281 21 Q303 18 320 9 C370 -13 353 43 333 62 Q343 71 332 96 L337 116 L292 108 L239 133 L224 96 L187 83Z M344 6 Q357 3 354 21 L342 28Z',sky)
        patch('M277 79 L304 121 L304 147 L281 147 L278 120Z',[278,114,350,226,'#101623','#242030','#382936','#1b2333'])
        line(null,'M287 83 L360 228',[287,83,360,228,'#181722','#1f1c28','#312632','#292530','#141922'],3.85)
        patch('M108 216 Q121 186 153 191 Q170 154 198 150 Q222 143 239 152 Q269 143 278 122 L287 133 C262 188 203 148 175 198 Q146 214 108 218Z',[177,151,190,216,'#0c1522','#111927','#182234','#212231'])
        patch('M152 221 Q165 198 181 204 Q191 166 246 167 L261 170 Q284 171 297 132 L304 144 C279 199 248 183 214 190 Q185 222 152 221Z',tail)
        field(api,null,743,99,r=>[192+160*r(),39+110*r(),.08+.33*r()],['#b9ffcd7e','#c1c9eaff'])
        field(api,null,161,171,r=>{const t=r();return [276+t*76,200-75*t+(r()-.5)*19,.08+.71*r()]},['#bcfebd72','#77f79046','#b0ffe5bc'])
        field(api,null,212,143,r=>{const t=r();return [164+136*t,215-40*t+(r()-.5)*21,.12+.36*r()]},['#b4ffd696','#98a7b1d7','#acbb7c5d'])
        const reel=part('string',362,231,{r:[0,1.89,-.13,-3.7,-1.6,1.1,0]})
        line(reel,'M284 81 L360 227','#d6efa45a',.44)
        const kite=part('bridle',284,81,{r:[0,-4,4,2,-1,0]},reel)
        const panels=[
            ['M279 68 Q239 91 226 89 Q213 89 193 71 Q176 63 189 55 Q225 34 277 61Z',275,65,1,'M275 64 Q231 48 197 64 M274 64 Q240 61 211 82 M247 48 C215 74 243 71 221 87'],
            ['M278 68 C284 38 315 5 347 6 C363 6 345 18 349 25 L343 43 C326 77 310 58 278 68Z',279,67,-1,'M279 65 Q306 23 341 21 M280 67 Q320 58 337 28 M301 30 Q346 31 315 65'],
            ['M278 69 C253 74 220 91 233 107 Q245 114 243 128 Q263 115 267 115 Q286 104 278 69Z',277,71,1,'M278 76 L243 110 M275 76 Q276 94 264 113'],
            ['M282 67 Q320 58 332 78 C338 90 323 95 332 112 Q325 104 304 103 Q284 94 282 67Z',282,68,-1,'M285 70 Q313 76 325 99 M286 77 L300 100']
        ]
        for(const [i,[d,x,y,s,veins]] of panels.entries()){
            const wing=part('frame'+i,x,y,{axis:-16,sx:i<2?[1,.9,.68,.96,.83,1]:[1,.97,.81,1,.94,1],
                r:[0,2*s,-8*s,2*s,-3*s,0],sy:[1,.96,1.08,.97,1],delay:.043*i},kite)
            const face=i%2?[335,26,286,70,'#a32110','#b55324','#4d6e68','#ceb766','#ffdb95']:silk
            skin(wing,d,face,metal,.84)
            detail(wing,veins,null,'#ffbe70',.63)
            const [u,v]=[[207,59],[330,21],[252,106],[317,91]][i]
            if(i<2){
                let flower=''
                for(let j=0;j<7;j++)flower+=oval(...point(u,v,4.2,4,j*tau/7),2.9,3)
                detail(wing,flower,'#f5aa73','#ffdb9b',.41)
                detail(wing,oval(u,v,2.7),'#a24924')
            }else{
                detail(wing,oval(u,v,7.5),'#982917','#ffcf8e',.8)
                detail(wing,oval(u,v,5.4),'#e48122',metal,.68)
                detail(wing,oval(u,v,2.4),'#641d1b')
            }
            const glint=part('foil'+i,u,v,{a:[.05,.88,.36,.1,.05],delay:i*.14},wing)
            shine(api,glint,u,v,3.05,'#ffe4a6','#ff9332')
        }
        const left=part('tailA',282,85,{r:[0,8,0,4,-3,0],delay:.06},kite)
        const right=part('tailB',286,85,{r:[0,5,-3,.4,-5,0],delay:.09},kite)
        for(const [j,g] of [[0,left],[1,right]]){
            line(g,j?'M287 88 Q304 108 296 140':'M282 86 Q287 114 280 130',metal,.66)
            const x=j?298:282,y=j?128:119
            let knot=''
            for(let i=0;i<6;i++)knot+=oval(...point(x,y,3,3,tau*i/6),1.72)
            skin(g,knot,'#a73010',metal,.66)
            paint(g,oval(x,y,1.1),metal)
            const wave=part('tail'+j,j?296:280,j?137:130,{r:[0,-6,5,-4,5,0],delay:.093+j*.032},g)
            skin(wave,j?'M296 136 Q272 172 254 171 Q291 177 296 136Z':'M280 127 C259 142 253 161 229 156 Q274 164 280 127Z',red,'#f2ae76',.47)
            const curl=part('ripple'+j,j?258:234,j?172:157,{r:[0,8,-7,9,-5,0],delay:.18+j*.064},wave)
            skin(curl,j?'M261 172 Q218 163 196 187 Q212 181 233 185 Q249 180 261 172Z':'M238 157 C208 146 177 151 168 192 Q197 157 238 158Z',red,'#f1915b',.49)
            detail(curl,j?'M255 173 Q223 170 208 181':'M225 156 Q187 153 176 183',null,'#ffbe74',.74)
            const end=part('tip'+j,j?199:170,j?188:191,{r:[0,16,-9,19,-7,0],delay:.227+j*.031},curl)
            skin(end,j?'M201 182 C187 225 169 201 157 220 Q161 202 182 207 Q191 192 201 182Z':'M171 189 C152 215 131 179 111 217 C126 185 145 204 171 189Z',red,'#f69452',.41)
        }
        skin(kite,'M272 54 Q279 47 283 65 L289 100 Q275 88 272 54Z','#95281b',metal,.67)
        detail(kite,oval(278,64,4.9),'#ffba74','#872418',.82)
        const feel=part('feelers',274,50,{r:[0,6,-14,7,-4,0]},kite)
        line(feel,'M272 50 Q265 29 254 35 M274 50 Q271 26 281 28',metal,.66)
        paint(feel,oval(254,35,1.1)+oval(281,28,1.1),metal)
    },

    stkintsugi(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('一片蓝釉被银河牵引着转回碗沿。金线顺着裂纹一段段蔓延，两颗琥珀绕银河错身而过，最后各自回到起点。','拾起碎瓷','金缮合拢','双星绕行',[.21,.49,.76])
        const gold='#ffbd4f',pearl='#fff2bb'
        patch('M322 57 L345 53 L350 65 L331 77Z',[338,50,338,77,'#100f13','#151116','#1e1717'],-5,-28)
        const shard=part('ceramic',334,64,{x:[0,1,-5,-7,-8,-7,-7,-3,0],y:[0,-8,3,14,14,14,14,5,0],
            r:[0,15,-6,3,1,1,2,7,0],sx:[1,1.1,1.02,.97,.96,.96,.97,1]})
        const rim='M324 58 Q336 53 347 61 L330 74 Q329 65 324 58Z'
        skin(shard,rim,[337,55,337,76,'#76abe2','#051858','#191022','#cf9652'],gold,.64)
        detail(shard,'M325 58 Q335 57 345 62 L330 73',null,'#ffd276',.73)
        detail(shard,arc(330,62,7,3,3.52,5.55),null,'#a4deff',.65)
        const kiln=part('seal',333,77,{a:[0,.06,1,.61,.28,.73,.06,0],delay:.228})
        line(kiln,'M319 72 Q321 80 323 88 L333 84 L338 78','#ffcb55',1.84)
        shine(api,kiln,324,87,5.7,pearl,gold)
        const goldDust=seeds(316)
        for(let i=0;i<5;i++){
            const fleck=part('chip'+i,326,83,{y:[0,-12,-23,-43],x:[0,4*(i-1),2*(i-2),6*(i-3)],a:[0,.83,.46,0],delay:.275+.042*i})
            field(api,fleck,i+811,11,r=>[318+r()*15,68+r()*19,.12+.71*r()],['#ffc34c','#ff8134'])
            paint(fleck,star(322+goldDust()*10,78,1.9),pearl)
        }
        // Reconstruct the elliptical well of the bowl. The two beads orbit along
        // a tilted ellipse, getting smaller at the far edge of the lacquer.
        const centre=[257,102]
        const sky=[221,101,220,116,'#282244','#512744','#412147','#291640']
        patch(oval(220,108,7),sky,-17,0)
        patch(oval(282,82,6.85),[282,74,282,89,'#100c1c','#221434','#512346','#211436'],-15,1)
        const galaxy=part('galaxy',257,102,{sx:[1,.96,1.04,1],sy:[1,1.06,.91,1],a:[.51,.94,.57,.7,.51]})
        paint(galaxy,oval(257,102,55,19),'#24ee7bb1')
        const ellipse=part('perspective',257,102,{sy:.25,axis:-10},galaxy)
        const spin=part('whirlpool',257,102,{r:[0,-50,-142,-261,-327,-360]},ellipse)
        for(let j=0;j<4;j++){
            let path=''
            for(let k=0;k<=32;k++){
                const a=j*tau/4+.105*k,d=3+1.36*k
                path+=(k?'L':'M')+point(...centre,d,d,a)
            }
            line(spin,path,['#d8ffab48','#bbfcdabd','#aaba89ff','#9aff8b5c'][j],1.3)
        }
        field(api,spin,741,87,r=>{const d=r()*49;return [...point(257,102,d,d,tau*r()),.12+r()*1.26]},['#cdf3b9a9','#a8ffc1e4','#e0ffc758'])
        const orbit=arc(256,95,49.6,11.9,0,tau,-.194)
        line(galaxy,orbit,'#f3b646',.66)
        for(const [i,x,y,a,r] of [[0,220,108,2.43,6.2],[1,282,82,5.31,6.7]]){
            const angle=t=>a+tau*t-Math.sin(t*tau)*.36
            const pos=t=>point(256,95,49.6,11.9,angle(t),-.194)
            const apparent=t=>.9+.16*Math.sin(angle(t))
            const ball=part('planet'+i,x,y,{x:t=>pos(t)[0]-x,y:t=>pos(t)[1]-y,sx:apparent,sy:apparent})
            const fire=part('fire'+i,x,y,{r:[0,70,220,310,360]},ball)
            skin(fire,oval(x,y,r),[x,y-r,x+1,y+r,'#ffde70','#853511','#ba5a14','#ffd14f'],gold,.67)
            detail(fire,arc(x,y,r*.67,r*.67,.48,2.69),null,'#ffd678',.61)
            shine(api,ball,x-1,y-2,2.5,'#fff3be','#ffd545')
        }
        const core=part('centre',257,101,{a:[.21,.89,.16,.58,.18,.21],sy:[1,1.17,.88,1]})
        shine(api,core,257,101,5,pearl,'#ffb739')
        for(const [i,[d,x,y]] of [
            ['M330 122 L310 134 L302 139 L286 146',303,139],
            ['M286 146 L272 149 L255 159',255,159],
            ['M255 159 L242 166 L228 169 L218 174',236,167],
            ['M255 159 L254 150 L243 138 L237 128',242,137],
            ['M255 159 L250 173 L240 180',247,175]
        ].entries()){
            const g=part('repair'+i,x,y,{a:[0,.16,1,.68,.18,0],delay:.32+i*.076})
            line(g,d,'#60ffa937',2.84)
            line(g,d,pearl,.71)
            shine(api,g,x,y,i===1?5:2.73,'#fffccc','#ffa629')
        }
    },
}

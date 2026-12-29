// 星海。光幕、星云、星钟和水下生灵分别按画面中的真实轮廓与支点编排。
export default {
    aurora(s) {
        const {describe,part,skin,paint,detail,line,oval}=s
        describe('极光从山后卷起，紫绿光幕交错。帐篷的门帘向外撩开，旅人探出身去仰望夜空。','光幕卷起','撩开门帘','仰望极光',[.19,.41,.65])
        // Successive folds share an apparent vanishing point just above the ridge.
        part('emerald',263,146,{r:[0,-8,1,6,-2,-5,0],x:[0,-10,4,0,7,0],a:[0,.86,.7,1,.7,1,0]})
        // Thin washes overlap at the core, feathering the curl into the night sky.
        for(let j=-4;j<=4;j++){
            const n=j*2.9
            paint('emerald',`M${277+n} 164 Q${240+n} 147 ${296+n} 131 C${345+n} 118 ${291+n} 88 ${302+n} 4 L${353+n} -5 Q${322+n} 73 ${324+n} 109 Q${326+n} 134 ${292+n} 140 Q${255+n} 151 ${277+n} 164Z`,[310,24,302,160,'#0056f980','#168af8cf','#2377ec96','#00adffa2'])
            if(Math.abs(j)<4)paint('emerald',`M${267+n} 162 C${242+n} 130 ${363+n} 150 ${307+n} 70 Q${371+n} 143 ${282+n} 144 Q${256+n} 151 ${267+n} 162Z`,[285,80,295,157,'#00ffffff','#1d72ffae','#42bfff88','#0997ffe0'])
        }
        part('ribbon',289,130,{r:[0,4,-7,2,-4,0],x:[0,4,-9,5,-4,0],a:[0,.93,.9,.66,1,0],delay:.07})
        for(let j=-3;j<=3;j++){
            const n=j*3.3
            paint('ribbon',`M${253+n} 4 C${238+n} 94 ${352+n} 74 ${303+n} 119 Q${274+n} 137 ${274+n} 146 Q${272+n} 137 ${286+n} 126 C${360+n} 89 ${232+n} 99 ${205+n} 22Z`,[267,15,288,125,'#00a239e9','#11903cd5','#259149bb','#00c18dfa'])
            paint('ribbon',`M${280+n} -4 Q${258+n} 40 ${302+n} 84 Q${289+n} 79 ${287+n} 75 Q${252+n} 41 ${269+n} 0Z`,[270,8,299,86,'#00ffffff','#0df278ff','#1fae74ff','#0198baff'])
        }
        for(let i=0;i<5;i++){
            const id='drape'+i,green=i>1,x=223+i*26,y=green?124:87
            part(id,x,y,{r:[0,green?8:-13,green?-7:12,-6,3,0],x:[0,-12,-7,2,0],a:[0,.5,1,.4,.76,0],delay:.053*i})
            let rays=''
            for(let k=0;k<14;k++){
                const u=x+k*2,h=green ? 138-38*((u-292)/75)**2 : 65+28*((u-223)/56)
                const cx=green?308+.61*(u-310):274+.65*(u-258)
                const depth=h-7*(1+Math.cos(1.43*k+i))
                rays+=`M${u} ${12*Math.sin(k)} Q${u+3} ${h-24} ${cx} ${depth} Q${u+4} ${h-24} ${u+2+Math.sin(k)} 0Z`
            }
            paint(id,rays,green?[290,7,291,138,'#0021dfea','#2a67f98e','#3375ffbe','#08e9ffe2']:[260,4,270,86,'#007d2bbb','#355243f2','#29bc4bdc','#15796bfe'])
        }
        part('snowlight',300,174,{x:[0,-22,1,-5,-37,0],a:[0,.5,.72,1,.65,0]})
        paint('snowlight','M211 184 Q267 168 345 175 Q307 186 211 184Z M221 189 Q269 177 307 181 Q274 182 221 189Z',[233,184,337,175,'#008dedf8','#454affc7','#00a7fae7'])
        // Opening one side of the fly reveals a dark lining and a small, backlit traveller.
        const entrance='M286.5 158.8 L297.7 173 L288.9 173.4Z'
        paint('root',entrance,[289,167,294,167,'#402224','#261c22','#6a3019'])
        part('traveller',291.7,173,{y:[4,2,0,.3,0,4],r:[0,18,26,8,0],a:[0,.92,1,1,.9,0],delay:.29})
        paint('traveller','M288.9 173.3 L289.6 169 Q290.6 166.7 293 167.7 Q295.8 168 295.9 172.7Z',[289,171,296,170,'#462417','#cd5828','#6f2814'])
        part('hood',292.2,168.7,{r:[0,3,-26,-9,-23,0],delay:.09},'traveller')
        paint('hood','M290.7 168 Q289.4 165.5 291.8 164.9 Q294 164.6 294.2 166.4 L294.8 166.8 L293.3 168.3Z','#2c2221','#f4aa4d',.23)
        paint('hood',oval(293.3,166.7,.72,.96),'#ffe197')
        part('fly',286.4,158.8,{axis:57,sy:[[0,1],[.2,1],[.41,.19],[.53,.31],[.68,.14],[.9,.22],[1,1]]})
        skin('fly',entrance,[289,163,294,173,'#ffb73d','#ffcf4a','#a95113','#452316'],'#572315',.21)
        detail('fly','M287.4 161 L292.9 169.3 L289.3 171Z','#30ffefa4')
        part('lantern',286,169,{a:[0,.36,.22,.7,.27,.51,0]})
        paint('lantern','M276.5 172.2 L285.9 160 L288.4 172.2Z',[285,160,285,172,'#00e7e300','#bcfff691','#00ff8423'])
        paint('lantern','M283 173 L294 173 Q276 175.6 259 175.7Z',[283,173,283,175.2,'#a7ffb059','#00ff903f'])
    },

    nebula(s) {
        const {describe,part,paint,line,oval}=s
        describe('星核急速收缩后喷出两束蓝光，激波穿过尘柱，金色的气体被推向星云边沿。','引力收缩','双极喷流','尘柱舒展',[.14,.34,.65])
        const x=266.7,y=118.7
        // Blue collapse, polar outflow and a luminous shock propagating through the gas.
        part('core',x,y,{a:[0,.7,1,.88,.68,.17,0],sx:[1,.5,1.38,1.16,1.1,1],sy:[1,.36,1.27,1.1,1.17,1]})
        for(let k=0;k<11;k++){
            const r=26*Math.pow(.8,k)
            paint('core',oval(x,y,r,r*1.06),['#0964caff','#0d76d6ff','#1171d1ff','#1992dbff','#26a5f4ff','#32cbfaff','#40dcfaff','#54dffaff','#64e2faff','#95eeffff','#eedfffff'][k])
        }
        paint('core','M265.3 117.8 L249 118.7 L265.4 119.3 L266.8 143 L267.4 119.5 L289 118.7 L267.7 118 L266.6 98Z','#b3e9fdff')
        part('poles',x,y,{axis:-58,sx:[.04,.85,1,1.19,1.37],sy:[.12,.35,.78,1.24,1.8],a:[[0,0],[.17,1],[.3,.82],[.51,0],[1,0]],delay:.115})
        for(const sign of [-1,1]){
            const dx=44*sign,dy=-73*sign
            let jets=''
            for(let k=0;k<29;k++){
                const u=(k-14)*.36,f=.46+.5*((k*13)%29)/29
                jets+=`M${x+u*.16} ${y+u*.1} Q${x+dx*.25} ${y+dy*.25} ${x+dx*f+u} ${y+dy*f+.59*u} Q${x+dx*.28+.49*u} ${y+dy*.28+.17*u} ${x+u*.16} ${y+u*.1}Z`
            }
            paint('poles',jets,[x,y,x+.94*dx,y+.94*dy,'#dbffffff','#a2a9faff','#5c6accff','#004571c6'])
            line('poles',`M${x} ${y} L${x+dx} ${y+dy}`,[x,y,x+dx,y+dy,'#ffffffff','#669cdcff','#00b0eaff'],.62)
        }
        for(let k=0;k<2;k++){
            const id=k?'aftershock':'nova'
            part(id,x,y,{sx:[.04,.69,1.03,1.39,1.6],sy:[.04,.76,1.16,1.45,1.7],r:[0,5,13],a:[0,k?.39:.76,.58,.18,0,0],delay:.17+k*.113})
            // Corrugated shells nearly dissolve at the edge, like a long exposure.
            for(let j=0;j<4;j++){
                const edge=(i,n)=>{
                    const theta=i*Math.PI/32
                    const t=1+.049*Math.sin(theta*5+.22*j)+.025*Math.cos(theta*9)+.024*Math.sin(theta*19)
                    const a=(38+1.9*j-n*(1.2+.89*Math.sin(i+j)))*t*Math.cos(theta)
                    const b=(25+1.95*j-n)*t*Math.sin(theta)
                    return [x+.58*a+.815*b,y-.815*a+.58*b]
                }
                const arc=Array.from({length:65},(_,i)=>edge(i,0)).concat(Array.from({length:65},(_,i)=>edge(64-i,1)))
                paint(id,'M'+arc.join(' L')+'Z',[234,141,295,85,'#17d08543','#5f90caff','#2996dfff','#a9ffeeb3','#268bc7ff'])
            }
        }
        // Follow five different ionization fronts traced along the source image.
        const streams=[
            [[247,121],[250,111],[239,107],[241,97],[233,92],[213,89]],
            [[245,124],[232,134],[222,136],[217,149],[197,159],[181,158]],
            [[251,151],[269,138],[287,135],[303,123],[310,113],[315,83]],
            [[279,86],[293,82],[303,72],[297,55],[279,46],[269,38],[246,39]],
            [[232,166],[254,158],[270,149],[287,139],[313,137],[333,140]]
        ]
        for(const [i,spine] of streams.entries()){
            const id='plume'+i
            const [cx,cy]=spine[0]
            part(id,cx,cy,{x:[0,(cx-x)*.18,(cx-x)*.54],y:[0,(cy-y)*.12,(cy-y)*.44],r:[0,i%2?7:-6,i%2?-6:9],a:[0,.74,.89,.68,0],delay:.15+i*.049})
            for(let band=0;band<4;band++){
                let flame=''
                for(let j=0;j<5;j++){
                    const pts=[]
                    for(let u=0;u<(spine.length-1)*5;u++){
                        const f=u%5/5,d=Math.floor(u/5),a=spine[d],b=spine[d+1]
                        const h=band*18+j+u*.17
                        const m=4*Math.cos(h)+2.37*Math.sin(h*.65)+1.9*Math.cos(h*2.75)+.48*Math.sin(3.8*u+j*.14)
                        pts.push([a[0]+(b[0]-a[0])*f+.62*m,a[1]+(b[1]-a[1])*f+m])
                    }
                    flame+='M'+pts.join(' L')
                }
                line(id,flame,[cx,cy,...spine.at(-1),'#359efaff',band%2?'#7affcf91':'#45ff9b3d','#40ffbe83','#00d17040'],band%2?.36:1.32)
            }
        }
    },

    jelly(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('水母收紧伞缘，向下排水后向上滑行。口腕卷曲舒展，细长触须和两只幼水母顺着涡流跟上。','收伞','上浮','舒腕',[.22,.4,.76])
        patch('M199 104 Q227 93 233 81 Q212 30 283 23 Q337 21 334 90 Q332 107 312 126 L318 150 L278 179 L224 215 L179 214 L188 191 L144 173 L171 128Z',[251,25,257,209,'#000c1d','#011226','#010f21','#000d20','#01152a'])
        part('medusa',282,54,{r:[0,5,1,-5,-9,-6,0],x:[0,1,10,12,6,4,0],y:[[0,0],[.112,2],[.27,-9],[.43,-18],[.61,-13],[.75,-16],[1,0]]})
        const pulse=[[0,0],[.112,-.22],[.223,1],[.398,0],[.535,-.25],[.677,.78],[.823,.17],[1,0]]
        const beat=n=>pulse.map(([t,v])=>[t,n*v])
        part('leftBell',279,32,{r:beat(-16)},'medusa')
        part('rightBell',294,33,{r:beat(14),delay:.019},'medusa')
        // The long fishing filaments follow a slower current than the oral arms.
        for(const [i,cx,cy] of [[0,249,67],[1,273,74],[2,302,79],[3,318,88]]){
            const id='silk'+i
            part(id,cx,cy,{r:[0,4+i,11-i,-3,-8+i,1,5,0],delay:i*.029},'medusa')
            let threads=''
            for(let j=0;j<6;j++){
                const x=cx+j*2-5,y=cy-3.1+2*Math.sin(j)
                const u=x-(32+i*11)-13*Math.sin(8*j),v=y+87+35*Math.cos(j*2.7)
                threads+=`M${x} ${y} C${x-17*Math.cos(j)} ${y+41} ${u+41} ${v-29} ${u+6} ${v-17} Q${u-14} ${v-12} ${u} ${v}`
            }
            line(id,threads,[cx,cy,cx-32,cy+120,'#b580eaff','#a049658f','#7f75badf','#0042b9e0'],.28)
        }
        // Two fluted half bells pivot at the summit, leaving the apex rigid.
        const cap=[275,28,258,83,'#075179','#072e4f','#126095','#398bb2','#032642','#033e57']
        skin('leftBell','M284 28.2 C264 32 237.2 44 234.1 59.7 Q232.6 75 260.8 82.4 Q274 75 279 53Z',cap,'#08aecd',.23)
        skin('rightBell','M289 28.2 Q320 32 329.4 74.2 Q337 103 310 97.4 L287.5 94 Q294 77 292 53Z',[312,41,302,102,'#053452','#14619b','#3d8db4','#03273c','#01547a'],'#0f8bb2',.26)
        for(const [id,right] of [['leftBell',false],['rightBell',true]]){
            let lace='',fringe=''
            for(let j=0;j<17;j++){
                const x=right?293+j*2.16:235+j*1.55,y=right?94.3+3*Math.sin(.186*j)-.16*Math.max(0,j-11)**2:63+4.7*Math.sqrt(j)
                const a=right?294:283
                lace+=`M${a} 30 Q${x+(right?9.8:-15)} 49 ${x} ${y}`
                fringe+=`M${x} ${y-2} Q${x+.87} ${y+2.1} ${x+(right?2.3:1.5)} ${y-1}`
            }
            detail(id,lace,null,'#7e73ddff',.35)
            const edge=right?'M292 62 Q313 66 331 88 Q310 57 293 55Z':'M234.2 61 Q253 50 268 55 Q255 44 234.2 61Z'
            detail(id,edge,right?[302,74,322,64,'#c1cceeff','#334699ff']:[236,58,264,49,'#df21daff','#007ce7ff'])
            detail(id,right?'M290 97 Q301 88 328 92 Q333 104 290 97Z':'M236 66 Q252 81 260 78 L260 82 Q241 78 236 66Z','#5941aada')
            let points=''
            for(let k=0;k<55;k++){
                const d=k/55,h=1+Math.cos(7*k)
                const x=right?297+d*30:236+d*27,y=right?59+26*d-3*Math.sin(3.14*d):61-7*d-2*Math.sin(3.14*d)
                points+=`M${x} ${y-h} L${x-.4} ${y+2} M${x+.33} ${y+h*2} L${x+.46} ${y+h*2-.72}`
            }
            detail(id,points,null,'#b7a6ffff',.29)
            detail(id,fringe,null,'#bde5ffff',.56)
        }
        part('veil',281,60,{r:[0,-6,11,-5,12,-4,0],delay:.04},'medusa')
        part('curl',275,86,{r:[0,14,-9,17,2,-13,0],delay:.07},'veil')
        part('streamer',254,114,{r:[0,-24,-7,24,-19,15,0],delay:.108},'curl')
        part('tip',250,136,{r:[0,-24,18,-27,11,0],delay:.152},'streamer')
        part('backVeil',295,64,{r:[0,5,-16,8,-12,11,0],delay:.077},'medusa')
        const peach=[259,68,292,80,'#548696','#d99591','#f5d5ce','#c56a53','#987d87']
        skin('backVeil','M282 58 Q307 59 313 69 L301 75 Q305 86 296 80 L293 101 Q285 96 284 115 Q279 119 267 128 L254 136 L261 129 Q277 111 273 91Z',[278,83,291,87,'#24425d','#916c7e','#9d6e73','#3e657c'])
        skin('tip','M241.1 149 Q251.7 138 248.9 131 L252.9 130 L251.7 146 Q256 157 235.3 165 Q251.2 155 248.4 146Z',[245,138,254,153,'#4c6380','#8c666f','#4d617a'])
        skin('streamer','M244.7 128.3 Q234.2 122.5 249.1 115.3 L254 110.4 L266.6 113.6 L261 124 L254.7 123.5 L252 137.8 L246.1 132.1Z',[241,120,262,126,'#a1a0a6','#cb7772','#74637a','#25384d'])
        skin('curl','M263 86 Q278 85 287 82 Q285 94 267 103 Q274 109 267 115 L261.1 114.1 Q258 120 244.8 114 Q254 108 266 101 Q255 97 263 86Z',[258,88,275,107,'#bd9395','#53617b','#845e6f','#d69c92'])
        skin('veil','M268.1 52 L301 56 Q292 69 295.8 82.4 Q300 92 288 90 C280 84 272 97 263.1 92 Q250.7 79 271.4 78 L276 70.6 Q261 66 271.6 62Z',peach)
        const folds=[
            ['backVeil','M293 66 Q294 78 293 86 Q288 79 288 95 C290 117 273 116 255 136 M296 60 Q302 68 300 73 Q307 76 312 68'],
            ['tip','M250 132 Q258 148 249 151 Q244 157 238 162'],
            ['streamer','M264 115 Q247 114 251 126 Q243 122 248 131 Q250 129 252 136 M259 114 Q249 116 244 122 Q242 126 246 128'],
            ['curl','M280 90 C264 100 272 115 258 116 Q254 113 253 115 M280 87 Q271 87 259 90 Q270 98 263 102 Q257 103 255 106'],
            ['veil','M293 60 Q281 68 281 78 Q268 93 259 85 Q260 82 266 82 M278 64 Q265 68 275 70 Q274 78 267 82 M294 69 Q285 78 293 85 Q282 78 277 88']
        ]
        for(const [id,d] of folds){
            detail(id,d,null,'#68ffaf98',2.2)
            line(id,d,'#adffe9f4',.3)
        }
        skin('medusa','M256 53.6 Q259 37.5 278 28.1 C299 21.7 315.7 42 315 61 L308 68 Q286 53 256 53.6Z',[280,29,278,60,'#084f80','#2181b2','#3b81aa','#efbead','#bc827b'])
        detail('medusa','M245 55 Q262 38 277 31 Q312 26 315 64 Q281 36 245 55Z',[259,47,310,46,'#001496c5','#9979cced','#2779d0ff'])
        detail('medusa','M255 49 Q270 43 287 49 Q304 53 311 69 Q283 52 254 54Z',[255,51,313,64,'#03008088','#6efaffff','#1004435e'])
        detail('medusa','M258 52 Q282 29 309 53 Q292 44 274 51 Q265 55 258 52Z','#6da5edff')
        detail('medusa','M257 53 Q281 21 294 30 Q279 30 278 54 M291 30 Q303 44 299 63 M260 54 Q277 23 293 29 M289 29 Q282 43 287 55 M280 30 Q265 38 266 53',null,'#86b5e7fc',.44)
        let capRim='',fan=''
        for(let i=0;i<23;i++){
            const x=254+i*2.7,y=52-.09*(x-254)+.006*(x-254)**2
            capRim+=`M${x} ${y-3} Q${x-.48} ${y+3} ${x+2.69} ${y}`
            fan+=`M292 29 Q${x} ${45+Math.cos(i)} ${x} ${y}`
        }
        detail('medusa',capRim,null,'#5efdffff',1.4)
        detail('medusa',capRim,null,'#cef5ffff',.41)
        detail('medusa',fan,null,'#54e8ebff',.32)
        part('glow',281,52,{a:beat(.55).map(([t,a])=>[t,Math.max(0,a)])},'medusa')
        paint('glow','M254 55 Q281 23 308 64 Q289 45 254 55Z',[256,55,300,52,'#94bfffff','#9dffc8b9','#8ebcffff'])
        for(const [id,cx,cy,dx,dy] of [['polyp',222.7,98.6,-8,-12],['larva',301.9,144.2,10,-19]]){
            part(id,cx,cy,{x:[0,dx,4,0],y:[0,0,dy,dy*.5,0],r:[0,8,0,-11,0],delay:id==='larva'?.19:.06})
            part(id+'trail',cx,cy+1,{r:[0,22,-6,-17,13,0]},id)
            const path=`M${cx-1} ${cy} Q${cx+1} ${cy+9} ${cx-10} ${cy+14} Q${cx-3} ${cy+10} ${cx+1} ${cy}Z`
            paint(id+'trail',path,[cx,cy,cx-7,cy+14,'#ffbca6','#a6edadae','#006d8dc9'])
            line(id+'trail',`M${cx+2} ${cy} Q${cx+2} ${cy+14} ${cx-18} ${cy+24} M${cx+4} ${cy+4} Q${cx-6} ${cy+19} ${cx-20} ${cy+16}`,'#4ba0d6ee',.32)
            skin(id,`M${cx-7} ${cy} C${cx-6} ${cy-8} ${cx+7} ${cy-6} ${cx+7} ${cy+3.3} Q${cx+6} ${cy+6} ${cx+4} ${cy+5} Q${cx-1} ${cy+2} ${cx-6} ${cy+2}Z`,[cx,cy-5,cx-2,cy+4,'#075083','#4a92ba','#f3b7b2','#116288'],'#3399c8',.37)
        }
    },

    astronaut(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('登月者蹬离地面，安全绳牵住身体，双腿在低重力中交替伸展，抬起手向地球挥了挥。','蹬地','挥手','收腿',[.2,.47,.71])
        patch('M201.7 136 L201 106 L242 92 L217 73 L217 60 L243.2 66 Q251 33 282.6 48 L299 66 L315 84 L314 94 L287 95 L287 140 L275 140.3 L256 139 L242 119 L228 133 L213 134Z',[234,44,237,140,'#1b0529','#1c0628','#1d062a','#1b0626'])
        const tether='M264.2 93.5 C275 111 299 103.8 317.7 118 Q330 127.9 330.35 142.2'
        line('root',tether,'#1d0729',3.32)
        line('root','M330.35 141.9 Q330.6 146 329.6 150','#942724',1.07)
        line('root','M330.5 141.9 Q330.65 146 329.77 150','#ee733f',.39)
        part('orbit',330.35,142.2,{r:[[0,0],[.091,-1.36],[.339,9.3],[.512,10.1],[.773,6.3],[1,0]]})
        part('suit',264.2,93.5,{r:[0,2,-5,-14,-12,-3,0]},'orbit')
        part('helmet',262,73.2,{r:[0,3,9,15,11,15,2,0],delay:.04},'suit')
        part('farArm',249,78,{r:[0,12,-8,-26,-9,-7,0]},'suit')
        part('farGlove',234,73,{r:[0,11,-7,24,0],delay:.07},'farArm')
        part('arm',273.2,80.6,{r:[0,8,-13,-34,-22,-26,4,0]},'suit')
        part('elbow',285.3,85,{r:[0,-21,-55,-38,-62,-41,-8,0],delay:.112},'arm')
        part('glove',296.2,86.4,{r:[0,-21,16,-19,15,0,0],delay:.305},'elbow')
        part('farThigh',254,106.1,{r:[0,14,29,6,-4,-5,0]},'suit')
        part('farShin',260.9,123.4,{r:[0,-9,22,31,-8,3,0],delay:.079},'farThigh')
        part('farBoot',276,124.1,{r:[0,24,-14,-4,13,0],delay:.118},'farShin')
        part('thigh',254,103.6,{r:[0,-6,14,19,7,-14,-7,0]},'suit')
        part('shin',235.5,111.6,{r:[0,-21,-40,-52,-15,0],delay:.068},'thigh')
        part('boot',222,121.3,{r:[0,7,-14,15,-17,0],delay:.109},'shin')
        const pearl=['#fff6d7','#edd5bb','#c4a295','#846575','#4d3846'],seam='#775558'
        const suit=(id,d,x1,y1,x2,y2)=>skin(id,d,[x1,y1,x2,y2,...pearl],seam,.29)
        const stitch=(id,d)=>{
            detail(id,d,null,'#9bfbe3bc',1.55)
            detail(id,d,null,'#9265464b',.49)
        }
        suit('suit','M275.6 62.5 Q295.5 62.2 293.4 72.5 L278.6 101 Q275.5 108.8 261.4 102.3Z',276,61,294,73)
        detail('suit','M289 66 L277 103 L269.5 104 L284 65Z','#66394057')
        suit('farArm','M249.3 75 Q245.3 76 235 70 L232 77 Q238 82 246.2 84Z',239,71,238,82)
        suit('farGlove','M238.5 71.2 L234.3 78.3 L225.6 72 Q220 73 224 69 L221.6 66.9 Q222 65 226.1 67 L224.5 64 Q224.8 60.9 231.9 67.4Z',230,67,227,74)
        stitch('farArm','M241 73 Q237 75 239 80 M244.5 74 Q240 76 242 82')
        stitch('farGlove','M235 69 Q232 71 232 76 M231 67 Q227 69 228 73')
        suit('farThigh','M247.8 109 L264.5 108.6 L266 117.6 L268.6 122.9 Q266 132 258.4 129.6 Q250 126 247.8 109Z',248,120,264,114)
        suit('farShin','M258 117 Q265 113.5 278 119 L277.9 129 Q267.5 132.7 258 128.4Z',265,115,266,131)
        stitch('farShin','M265 116 Q270 123 263 130 M271 117 Q275 121 269 130 M274 118 Q279 125 273 130')
        suit('farBoot','M274.3 119 Q284.7 112 284.1 126.4 Q287.2 138.4 281.2 139.1 Q275.1 139.7 274.9 129 L272 128.7Z',275,118,286,137)
        detail('farBoot','M280.4 117 Q288 127.2 280.8 139 Q287 137 284.2 125Z','#70483b')
        suit('suit','M248.6 72 Q257.3 71 272 70 L277.5 81.5 Q266 89 263 102 Q255 108 244.6 101 L244.9 90 L247.4 84Z',251,78,269,89)
        stitch('suit','M248.4 79.4 Q261.2 84.6 269.4 82 M245 93.7 Q253.1 92 266 97.5 M272 73 Q265 76 262 82')
        detail('suit','M249.6 77.3 L264.3 81.6 L260.5 92 L246.5 89.1Z',[250,78,260,94,'#fff9de','#b18d80'],seam,.42)
        detail('suit','M252.1 79 L249 89 M258.4 81 L255.3 90 M248 85 L260.8 87.8',null,seam,.37)
        detail('suit','M249.3 81 L251 81.5 L250.4 84 L248.8 83.6Z','#d14525')
        suit('thigh','M258 97 Q268.7 100 264.8 110.1 Q261.6 116.9 244.3 113 L237.6 116.9 Q226.4 114 231.4 104.9 Q237 97 245.5 97Z',248,97,250,115)
        stitch('thigh','M242 98 Q250 100 246 114 M247 98 Q256 104 252.5 114 M255 98 Q264 102 258 114')
        suit('shin','M232 104.5 Q243 102 241 113 L223 131 L216 118Z',224,110,237,124)
        stitch('shin','M228 109 Q237 109 237 117 M225 113 Q231 112 234 121 M222 116 Q228 115 230 125')
        suit('boot','M225 116 Q231.5 124 221.2 131.6 L215 131.8 L208 119 Q205 111.1 211.6 110 Q217.8 109.3 221.3 119Z',217,110,217,133)
        detail('boot','M208 113 Q215 111 218 121.6 L221 130 Q216 134 213 128 L208.5 120Z','#684638','#392533',.47)
        detail('boot','M209 115 L214 115 M209.5 118.5 L216.2 118 M211 122 L217.4 121.5 M213 125 L219 124.5 M215 128.6 L219 128.1',null,'#b9896d',.76)
        suit('helmet','M251.3 70.6 Q246 51.8 259 47.4 Q271 42.2 279 53.5 Q285 62.3 278.2 71.1 Q264.8 80 251.3 75Z',258,48,278,70)
        stitch('helmet','M251.5 72.9 Q263 76 275 68 M252 75.1 Q265 78 276 71')
        detail('helmet','M250 66.2 Q246.5 52.2 260.6 49.5 Q273.6 48.2 273.4 60.1 Q273 71.3 256.8 70.6 Q251.9 70.4 250 66.2Z',[251,54,265,69,'#fca335','#a84003','#5f2110','#e48008'],'#452636',.78)
        detail('helmet','M251 65 Q257 63 261.5 63 L264 61 L267 63 L272 61 Q263 71 254 69Z','#c3ff9a18')
        detail('helmet',oval(277.4,63.4,2.95,4.3),'#ad9991','#694746',.68)
        paint('helmet',oval(255.6,55.2,.95),'#ffffd5')
        suit('arm','M269 78 Q274.1 70.6 279.2 76.7 L289 81 L286 89.5 Q279 89.6 272.7 86.3 Q266.3 84.9 269 78Z',276,75,273,88)
        stitch('arm','M278.8 76 Q271.4 79 274 86 M282 77 Q275 81 278 88 M285 79 Q279 80 281 89')
        suit('elbow','M283 82.2 Q285.6 77.2 298.7 83.2 L296.6 90.4 L285 89.9 Q280 88 283 82.2Z',288,80,287,90)
        stitch('elbow','M288 80.7 Q284 85 286 90 M292 81 Q288 85 289.4 90 M296 82 Q292 86 293.5 90')
        suit('glove','M296 83 Q306.8 81.9 309.6 86.8 L306.7 87 Q311 91 300.8 89 Q307.9 94.7 296.5 90Z',301,83,300,91)
        detail('glove','M300 86 L307 88 M300 84 Q298 85 297.8 89',null,seam,.45)
        paint('suit',oval(263.8,93.6,2.74),'#65443f','#dfb495',.62)
        line('orbit',tether,'#681523',1.59)
        line('orbit',tether,'#d74421',.72)
        paint('suit',oval(264.3,93.55,1.25),'#c53a18')
        for(let i=0;i<2;i++){
            const id='dust'+i
            part(id,269,155,{x:[0,7+4*i],y:[0,-18-5*i,4],r:[0,14*i],a:[0,.92,.44,0,0],delay:.056+.093*i})
            let stones=''
            for(let j=0;j<26;j++)stones+=oval(254+.52*j+4*Math.cos(j),158-j*.28+2*Math.sin(j*9),.17+.28*(1+Math.sin(j)))
            paint(id,stones,[252,163,264,150,'#67efb994','#c1ffffe0'])
        }
    },

    comet(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('彗核飞出视野，镜筒转向林梢。下一颗彗星沿着山谷划出长弧，一道蓝白离子尾与金色尘尾渐渐分开。','转动镜筒','掠过林梢','彗尾分叉',[.24,.425,.74])
        // A telescope with a fixed tripod and two independent focuser joints.
        patch('M299 144.5 L309.2 138.2 L310.7 140.8 L300.2 146Z','#243b68',7,0)
        paint('root',oval(304.5,143.7,.83),'#412d28','#d59867',.34)
        part('scope',304.3,143.2,{r:[0,-11,-86,-99,-78,-62,-47,-43,0]})
        part('focus',303,143.6,{x:[0,-1.9,0,-1.2,0],y:[0,1.09,0,.68,0]},'scope')
        skin('focus','M299.6 144.5 L304 142.2 L304.5 143.2 L300.4 145.45Z',[301,143,302,144.7,'#ffe3b1','#53352f'])
        skin('scope','M303 142.2 L309.2 138.7 L310.1 140.3 L303.6 143.8Z',[305,140.5,306.1,142.8,'#ffda9a','#56435a','#221f39'])
        detail('scope','M303 142.2 L303.8 143.6 M308.6 139.1 L309.5 140.6',null,'#c58e5d',.56)
        paint('scope',oval(304.1,143.2,.34),'#e2ac72')
        // The head exits at the right. The next pass follows the painted dust trail,
        // stirring dust in successive sections after the nucleus has traversed them.
        part('shadow',344,21,{a:[[0,0],[.053,1],[.915,1],[.994,0],[1,0]]})
        paint('shadow','M278 24 Q323 3 353 6 Q356 25 348 42 L284 75Z',[289,38,329,32,'#00172954','#34172954','#c8162952','#162951'])
        paint('shadow','M349 6 Q358 11 359 25 L351 36 L345 35Z',[348,23,359,25,'#162951','#99162951','#00162951'])
        const sectors=[
            [0,'M198 121 Q204 110 224 99',198,121,224,99],
            [.075,'M221 100 Q241 92 252 82 M217 76 L247 61',222,100,247,67],
            [.177,'M244 89 Q258 80 272 67 M236 64 Q252 54 269 49',238,90,268,63],
            [.274,'M269 70 Q277 59 302 43 M264 52 Q283 44 303 36',264,70,301,36],
            [.36,'M298 47 Q313 35 328 27 M297 40 L328 26',298,47,327,27]
        ]
        for(const [j,[lag,arc,x1,y1,x2,y2]] of sectors.entries()){
            const id='stream'+j,t=.335+lag
            part(id,x1,y1,{x:[0,8],y:[0,-4],a:[[0,0],[.075,.57],[.32,.09],[t+.04,.11],[t+.15,1],[1,0]]})
            const flow=[x1,y1,x2,y2,'#00df9853','#21ffd998','#00ffc07d']
            line(id,arc,flow,5)
            line(id,arc,flow,1.1)
            let dust=''
            for(let k=0;k<51;k++){
                const f=k/51,x=x1+f*(x2-x1),y=y1+f*(y2-y1)+6*Math.sin(23*k)
                dust+=`M${x} ${y} L${x+1.28} ${y-.92}`
            }
            line(id,dust,'#99fbe4aa',.28)
        }
        part('oldHead',344,21,{x:[[0,0],[.22,24],[1,30]],y:[[0,0],[.22,-14],[1,-14]],a:[[0,0],[.036,1],[.072,1],[.232,0],[1,0]]})
        for(let j=0;j<7;j++){
            paint('oldHead',oval(344-.66*j,21+.31*j,1.6+1.6*j,1.1+j),['#ffffff','#d4fffddb','#45fffbcc','#30e3fff0','#23b3ffee','#17bdffe8','#09b8ffeb'][j])
        }
        for(let j=0;j<6;j++){
            const i=(j+1)*1.4
            paint('oldHead',`M344 21 Q321 ${31-i} 300 ${40-i} L300 ${41+i} Q318 ${35+i} 344 21Z`,[300,39,344,21,'#00fff6a3','#32c2fbed','#5cfbfff5'])
        }
        part('nucleus',344,21,{
            x:[[0,-138],[.3,-139],[.47,-107],[.59,-78],[.78,-40],[.96,0],[1,0]],
            y:[[0,112],[.3,90],[.47,71],[.59,54],[.78,21],[.96,0],[1,0]],
            r:[[0,-42],[.31,-41],[.47,-7],[.59,-18],[.78,-14],[.96,0],[1,0]],
            a:[[0,0],[.227,0],[.369,1],[.925,1],[1,0]]
        })
        for(let i=0;i<8;i++)paint('nucleus',oval(344-.58*i,21+.24*i,1.43+1.51*i,.91+1.13*i),['#ffffff','#d8fffcd9','#5dffffe3','#45dbffde','#2ee6ffe7','#21aafce1','#16a3f8df','#0d81f7d1'][i])
        for(let i=0;i<2;i++){
            const id=i?'dustTail':'ionTail'
            part(id,344,21,{r:i?[0,-5,-9,5,3,0]:[0,-3,13,1,-5,0],axis:-22,sx:[[0,.06],[.33,.07],[.63,.66],[.86,.75],[1,.85]]},'nucleus')
            const tint=i?[344,21,281,45,'#c9ffffcd','#73ffd78a','#1af2ce83','#00efb071']:[344,21,281,45,'#c7e5ffee','#7dbefff5','#3aafd5eb','#00cfddff']
            let tail=''
            for(let k=0;k<31;k++){
                const a=Math.sin(k*13.92),x=266+12*Math.cos(k*.6),y=(i?46:64)+10*a
                tail+=`M344 21 Q318 ${(i?30:35)+5*a} ${x} ${y} Q318 ${(i?31:36)+5*a} 344 21Z`
            }
            paint(id,tail,tint)
            paint(id,i?'M344 21 C317 23 307 36 272 54 Q309 46 344 21Z':'M344 21 Q315 23 285 51 L291 63 Q336 32 344 21Z',[344,21,288,47,'#58edffe1','#24c9eaff','#00a8dcff'])
            line(id,i?'M344 21 Q303 39 279 43':'M344 21 Q316 40 283 55',tint,1.6)
        }
    },

    sunspot(s) {
        const {describe,part,paint,line,oval}=s
        describe('月影越过日面，一线金色的日牙缩成钻石环。火焰沿日缘拱起，另一侧重新见光。','初露日牙','钻石环','日珥喷发',[.19,.43,.74])
        const x=264.96,y=115.86,r=50.66
        const polar=(a,l=r)=>[x+l*Math.cos(a),y+l*Math.sin(a)]
        part('photosphere',x,y,{a:[[0,0],[.052,1],[.92,1],[1,0]]})
        const solar=[x-42,y-22,x+41,y+35,'#ffa01e','#ffd250','#f8760c','#ffb21b','#fff597']
        paint('photosphere',oval(x,y,r),solar)
        let fire='',faculae=''
        for(let k=0;k<8;k++){
            fire+='M'+polar(0,r-k)
            for(let i=1;i<=76;i++){
                const t=2*Math.PI*i/76
                const p=polar(t,r-k-.42-.61*Math.cos(i*4.6+k)-.27*Math.sin(i*k))
                fire+=' L'+p
                if(k<5&&i%3)faculae+=`M${p} L${p[0]+.5} ${p[1]-.14}`
            }
        }
        line('photosphere',fire,'#64ff6502',.59)
        line('photosphere',faculae,'#a5fff7aa',.57)
        for(let i=0;i<4;i++){
            const angle=[-1.65,-.82,.21,2.7][i],id='loop'+i
            const [px,py]=polar(angle)
            part(id,px,py,{axis:angle*180/Math.PI,sx:[.28,.5,1,.66,1.26,.78,.2],sy:[.7,1.12,.8,.9,1,.64,.5],r:[0,-5,3,-3,6,-7,0],a:[0,.68,.86,.33,.8,.53,0],delay:.08*i})
            let plasma=''
            for(let j=0;j<19;j++){
                const a=angle+Math.sin(j)*.08
                const p=polar(a-.19,47.8),q=polar(a+.17,48.7)
                const u=polar(a-.16+.04*Math.sin(3*j),61+6*Math.cos(j))
                const v=polar(a+.24+.03*Math.cos(j),73+8*Math.sin(j))
                plasma+=`M${p} C${u} ${v} ${q}`
            }
            line(id,plasma,[px,py,...polar(angle,73),'#60ffbc22','#23ff7110','#05c23801'],1.05)
            line(id,plasma,[px,py,...polar(angle,73),'#baffba12','#69ff8703','#05c63106'],.25)
        }
        // Umbra moves across a separate, fixed photosphere and masks the
        // roots of all four prominences as contact sweeps past.
        part('moon',x,y,{x:[[0,0],[.19,-6.2],[.36,-2.1],[.48,0],[.54,0],[.81,7.8],[1,0]],y:[[0,0],[.19,-2.9],[.46,0],[.54,0],[.81,3.7],[1,0]]},'photosphere')
        paint('moon',oval(x,y,r-.32),[222,93,311,139,'#060200','#000000','#000000','#110400'])
        part('diamond',x,y,{r:[0,-15,-52,-80,-129,-160,-193,0],a:[[0,0],[.15,.4],[.31,.61],[.425,1],[.48,0],[.545,0],[.645,.93],[.85,.55],[.92,0],[1,0]]})
        const [bx,by]=polar(.64)
        for(let i=0;i<11;i++){
            const radius=22*Math.pow(.77,i)
            paint('diamond',oval(bx,by,radius),['#07f67704','#0cff6505','#12ff6502','#22ff7817','#3fff7905','#44ff8209','#49ffe40f','#7bffe126','#affffd9b','#e6ffffeb','#fffffb'][i])
        }
        paint('diamond',`M${bx-1} ${by} L${bx} ${by-16} L${bx+.7} ${by-.7} L${bx+24} ${by} L${bx+.76} ${by+.62} L${bx} ${by+16} L${bx-.8} ${by+.58} L${bx-25} ${by}Z`,'#78fff39d')
        part('horizon',277,211,{x:[0,-41,-22,26,0],a:[0,.6,.26,.4,0,.22,.71,.39,0]})
        paint('horizon','M205 222 Q244 201 342 197 Q307 219 205 222Z',[265,201,269,216,'#00fea400','#52ff6f05','#00f49002'])
        line('horizon','M206 214 Q247 215 274 211 L303 207 Q319 207 328 200','#66ff8a0a',.56)
    },

    manta(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('星斑蝠鲼从肩部发力，波浪依次传到翼尖。头鳍向内卷，长尾绕出弧线，身后的鱼群随之转向。','展翼','划水','长尾回旋',[.16,.41,.71])
        patch('M174 151 Q183 134 190 125 Q167 83 192 51 Q198 79 241 94 Q264 99 279 86 L291 84 Q283 102 301 107 Q323 108 352 84 Q339 124 302 142 Q276 155 240 146 Q214 166 192 159 L194 152 L215 144 L213 139 L202.5 135 L193 139 Q186 158 174 153Z',[190,90,336,18,'#021125','#031839','#042141','#013158','#022140','#021936'])
        line('root','M271 43 C304 46 325 51.1 325 65 C325 76.4 302 82.1 281 91',[278,40,302,83,'#0c5c81','#074167','#082d54','#08315c'],2.9)
        line('root','M252 34 Q256 42 289 45.5',[253,34,289,46,'#09233b','#0b3554','#197791'],2.6)
        line('root','M274 92 L281 87.4 L288 89.3 L296 84.3','#053c6c',2.36)
        line('root','M307 81.4 Q315.4 78 319.4 75','#062e51',2.05)
        line('root','M312 48 Q338 63 313 78',[316,48,322,76,'#33057eae','#700c4272','#22083756'],5.3)
        let haze=''
        for(let i=0;i<75;i++){
            const u=(i*41)%75,v=90+(i*25%37)
            haze+=oval(215+u*1.2,v,.075+.13*(1+Math.cos(i*7)))
        }
        paint('root',haze,'#69a8ebff')
        // Camber and delayed tips create a travelling wave along each pectoral fin.
        part('ray',254,117,{x:[0,1,-6,-12,-8,-4,0],y:[0,-8,-4,5,1,-4,0],r:[0,-3,2,4,1,-2,0]})
        const beat=[[0,0],[.15,-1],[.22,-.93],[.44,1],[.58,.64],[.79,-.62],[1,0]]
        const wave=(n,base=0)=>beat.map(([t,v])=>[t,base+v*n])
        part('port',226,112,{r:wave(-6.6),axis:49,sx:wave(.01,1)},'ray')
        part('portTip',200,94,{r:wave(-14),delay:.084},'port')
        part('starboard',256,125,{r:wave(8.5),axis:-9,sx:wave(-.047,1),delay:.024},'ray')
        part('starTip',305,119,{r:wave(16.1),delay:.102},'starboard')
        part('finL',197.7,132.2,{r:[0,4,-16,9,-11,8,0],delay:.063},'ray')
        part('finR',224.3,144.7,{r:[0,-5,16,-8,11,-6,0],delay:.11},'ray')
        part('caudal',281.7,90.2,{r:[0,-9,-3,12,0,-9,0],delay:.08},'ray')
        part('whip',324.4,65.2,{r:[0,-11,-2,19,7,-8,0],delay:.133},'caudal')
        part('tailTip',291.5,46.5,{r:[0,-17,5,20,0,-11,0],delay:.17},'whip')
        paint('caudal','M279 90 C295 86 322 76 324.4 65.1 Q324 74 301 83 L287 90 L283 96Z',[311,83,309,78,'#075387','#36afe8','#d1f6ff'])
        line('caudal','M280 91 Q323 76 324.4 65','#b2e4fd',.5)
        line('whip','M324.25 65.5 C328 53 307 50 291.2 46.2',[325,65,296,48,'#bcf3ff','#87d2ed','#f4f5c4'],.77)
        line('tailTip','M291.6 46.26 C275 43 247 43 250 28',[290,46,248,29,'#fcffcb','#eeba72','#00ffc973'],.84)
        let spray=''
        for(let i=0;i<48;i++){
            const x=250+41*i/48,y=43.9+.072*(x-274)-.007*(x-281)**2+2.85*Math.sin(1.92*i)
            spray+=oval(x,y,.09+.29*(1+Math.cos(i)))
        }
        paint('tailTip',spray,'#bdfff4a2')
        const deep=['#5991b7','#102f68','#012055','#0c4496','#097ba5','#71e0ed']
        const stroke='#8ed8fff1'
        // Paint hidden inner membranes before their textured outer surfaces.
        for(let k=0;k<5;k++)paint('root',oval(247,96,14+5*k,5+3*k),'#1505b1d8')
        skin('ray','M193.9 126.1 Q198 122 193.3 112 L237 97 L281 95 L286 125 L263 145 L217 133 L190.7 132.7Z',[214,106,232,131,'#08467b','#166eaa','#0a377f','#063564'])
        skin('ray','M259 104 L281 90 Q284 99 281 110 L293 128 Q282 141 271 145 L251 133Z',[270,96,269,130,'#0f62a5','#0d2e6c','#094480','#1e84a3'])
        paint('port','M191 84 Q187 108 206 124 L243 107 L236 95Z','#033c73')
        paint('starboard','M261 115 Q285 101 314 110 L308 136 Q268 153 250 140Z','#06377a')
        skin('ray','M217 87.5 Q253 103.2 278 91.4 L270 101 L232 99Z',[240,88,248,103,'#3694b1','#0b638f','#0b357a'])
        paint('portTip','M188 91 Q192 119 213 101 L213 91Z',[201,92,216,99,'#0698a4','#084388'])
        skin('portTip','M191.9 55.4 Q187 70 212 85.6 L209 104 L190 106 C174 86 186 61.6 191.9 55.4Z',[200,54,188,106,'#37557e','#0d2d67','#021543','#024a77','#27bebd'],stroke,.39)
        skin('port','M186.8 101.8 Q208 100 204.6 81.4 Q225 94.2 250.2 96.8 L246 108 Q220 115 199.1 124.5 Q199.1 116 186.8 101.8Z',[212,90,225,121,...deep])
        skin('starTip','M298 111 Q330 106 348.9 87.4 Q339 114 302 141 L293 121Z',[309,111,335,130,'#031847','#19408a','#4680b9','#95e9ff'],stroke,.41)
        skin('starboard','M244 123 Q264 111 287 90 Q278 112 311 109 L307 137.4 Q281 154 253.3 146Z',[286,100,276,147,...deep])
        detail('port','M208 105 Q216 93 229 96 Q242 100 247 108 Q230 104 208 105Z','#332b8dc2')
        detail('starboard','M258 141 Q271 129 294 127 Q284 140 258 144Z','#3397f5ec')
        detail('portTip','M191.8 55.3 Q188 73 212 85.5 M188.5 105 Q171 79 192 55.2',null,'#d6c085',.46)
        detail('starTip','M304 110 Q338 104 349 87.4 Q342 107 300 138 Q327 116 304 110Z',[317,119,340,94,'#004097ef','#409dc8ee','#ffe8a3'])
        for(const [id,flip] of [['portTip',false],['starTip',true]]){
            let spots=''
            for(let j=0;j<26;j++){
                const f=(j%13)/13,x=flip?304+36*f:187+.44*j+3.6*Math.cos(4.19*j)
                const y=flip?115-17*f**2+(j<13?10*(1-f):1)+2*Math.sin(j):74+20*f+(j<13?-3.4:1)
                const w=.63+.32*Math.cos(j),h=1.5*Math.sin(j*2)
                spots+=`M${x} ${y} Q${x+w} ${y-1.7} ${x+2*w} ${y+h} Q${x} ${y+2.3} ${x} ${y}Z`
            }
            detail(id,spots,'#9ce1f5ff')
        }
        skin('ray','M192 135 Q205 123 217 141.5 Q208 135 200 134.7Z',[192,131,217,141,'#3692af','#091636','#3192af'])
        skin('finL','M202 134.8 Q191.1 134.3 189.25 145.2 Q184.9 155.9 179.4 150.6 Q175.9 145.1 188.6 133.9 L192 129 L199 128Z',[182,141,190,150,'#234374','#3993ae','#9bebee'],stroke,.5)
        skin('finR','M216.2 140.5 Q214.9 149.6 201.3 152.6 Q191.2 154.5 199.1 158.9 Q210 160.6 222 149 L230 143Z',[210,148,215,156,'#84b0da','#1489af','#79dada'],stroke,.53)
        skin('ray','M190 130.1 Q208 117 229 110 L244.5 96.8 Q269 99 281.3 87.1 L287.3 89 Q273 106 264 114 Q257 123 269 145.3 Q260 147.9 251 145.6 Q234 141 219.2 149.4 Q218.9 138.1 215.1 135.7 Q204.1 127.2 190 136Z',[238,102,254,145,'#55bcd3','#07458b','#001547','#106a9d','#57e5e3','#beffff'])
        detail('ray','M193 129 Q231 119 249 107 C224 115 213 130 193 136Z',[192,128,239,111,'#cdeeffee','#0fc7f3','#40fff4ca'])
        detail('ray','M224 144 Q246 132 277 122 Q259 137 273 145 C256 146 242 138 224 144Z',[231,139,275,123,'#55abf3ff','#990be9f4','#0c64affe'])
        detail('ray','M189.6 135 Q195 126 209 132 Q217.3 135 217.6 142 Q215.7 136 206 133 Q197 131 189.6 135Z','#c7f6f5')
        detail('ray',oval(226,143.5,2.1,1.63),'#040d2c','#5d829f',.91)
        detail('ray',oval(226.4,142.97,.55),'#fbffff')
        const asterisks=[['port',[[215,97],[229,101],[244,104],[218,115]]],['ray',[[248,108],[238,118],[264,104],[229,132],[264,123]]],['starboard',[[278,124],[299,119],[292,138],[269,114]]]]
        for(const [id,stars] of asterisks){
            const [[x,y]]=stars
            let c='',dust=''
            for(const [i,[u,v]] of stars.entries()){
                const l=i?1.8:4.3
                c+=`M${u-l} ${v} L${u-.44} ${v-.44} L${u} ${v-l} L${u+.42} ${v-.42} L${u+l} ${v} L${u+.45} ${v+.44} L${u} ${v+l} L${u-.47} ${v+.48}Z`
            }
            for(let i=0;i<39;i++)dust+=oval(x+10*Math.sin(i*2.3),y+8*Math.cos(i*1.6),.08+.19*(1+Math.sin(i)))
            detail(id,dust,'#a3c8f7ff')
            detail(id,'M'+stars.join(' L')+'Z',null,'#dbf3c576',.38)
            detail(id,c,'#faffcb')
        }
        // Three silver fish peel away from the shoal.
        for(const [i,[x,y]] of [[284,159],[258,165],[231,178]].entries()){
            const id='fish'+i
            patch(oval(x,y,10.63,3.21),['#02284b','#022547','#02203c'][i])
            part(id,x,y,{x:[0,-8,-18,-11,0],y:[0,-4,1,4,0],r:[0,11,-8,5,0],delay:.06*i})
            const d=`M${x-7} ${y+2.1} Q${x-4} ${y-1.5} ${x+6} ${y-1.6} L${x+10} ${y-4} L${x+8} ${y-1.8} L${x+10} ${y-1.1} Q${x+3} ${y-1.4} ${x-7} ${y+2.1}Z`
            paint(id,d,[x,y-1.6,x+1,y+2,'#5b8cae','#bcefff','#234a65'])
            paint(id,oval(x-4.5,y+.57,.31),'#112a47')
        }
    },

    planetarium(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('小齿轮咬住大齿盘，黄铜支臂推着三颗宝石绕日公转。宝石依次掠过日轮背后，金环映出一道光。','上弦','绕日','掠过金环',[.16,.42,.72])
        const brass=['#6c3019','#db7a16','#fff2a0','#7a3b09','#32181a','#b4641f']
        const ground=[214,53,316,124,'#e1c2e7','#dfc1e7','#debfe7','#dbbde5']
        patch('M165 101 L206 78 L240 54 L310 40 L342 65 L340 118 L285 132 L261 130 L243 129 L222 130 L215 127 L194 136 L171 134Z',ground)
        patch('M175 123 L220 123 L226 135 L177 134Z',ground)
        skin('root','M207 137 L207 131 Q210 126 213 131 L213 137Z',[207,131,213,132,...brass])
        skin('root','M265 132 L266 116 Q269 111 273 116 L271.7 132Z',[266,116,272,117,...brass])
        paint('root','M245 98 L259 98 L259 133 L244 133Z',[244,114,259,114,...brass])
        line('root','M178.5 111 C187 87 346 30 339.8 74.5',[178,102,334,57,...brass],1.57)
        line('root','M178.5 110 C187 86 346 29 339.8 73.5','#fff0b5',.38)
        const turn=t=>2*Math.PI*(3*t*t-2*t*t*t)
        // A pair of counter-rotating wheels meets at the pitch point.
        for(const [id,x,y,r,n,direction] of [['gear',248.5,142.4,13.5,24,1],['pinion',227.6,141.55,6.32,12,-1]]){
            part(id+'Plate',x,y,{sy:id==='gear'?.543:.87})
            part(id,x,y,{r:t=>turn(t)*180/Math.PI*(id==='gear'?1:2)*direction},id+'Plate')
            let teeth='',arms=''
            for(let k=0;k<n;k++){
                const p=(u,v)=>[x+u*Math.cos(v*2*Math.PI/n),y+u*Math.sin(v*2*Math.PI/n)]
                teeth+=`M${p(r-.6,k)} L${p(r+.91,k+.11)} L${p(r+.93,k+.45)} L${p(r-.6,k+.57)}Z`
                if(k%(n===24?3:2)===0)arms+=`M${x} ${y} Q${p(r*.64,k-.81)} ${p(r-.91,k)}`
            }
            paint(id,teeth,[x-r,y-r,x+r,y+r,...brass],'#46250f',.24)
            paint(id,oval(x,y,r-.46),'#4a2016',[x-r,y-r,x+r,y+r,...brass],1.47)
            line(id,arms,[x-r,y-r,x+r,y+r,'#653411','#f0ae48','#ffefb5','#cf8a29','#90451d','#d9a457'],1.45)
            paint(id,oval(x,y,r*.26),[x-1,y-2,x+2,y+1,...brass],'#f6dc86',.36)
            paint(id,oval(x,y,r*.115),'#592f14','#ca8432',.44)
        }
        skin('root','M217 146.4 Q253 151 273 146.5 L270 149.1 Q252 153 217 148.9Z',[218,147,269,147,...brass])
        // A projected circular orbit. The upright stays vertical, while the arm
        // rotates in the horizontal plane and shortens as it points into depth.
        const planet=(id,cx,cy,bottom,dx,dy,palette)=>{
            const x=252.1,y=bottom,angle=Math.atan2(dy,dx)*180/Math.PI
            const a=Math.hypot(dx,dy)
            const short=id==='ruby'?12:7.2
            const point=t=>{
                const theta=turn(t),c=Math.cos(theta),s=Math.sin(theta)
                return [dx*c-dy*short/a*s,dy*c+dx*short/a*s]
            }
            const phi=t=>Math.atan2(short*Math.sin(turn(t)),a*Math.cos(turn(t)))*180/Math.PI+(t>.5?360:0)
            part(id+'Arm',x,y,{axis:angle,r:phi,sx:t=>Math.hypot(...point(t))/a})
            part(id,cx,cy,{x:t=>point(t)[0]-dx,y:t=>point(t)[1]-dy})
            const arm=`M${x} ${y} L${x+dx} ${y+dy}`
            line(id+'Arm',arm,'#562707',1.9)
            line(id+'Arm',arm,'#efb656',.89)
            paint(id+'Arm',oval(x+dx*.45,y+dy*.45,2.84),[x+dx*.45-2,y+dy*.45-2,x+dx*.45+2,y+dy*.45+2,...brass])
            const postY=y+dy
            line(id,`M${cx} ${postY} L${cx} ${cy+4}`,[cx-1.4,cy,cx+1.4,cy,...brass],2.61)
            paint(id,oval(cx,postY,2.17)+oval(cx,cy+7,2.24,1.13),[cx-2,postY,cx+2,postY,...brass])
            paint(id,oval(cx,cy,11.6,1.8),null,[cx-10,cy,cx+10,cy,...brass],1.12)
            skin(id,oval(cx,cy,7.23),[cx-4,cy-6,cx+4,cy+7,...palette],palette[3],.37)
            const p=(r,i)=>[cx+r*Math.cos(i*.5236),cy+r*Math.sin(i*.5236)]
            const cuts=['','']
            for(let j=0;j<12;j++){
                const k=(7*j)%2
                cuts[k]+=`M${p(6.8,j)} L${p(6.8,j+1)} L${p(4.1,j+.6)}Z M${p(4.1,j+.6)} L${p(4.1,j+1.6)} L${cx-2.1} ${cy-2.4}Z`
            }
            cuts.forEach((d,i)=>detail(id,d,'#86'+palette[2*i].slice(1)))
            detail(id,oval(cx-3.4,cy-3.8,1.23,1.58),'#ebffffff')
            line(id,`M${cx-11.5} ${cy} Q${cx-4} ${cy+3.61} ${cx+11.5} ${cy}`,[cx-11,cy,cx+10,cy,...brass],1.2)
        }
        planet('ruby',303.85,56.3,81.6,51.75,-6.9,['#f4779a','#e71053','#bb0738','#480325'])
        planet('lapis',205.1,97.65,118.3,-47,-2.2,['#91cbff','#3e8fd1','#074187','#092850'])
        planet('jade',307.8,103.6,124.6,55.7,-4.3,['#74ceb4','#009f68','#005f35','#00351b'])
        skin('root','M247 112 L248 105.9 L255.8 105.2 L256.9 112 L260.2 115 L259.4 120.5 L257.9 121 L258 129.5 L245.8 129.5 L246 120.5 L244 119.4 L244 115 L246 114.6Z',[244,114,260,114,...brass])
        detail('root','M246 116 L259.2 116 M246 120 L259 120 M246 124.1 L259 124.1',null,'#713914',1.36)
        skin('root',oval(252.1,88.5,17.1),[242,75,261,104,'#fee88c','#e08709','#ffac14','#fff985'],'#a45109',1)
        detail('root',oval(252.1,88.5,15.4),null,[238,80,267,96,...brass],1.2)
        detail('root','M238 88 L246 76 L257 73 L252 81 L246 85 L255 95 L244 101Z M267 85 L254 77 L260 95 L250 104 L264 100Z','#66fff38f')
        detail('root','M240 84 L246 78 L252 77 L246 85Z M252 99 L264 94 L259 101Z','#b9ffffe4')
        detail('root','M235 88 L269 88',null,'#a45c20',.55)
        line('root','M252 64 L252 74','#743709',1.3)
        paint('root',oval(252,66.2,2.22)+oval(252,70.7,2.55,1.1),[250,64,254,69,...brass])
        line('root','M233.94 118.3 L246 118.3','#75400b',1.64)
        line('root','M233.94 117.9 L245 117.9','#ffe092',.48)
        paint('root',oval(233.94,118.3,4.55),'#54300e',[230,114,238,121,...brass],1.4)
        paint('root',oval(233.94,118.3,1.95),[232,117,236,119,...brass])
        line('root','M235 92 C211 101 212 115 253 105 C295 94 304 77 268 80.7',[222,108,298,82,...brass],1.42)
        line('root','M178.8 110 Q169 136 228 133 C285 129 339.7 95 339.6 74.1',[174,128,336,99,...brass],1.81)
        line('root','M178.6 110 Q169 135 228 132.5 C285 128.5 339.3 94 339.1 74.1','#ffe097',.52)
        part('shine',198,131.5,{x:[0,55,104],y:[0,-3,-18],a:[0,.8,0]})
        paint('shine','M189 132 L196 131.2 L197.7 125 L198.1 131.2 L206 131 L198 132 L197.8 137 L197 132Z','#d4fff6c7')
    },

    rocket(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('火箭推力渐强，塔架放下横臂。橙白烟团从喷口向两侧翻滚，海鸥拍翼让开发射航线。','撤臂','点火爬升','冲出云层',[.16,.39,.61])
        patch('M266 60 L283 60 L284 135 Q279 140 264 138Z',[274,64,274,134,'#a1cace','#9fcacf','#9dc8cc'],-64,0)
        patch('M286 132 L301 132 L301 146 L286 140Z','#9fc8ce',-49,0)
        patch('M305 81 L335 71 L334 85 L315 106 L305 105Z',[318,78,322,103,'#9fc9cd','#a1c9ce'],23,4)
        part('gantry',302.4,136.4,{r:[[0,0],[.082,0],[.33,-67],[.45,-63],[.85,-64],[1,0]],a:[[0,1],[.85,1],[.91,0],[.97,0],[1,1]]})
        skin('gantry','M287.1 134.4 L303.2 134.4 L303.1 137.8 L297.1 138 L301.7 143.1 L300 142.8 L295.2 137.9 L287.1 137.9Z','#35465a')
        detail('gantry','M288 136 L291.5 136.5 L294 135.4 L297 137 L299 135.4 L301.4 136.9',null,'#eed3a5',.55)
        detail('gantry','M287.8 134.5 L302.5 134.5 M288.3 135 L288.3 137',null,'#e87137',.91)
        paint('root',oval(302.3,136.3,1.13),'#fa965c','#874127',.45)
        // The white exhaust column continues to the pad as the nozzle climbs.
        const height=[[0,0],[.135,-3],[.32,-16],[.56,-49],[.725,-87],[.855,-130],[.9,-152],[.946,0],[1,0]]
        part('lift',274.6,102,{y:height,x:[[0,0],[.34,.28],[.56,2],[.855,10],[.9,14],[.946,0],[1,0]],r:[0,.3,-.4,1.2,1.7,3,0,0],a:[[0,1],[.85,1],[.89,0],[.946,0],[1,1]]})
        part('trail',274.6,137,{sy:height.map(([t,v])=>[t,1-v/35]),r:[[0,0],[.32,.34],[.56,1.1],[.855,3.1],[.9,3.4],[.946,0],[1,0]],a:[[0,1],[.805,1],[.9,0],[.946,0],[1,1]]})
        paint('trail','M267.6 138.7 Q272 127 272.7 101.1 L276.1 101.1 Q278 129 282.7 138.7Z',[268,116,281,116,'#ea8a53','#fff6d4','#fff5dd','#fff5d8','#ed9952'])
        part('flame',274.5,101.1,{sx:[1,1.6,1,1.5,1.2,1.6,1],sy:[1,1.4,1.25,1.57,1.1,1.68,1]},'lift')
        paint('flame','M272.5 100.2 L276.1 100.2 Q279 113 276.8 124 L275 120 L274 135 L272.2 118 L271 125 Q269 111 272.5 100.2Z',[275,100,275,131,'#fffada','#ffe9a6','#fef4d5','#00ffb663'])
        paint('flame','M273.3 100 Q271.1 109 274.4 119 Q277 108 275.4 100Z',[274,101,274,118,'#ffffed','#fff9e2','#99fdbf64'])
        skin('lift','M271.5 88.5 Q269.8 72.9 274.6 60.7 Q279.2 70.2 277.8 88.5 L281.4 96.1 L281 107.6 L277.1 99.7 L276.4 100.8 L272.3 100.8 L271.6 99.6 L267.8 107.7 L267.5 97Z',[268,80,282,80,'#d35120','#ffcf82','#fff5d8','#fedda1','#8a4c2c'])
        detail('lift','M271.5 73.6 Q272.2 65 274.6 61 Q277 66 277.8 73.8 Q275 72.1 271.5 73.6Z M267.8 107.7 L267.5 97 L271.5 88.5 L272.4 99Z M277.8 88.5 L281.4 96.1 L281 107.6 L276.9 99Z',[268,84,281,84,'#ca401f','#f26622','#c94024','#ba411b','#f26932'])
        detail('lift','M275.5 86.9 L275.7 103.3 L275.1 103.2Z M272.1 99.6 L276.8 99.6',null,'#b7462c',.58)
        detail('lift','M273.4 70 L274.7 64.6 M273 74.5 L273 85.4',null,'#8efff2ce',.64)
        // Interlocking forms and a coarse screen-printed shadow match the original poster.
        const banks=[[266,154,-24,-5,11],[282,161,28,1,11],[274,146,9,-7,7],[263,175,-11,-4,14],[249,180,-32,9,13]]
        for(const [i,[x,y,dx,dy,r]] of banks.entries()){
            const id='smoke'+i
            part(id,x,y,{x:[0,dx],y:[0,dy-5,dy],r:[0,i%2?36:-34],sx:[.61,1.55],sy:[.61,1.6],a:[0,1,1,.92,0],delay:i*.061})
            const outer=oval(x-r*.47,y,r)+oval(x+.42*r,y-.42*r,r*.82)+oval(x+r,y+.41*r,r*.96)
            paint(id,outer,[x-r,y-r,x+.33*r,y+1.15*r,i%2?'#f9a969':'#fff3dc',i%2?'#f48349':'#feeac6',i%2?'#cb6839':'#f6bf87'])
            const shadow=oval(x-.41*r,y+.66*r,r*.71)+oval(x+.29*r,y+.24*r,r*.46)+oval(x+.79*r,y+.66*r,r*.78)
            paint(id,shadow,[x,y-.44*r,x,y+1.43*r,i%2?'#b5f6a05b':'#a8ffc388',i%2?'#bb6b6963':'#a5f3864b',i%2?'#5f5f6d6f':'#49e07443'])
            paint(id,oval(x-.67*r,y+.45*r,r*.47)+oval(x-.27*r,y+.9*r,r*.54),i%2?'#bdaa5d3c':'#b9f8ac72')
            let dots=''
            for(let k=0;k<57;k++){
                const theta=k*2.4,a=r*Math.sqrt(k/58)
                dots+=`M${x+a*Math.cos(theta)} ${y+a*.92*Math.sin(theta)} L${x+.48+a*Math.cos(theta)} ${y-.18+a*.92*Math.sin(theta)}`
            }
            line(id,dots,'#71ffe1a1',.34)
        }
        line('root','M302.2 134 L302.2 200 M309 132 L309.1 202 M304 131.7 L304 202','#2c495d',1.08)
        line('root','M302.7 132.5 L302.7 201.5 M303 135 L308.7 135 L303 142 L308.7 149 L303 156 L308.7 163 L303 170 L308.7 177 L303 184 L308.7 191 L303 198','#9b4c31',.78)
        for(const [i,[x,y,r]] of [[325.1,81.9,1],[310.4,95.1,.69],[316.1,99.7,.46]].entries()){
            const id='gull'+i
            part(id,x,y,{x:[0,-8,-12,-2,0],y:[0,4,1,-7,-3,0],r:[0,9,-6,4,0],delay:i*.037})
            part(id+'wing',x-.23,y-.67,{r:[0,32,101,-12,86,-16,64,0],delay:.045*i},id)
            paint(id,`M${x-7*r} ${y+1.4*r} Q${x-4*r} ${y-2*r} ${x-2.5*r} ${y-1.12*r} L${x+1.1*r} ${y-.28*r} L${x+2.8*r} ${y+.07*r} L${x+2.13*r} ${y+1.5*r} L${x-3.4*r} ${y-.34*r}Z`,'#fff1d5')
            paint(id+'wing',`M${x-r} ${y} Q${x+1.7*r} ${y-6*r} ${x+4.66*r} ${y-6.4*r} L${x+8.8*r} ${y-8.67*r} Q${x+4*r} ${y-5*r} ${x+1.2*r} ${y}Z`,[x,y,x+6*r,y-8*r,'#fff3d2','#ffddab','#fdf5e4','#23374b'])
        }
    },

    moondust(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('背着月亮的小蜗牛伸长头颈，触角轻碰一只飞蛾便蜷起。飞蛾绕开，足底的金色波纹慢慢向前推。','探路','触角相碰','缩头眨眼',[.21,.455,.56])
        patch('M211 124 Q213 94 244 94 Q275 95 276 126 L281 130 L286 119 L293 99 L312 97 L312 113 L302 119 L301 131 L292 137 L287 148 L279 152 L254 154.05 L214 161.46 L215 158.66 L229 146.5 Q211 149 211 124Z',[222,123,300,124,'#35162a','#412231','#431d32','#2a0b2c','#21042b'])
        for(let i=0;i<5;i++)paint('root',oval(244,123,31+i*1.7,29+i*1.65),'#0dffac37')
        part('crawl',253,153,{x:[0,1,6.3,8.1,5.6,1.2,0],y:[0,-.15,-.69,-1,-.74,-.28,0]})
        part('tail',249,154,{x:[0,-1,-4.2,-2,1.2,.68,0],y:[0,.32,.56,.28,0,-.21,0]},'crawl')
        part('shell',250,143.5,{r:[0,-3.4,2.4,1.1,-5.2,1.6,0],y:[0,-.85,.47,-1.3,.4,0],delay:.04},'crawl')
        part('neck',280,143,{r:[[0,0],[.21,-12],[.39,-4],[.475,1],[.56,29],[.669,19],[.78,-4],[1,0]],x:[0,2.2,3.8,-.9,-2.9,1.3,0]},'crawl')
        part('head',290.8,130.4,{r:[0,-9,4,-9,3,11,-4,0],delay:.038},'neck')
        part('feelerL',289.6,122.3,{r:[0,-8,11,0,-31,9,0],delay:.07},'head')
        part('feelerR',293.5,121.1,{r:[[0,0],[.325,-12],[.46,6],[.52,-36],[.64,-16],[.8,8],[1,0]]},'head')
        const cream='#fbe4ac',skinTone=[254,143,255,154,'#311933','#54425a','#754652','#d09762','#fddc94']
        skin('tail','M216.3 160.1 Q225 157.8 234 147 L251 142 L258 152 L243 155.4Z',skinTone,cream,.32)
        skin('crawl','M232 148.3 L256 124 L274.4 129.5 Q279.7 135 283.5 133.5 Q287.7 148 275.8 151.2 Q263 153.5 247.4 154.2 L236 155.9Z',skinTone,cream,.28)
        let creases=''
        for(let j=0;j<28;j++){
            const x=240+j*1.42,y=155.44-.119*(x-240)
            creases+=`M${x} ${y-.24} Q${x+1.6} ${y-1.61} ${x+1.65} ${y-4.31}`
        }
        let folds=''
        for(let i=0;i<12;i++){
            const y=139+i*.95
            folds+=`M250 ${y+1.5} Q256 ${y-5+Math.sin(i)} 266 ${y-2} Q275 ${y-.28} 279 ${y-3}`
        }
        detail('crawl',folds,null,'#7abb8f85',.37)
        detail('crawl',creases,null,'#8ff4d8a5',.4)
        part('foot',239,154,{x:[0,12,24],y:[0,-1,-2.8],a:[0,.72,.38,.61,0]},'crawl')
        line('foot','M225 157 Q232 156 235 153 Q241 155 248 153.7 M235 151 L236.5 147','#fff1b9',.48)
        skin('neck','M273.6 132.6 Q284.5 132.9 288 124.4 L296.2 130.1 Q290.1 134.2 288 143.9 Q284 149.5 275.5 151.1 L273.2 148Z',[277,131,286,147,'#ffefc1','#907778','#362538','#70515b','#fce3b5'])
        detail('neck','M274 137 Q286.2 136 288 127 M274 146 Q286 146 291 132 M279 148 Q285 145 287 140',null,'#9df3dba5',.32)
        const face='M282 131 Q285 121 291.4 120.5 Q299 120.1 298.4 127 Q298 129.6 292.5 132 Q289.6 134 287 135.6Z'
        skin('head',face,[289,121,291,134,'#fff4c9','#aa8580','#5f4455','#3f243c'])
        detail('head',oval(293.32,124.86,1.3,1.11),'#200f27','#fff4ce',.3)
        detail('head',oval(293.17,124.53,.31),'#ffeaae')
        line('head','M295.4 127.4 Q296.7 128.8 297.6 127.1','#51253b',.35)
        part('blink',293.4,124.9,{a:[[0,0],[.54,0],[.562,1],[.585,1],[.615,0],[1,0]]},'head')
        paint('blink',oval(293.4,124.9,1.92,1.64),[293,123,293,126.7,'#c59e83','#705363'])
        line('blink','M291.9 124.9 Q293.5 126.2 294.9 124.9','#371529',.37)
        for(const [id,d,x,y] of [['feelerL','M289.6 122 Q289 109.3 299.5 101.2',299.5,101.2],['feelerR','M293.5 121 Q294.8 112.5 306.6 108.6',306.6,108.6]]){
            line(id,d,'#b5805f',.87)
            line(id,d,cream,.41)
            for(const [r,c] of [[3.6,'#25ff951b'],[2,'#58ffad16'],[.89,'#fffeb9']])paint(id,oval(x,y,r),c)
        }
        const moon='M274.5 131 Q272 125.5 264.4 129.8 C252 134 255 147 237 148.6 C218 150.8 206.5 124.6 221.3 106.8 C240 84.7 274.2 99.5 273.6 125.1 Q275.3 129.2 274.5 131Z'
        skin('shell',moon,[220,106,260,138,'#ffe9b3','#c07f2d','#976129','#ffc853','#fff8b2'],'#ffe7a2',.47)
        let lunar='',granules=''
        for(let j=0;j<46;j++){
            const t=j*2.4,r=22*Math.sqrt(j/46),x=244+r*Math.cos(t)+.82*Math.sin(19*j),y=121+r*Math.sin(t)
            if((y>131&&x>251)||(y>126&&x>261))continue
            const l=.67+3*Math.abs(Math.cos(1.31*j))
            lunar+=oval(x,y,l,l*.8)
            granules+=oval(x-.3,y-l*.77,.77,.31)
        }
        detail('shell',lunar,[223,110,252,133,'#75b6731c','#b56d4126','#28efb130'],'#82f6c664',.35)
        detail('shell','M219 129 Q219 104 243 103 Q268 102 269 122 Q254 100 240 116 Q224 123 230 144Z','#508b460c')
        detail('shell',granules,'#adfff3ae')
        detail('shell','M218 132 Q213 108 236 99 Q264 93 272 122 M225 144 Q244 157 257 132',null,'#fbde7d',1.1)
        part('luster',235,129.6,{r:[0,18,50,76,103,134,180],a:[0,.73,.38,1,.6,0]},'shell')
        let rays=''
        for(let i=0;i<9;i++){
            const t=i*Math.PI/9,u=11*Math.cos(t),v=11*Math.sin(t)
            rays+=`M${235-u} ${129.6-v} L${235+u} ${129.6+v}`
        }
        line('luster',rays,'#b6fff5af',.29)
        detail('shell',rays,null,'#d3fff6c4',.49)
        paint('shell',oval(235,129.6,2.3),'#c5fff8bd')
        // A little gold moth hovers before landing on the right palp.
        part('moth',319,111,{x:[[0,30],[.22,16],[.45,-1],[.63,7],[1,33]],y:[-14,8,-5,3,-14,-23],r:[0,38,3,-27,11],a:[0,1,1,1,1,0]})
        for(const [id,d,k] of [['front','M319 111 Q317.4 104.1 321.4 104.5 Q324.8 106.7 319 111Z',1],['far','M319 111 Q311.3 108 313 104.2 Q317 102.9 319 111Z',-1]]){
            part(id,319,111,{r:t=>k*24*Math.sin(14*Math.PI*t),sx:t=>.68+.32*Math.cos(14*Math.PI*t)},'moth')
            paint(id,d,[319,110,318,104,'#fcfff4c4','#ffd968','#f6924b'],cream,.26)
        }
        paint('moth',oval(319,111,1.21,.6),'#ffeabc')
    },
}

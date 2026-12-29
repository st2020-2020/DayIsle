// 明城。建筑机关的转轴与人们的日常动作共用一幅画的坐标。
export default {
    sflotusarch({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('镀金轴承依次转动，五片采光翼先向塔尖合拢，再舒展开来迎接日光。','侧翼内收','合拢花冠','朝阳舒展',[.17,.4,.77])
        const sky=[304,4,301,89,'#9dc5ea','#aac7e9','#b7c8e4','#c5c8df']
        const shell=[239,51,266,75,'#ffefcf','#fff8df','#dfc9c1','#ffeed8']
        const nacre=[296,35,320,63,'#fff6de','#d1cbc7','#eee5e5','#c3a9a0']
        const teal=[250,29,257,57,'#007574','#00908f','#066970']
        const brass=[268,78,268,83,'#ffd971','#edaa3a','#914411','#fdc75e']
        patch('M214 28 L236 31 L243 16 L284 18 L292 50 L291 76 L279 78 L263 84 L221 83 L214 62Z',sky)
        patch('M296 70 L297 37 L317 9 L354 11 L356 56 L329 81 L296 79Z',sky)
        const plots=[
            ['core',287,76,8,-3,.056],
            ['west',265.3,81,30,-14,0],
            ['east',317.5,78.1,-22,2,.052],
            ['left',283.1,77.5,20,-13,.082],
            ['right',303.5,77.1,-19,19,.121]
        ]
        const leaf=plots.map(([name,x,y,c,o,delay])=>part(name,x,y,{r:[0,c*.67,c,c*.87,0,o,o*.8,0],delay}))
        const [core,west,east,left,right]=leaf
        paint(core,'M286 77 Q256 49 277 23 C284 37 300 49 287 77Z',teal,'#ffe2a3',1.17)
        skin(core,'M286 74 Q285 60 269 50 Q269 32 277 23 Q296 54 287 74Z',teal)
        line(core,'M277 25 L285 65 M274 32 L281 32 M273 37 L284 37 M273 43 L288 42 M279 48 L288 47 M283 55 L289 55','#ffe2bd',.35)
        skin(west,'M217.3 31 Q230 44 244 49 Q249 68 267 78 L265.5 81.8 Q220 79 217.3 31Z',shell,'#fff6d3',.64)
        detail(west,'M217.5 31 Q228 42 245 49 Q253 67 267 79 Q240 61 217.5 31Z',teal,'#fcd07a',.63)
        detail(west,'M226 44 L230 41 M230 50 L236 44 M235 55 L242 47 M241 61 L246 53 M246 65 L249 60 M252 69 L254 65',null,'#ffe7ae',.5)
        skin(east,'M314 78 Q329 48 351 16 C362 53 337 75 314 79Z',nacre,'#fff3c9',.5)
        detail(east,'M314.5 77 Q328 44 351 16 Q347 52 314.5 77Z',teal,'#ffa843',.58)
        detail(east,'M348 25 L350 27 M343 31 L348 34 M338 38 L346 42 M334 45 L342 48 M329 53 L336 56 M325 60 L329 63',null,'#ffddac',.58)
        skin(left,'M281 78 C250 75 232 48 246.4 19 Q247 32 262 45 C276 52 286 60 286 77Z',shell,'#fff5d0',.96)
        detail(left,'M246 20 Q248 37 265 47 Q241 36 246 20Z',teal,'#f6ac45',.64)
        detail(left,'M245 26 Q236 65 281 77 Q251 71 245 26Z','#fffbdf')
        skin(right,'M300 77 C289 47 316 37 319.8 13 Q335 30 331 49 Q326 69 300 77Z',nacre,'#ffedc8',.89)
        detail(right,'M298 68 C292 46 318 32 320 13 Q337 32 307 52Z',teal,'#ffe193',.94)
        detail(right,'M317 23 L325 24 M315 27 L325 29 M312 32 L322 33 M309 36 L320 38 M305 41 L315 42 M301 47 L309 48 M301 52 L305 53',null,'#f9ebb6',.56)
        const glint=part('glint',314,37,{x:[0,4,5,1,-4,-7,0],y:[0,-6,-9,0,5,10,0],a:[.14,.38,.11,.06,.8,1,.14]},right)
        paint(glint,'M314 31 L314.7 36.3 L320 37 L314.7 37.8 L314 43 L313.4 37.8 L308 37 L313.4 36.4Z','#fffad2')
        skin(null,'M291 75 L297 75 L297 80 L292.8 84Z',brass)
        line(null,'M266 81 L281 84 L286 80 M303 79 L306 83 L317 78','#e09831',1.71)
        for(const [i,[,x,y]] of plots.entries()){
            if(i===0) continue
            paint(null,oval(x,y,3.48,2.64),[x-2,y-2,x+2,y+2,'#8e4907','#c5801a','#f9c256','#a05b10'],'#793209',.47)
            line(leaf[i],`M${x-2} ${y-1} L${x+2} ${y+1}`,'#9b5a1c',.74)
        }
    },

    sfnightstall({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('机械肘把银筷送向碗底，夹稳面条再轻轻提起。热气绕过灯笼，穗子随后摆了两下。','落筷','提面','沥汤',[.24,.56,.79])
        const night='#240a30',shade='#31182a'
        const brass=[305,84,310,90,'#fff2a5','#e79848','#823c14','#a76220','#532009']
        patch('M253 92 L287 82 L309 77 L321 91 L330 96 L330 107 L313 124 L302 124 L298 95 L273 100 L274 126 L261 126 L261 99 L254 99Z',[258,97,312,98,'#492731','#32192a','#221324'])
        patch('M300 113 L312 111 L316 124 L299 126Z',shade)
        patch('M194 86 L215 86 L216 123 L196 125Z',night,-143,0)
        const lamp=part('lamp',205,82.2,{r:[0,-8,13,6,-11,7,-3,0]})
        const tassel=part('tassel',205.4,107.5,{r:[0,12,-7,17,-13,-7,11,-7,0],delay:.094},lamp)
        line(lamp,'M205 82 L205 90','#c07120',.68)
        skin(lamp,oval(205,98,9.42,9.8),[196,99,214,99,'#b50422','#ff4627','#ffcc54','#ff381c','#9a0618'])
        detail(lamp,'M204.7 90 Q192 97 204.7 106 M205 90 L205 106 M205.2 90 Q218 98 205 106',null,'#801521',.64)
        line(lamp,'M201.9 90 L208 90 M202 106 L208 106','#bd732d',1.34)
        skin(tassel,'M205 107 L208 115 L206 122 L204 122 L202 112Z','#d01e29')
        const pulse=t=>Math.sin(2*Math.PI*t)
        const dip=t=>Math.sin(Math.PI*t)*Math.sin(2.03*Math.PI*t)*Math.cos(.48*Math.PI*t)
        const x=t=>306-7*dip(t)+2*pulse(t)
        const y=t=>85.3+27*dip(t)
        const angle=t=>-.13*pulse(t)
        function elbow(t) {
            const dx=x(t)-307,dy=y(t)-120.3
            const q=-Math.acos(Math.min(1,(dx*dx+dy*dy-26*26-25*25)/(2*26*25)))
            return (Math.atan2(dy,dx)-Math.atan2(25*Math.sin(q),26+25*Math.cos(q)))*180/Math.PI
        }
        const lower=part('base',307,120.3,{r:t=>elbow(t)+46.5})
        skin(lower,'M303 116 L322 98 L328 105 L311 123Z',[316,106,322,113,'#7e390c','#ffc057','#96420f','#e7a44e'])
        detail(lower,'M305 117 L323 100',null,'#ffdc80',.63)
        const upper=part('elbow',324.9,101.45,{r:t=>{
            const a=elbow(t)*Math.PI/180
            return Math.atan2(y(t)-120.3-26*Math.sin(a),x(t)-307-26*Math.cos(a))*180/Math.PI-(elbow(t)+46.5)+139.65
        }},lower)
        skin(upper,'M302 88 L309 81 L328 98 L322 105Z',[312,93,318,86,'#803908','#ca8c3c','#e5a554','#6e3215'])
        detail(upper,'M308 83 L326 99',null,'#ffd77b',.74)
        function pin(g,c,d) {
            skin(g,oval(c,d,5.63),brass,'#562b16',.74)
            detail(g,oval(c,d,3.52),'#81370e','#ffc572',.64)
            detail(g,oval(c,d,1.65),'#f6ab45')
        }
        pin(null,307,120.3)
        pin(lower,324.9,101.45)
        const sticks=part('sticks',306,85.3,{x:t=>x(t)-306,y:t=>y(t)-85.3,r:t=>angle(t)*180/Math.PI})
        line(sticks,'M306 84 L257.2 95 M306 87.4 L257.3 97.2','#642c19',1.68)
        line(sticks,'M306 83.5 L257.2 94.5 M306 87 L257.3 96.7','#f4e6da',.94)
        pin(sticks,306,85.3)
        const hangX=t=>x(t)-37.7*Math.cos(angle(t))-8*Math.sin(angle(t))
        const hangY=t=>y(t)+8*Math.cos(angle(t))-37.7*Math.sin(angle(t))
        const bundle=part('noodles',268.3,93.3,{x:t=>hangX(t)-268.3,y:t=>hangY(t)-93.3,sy:t=>(129-hangY(t))/35.7,r:t=>4*pulse(t)})
        for(let i=0;i<7;i++) {
            const u=263.8+i*1.44
            const path=`M${u} 94 Q${u+1} 91 ${u+1.3} 96 C${u-2} 104 ${u+3} 116 ${u+.28} 129`
            line(bundle,path,[u,93,u+1.2,128,'#fff6a7','#dc7012','#ffb033','#eba13c'],1.78)
            line(bundle,path,i%2?'#ffdb6c':'#f8a946',.66)
        }
        skin(null,'M252 128 Q269 125 275 127 L280 117 L292 122 L282 133 L254 133Z',[262,128,272,129,'#eb8548','#f9b959','#bf9459'])
        detail(null,'M277 127 L280 117 L291 121 L287 130Z','#51562c')
        detail(null,oval(279,129,5.4,2.65),'#fff7dd')
        detail(null,oval(279,129,2.45,1.61),'#eb741b')
        detail(null,'M255 129 Q260 126 263 130 M256 130 Q259 127 265 130 M263 128 Q268 125 271 129',null,'#ffe97a',.65)
        detail(null,'M269 127 Q271 128 274 126 L274 131 L269 130Z','#749027')
        const steam=part('steam',262,120,{y:[0,2,-6,-12,-8,0],a:[.28,.4,.69,.23,.08,.28]})
        paint(steam,'M264 125 C253 110 271 116 266 103 Q260 95 268 86 C264 96 275 99 266 114Z',[264,90,268,125,'#44ffffff','#8bffe1c7'])
    },

    sfcosmolift({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('车厢顺着双缆驶向海湾，导轮贴着绳心减速。金色翼板打开，观景台又向月牙升起。','下行','近站展翼','攀升',[.22,.36,.72])
        const night=[231,24,239,164,'#04204d','#042150','#042453','#062756','#092c5d','#0c2f61','#12356a','#1d3e75']
        const ivory=[265,64,283,63,'#6f431f','#ffbd59','#efca9d','#aa8069']
        const glass=[238,69,271,111,'#7c9bca','#193769','#4563a1','#211627','#563018']
        const black='#35212a',gold='#ffce83'
        patch('M251 23 L297 23 L297 160 L266 166 L229 124 L228 72Z',night)
        for(const x of [285.9,290.85]){
            line(null,`M${x} 19 L${x+.41} 167`,'#8d583a',1.99)
            line(null,`M${x-.27} 19 L${x+.09} 167`,'#ffdeac',.85)
        }
        const position=t=>65*Math.sin(2*Math.PI*t)*Math.pow(Math.sin(Math.PI*t),2)*.47
        const car=part('climber',285,94,{y:position})
        skin(car,'M284.6 29 Q280.3 48 283.9 60 L283.8 125 Q281.9 154 285.2 160 C269 151 277 140 257 133 Q222 118 235 84 Q240 66 258 61 Q273 57 273 44Z',ivory,'#ffc975',.3)
        detail(car,'M269 67 L269 116 Q235 125 232 101 Q229 71 269 67Z',glass,'#ffcb76',.9)
        detail(car,'M235 102 Q243 96 268 96 L268 102 Q240 101 235 105Z','#a66a3e')
        detail(car,'M237 83 L244 73 M235 97 Q246 89 269 89 M261 68 L261 117',null,'#fff0cf',.57)
        for(const [x,y] of [[246,84],[253,85],[241,105],[249,107],[256,106],[264,106]]) {
            const top=y<100
            detail(car,oval(x,y,1.19)+(top?`M${x-1} ${y+1} L${x+1} ${y+1} L${x+2} 96 L${x-1} 96Z`:`M${x-2} ${y+2} Q${x} ${y} ${x+2} ${y+3} L${x+2} 115 L${x-1} 115Z`),x===246?'#e16b27':black)
        }
        detail(car,oval(258,79,7.8,1.73)+oval(257,102.32,7.7,1.43),'#ffce73')
        detail(car,'M277.7 54 L277.7 76 M277.7 97 L277.7 130',null,'#743312',4.92)
        detail(car,'M277.7 57 L277.7 74 M277.7 98 L277.7 123',null,'#ffdc6b',2.41)
        const upper=part('airbrake',275.8,43,{r:[0,9,34,20,8,0,-3,0]},car)
        const lower=part('flap',277,146,{r:[0,-16,-34,-28,-12,-6,0],delay:.065},car)
        skin(upper,'M256 54 Q262 42 278 35 L274 46Z',[264,42,270,52,'#dc7d2a','#ffbd3a','#fff59d'],gold,.45)
        skin(lower,'M260 137 L275 143 L279 154 Q265 145 260 137Z',[265,147,269,141,'#bc5b21','#ffe17b','#e8892c'],gold,.36)
        for(const [i,x,y] of [[0,290,63.7],[1,290.8,110.5]]) {
            const project=part('guide'+i,x,y,{sx:.476},car)
            const rotor=part('wheel'+i,x,y,{r:t=>position(t)*180/(4.76*Math.PI)},project)
            paint(project,oval(x,y,9.67),[x-10,y,x+10,y,'#ebd6b6','#191326','#836452'],gold,.51)
            let holes=''
            for(let j=0;j<5;j++){
                const a=1.256637*j
                holes+=oval(x+6*Math.cos(a),y+6*Math.sin(a),2.61)
            }
            paint(rotor,holes,'#0e1e36','#cba271',.5)
            line(car,`M${x-10} ${y+1} L${x} ${y}`,gold,2.63)
            paint(car,oval(x,y,1.45,2.14),black,gold,.5)
        }
    },

    sfchannel({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('扳杆先后立起，活塞把两扇蓝闸拉入塔中。潮水涌向港口，检修船在浪尖上起伏。','立起扳杆','水闸开启','涌过船边',[.17,.43,.71])
        const paper='#ffe9bf',steel=[251,83,251,89,'#182e42','#8398a5','#f8e4c5','#475767','#324256']
        const blue=[220,137,273,137,'#041943','#062569','#194db7','#133896','#042055']
        const plum='#153459',gold=[320,52,325,55,'#ffe31b','#eba800','#9a6306']
        patch('M208 76 L229 44 L242 47 L239 72 L222 81Z',paper,-171,0)
        patch('M319 55 L341 11 L358 13 L355 32 L330 57Z',paper,-211,0)
        patch('M251 95 L301 93 L304 161 L251 165Z',paper,-155,-8)
        patch('M283 73 L313 65 L313 73 L301 82 L301 94 L284 98Z',paper,-150,-11)
        patch('M244 95 L244 82 L265 81 L270 122 L246 124Z',paper,-184,0)
        const open=[0,0,.36,.87,1,.97,.62,.14,0,0]
        const sea=[275,133,275,172,'#66c9c5','#22b5b5','#009889','#027579','#005765']
        paint(null,'M242 141 Q274 135 302 141 L308 173 L243 174Z',sea)
        for(let j=0;j<5;j++){
            const y=142+5*j
            line(null,`M252 ${y} Q264 ${y-3} 271 ${y+1} Q279 ${y-1} 295 ${y+.6}`,'#80e3c7',.75)
        }
        for(const [i,x,y] of [[0,213,82.1],[1,321,61.6]]) {
            const lever=part('lever'+i,x,y,{r:[0,-35,-55,-52,-52,-51,-32,-5,0],delay:.043*i})
            skin(lever,i?'M318 57 L348 19 L352 23 L326 60Z':'M211 79 L232 51 L236 54 L218 81Z',gold,'#b3770c',.45)
            skin(lever,i?oval(350,21.5,4.83):oval(234,52.5,3.79),'#dfa011','#ffdc24',.61)
            skin(null,oval(x,y,5.81),gold,'#c88b12',.49)
            paint(null,oval(x,y,1.99),'#be7d09','#ffdf47',.49)
        }
        for(const i of [0,1]) {
            const g=part(i?'east':'west',274,135,{x:open.map(v=>v*(i?13:-15)),delay:i*.039})
            const door=i?'M276 166 L276 106 Q276 93 314 93 L311 174Z':'M224 173 L224 109 Q258 94 272 105 L272 157 Q257 170 224 173Z'
            skin(g,door,i?[278,117,311,117,'#0d2d86','#1847ac','#051940']:blue)
            let glaze=''
            for(let j=0;j<5;j++) {
                const x=i?278+j*7:230+j*9
                glaze+=`M${x} ${i?105:109} L${x} 164`
            }
            for(let j=0;j<8;j++) {
                const x=i?276:225,y=(i?106:113)+j*6.65
                glaze+=`M${x} ${y} Q${x+14} ${y-3.5} ${i?310:272} ${y-3}`
            }
            detail(g,glaze,null,'#709ed9',.27)
            detail(g,i?'M286 100 L291 98 L288 158Z':'M243 105 L250 103 L245 148Z','#83d6effc')
            skin(g,i?'M285 97 L285 75 L293 73 L294 96Z':'M252 83 L261 82 L261 101 L253 101Z',i?[285,85,294,85,'#163552','#eadaba','#556875']:steel)
            skin(g,i?oval(289,77,4):oval(256,85.5,4),steel,plum,.38)
            line(g,i?'M291 77 L313 71':'M236 87 L256 85.5','#3b505a',4.21)
            line(g,i?'M291 76 L313 70':'M236 86 L256 84.5','#fff1d2',.94)
        }
        // The doors disappear behind the parapets; the walkway and the crew stay above the water.
        skin(null,'M220 82 L232 81 L232 92 L220 93Z',steel)
        skin(null,'M313 64 L323 64 L322 75 L314 75Z','#cd860d')
        skin(null,'M209 101 L224 103 L224 172 L209 171Z',[209,130,224,130,'#a5a391','#6f8084','#122841'])
        skin(null,'M303 86 L329 86 L329 173 L309 174 L308 140 L302 138 L302 121 L313 116 L313 99 L303 97Z',[306,117,322,119,'#486277','#fff0d3','#efd5b4'])
        skin(null,'M221 171 L245 168 L264 159 L279 158 L297 167 L315 172 L316 180 L287 176 L268 182 L228 177Z',[264,162,267,188,'#40aea6','#fff4cf','#13a68d','#00727b'])
        for(let i=0;i<4;i++)detail(null,`M229 ${173-i*1.6} Q252 ${175-i*1.6} 267 ${166-i*.9} Q290 ${165-i*.3} 303 ${174-i*1.6}`,null,i%2?'#e5fcdd':'#49bca6',1.02)
        detail(null,'M210 109 L219 110 L219 143 L211 145 M303 133 L314 129 L316 139 L303 143',null,plum,.54)
        detail(null,'M216 111 L216 142 M211 142 L222 143 M215 153 L217 153 M214 157 L220 157 M309 134 L309 140 M313 132 L313 137',null,'#ffefcd',.57)
        detail(null,'M307 124 L307 118 Q310 112 312 119 L311 124Z','#e06720')
        for(let i=0;i<3;i++){
            const froth=part('foam'+i,269,167,{x:[0,(1-i)*4,(1-i)*9,(1-i)*15],y:[0,-6,6,20],a:[0,.98,.87,0],delay:.092*i})
            paint(froth,'M247 171 Q250 165 255 166 Q261 156 263 165 Q271 153 275 165 Q287 163 290 169 Q275 164 272 171 Q263 167 247 171Z','#fff5d7')
            paint(froth,oval(259,160,1.43)+oval(269,158,.86)+oval(279,159,1.29),'#e1fff2')
            line(froth,'M253 173 Q272 167 286 172','#62d3bb',.76)
        }
        patch('M179 170 L184 169 L184 161 L195 161 L196 170 L203 171 L202 176 L179 177Z',[184,162,184,178,'#637a84','#286067','#0c474a'])
        const skiff=part('skiff',191,176,{r:[0,1,-3,-13,6,-4,6,0],y:[0,1,-2,-6,1,-2,0],delay:.12})
        skin(skiff,'M179 172 L184 171 L185 162 L194 162 L195 172 L202 171 L199 176 L181 176Z','#eb811e')
        detail(skiff,'M185 171 L185 162 L194 162 L194 171Z','#caaa75',plum,.66)
        detail(skiff,'M186 169 L186 164 L191 164 L191 169Z',plum)
        line(skiff,'M190 162 L190 156','#324953',.49)
    },

    sfrooftop({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('夜班信使收腿落在矮楼上，鞋跟的弹簧压低再把她送上半空。长发和围巾晚一步赶上。','落脚','屈膝缓冲','再次腾空',[.348,.445,.73])
        const blue='#061965',purple='#3b124d',rim='#e967c5',teal='#39eeff'
        const coat=[267,46,281,77,'#71348b','#571976','#37104d','#1d1037']
        const suit=[246,78,249,104,'#8a319a','#601e77','#42185f','#281036']
        const boot=[234,103,243,118,'#111126','#323042','#0d0e28']
        patch('M209 112 L219 58 L244 38 L266 15 L337 12 L358 22 L359 83 L346 113 L345 145 L302 141 L246 136 L207 130Z',blue,-196,0)
        const beat=[
            [0,0,0,0,0,0,0,0,0,0],[.14,-9,14,-18,-8,-8,17,-25,-20,-3],
            [.29,-25,50,-37,-14,-16,42,-56,-55,-7],[.35,-29,64,-30.74,-13.48,-21,55,-57,-59,-10],
            [.445,-34,80,-5.43,-25.24,-21,63,-46,-55,-18],[.54,-30,61,-36,-12.81,-21,51,-50,-45,-9],
            [.71,-14,10,-26,-25,-6,30,-44,-25,5],[.87,-3,-4,5,5,13,1,-14,-15,2],[1,0,0,0,0,0,0,0,0,0]
        ]
        const motion=(k,j)=>beat.map(row=>[row[0],row[k]-(j?row[j]:0)])
        const runner=part('leap',280,86,{x:motion(1),y:motion(2)})
        const far=part('trailing',280,86,{r:motion(6)},runner)
        skin(far,'M272 92 L290 88 Q307 102 307 117 Q302 122 292 117Z',[287,95,301,116,'#261034','#6a2580','#2d0c3a'],rim,.43)
        detail(far,'M283 105 L296 110 L289 93Z','#35124f')
        const farCalf=part('trailSpring',301,111,{r:motion(7,6)},far)
        skin(farCalf,'M292 111 Q305 104 316 108 L320 115 L334 123 L331 130 L310 123 L293 117Z',boot)
        detail(farCalf,'M292 111 Q302 104 316 108 L314 121 L308 123 L293 117Z',purple,rim,.6)
        const farFoot=part('trailFoot',331.7,125.4,{r:motion(8,7)},farCalf)
        skin(farFoot,'M329 122 L339 121 Q346 141 338 143 L329 129Z',boot,teal,.64)
        paint(farFoot,oval(331.7,125.4,2.2),'#1c1733','#777ea2',.46)
        const thigh=part('hip',280,86,{r:motion(3)},runner)
        skin(thigh,'M289 79 Q276 74 256 75 L242 74 Q234 77 240 87 Q266 96 280 96 Q292 95 289 79Z',suit,rim,.59)
        detail(thigh,'M241 77 Q260 82 274 93 L249 87Z','#3b154d')
        const leg=part('shin',243.6,81,{r:motion(4,3)},thigh)
        skin(leg,'M239 76 C250 71 252 97 241 101 L234 121 L226 118 L233 98 L231 93Z',boot,teal,.48)
        detail(leg,'M238 76 Q251 72 249 98 L242 101 L232 98 L232 91Z',suit)
        detail(leg,'M233 101 L228 116 M239 102 L233 119',null,'#736385',1)
        const foot=part('ankle',231.6,117.5,{r:motion(5,4)},leg)
        skin(foot,'M211 118 L214 115 L224 117 L230 112 L235 117 L233 129 Q220 127 211 118Z',boot)
        paint(foot,oval(231.6,117.5,1.93),purple,'#84819d',.49)
        line(foot,'M212 119 L220 124 M226 126 L232 128',teal,.85)
        const boost=part('boost',228,126,{a:[[0,0],[.546,0],[.607,.83],[.718,0],[1,0]],sy:[1,.59,1.37,.77,1]},foot)
        paint(boost,'M222 124 L227 126 L217 151Z M227 127 L232 128 L225 147Z',[227,126,218,151,'#9ffaff','#0043f0ef'])
        const lean=part('torso',280,86,{r:motion(9)},runner)
        const left=part('reach',272,58,{r:[0,4,-6,1,13,-8,0]},lean)
        skin(left,'M273 50 L252 54 L246 58 L238 59 L237 63 L255 65 L271 62Z',coat)
        const hand=part('hand',239,61,{r:[0,-13,-22,19,8,0]},left)
        skin(hand,'M241 59 L230 58 L223 61 L229 60 L225 66 L232 64 L240 63Z','#df8768')
        skin(lean,'M268 48 Q282 39 293 46 L286 68 L290 79 L294 90 L280 95 L269 76 L271 71 L266 63Z',coat,rim,.56)
        detail(lean,'M268 48 L281 44 L293 48 L278 51 L272 55Z','#a92031')
        detail(lean,'M277 49 Q277 57 286 62 L286 66 L273 53Z','#1a0c2c')
        detail(lean,'M269 61 L276 69 L272 68Z','#9354ac')
        detail(lean,'M269 69 L286 69 L288 74 L271 74Z','#170e20')
        const head=part('face',273,47,{r:[0,8,-5,9,19,4,-10,3,0]},lean)
        const hair=part('ponytail',279,27,{r:[0,-6,-16,19,28,3,-8,-3,0],delay:.057},head)
        skin(hair,'M276 26 C284 11 295 27 306 22 L313 31 L302 29 L306 34 Q287 36 276 26Z','#180e29',rim,.34)
        skin(head,'M261 40 Q262 26 273 25 Q287 26 280 40 L264 46Z','#da836d')
        detail(head,'M260 36 Q262 22 278 26 Q284 34 276 42 L273 38 L271 41 L267 32Z','#221131')
        detail(head,'M262 37 L267 36 M264 38 L265 38 M263 42 L265 43',null,'#33112a',.47)
        const cloth=part('scarf',290,47,{r:[0,6,-8,3,19,-6,4,0]},lean)
        const tip=part('scarfTip',326,33,{r:[0,-11,2,14,-18,16,-14,0],delay:.065},cloth)
        skin(cloth,'M289 46 Q314 35 317 35 L327 26 L330 37 Q325 49 309 43 L291 49Z','#c42035')
        skin(tip,'M321 33 Q336 13 356 25 L348 34 L332 34 L325 40Z',[333,21,338,34,'#ff4a47','#d73338','#790922'])
        const right=part('swing',282,51,{r:[0,7,23,37,14,-6,0]},lean)
        skin(right,'M279 48 Q299 47 320 61 L318 69 Q277 55 279 48Z',coat,rim,.5)
        const elbow=part('elbow',313,61,{r:[0,11,16,35,1,14,0]},right)
        skin(elbow,'M315 60 L332 70 L339 77 L329 75 L331 78 L315 66Z','#d28167')
        detail(elbow,'M326 67 L335 70 L333 76 L325 72Z','#21152f')
        const parcel=part('case',287,56,{r:[0,19,31,-11,18,-9,0],delay:.044},lean)
        line(parcel,'M287 56 L294 73','#131439',1.07)
        skin(parcel,oval(294.6,71.3,4.82),[291,69,298,75,'#6c7196','#b8cee7','#6f6398'],teal,.48)
    },

    sfskyweave({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('捕雾帆沿黄铜扇骨层层折起，露珠顺着网眼滚落。玻璃罐水位上升，女孩转开水龙头。','收拢纱帆','晨露汇流','接满水壶',[.24,.46,.78])
        const air='#fad0ac',brass='#ac5729',silk='#f1c496'
        patch('M177 69 L194 39 L221 16 L271 2 L323 16 L347 36 L358 66 L353 104 L285 111 L247 113 L183 104Z',air,-176,0)
        const leaves=[
            [261.7,104.35,225.7,21.2,12,'M261.7 104.4 L225.7 21.2 Q245 31 269 8 L269 105Z'],
            [274.8,103.5,311.8,20.5,-13,'M275 104 L311.8 20.5 Q294 31 268 7 L267 104Z'],
            [255.7,106.6,197.2,44,25,'M255.7 106.6 L197 44 Q214 46 226 21 L262 104Z'],
            [280.3,105.5,340.2,43.4,-24,'M280 106 L340 43.4 Q320 45 311.5 21 L274 104Z'],
            [250.85,110.7,182.75,73.9,38,'M251 111 L182 74 Q197 69 197 44 L257 106Z'],
            [285,109.7,353.5,72.1,-39,'M285 110 L353 72 Q340 65 339 43 L279 106Z'],
            [250.85,110.7,186.3,100.4,54,'M251 111 L186 100 Q194 84 183 74 L251 110Z'],
            [285,109.7,349.8,97.7,-53,'M285 110 L350 98 Q345 84 354 72 L285 109Z']
        ]
        for(const [i,[x,y,u,v,sweep,cloth]] of leaves.entries()){
            const sail=part('sail'+i,x,y,{r:[0,.61,1,.95,.51,.06,0].map(n=>n*sweep),delay:(7-i)*.023})
            const [a,b]=i<2?[268,8]:leaves[i-2].slice(2,4)
            skin(sail,cloth,[u,v,a,b,'#c4a692','#f6d7ac','#ffdfbb','#c8b3ab'],'#b78a63',.43)
            let weave=''
            for(let j=1;j<8;j++) {
                const p=j/8
                weave+=`M${x+(u-x)*p} ${y+(v-y)*p} Q${x+(u+a-2*x)*p/2} ${y+(v+b-2*y)*p/2+5*p} ${x+(a-x)*p} ${y+(b-y)*p}`
                weave+=`M${x} ${y} L${a+(u-a)*p} ${b+(v-b)*p+4.5}`
            }
            detail(sail,weave,null,'#79965630',.22)
            line(sail,`M${x} ${y} L${u} ${v}`,brass,1.25)
            line(sail,`M${x} ${y-.25} L${u} ${v-.25}`,'#ffc777',.53)
            paint(sail,oval(u,v,.93),'#e79943','#9c4221',.38)
            if(i<4){
                const bead=part('drop'+i,u,v,{x:[0,.15,.68,.94,0].map(t=>t*(x-u)),y:[0,.15,.68,.94,0].map(t=>t*(y-v)),a:[0,.65,.96,0,0],delay:.029*i},sail)
                paint(bead,oval(u,v,1,1.52),'#fff8d2')
            }
        }
        skin(null,'M266.9 9 L270 8 L269.8 103 L266.9 103Z',brass)
        line(null,'M268.7 9 L268.7 101','#ffd390',.62)
        for(const [x,y] of leaves.slice(0,6)) {
            const end=268.5+(x-268.5)*.29
            line(null,`M${x} ${y} Q${end} 112 ${end} 120`,'#996134',1.45)
            line(null,`M${x+.32} ${y} Q${end+.32} 112 ${end+.32} 120`,'#f7c579',.76)
            paint(null,oval(x,y,2.72),[x-1,y-2,x+1,y+3,'#82d5c1','#236568','#458482'],brass,.85)
            paint(null,oval(x-.6,y-.8,.65),'#fff2ca')
        }
        paint(null,oval(268.5,103,3.2),[268,100,269,106,'#83d8be','#27786e','#185340'],brass,.86)
        const reservoir=part('waterline',268.4,139.4,{y:[0,0,1,-.7,-6,-4,-1,0],sx:[1,1,1,.96,.83,.9,1]})
        paint(reservoir,oval(268.4,139.4,16.17,1.82),'#857bd1cd','#fff1b9',.42)
        const tap=part('tap',277,193,{r:[0,0,0,0,-18,8,0]})
        skin(tap,'M276 193 L275.6 189 L282 188 L282 190Z',brass)
        const stream=part('spout',280,194,{a:[0,0,0,.04,.88,.6,.9,0]})
        line(stream,'M280 194 Q282 196 281 201','#f0ffff',1.51)
    },

    sfglassway({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('通勤舱贴着弧形玻璃滑道掠过海底花园，翼板随行进方向转向，两端磁环交替发亮。','下潜','磁环换向','贴轨上行',[.23,.42,.73])
        const brass='#ddbd73',jade='#ceffbf'
        patch('M249 91 L296 82 L296 116 Q271 124 249 124Z','#004e4c',0,-44)
        paint(null,'M248.6 98.5 Q276 95.9 296.5 90.1 L296.5 117 Q274 122 248.6 124Z',
            [273,94,278,121,'#0d685f','#166659','#055650','#05675f','#05665e','#278e7f'])
        line(null,'M248 98.4 Q272 96.8 298 89.7 M248 124.6 Q272 122.8 298 116.8','#99ccb2',.46)
        line(null,'M248 101.2 Q268 99.4 298 92 M248 122.5 Q271 121 298 114.6','#759fdcbe',.69)
        line(null,'M251 113.4 L255 113 M261 112.2 L265 111.6 M271 110.8 L275 110 M281 109 L285 108.3 M291 107 L295 106.3',jade,.55)
        line(null,'M248 101.4 Q273 99.2 296.7 92.3 M274 120.7 L283 119.1','#aaeedcad',.48)
        line(null,'M249 113.9 Q273 111.5 296.4 106.3','#245af3b7',2.32)
        const car=part('arc',193,-259,{r:[0,2.6,5.65,5.25,2,-2.5,-5,-2.6,0]})
        for(const [i,x,y,k] of [[0,255.2,108,1],[1,292,103,-1]]){
            const fin=part('vane'+i,x,y-8,{r:[0,6*k,16*k,-8*k,-6*k,-16*k,9*k,0],delay:.027*i},car)
            const field=part('drive'+i,x,y,{a:i?[.18,.92,1,.52,.17,.01,.04,.22,.18]:[.16,0,.05,.32,.89,1,.94,.5,.16],sx:[1,1.54,1.15,1.99,1]},car)
            paint(field,oval(x,y,5,10),'#6c8dfe9e')
            line(fin,`M${x} ${y-6} L${x-5} ${y-14}`,brass,.54)
            skin(fin,i?'M276 89.7 Q282 84.7 291.5 87 Q284 91 276 89.7Z':'M251 94.6 Q258 91.1 264.3 92 Q261.4 96.3 251 94.6Z','#176961',brass,.5)
            paint(car,oval(x,y,3.1,8.5),[x-3,y,x+3,y,'#5fa17a','#eeffb9','#66c492'],jade,.52)
            paint(car,oval(x+.8*k,y,1.09,6.8),'#6abb93',jade,.49)
        }
        skin(car,'M258 109 C255 87 286 82 290 102 L291 105 C289 122 263 125 258 109Z',
            [263,90,269,106,'#a2cdc1','#357b76','#075653'],'#fff3b8',.3)
        detail(car,'M267 108 L270 105 L275 105 L279 101 L283 99 L282 108Z','#142f32')
        detail(car,oval(278,99.1,1.61,2.1)+'M279 100 L279 105 L275 106 Q275 102 279 100Z','#091e25')
        detail(car,'M258 109 Q269 109 291 104.6 C289 122 263 125 258 109Z',[274,106,275,120,'#be4930','#873321','#e1763a'],brass,.5)
        detail(car,'M260 105 Q260 96 269 93 M263 96 L266 94.7 M276 118 L281 116.4',null,'#fff1c3',.71)
        const flaps=part('rudder',275,117,{r:[0,-6,-3,7,-4,0],sy:[1,1.65,.67,1.65,.8,1]},car)
        skin(flaps,'M256 121 Q262 117 268 118 Q264 121 256 121Z M283 117 Q288 114 294 115 Q290 118 283 117Z','#237c74',brass,.41)
        const gleam=part('glass',267,99,{x:[0,4,9,4,-4,-2,0],a:[0,.63,.12,.55,.13,0]},car)
        line(gleam,'M266 102 L269 96 M268.7 100 L271 95.6','#d9fff3',.96)
    },

    sfplaza({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('朱红球座托起三道铬环，内环侧过宝石前方。金色八面体旋开，抛出一面亮光。','外环转动','内环掩面','金晶翻光',[.22,.49,.78])
        const paper='#f6eee8',steel='#404043'
        const chrome=[218,141,346,8,'#40ccde','#fff6ed','#fc690f','#2f343c','#e7e0dc','#5ec7d9','#242a3b','#d7bec1','#fe5800']
        const foil=[248,93,317,111,'#654330','#e6dcd5','#faa14e','#ffc84a','#6a5038','#74c4ce','#534337']
        patch('M212 156 L212 74 L300 4 L358 4 L358 106 L299 136 L289 136 L276 156Z',paper,-166,0)
        patch('M283 134 L294 135 L291 140 L282 139Z',paper,-163,0)
        const outer=part('azimuth',284,81,{r:[0,3,-3,-5,-1,3,0],y:[0,2.1,2.6,3,2.5,1,0]})
        const middle=part('yaw',284,82,{axis:44,sx:[1,1.15,.87,.46,.89,1.11,1]},outer)
        const inner=part('pitch',284,82,{axis:44,sx:[1,.79,.31,.13,.4,.92,1.07,1]},middle)
        const spindle=part('spindle',304,150,{r:[0,6,-7,-10,0,4,0],sy:[1,.97,.97,.98,1]},null)
        paint(spindle,'M300 140 L285.7 130 L291 126 L303.3 137Z',chrome,steel,.51)
        const arch='M221 148 C181 105 309 -22 348 13 L350 19 C321 -11 201 114 229 150Z'
        paint(outer,arch,chrome,steel,.5)
        const rear='M239 120 C223 100 293 27 319 35 Q328 37 328 46 C324 30 289 48 265 68 Q230 100 239 120Z'
        paint(middle,rear,chrome,steel,.43)
        const halo='M255 104 C235 82 287 34 312 60 L310 61 C286 38 239 82 257 103Z'
        paint(inner,halo,foil,steel,.42)
        line(middle,'M239 116 L257 103',steel,2.37)
        line(middle,'M239 116 L257 103','#f3d994',.94)
        paint(middle,oval(239,116,2,3.1),'#657481',steel,.36)
        const jewel=part('prism',284.5,82,{r:[0,12,38,57,30,4,0],sx:[1,1.09,.7,.91,1.09,1],y:[0,-2,1,2,0]},outer)
        skin(jewel,'M284.5 56.5 L307.6 82 L284.5 107.5 L260.3 83.2Z',[276,57,285,106,'#f6b013','#ffea1d','#efa908'],'#eeb205',.33)
        detail(jewel,'M260.3 83.2 L284.5 56.5 L284.5 79.7Z M284.5 79.7 L307.6 82 L284.5 107.5Z','#fff65a')
        detail(jewel,'M260.3 83.2 L284.5 79.7 L307.6 82 L284.5 87Z','#bc6819')
        line(jewel,'M260.3 83.2 L284.5 79.7 L307.6 82 M284.5 56.5 L284.5 107.5','#fffda3',.47)
        const specular=part('facet',284.5,82,{a:[0,.15,.87,.39,.1,.65,0],sx:[1,.46,.98,.83,.54,1]},jewel)
        paint(specular,'M284.5 56.5 L299 80 L284.5 79.7Z M284.5 107.5 L264 83.2 L284.5 85Z','#fffed7')
        paint(inner,'M255 104 C278 128 330 80 311 59 C338 80 277 135 255 104Z',foil,steel,.41)
        paint(middle,'M237 119 C255 143 332 68 326 39 Q338 54 307 91 C279 122 247 141 237 119Z',chrome,steel,.43)
        const yoke=part('trunnion',285,33,{sy:[1,.65,1.56,2.56,1.36,.67,1]},outer)
        paint(yoke,'M284.5 32 L287 31 L290 45.5 L287 45.5Z',chrome,steel,.42)
        paint(outer,'M219 145 C247 179 371 46 347.5 13 C383 47 257 191 219 145Z',chrome,steel,.56)
        paint(outer,oval(222.3,146.8,3.2,2.2),'#89c1d2',steel,.4)
        line(outer,'M214 123 Q214 113 221 101 M299 17 L305 14','#dffff4',.6)
        paint(outer,oval(286,32,2.27),'#7e746c','#efebd2',.5)
    },

    sfhouse({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('铜顶的两根推杆同步收起，合拢一方树荫。吊椅轻轻荡过悬崖，小鸟探头，脚下的引擎依次亮起。','吊椅荡开','屋顶遮阳','小鸟点头',[.18,.48,.78])
        const wood='#7c3e12',sky=[260,4,257,96,'#afdece','#b6e0d0','#bfe5d5']
        const bronze=[296,2,280,50,'#7b3835','#dc8660','#f3af6b','#934323']
        const gold='#ffe8a1'
        patch('M237 24 Q237 3 275 3 Q346 -1 353 72 L351 82 L337 77 Q306 69 277 53 L270 47 Q246 40 237 26Z',sky,-190,0)
        patch('M312 62 L326 65 L340 73 L340 79 L312 72Z','#435418')
        const ang=t=>-24*Math.sin(Math.PI*t)**2
        const lid=part('shell',346.3,83.6,{r:ang})
        skin(lid,'M240 19 C259 -3 350 -12 351 81 Q350 84 347 83 Q321 73 286 58 Q230 32 240 19Z',bronze,'#8a461d',.58)
        detail(lid,'M240 19 Q250 11 282 25 Q325 43 347 81 C298 65 232 33 240 19Z','#723504','#ffc36b',.71)
        for(let i=0;i<9;i++){
            const x=241+i*12,y=22+i*3.49+.42*i*i
            detail(lid,`M${x} ${y} Q${x+6} ${y-8} ${x+14} ${y-4}`,null,'#b6652c',1.19)
        }
        for(const [x,y,u,v] of [[259,15,284,5],[274,18,298,8],[290,27,320,13],[306,37,336,25],[321,48,344,39],[338,65,349,61]]){
            detail(lid,`M${x} ${y} Q${x+10} ${v-3} ${u} ${v}`,null,'#feca85',.76)
        }
        paint(lid,'M294 35 L298 34 L317 68 L307 65Z M324 57 L328 60 L341 79 L333 76Z',[305,49,298,52,'#683205','#925119','#5c2c0b'])
        line(lid,'M240 20 C252 1 327 38 349 82','#ffc881',.75)
        // The bronze sleeves stay bolted to the parapet. Only the inner rods telescope.
        for(const [i,x,y,u,v] of [[0,316.7,76.1,297.1,35.5],[1,338.7,83.4,327.5,59.4]]){
            const direction=t=>{
                const a=ang(t)*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
                const dx=346.3+(u-346.3)*c-(v-83.6)*s-x
                const dy=83.6+(u-346.3)*s+(v-83.6)*c-y
                return [Math.atan2(dx,-dy)*180/Math.PI,Math.hypot(dx,dy)]
            }
            const sleeve=part('ram'+i,x,y,{r:t=>direction(t)[0]})
            const rod=part('sleeve'+i,x,y,{sy:t=>direction(t)[1]/40},sleeve)
            paint(rod,`M${x-1} ${y} L${x-1} ${y-40} L${x+1} ${y-40} L${x+1} ${y}Z`,[x-1,0,x+1,0,'#9c5510','#fffaea','#ad690a'],wood,.35)
            paint(sleeve,`M${x-2} ${y} L${x-2} ${y-20+i*8} L${x+2} ${y-20+i*8} L${x+2} ${y}Z`,[x-2,0,x+2,0,'#a66109','#ffed97','#cb7702'],wood,.5)
            paint(sleeve,oval(x,y,1.87),'#734112',gold,.79)
            paint(lid,oval(u,v,1.5),'#885019',gold,.64)
        }
        paint(null,oval(346.3,83.6,2.96,3.8),wood,gold,.72)
        patch('M202 135 L218 136 L226 174 Q223 193 205 189 Q189 188 200 158Z',[205,132,203,193,'#c7e9d8','#cdebd9'],-61,0)
        const pendulum=t=>20*Math.sin(4*Math.PI*t)*Math.sin(Math.PI*t*.69+.5)
        for(const x of [203.7,216.7]){
            const rope=part(x<210?'port':'starboard',x,135.7,{r:pendulum})
            line(rope,`M${x-3} 168 L${x} 136 L${x+4} 168`,wood,.56)
            line(rope,`M${x-2.83} 168 L${x+.17} 136`,gold,.24)
        }
        const egg=part('swing',210.2,166,{x:t=>-30.3*Math.sin(pendulum(t)*Math.PI/180),y:t=>30.3*(Math.cos(pendulum(t)*Math.PI/180)-1),r:t=>.17*pendulum(t)})
        skin(egg,'M197 178 Q197 163 210 161.6 Q224 162 224 176 Q224 188 210 188 Q197 188 197 178Z',[202,161,219,184,'#edbe74','#995414','#de9a43'],wood,.56)
        detail(egg,oval(208.8,174.6,10.4,11.5),'#8a450c','#ffe0a4',1.31)
        detail(egg,'M202 167 L216 167 M200 171 L218 171 M200 175 L218 175 M203 166 L203 181 M206 165 L206 181 M209 165 L209 181 M212 164 L212 181 M215 166 L215 181',null,'#ffdc8b',.54)
        detail(egg,oval(212.4,177,5.2,4.1),'#a1a264')
        detail(egg,oval(208.6,182,8.4,1.67)+oval(204.9,178,2.38,3.54),'#fff5db')
        const bird=part('finch',205.6,176,{r:[0,-14,25,-8,0,5,24,-8,0] },egg)
        paint(bird,oval(206.2,174,2.14,2.28),'#fffbee')
        paint(bird,'M208 173.6 L209.4 174.2 L208 174.7Z','#c75318')
        paint(bird,oval(207,173.6,.45),'#271d10')
        for(const [i,x,y,r] of [[0,274,192,6],[1,303,200,11],[2,339,188,5]]){
            const engine=part('coil'+i,x,y,{sy:[.96,1.75,1.12,1.6,.96],a:[0,.64,.14,.8,0],delay:i*.065})
            paint(engine,oval(x,y,r,r*.23),'#fffbc1')
            paint(engine,oval(x,y,r*1.2,r*.34),'#6affb13a')
        }
    },

    sfmemory({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('她把盖着火漆的信轻轻推入邮筒。铜羽一振，珍珠信舱沿着玻璃弯管飞往远方。','寄信','振羽','珍珠升空',[.22,.42,.64])
        const navy=[255,78,260,145,'#202c46','#202d48','#243049']
        const amber=[260,120,265,138,'#e9962a','#af611d','#6c310e','#dd8b21']
        const honey=[310,36,317,57,'#fff7bc','#c96b1c','#ecab56','#7d3909']
        const edge='#6f3216',cream='#ffe2ae'
        patch('M246 141 L247 128 L258 113 L267 95 L277 93 L281.4 96 L281.4 147 L249 147Z',navy,-90,0)
        patch('M282 91 L305 88 L305 101 L282 107Z',[282,91,305,97,'#102821','#2a4437','#385242'])
        paint(null,'M282.6 91.4 Q291 85.4 308.6 85 L308.6 100 L282.6 102Z',honey,edge,.43)
        paint(null,'M284.4 92.1 Q292 88 306.7 87 L306.7 98 L284.4 100Z',[286,94,306,96,'#3b170c','#752904','#ffac28'],cream,.62)
        const elbow=part('coat',240,116,{r:[[0,0],[.23,-14],[.33,-14],[.55,6],[.65,3],[.81,-7],[1,0]]})
        const hand=part('reach',251,136,{r:[[0,0],[.23,15],[.33,14],[.55,-27],[.65,-18],[.81,4],[1,0]]},elbow)
        skin(elbow,'M246 121 Q254 127 259 130 L256 143 Q253 146 243 141Z',amber,edge,.36)
        skin(hand,'M248.3 140 L252 124 L260.5 114.9 L271 130.6 L266 135 Q254 148 248.3 142Z',amber,edge,.51)
        detail(hand,'M259 121 L266 132 M255 126 L254 137 M253 139 L260 135',null,'#ffcc78',.79)
        skin(hand,'M261.2 115.8 Q264 110 268.7 99.4 Q272.8 96 277.2 97.8 L279 104 L274 105 Q270 109 266 121Z',[265,108,273,111,'#f0a669','#ffcf9b','#a2512d'],edge,.38)
        detail(hand,'M262 115 L266 121 M271 103 L274 100.2',null,cream,.69)
        detail(hand,'M276 100.7 Q280 102 278 104.5 L274 105.4 M275 101.7 L278 103 M274.6 102.8 L277 104.6',null,'#a3552e',.35)
        detail(hand,'M269 101 L273 100.5 M274 104.1 L277.3 103.2',null,'#ffc599',.66)
        const letter=part('envelope',276,100.5,{sx:[[0,1],[.197,1],[.31,.09],[.33,.01],[.74,.01],[.89,1],[1,1]],x:[[0,0],[.22,0],[.32,12],[.38,12],[.68,10],[.77,6.4],[.91,0],[1,0]],y:[0,0,-3,-5,-5,-5,-2,0,0],a:[[0,1],[.28,1],[.315,0],[.74,0],[.82,1],[1,1]]},hand)
        skin(letter,'M276 98.3 L297.7 90.3 L303 96.4 L279.7 106.3Z',cream,edge,.44)
        detail(letter,'M276 98.3 L289 98 L297.7 90.3',null,edge,.44)
        detail(letter,oval(289,98,2.46,1.75),'#a52918',edge,.33)
        const finger=part('thumb',271,101,{r:[0,0,0,-11,-27,-14,-4,3,0]},hand)
        skin(finger,'M269 100 Q273 96 278.4 97.8 Q279.2 100 273 101Z','#ffcc91',edge,.33)
        detail(finger,oval(277,98.3,1,.46),'#ffede0')
        paint(null,'M281 100.7 L307 97.9 L307 100.3 L282 103.4Z',honey)
        patch(oval(317.6,23.7,5.48),[315,18,320,29,'#676167','#42465a','#555566','#827260'])
        line(null,'M311 24.3 L322.5 18.7','#62f3d6b4',.53)
        const capsule=part('letterpod',317.6,23.7,{
            x:[[0,0],[.32,0],[.46,11],[.55,24],[.605,28],[.61,-19.5],[.71,-19.1],[.85,-12],[1,0]],
            y:[[0,0],[.32,0],[.46,-6],[.55,-16],[.605,-30],[.61,32],[.71,21],[.85,8],[1,0]],
            a:[[0,1],[.58,1],[.602,0],[.61,0],[.671,1],[1,1]],
            r:[0,0,0,0,-6,-31,-58,-64,-18,0]
        })
        skin(capsule,oval(317.6,23.7,5),[315,19,319,29,'#fffbe8','#fcc483','#8e5327'],'#ffd486',.37)
        detail(capsule,'M313 25.7 L322 21.6',null,edge,.78)
        detail(capsule,oval(316.4,21.2,1.45),'#fffbed')
        patch('M306 57 L323 41 L354.7 23 L354 66 L331 65Z','#1d2a43',-194,0)
        for(const [i,path] of [
            [0,'M304 61 Q317 49 340 53 Q337 66 304 61Z'],
            [1,'M303 62 Q315 49 346 45 Q344 56 303 62Z'],
            [2,'M302 63 Q310 49 350 36 Q349 48 302 63Z'],
            [3,'M302 64 Q303 49 321 42 Q345 33 354 24 Q355 38 325 45 Q325 60 302 64Z']
        ]){
            const feather=part('brass'+i,302,63,{r:[0,0,0,6-i*3,13-i*8,-2+i*2,7-i*4,-2,0,0],delay:.019*i})
            skin(feather,path,honey,'#f9b861',.47)
            if(i===3)detail(feather,'M306 62 Q310 50 323 45 M310 61 Q321 58 324 47',null,edge,.76)
        }
    },
}

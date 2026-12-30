// 巷陌。用建筑自身的横梁、绞盘、转轴和滑轮约束每一件活动构件。
// 由抓握点反推两节关节的角度。姿态只在编写动作表时求解，运行时直接读取关键帧。
function hold(part,id,[x,y,u,v,p,q],target,sign=1,parent){
    const a=Math.hypot(u-x,v-y),b=Math.hypot(p-u,q-v),rad=Math.PI/180
    const base=Math.atan2(q-y,p-x)
    const pose=t=>{
        const [dx,dy]=target(t)
        const h=p+dx-x,k=q+dy-y,d=Math.hypot(h,k)
        const bend=(a*a+d*d-b*b)/(2*a*d)
        if(Math.abs(bend)>1.0001)throw Error(id+' grip at '+t+' is beyond reach')
        const direction=base+Math.atan2(k*Math.cos(base)-h*Math.sin(base),h*Math.cos(base)+k*Math.sin(base))
        const high=direction-sign*Math.acos(Math.min(1,Math.max(-1,bend)))
        const low=sign*Math.acos(Math.min(1,Math.max(-1,(d*d-a*a-b*b)/(2*a*b))))
        return [high/rad,low/rad]
    }
    const still=pose(0)
    const upper=part(id+'upper',x,y,{r:t=>pose(t)[0]-still[0]},parent)
    const lower=part(id+'lower',u,v,{r:t=>pose(t)[1]-still[1]},upper)
    const hand=part(id+'grip',p,q,{r:t=>(target(t)[2]??0)-pose(t)[0]-pose(t)[1]+still[0]+still[1]},lower)
    return [upper,lower,hand]
}

export default {
    vtvespers({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两位铜卫错开半拍，肩肘蓄力，腕上铜锤轮流敲响晚钟。钟舌追着钟口的弧线摆到另一侧。','左卫敲钟','右卫接力','钟舌回荡',[.239,.569,.681])
        const sky=[287,131,287,186,'#faa082','#faa87c','#fca478']
        const brass=[265,147,325,147,'#70320d','#ab4a12','#ffdd62','#da7221','#883712','#632510']
        const trim='#672d14',gold='#ffd375',jade='#294135'
        patch('M270 130 L321 130 L321 148 L325 161 L325 174 L316 178 L316 189 L275 189 L275 178 L265.5 174 L265.5 167 L270 149Z',sky,-168,0)
        const reflect=(s,i)=>!i?s:s.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(_,x,y)=>(590.2-x)+' '+y)
        for(const i of [0,1]){
            patch(reflect('M248 138 L252 132 L264 131 L270 151 L267 158 L256 156 L254 149 L255 144Z',i),sky,-153,0)
        }
        const bell=part('bell',295,125,{r:[[0,0],[.225,0],[.327,-8.2],[.47,4],[.568,0],[.673,7.6],[.779,-4.8],[.9,2.1],[1,0]]})
        const clapper=part('clapper',295,151,{r:[0,0,0,7,18,-13,-7,6,-16,-11,18,-8,2,0],delay:.049},bell)
        const shell='M266 170 Q266 167 271 161 C284 147 267 131 295 128 C321 131 306 147 319 161 Q324 167 324 170 C324 179 266 179 266 170Z'
        skin(bell,shell,brass,trim,.61)
        detail(bell,'M278 138 Q295 133 312 138 M278 140 Q295 135 312 140 M274 157 Q295 153 316 157 M271 161 Q295 157 319 161 M269 165 Q295 160 321 165',null,trim,.68)
        detail(bell,'M276 156 Q281 149 281 144 L285 149 L287 143 L291 149 L295 141 L300 149 L304 143 L307 149 L310 144 L314 156 M271 162 Q294 157 319 162 M279 137 Q295 132 311 137',null,gold,.58)
        paint(bell,oval(295,170,28.76,6.1),[295,164,295,176,'#541e0d','#81300a','#d36a0f'],trim,.7)
        line(bell,'M266 170 C267 162 322 162 324 170',gold,.46)
        line(bell,'M269 171 Q296 165 321 171','#768d4314',.88)
        line(clapper,'M295 165 L295 178',trim,3.61)
        line(clapper,'M294.3 165 L294.3 178','#c86a16',.61)
        skin(clapper,oval(295.2,178.3,5.75,5.42),[291,174,299,181,'#803212','#ffba3a','#7c2d09','#3d1a0d'],trim,.43)
        paint(clapper,oval(293,177,1.14,.77),gold)
        skin(null,'M286 125 L302 124 L304 130 L286 130Z',[295,125,295,130,'#612911','#c9913f','#63240f'])
        for(const x of [263.2,327.2]) {
            paint(null,`M${x-1.8} 184 L${x-1.4} 172 L${x} 168 L${x+1.4} 172 L${x+1.8} 184Z`,[x-1.6,180,x+1.6,180,trim,'#db9958',trim])
            paint(null,oval(x,166.5,1.6,1.74),[x-1.5,165,x+1.4,168,gold,'#a75213',trim],trim,.36)
        }
        for(const i of [0,1]){
            const x=n=>i?590.2-n:n,s=p=>reflect(p,i),k=i?-1:1
            const at=i?.569:.239
            const hit=(a,b,c)=>[[0,0],[at-.213,-k*a*.32],[at-.118,-k*a],[at-.024,k*b*.78],[at,k*b],[at+.073,k*c],[at+.191,-k*a*.3],[at+.302,0],[1,0]]
            const arm=part('upper'+i,x(251.6),154,{r:hit(13,4,11)})
            const elbow=part('elbow'+i,x(260.4),153.6,{r:hit(7,9,6)},arm)
            const wrist=part('wrist'+i,x(263),146.5,{r:hit(4,68,28)},elbow)
            const copper=[x(256),146,x(262),155,'#a59f54','#4a5f4b','#344b40','#796132']
            skin(arm,s('M251 151.5 L260.6 151 L261 155.7 L251 156Z'),copper,trim,.39)
            skin(elbow,s('M258.5 152.5 L262 145 L266 147 L262 155Z'),copper,jade,.45)
            line(wrist,s('M255.5 136 L268 152'),trim,1.57)
            line(wrist,s('M256.1 136 L268.4 151'),gold,.34)
            skin(wrist,s('M249.5 137.4 L258.1 131.6 L261.4 136 L253 141.7Z'),[x(253),134,x(257),140,'#a97336','#d7a35e','#55250a'],trim,.45)
            detail(wrist,s('M251 136.2 L254.4 140.6 M257 132.4 L260 136.7'),null,gold,.62)
            skin(wrist,oval(x(263.3),146.5,2.3),copper,trim,.42)
            detail(wrist,s('M262 145 L265 147 M261 146.7 L264 148'),null,gold,.45)
            paint(arm,oval(x(251.6),154,2.37),copper,'#bd7a32',.62)
            paint(elbow,oval(x(260.2),153.6,1.57),jade,'#aa7030',.61)
        }
    },

    vtshearstreet({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('剪尖分合三次，最后一下利落收住。橱窗边的三色灯柱跟着节拍旋动，金属刃口滑过一线阳光。','开剪','合刃','转灯',[.081,.417,.714])
        const mint=[188,9,229,124,'#a5d9cd','#a1dbd0','#a0d9ce']
        const dark='#41200d',glint='#fff5c2',rim='#ce943b'
        const brass=[181,13,261,105,'#f4dc99','#ffdfa0','#ad7a2a','#7c440a','#f9cb6c','#844507']
        const blade=[181,60,234,78,'#b28232','#e5b454','#fff0ba','#c79035','#733707']
        patch('M158 6 L170 6 L250 62 L262 67 L273 58 L296 58 L298 92 L276 94 L256 77 L255 87 L276 87 L289 99 L287 122 L265 124 L249 113 L250 93 L241 80 L231 75 L199 64 L151 39 L154 37 L202 48Z',mint,-144,0)
        patch('M297 62 L301 65 L305 72 L305 84 L298 92 L297 89Z','#15253b')
        line(null,'M298 63 L298 92','#d4b066',.45)
        line(null,'M229.4 34.8 L235.3 66.3',dark,1.51)
        line(null,'M229.1 34.8 L234.9 66.3',rim,.78)
        const beats=[0,-.12,1,.31,0,1,.54,.11,-.09,1,.78,.05,0]
        const back=part('thumb',235.3,66.3,{r:beats.map(d=>d*-15.2)})
        const front=part('fingers',235.3,66.3,{r:beats.map(d=>d*5.9)})
        const shortArm=part('ring',235.3,66.3,{r:beats.map(d=>d*1.9)})
        const longArm=part('grip',235.3,66.3,{r:beats.map(d=>d*-5.8)})
        const long='M229 60 L239 61 L246.5 75.5 Q253 93 263 89.5 C284 84 297 120 272 122.1 C259 123 251 112 252.7 99 C253 88 240 77 231 72Z'
        const short='M228 63 L240 61 C258 71 266 76 272 66 C282 51 305 64 303.5 77 C302 96 279 95 271 80 C267 74 259 76 247 74.5 L247 76 L228 70Z'
        skin(longArm,long,brass,dark,.68)
        skin(back,'M166.2 10 Q207 34 238.9 61 L245 73 L233 72Z',brass,dark,.47)
        detail(back,'M167 11 L231 66 L208 36Z',glint)
        paint(longArm,oval(268.8,105.5,12.71,12.48),'#9fd8ce',dark,1.15)
        line(longArm,oval(268.8,105.5,15.66,15.54),rim,.57)
        detail(longArm,'M253.4 101 Q257 85 273 91 M267 118 Q283 119 281 105',null,glint,.83)
        skin(shortArm,short,blade,dark,.51)
        skin(front,'M153.7 39 Q184 45 229 58 L240.8 61 L247 76 Q198 63 153.7 39Z',blade,dark,.49)
        detail(front,'M155 39 L225 68 L228 58 L202 53Z','#f6d792')
        detail(front,'M156 39 L225 57 L240 62 L247 75 M224 68 L229 58',null,glint,.88)
        paint(shortArm,oval(286.9,75.5,12.32,12.22),'#a0dacf',dark,1.13)
        line(shortArm,oval(286.9,75.5,15.6,15.4),rim,.56)
        detail(shortArm,'M263 72 Q271 73 275 66 Q287 54 299 68 M276 82 Q286 93 297 82',null,glint,.8)
        const screw=part('screw',235.3,66.3,{r:beats.map(d=>d*37)})
        paint(screw,oval(235.3,66.3,4.21),[234,62,237,70,'#ffed8c','#bf811a','#733700','#e6b64b'],dark,.53)
        line(screw,'M231.9 65.5 L238.7 67.2',dark,.93)
        const gleam=part('shine',181,47,{x:[0,16,26,1,22,30,5,33,15,0],y:[0,4,7,1,6,9,1,10,4,0],a:[0,.92,0,0,.7,0,.14,1,0,0]},front)
        paint(gleam,'M174 47 L180 46 L182 40 L182 46 L188 49 L182 48 L180 55 L180 48Z',glint)
        const drum=part('helix',260,167,{y:[0,-6.5,6.3,-5.7,6.2,-6.4,4,0]})
        paint(null,'M251 142 L269 142 L269 191 L251 191Z','#f2dbac')
        for(const [k,y] of [153,172.5,192].entries()){
            const path=`M251.2 ${y} C253 ${y-7} 266 ${y-10} 269 ${y-14} L269 ${y-4} C266 ${y+1} 253 ${y+4} 251.2 ${y+10}Z`
            paint(drum,path,k===1?'#0e427a':'#bf2912')
        }
        paint(null,'M251 142 L269 142 L269 191 L251 191Z',[251,169,269,169,'#77251804','#45ffe5af','#11ffffff','#21ffe688','#5a0c1015'])
        line(null,'M255.2 142 L255.2 190','#91fff8cb',1.33)
        for(const [k,y] of [144,190].entries()){
            const cap=k?'M247.7 190 Q260 188 272.1 190 L272 196 Q260 211 248 196Z':'M247.7 144 Q260 142 272.2 144 L272 138 Q260 125 248 138Z'
            skin(null,cap,[248,y,272,y,dark,rim,glint,rim,dark,'#90521b'],dark,.52)
            const z=k?195:139
            detail(null,`M248 ${z} Q261 ${z-3} 272 ${z} M248 ${z+2} Q261 ${z-1} 272 ${z+2}`,null,dark,.59)
        }
    },

    vtlaunder({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('拧开黄把手，水滴跳进蓝瓷壶。两台洗衣机错时起转，条纹毛巾翻折落下，泡沫在舷窗底下追起小浪。','接水','滚筒加速','毛巾翻面',[.183,.459,.768])
        const navy='#1a2233',cream='#fff4ce',white='#fffcf3',carmine='#c73623',ocean='#09507d'
        patch('M242 122 L242 116 L254 109 L259 109 L259 115 L247 122Z',[244,114,255,121,'#ebb579','#efba84','#edb879'])
        line(null,'M247 115 L258 115','#ffd496',.41)
        const handle=part('faucet',245.4,120.1,{r:[0,-14,-93,-94,-32,8,0,0,0]})
        skin(handle,'M243 121 Q241 117 246 116 L255 110 Q260 111 257 115 L248 120 L247 125 L243 125Z',[245,114,250,119,'#ffc345','#ffe328','#ec8e0d','#c06305'],'#b96214',.41)
        detail(handle,'M244 118 L254 111 M252 113 L256 112',null,white,.83)
        paint(null,oval(245.5,120.3,2.45),[244,118,248,122,'#fff37b','#fcac09','#e78300'])
        for(const [i,t] of [.107,.18,.26,.333].entries()){
            const drop=part('drip'+i,246,140,{a:[[0,0],[t,0],[t+.03,.94],[t+.1,.86],[t+.118,0],[1,0]],y:[[0,0],[t,0],[t+.061,3.9],[t+.111,12],[.73,12],[1,0]],sy:[1,.85,1.09,1]})
            paint(drop,'M246 138.8 Q249.3 143.3 246 143 Q243.7 142 246 138.8Z',[245,140,247,143,'#f3fffc','#72d4ef','#016e98'],'#f3f9ff',.32)
        }
        for(const [i,y] of [75.4,164.5].entries()){
            const x=299.4
            const path=s=>s.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(_,a,b)=>a+' '+(+b+y-75))
            const knob=part('dial'+i,327.6,y-37.9,{r:i?[0,-16,22,129,180,230,242,326,360]:[0,74,96,108,180,274,311,360]})
            const drum=part('drum'+i,x,y,{r:i?[0,5,-15,-87,-227,-402,-566,-704,-720]:[0,21,131,327,574,747,879,1023,1080]})
            const cotton=part('cloth'+i,x,y,{r:[0,12,-13,-25,7,13,-14,0],y:[0,-1,2,-.5,2,1,0],delay:i*.061},drum)
            const foam=part('foam'+i,x,y,{r:[0,8,-8,-18,-7,9,7,-3,0],delay:i*.095})
            const dial=oval(327.6,y-37.9,4.84)
            skin(knob,dial,[323,y-40,330,y-33,'#ededde','#6d5643','#dfc199','#372618'],navy,.51)
            line(knob,`M327.6 ${y-42} L327.6 ${y-39}`,cream,1.06)
            const stripes=[navy,ocean,carmine,cream]
            skin(drum,oval(x,y,24.73),[280,y-12,321,y+17,...stripes],navy,.41)
            detail(drum,path('M276 67 Q291 38 313 59 Q324 72 323 80 Q289 70 287 95 Q278 86 276 67Z'),[277,y-23,311,y,ocean,cream,navy,carmine])
            const folds=path(i?'M278 71 Q294 73 305 64 Q316 57 321 72 C314 80 296 95 288 93 Q280 87 278 71Z':'M278 76 Q295 69 302 66 Q311 64 313 76 Q310 85 288 92 Q279 89 278 76Z')
            skin(cotton,folds,[298,y-8,304,y+10,cream,'#edae95','#bb4b28',cream,ocean])
            detail(cotton,path('M279 77 Q302 73 307 67 Q314 69 305 74 Q298 79 281 82Z'),carmine)
            detail(cotton,path('M281 84 Q308 78 310 71 Q317 77 288 91Z'),cream)
            detail(cotton,path('M286 89 Q313 78 311 73 Q320 76 289 92Z'),ocean)
            detail(cotton,path('M281 77 Q292 72 300 72 M299 81 Q311 77 311 73'),null,white,.64)
            const lather=path('M279 89 Q288 92 291 92 Q293 90 297 92 Q305 96 309 91 Q313 87 319 87 C316 102 288 107 279 89Z')
            skin(foam,lather,[290,y+15,294,y+25,'#e1dde7','#fff0e8','#e2c6ae'])
            for(const [j,[u,v,r]] of [[285,91,2],[292,93,2.79],[303,95,3.13],[310,91,2.77],[315,89,3.71]].entries()){
                paint(foam,oval(u,v+y-75,r),'#9dfdf2e6','#cff5ffff',.27)
            }
            for(const [j,[u,v,r]] of [[287,85,3.33],[295,88,2.12],[308,89,3.18],[315,84,1.91]].entries()){
                const bubble=part('bubble'+i+j,u,v+y-75,{y:[0,-4,-12-j,-19,-28,-27,0],x:[0,-2,3,1,-4,0],a:[0,.72,.95,.86,.45,0,0],delay:j*.139+i*.045})
                paint(bubble,oval(u,v+y-75,r),'#268bddee','#afecffff',.33)
                paint(bubble,oval(u-r*.36,v+y-75-r*.46,r*.23),white)
            }
            line(null,path('M282 61 Q297 45 314 58'),'#8efaecdc',.93)
            paint(null,path('M306 52 Q317 54 322 68 L314 65 Q311 59 302 59Z'),'#45fff5d7')
        }
    },

    vtluckystrike({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('桃红球沿着霓虹轨道滚上坡，三只球瓶接连飞起，落回底座时灯泡从左往右亮了一遍。','碰第一瓶','三瓶腾空','归位亮灯',[.262,.523,.819])
        const night=[190,29,195,118,'#00105a','#06125d','#0b155d','#0c185f']
        const pale='#fff4cf',red='#e30042',navy='#190624'
        patch('M163 100 Q162 69 186 66 L227 66 L229 103 L307 87 L320 102 L169 119Z',night)
        patch('M231 104 L235 38 L318 21 L322 86 L319 89 L319 103 L232 111Z',night)
        const distances=[[0,0],[.094,-2.3],[.168,3.27],[.257,25.8],[.44,80],[.524,84],[.65,64],[.814,18],[.917,1.4],[1,0]]
        const move=part('roll',192.6,96,{x:distances,y:distances.map(([t,x])=>[t,-x*.104])})
        const spin=part('spin',192.6,96,{r:distances.map(([t,x])=>[t,x*2.565])},move)
        const pink=[184,75,192,116,'#ff3896','#c10054','#88002e','#f62049']
        for(const r of [27.6,25.9,24])paint(move,oval(192.6,96,r),'#13ff3978')
        paint(move,oval(192.6,96,22.6),pink,'#ff5e80',.96)
        skin(spin,oval(192.6,96,18.75),pink)
        detail(spin,oval(196.4,79.8,2.84,1.91)+oval(205.5,82.6,2.71,2.42)+oval(201.8,89,2.96,2.68),navy,'#ff5078',.41)
        paint(move,'M172 93 Q176 77 188 75 Q176 79 172 98Z','#fffce3')
        line(move,'M205 113 Q214 108 214 95','#fff1c5',.66)
        const pins=[
            [252.8,76,0,-26,-35,-66],
            [279,72.8,.056,-5,-32,-12],
            [305.9,69.7,.104,16,-23,67]
        ]
        for(const [i,[x,y,offset,u,v,turn]] of pins.entries()){
            const s=path=>path.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(_,a,b)=>(x-252.8+Number(a))+' '+(y-76+Number(b)))
            const fly=part('flying'+i,x,y,{
                x:[[0,0],[.248,0],[.327,7],[.498,u],[.639,u*.82],[.799,0],[.873,-1],[1,0]],
                y:[[0,0],[.248,0],[.328,-12],[.495,v],[.64,v*.53],[.779,0],[.852,-4],[.927,0],[1,0]],delay:offset
            })
            const pin=part('pin'+i,x,y,{
                r:[[0,0],[.25,0],[.33,21],[.531,turn],[.695,turn*.63],[.77,-9],[.841,4],[.9,-3],[1,0]],delay:offset
            },fly)
            const body=s('M245.3 52 C242 38 260 39 258 51 Q255 64 261.6 76 Q269 89 261 108 Q253 110 245 109 C232 79 252 78 245.3 52Z')
            line(pin,body,'#1affc86d',6.44)
            line(pin,body,'#33ff867a',3.23)
            skin(pin,body,[x-12,y,x+12,y,'#ffa67a','#ffe6aa','#f4bf93','#ffd794','#ff985e'],pale,.68)
            detail(pin,s('M246.7 59 Q251 57 256.6 58 L257.1 61 Q251 60 247.1 62Z M247.2 65 Q252 62 257.6 64 L258.1 68 Q253 66 246.7 68Z'),red)
            detail(pin,s('M247 71 Q240 88 245 99 M247 46 L246.7 50 M258 83 Q262 89 259 99'),null,pale,.92)
        }
        const track='M165.2 124 Q166 117 185 116 L323 101 Q340 100 334 96 L320 92 Q352 93 351 98 Q350 109 198 133 L202 138 Q167 134 165.2 124Z'
        skin(null,track,[222,110,226,127,'#8a0c3c','#fd2273','#9e1a64','#125b91','#ae4a17'],'#feaa71',.74)
        detail(null,'M184 133 Q166 125 210 121 L334 105 Q353 101 346 97 L329 94',null,'#ff7386',1.76)
        detail(null,'M187 132 Q180 129 215 123 L336 105',null,'#8bffff',1.43)
        const lit=part('score',259,116,{a:[0,0,0,.11,.69,1,.22,.93,0]})
        const bulbs=r=>Array.from({length:20},(_,j)=>oval(198.2+j*7.1,133.3-j*1.42,r)).join(' ')
        paint(lit,bulbs(2.21),'#39ff9923')
        paint(lit,bulbs(1.07),pale)
        const chase=part('chase',200,133,{x:[0,0,0,0,0,0,18,93,132,0],y:[0,0,0,0,0,0,-3.6,-18.6,-27,0],a:[0,0,0,0,0,.27,1,1,0,0]})
        paint(chase,'M190 134 L199 132 L200 128 L201 132 L209 131 L201 134 L200 139 L199 134Z',pale)
    },

    vtchimney({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('扫烟人低头看向烟囱，两手交替送杆。刷毛挤进陶管又突然弹开，几颗煤灰打着转飘下屋檐。','送杆','提起长刷','再刷一下',[.278,.478,.747])
        const sky=[246,4,246,136,'#f6eee2','#fbf1df','#fef1de']
        const ash='#332b28',red='#9d3524',linen='#ffefd4',ochre='#a35c32'
        patch('M263 3 L274 2 L274 37 L284 45 L298 51 L290 90 L282 90 L269 75 L266 104 L281 114 L279 133 L242 134 L241 111 L259 105 L260 67Z',sky,-167,0)
        patch('M289 42 L287 15 L308 4 L329 5 L333 40 L315 48 L305 43Z',sky,-152,0)
        patch('M313 43 L335 52 L334 69 L318 66Z',sky,-142,0)
        const pump=t=>Math.sin(Math.PI*2*t)**2*(.91+.09*Math.sin(2*Math.PI*t))
        const pole=part('rod',262,117,{x:t=>-4.4*pump(t),y:t=>31.3*pump(t)})
        const brush=part('bristle',262,117,{sx:t=>1-.38*pump(t)**2,sy:t=>1+.13*pump(t),r:[0,7,-4,3,0,-7,3,0]},pole)
        const reach=[24.5,12.3]
        const cloth=[288,55,300,68,'#fdf2da','#d7baa0','#9f856c','#644739']
        const build=(i,points)=>{
            const slide=reach[i]
            return hold(part,'arm'+i,points,t=>[(-4.4+(31.3-slide)*.054)*pump(t),slide*pump(t)])
        }
        const [back,fore,grip]=build(0,[298.5,54.2,277.5,54.6,267.6,32.2])
        const [front,near,hand]=build(1,[307.3,57.6,285.5,77.5,266.1,69])
        const handColor=(x,y)=>[x,y-4,x+3,y+4,'#f7d2a2','#e29b65','#b57448']
        skin(back,'M274 51 Q282 43 286 52 L298 49 L300 62 L285 66 L275 62Z',cloth,ash,.55)
        skin(fore,'M265 35 L271 31 Q276 45 281 49 L278 59 Q271 55 265 35Z',handColor(273,45),ash,.44)
        line(back,'M277 60 Q282 56 281 49 M280 62 Q285 57 284 52',ash,.44)
        line(pole,'M269.1 5 L261.8 118',ash,2.16)
        line(pole,'M268.6 6 L261.4 115','#927767',.55)
        skin(pole,'M260 115 L261 104 L264 104 L263 117Z','#604536',ash,.47)
        const tuft=Array.from({length:54},(_,i)=>{
            const a=i*Math.PI/27,r=15+2.3*Math.cos(i*5)
            return `M262 117 L${262+r*Math.cos(a)} ${120+.56*r*Math.sin(a)}`
        }).join(' ')
        line(brush,tuft,ash,.53)
        skin(brush,oval(261.9,120.9,11.7,5.94),'#443526')
        line(brush,'M262 117 L256 129 M262 117 L270 126 M262 117 L261 130 M262 117 L247 119 M262 117 L273 118',ash,.75)
        const fingers=(group,x,y)=>{
            skin(group,oval(x,y,4.33,5.58),handColor(x,y),ash,.48)
            detail(group,`M${x-4} ${y-2} L${x+2} ${y-1} M${x-4} ${y} L${x+2} ${y+1} M${x-3} ${y+2} L${x+1} ${y+3}`,null,ochre,.53)
        }
        fingers(grip,267.6,32.2)
        paint(null,'M286 64 L304 47 Q324 49 314 77 L309 83 L296 87 L289 93 L284 93 L285 81Z',[290,56,314,80,'#504642','#322f31','#473731'],ash,.52)
        line(null,'M289 73 L310 79 L311 77 M290 78 L305 80 M284 91 L291 88 L297 86','#6f5142',1.2)
        const nod=part('nod',306,45,{r:t=>-25*pump(t)})
        const hat='M299 45 L298 40 Q288 40 293 35 L292 28 L298 24 L294 20 L296 17 L302 18 L310 6 Q323 8 330 23 L321 29 Q326 42 314 42 L311 46Z'
        skin(nod,hat,[302,12,310,44,'#544736','#2c292a','#d99c6c','#e0a16f','#865438'],ash,.51)
        detail(nod,'M294 19 Q315 20 322 38 L316 40 L314 30 L308 35 L305 25Z',ash)
        detail(nod,'M304 15 Q316 18 323 29 L321 31 Q313 21 302 17Z','#b28b61')
        detail(nod,'M294 30 L301 29 M294 34 Q299 36 302 32 M307 30 Q313 30 309 34',null,ash,.66)
        const scarf=part('silk',313,46,{r:[0,9,-12,-22,4,13,-10,-16,0],delay:.04})
        skin(scarf,'M311 45 Q322 44 330 56 L320 53 L325 64 Q317 59 311 45Z',red,'#652422',.47)
        skin(null,'M294 51 Q300 41 315 43 L318 46 L295 53Z',red,ash,.43)
        skin(front,'M296 52 Q311 44 314 59 Q313 67 297 79 L294 84 L283 76 L285 69Z',cloth,ash,.49)
        detail(front,'M289 69 Q295 57 307 54 M291 70 Q302 67 304 63 M286 71 Q295 73 294 82',null,linen,.86)
        skin(near,'M263 72 L266 65 Q276 73 287 71 Q292 74 291 80 Q287 87 263 72Z',handColor(279,73),ash,.48)
        fingers(hand,266.1,69)
        skin(front,'M284 71 Q285 66 293 70 L299 78 L294 84 Q291 75 284 71Z',cloth,ash,.41)
        skin(null,'M238 142.5 Q255 146 275 142.5 L275 162.5 L238 162.5Z',[238,151,274,151,'#a85e2f','#ffa64a','#8d472e'],ash,.47)
        line(null,'M238 144 Q255 149 275 144 M239 161 Q258 163 274 161','#b66d37',.91)
        detail(null,'M238 143 Q256 148 275 143 M238 161 L274 161',null,'#ffa153',1.06)
        for(const i of [0,1]){
            const soot=part('soot'+i,253,141,{x:[0,-12,-31,-39,0],y:[0,-6,-24,-12,0],a:[0,0,.71,0,0],delay:.1+i*.36})
            paint(soot,Array.from({length:15},(_,j)=>oval(253+7*Math.cos(j),142+8*Math.sin(j*5),.28+j*.021)).join(' '),ash)
        }
    },

    vtbeckon({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('白瓷猫仰起手腕，爪尖朝客人弯了两下。笑眼睁开一瞬，颈边小铃带着檐下红穗一起荡开。','抬爪','弯腕招福','金铃轻荡',[.191,.363,.731])
        const apricot=[181,32,222,119,'#fec885','#ffca86','#ffd793']
        const china=[209,62,232,92,'#fff3d8','#ffead1','#f5be84','#b95c26']
        const dark='#612710',red='#ce240c',white='#fff8df'
        const gold=[271,101,284,116,'#ffc319','#fffacc','#ffaf00','#be5502','#ec9403']
        patch('M201 60 L206 28 L233 28 L240 35 L239 53 Q224 77 239 94 L225 122 L202 109Z',apricot,-169,0)
        const cheek='M238 91 Q224 75 240 51 L241 60 L239 78 L241 91 L237 92Z'
        skin(null,cheek,[233,65,241,91,'#fee2bf','#fedebb','#f3bc85','#e79c62'])
        line(null,'M238 91 Q224 75 240 51','#974c26',.38)
        paint(null,'M224 119 C224 106 231 97 239 94 L243 104 L226 122Z','#ffe6c8',dark,.39)
        const arm=part('shoulder',232,107,{r:[0,-7,-19,-11,-4,-13,-21,-12,-4,0]})
        const wrist=part('wrist',221,61,{r:[0,-8,-17,9,17,-6,-16,11,9,0],sy:[1,1,.97,.58,.68,1,.95,.55,.85,1],delay:.039},arm)
        const elbow='M209 60 Q195 101 224 118 Q238 109 238 93 Q230 72 233 62Z'
        skin(arm,elbow,china,dark,.64)
        detail(arm,'M206 78 Q218 85 209 99 Q204 87 206 78Z',[206,77,212,93,'#fef1a7','#ffa303','#b25006'])
        detail(arm,'M214 63 Q210 74 211 78 M216 63 L214 71',null,white,1.37)
        skin(arm,'M209 58 Q222 56 233 59 Q235 66 211 63Z',[211,59,231,63,'#ffebb7','#ffd7ad','#bc662e'],dark,.53)
        skin(wrist,'M208 56 Q201 40 217 33 C233 27 246 46 236 56 Q231 63 208 56Z',[216,34,224,60,'#fffaef','#ffead2','#edb179','#b75e2d'],dark,.52)
        detail(wrist,'M212 42 Q216 34 222 34',null,white,1.36)
        detail(wrist,oval(215,44,1.12,5.54)+oval(223,43,1.25,6.21)+oval(230,44,1.13,5.68),red,dark,.25)
        skin(null,'M224 120 Q231 102 238 93 Q246 98 224 120Z',[232,105,237,108,'#ecb678','#ffdfb8','#e6ab71'],dark,.48)
        const look=part('eyes',281,62,{sy:[[0,.08],[.346,.08],[.434,1],[.546,1],[.64,.08],[1,.08]],a:[[0,0],[.346,0],[.47,1],[.57,1],[.646,0],[1,0]]})
        for(const x of [260,302]){
            paint(look,oval(x,62,7,7.41),[x-2,55,x+1,69,'#30120a','#48180b','#ab4d13'])
            paint(look,oval(x-.6,61.6,4.37),'#240909')
            paint(look,oval(x-2,59,1.66)+oval(x+1,64,.89),white)
        }
        patch(oval(279,109,10.73,10.01),[279,99,279,119,'#8c1b05','#d31f0a','#df3110','#8f1f05','#f1c089'])
        const bell=part('bell',279,97.6,{r:[0,-6,-18,16,26,-11,-26,14,18,-9,0],delay:.053})
        skin(bell,oval(279,108.9,10.52,9.88),gold,dark,.54)
        detail(bell,'M268.5 108 Q279 103 289 108 M279 110 L279 119',null,dark,1.1)
        detail(bell,oval(279,110,2.29),'#331301')
        line(bell,'M271 104 Q274 101 276 102',white,1.15)
        paint(bell,oval(279,97.6,1.92),gold,dark,.4)
        const flash=part('gold',262,129,{x:[0,19,31,24,0],y:[0,-4,19,8,0],a:[0,0,.52,.86,0,0]})
        paint(flash,'M246 130 L260 127 L262 116 L264 127 L276 128 L264 131 L262 144 L260 131Z','#ffffb0')
        patch('M334 69 L347 68 L347 96 L333 96Z',[334,78,347,78,'#572309','#331507','#451806','#301306'])
        const silk=part('fringe',340,67,{r:[0,4,8,-6,-13,9,15,-6,0],delay:.108})
        skin(silk,'M334 94 L338 68 L343 68 L346 94 Q342 97 334 94Z',[333,79,346,79,'#691305','#ec1a03','#ff8138','#d41100','#690d00'],dark,.41)
        detail(silk,'M337 92 L339 72 M340 71 L340 94 M342 72 L344 93',null,red,.84)
        paint(silk,oval(340,67,2.13),red,'#ffb532',.61)
    },

    vtspout({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('青蛙国王一仰头，王冠也晃了晃。水柱在池里画出忽远忽近的弧线，推着橙子和它的倒影打转。','张口','水弧拉长','橙子回旋',[.207,.349,.665])
        const wall=[191,98,212,180,'#fddca2','#fddb9e','#ffdea9']
        const bronze=[261,91,286,112,'#8b6328','#efd694','#457475','#375d48','#925018']
        const deep='#522d08',gold='#f7d483'
        patch('M256 108 L251 89 L274 72 L289 71 L291 88 L301 94 L289 108 L286 122 L274 119Z',wall,-143,0)
        patch('M267 91 Q211 87 178 168 L191 168 Q225 103 266 102Z',wall,-133,0)
        patch('M175 177 L181 166 L191 166 L193 181 L177 181Z','#76aaa0',-22,0)
        patch('M208 166 L225 163 L228 169 L207 168Z',wall,-125,0)
        patch('M204 168 L224 168 L225 173 L223 182 L205 183Z','#72a6a3',-55,0)
        line(null,'M179 168 Q202 165 225 168','#e9b878',2.97)
        for(let j=0;j<4;j++)line(null,`M171 ${175+j*1.6} Q195 ${174+j*1.41} 224 ${175+j*1.74}`,'#93d6d9b2',.53)
        line(null,'M178 171 Q202 168 221 171','#736640',.87)
        const lift=[0,5,14,8,1,-5,8,13,0]
        const mouth=part('head',282,101,{r:lift})
        const lip=part('jaw',282,101,{r:[0,-7,-11,-5,-2,6,-4,-10,0]})
        const crown=part('crown',278,84,{r:[0,-11,5,19,2,-9,7,3,0],delay:.052},mouth)
        const wink=part('eye',275.7,87.2,{sy:[[0,1],[.284,1],[.319,.04],[.39,1],[.731,1],[.764,.18],[.799,1],[1,1]]},mouth)
        paint(null,'M284 93 L295 101 L289 113 L277 111 Q269 105 268 104 L268 91Z',[270,92,276,111,'#926222','#351608','#1a1003','#763407'])
        skin(null,'M283 88 Q297 93 313 102 L300 117 Q283 114 276 102Z',[282,96,296,118,'#36726d','#425542','#725532'])
        skin(null,'M277 102 Q267 100 273 112 Q275 124 282 126 L292 112Z',[274,110,290,116,'#6b4616','#866831','#215e4d'])
        skin(mouth,'M256.4 90.7 Q257 85 270 84 Q276 79 283 85 Q294 90 294 101 L289 105 L283 103 Q271 94 256.4 90.7Z',bronze,deep,.47)
        detail(mouth,'M257 91 Q264 90 282 101 M273 85 Q285 81 291 98 M285 88 L296 96',null,gold,.75)
        paint(mouth,oval(262.6,87,.89,.65),deep,gold,.39)
        paint(mouth,oval(275.7,87.3,4.91,4.5),'#486545',gold,.63)
        skin(wink,oval(275.7,87.3,4.02,3.53),[275,84,277,91,'#ffdd64','#985509','#58220a'],deep,.47)
        paint(wink,oval(275.7,87.5,3.45,.84),'#241001')
        paint(wink,oval(274.7,86.5,.8,.66),'#fffbdf')
        skin(crown,'M273 82 L274 75 Q277 82 280.5 75 Q280 83 286 78 L283 86Z',[274,78,283,84,gold,'#c3780c','#5a2907'],deep,.54)
        paint(crown,oval(274,75,1.28)+oval(280.5,75,1.54)+oval(286,78,1.34),gold,deep,.54)
        skin(lip,'M258 103 Q262 98 274 99 L283 102 L286 119 Q279 125 272 112 Q266 104 258 103Z',bronze,deep,.46)
        detail(lip,'M259 102 Q267 99 278 102 M261 104 L270 107 L277 117',null,gold,.51)
        skin(null,'M278 143 L286 140 L291 125 L280 111 L285 106 L300 122 L290 146 L276 149Z',[284,122,297,125,'#906626','#50807d','#b48b43','#473009'],deep,.36)
        detail(null,'M283 112 L293 125 L287 141 L277 147',null,gold,.66)
        const level=[0,-1,-8,-14,-3,8,16,3,-3,0]
        const jet=part('jet',267,97,{sx:level.map(d=>1-d/83),delay:.065})
        const splash=part('splash',184,177,{x:level,delay:.065})
        line(jet,'M270 97 Q224 94 184 177','#b1b2a592',2.52)
        line(jet,'M270 97 Q224 94 184 177','#d881acca',1.71)
        line(jet,'M270 97 Q224 94 184 177','#ecffff',.62)
        for(let i=0;i<3;i++){
            const ring=part('ripple'+i,184,177,{sx:[.32,.78,1.33,1.55,.32],sy:[.3,1,1.4,1.61,.3],a:[0,1,.53,0,0],delay:.146*i},splash)
            line(ring,oval(184,177,10.66,1.8),'#fffbd7',.48)
            const foam=part('spray'+i,184,177,{y:[0,-3.6,0,-5.6,0,-3,0],x:[0,-2,3,1,-3,3,0],a:[0,1,.32,1,.49,1,0],delay:i*.12},splash)
            paint(foam,oval(183,176,.58)+oval(186,175,.47)+oval(189,176,.42),'#fffde6')
        }
        const float=part('tangerine',215,177,{x:[0,3,8,14,18,9,-1,0],y:[0,1,-.7,1,-.35,.49,-.44,0]})
        const stem=part('leaf',216,171,{r:[0,13,-27,-37,-15,16,12,0]},float)
        const fruit=part('peel',214,174,{r:[0,7,-9,-6,4,-8,0]},float)
        paint(float,oval(214,180,7,.92),'#b6ec820e')
        skin(fruit,'M207.2 177.6 Q206 168 215 168.8 Q222 169 221 177.5Z',[208,169,220,177,'#ffea54','#ffaa0e','#d94100'],'#c96802',.38)
        line(fruit,'M209 173 L211 171','#fffacc',.83)
        skin(stem,'M214 170 L220 165 Q224 165 224 174 Q220 173 219 166 L216 171Z','#536a0e','#3f4200',.42)
        line(float,'M205 178 Q215 179 225 177 M207 181 L216 182','#fff7b7',.48)
    },

    vtsundaeroof({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('甜筒招牌在屋顶晃了晃。两根黄铜撑杆撑开条纹凉棚，柜台的银罩一抬，露出一对冰镇樱桃。','收起布帘','撑开凉棚','揭开银罩',[.231,.477,.68])
        const lavender=[250,10,256,72,'#dabefb','#d9bdfb','#d7bbfa']
        const red='#f9436d',ivory='#fff4d5',saffron='#ffbf0a',gold='#b36910',green='#a6ca21'
        patch('M253 51 L254 17 L276 2 L289 2 L307 37 L300 59 L292 72.7 L263 72.7Z',lavender,-149,0)
        patch('M266 73 L290 73 L290 77 L266 77Z','#6d9630',-20,0)
        const sign=part('cone',278,77,{r:[0,6,11,-6,-11,7,3,-3,0]})
        const crown=part('cream',278,54,{r:[0,-6,-9,13,5,-9,4,1,0],delay:.057},sign)
        const curl=part('point',281,22,{r:[0,12,20,-13,12,15,-9,0],delay:.132},crown)
        skin(sign,'M260 54 Q276 46 295 54 L287.5 77 L269 77Z',[263,58,292,62,'#f9a116','#ffbc26','#df7407','#9b4e01'],gold,.41)
        detail(sign,'M267 55 L284 76 M275 53 L289 69 M283 53 L292 63 M265 65 L274 76 M291 54 L271 75 M296 59 L281 77 M282 53 L267 69 M274 53 L265 63',null,ivory,.58)
        const ice='M260 54 Q253 51 258 41 Q255 33 263 27 Q266 21 277 20 L295 19 Q301 24 300 34 Q307 49 294 54 Q278 49 260 54Z'
        skin(crown,ice,[266,18,276,54,green,saffron,ivory,red,saffron],ivory,.4)
        detail(crown,'M258 42 Q262 32 281 29 Q295 25 295 19 Q307 29 281 35 Q267 37 261 53 Q257 50 258 42Z',ivory)
        detail(crown,'M263 52 Q267 40 282 36 Q298 31 296 25 C309 43 281 42 263 52Z',red)
        detail(crown,'M259 40 Q261 33 287 27 Q293 24 294 20 Q275 17 259 33Z',green)
        skin(curl,'M263 27 C262 17 291 15 281 6 L279 8 C277 0 293 2 291 16 Q291 24 263 27Z',[279,5,286,21,red,ivory,'#ffe294',red],ivory,.35)
        detail(curl,'M280 5 Q293 9 280 17 Q285 17 265 25 Q296 20 288 8Z',red)
        line(sign,'M261 54 Q277 49 295 54',gold,2.4)
        line(sign,'M264 54 Q275 50 290 53','#ffcf40',.77)
        patch('M211 148 L222 135 L325 135 L338 150 L338 161 L326 180 L322 180 L318 159 L230 159 L224 180 L220 176 L209 155Z',ivory)
        paint(null,'M230 135 L316.7 135 L316.7 164 L230 164Z',[272,135,272,164,'#121614','#171919','#212027','#27262b'])
        patch('M205 134 L218 134 L218 189 L205 189Z',lavender,-37,0)
        patch('M330 142 L339 149 L339 160 L330 174Z',[329,146,339,146,'#5c8124','#465a16','#374611'],6,-31)
        line(null,'M224 135 L224 180 M323 135 L323 180 M228 135 L228 169 M318 135 L318 169','#e9ba75',1.07)
        const fold=t=>Math.sin(Math.PI*t)**2*(.66-.61*Math.cos(4*Math.PI*t))
        const roof=t=>1-.61*fold(t)
        const spread=t=>1-.129*fold(t)
        const blind=part('canvas',273.5,134.4,{sy:roof,sx:spread})
        const hem=part('valance',273.5,150,{y:t=>15.6*(roof(t)-1),sx:spread,r:[0,.48,-.13,.51,-.24,.28,0]})
        for(const [i,x] of [222.7,323.4].entries()){
            const u=i?336.2:210.6,v=153,y=176
            const tip=t=>[273.5+(u-273.5)*spread(t)-x,v-y+15.6*(roof(t)-1)]
            const dir=t=>Math.atan2(tip(t)[1],tip(t)[0])*180/Math.PI
            const link=part('support'+i,x,y,{r:t=>dir(t)-dir(0),axis:dir(0),sx:t=>Math.hypot(...tip(t))/Math.hypot(...tip(0))})
            line(link,`M${x} 176 L${u} 153`,gold,1.84)
            line(link,`M${x} 176 L${u} 153`,saffron,.61)
            paint(link,oval(x,176,1.85)+oval(u,153,1.86),saffron,gold,.51)
        }
        const shade='M224 134 L323 134 L337 150 L210 150Z'
        skin(blind,shade,[279,134,279,150,'#df9c64','#fff2c7',ivory])
        let stripes=''
        for(let j=0;j<11;j++){
            const a=224+j*9,b=210+j*(127/11)
            const color=j%2?ivory:red
            if(!(j%2))stripes+=`M${a} 134 L${a+9} 134 L${b+11.56} 150 L${b} 150Z`
            const edge=`M${b} 149.6 L${b+11.58} 149.6 L${b+11.58} 154 C${b+11} 161 ${b+.2} 161 ${b} 154Z`
            skin(hem,edge,color,'#d58161',.21)
        }
        detail(blind,stripes,red)
        skin(null,'M220 131 L326 131 L326 135 L220 135Z',[220,131,220,135,gold,saffron,ivory,gold])
        patch('M232 185 L237 173 L246 173 L254 185Z','#28262a')
        line(null,'M238 178 L242 181 L245 176','#679444',.71)
        paint(null,oval(239,183,2.47)+oval(245,182.4,2.91),[237,179,239,185,'#fc6644','#dd1433','#9c0928'])
        const dome=part('cloche',252,185,{r:[0,0,0,1,4,43,82,61,9,0],y:[0,0,0,0,-.9,-2,-1,0,0,0]})
        skin(dome,'M232 185 Q232 178 242 178 L242 175 L244 175 L244 178 Q251 179 253 185Z',[232,181,253,181,'#969590',ivory,'#958c89','#494458','#999ba3'],ivory,.37)
        line(dome,'M232 184 L253 184','#af9982',.66)
    },

    vtliftloft({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('双轮卷起绳索，红木箱越过两层阳台。窗帘轻轻分开，箱里的金合欢和薰衣草还在摇头。','卷绳','送到窗边','花枝轻颤',[.247,.472,.616])
        const sky='#9ce3dc',dark='#5a280b',wheat='#f5c672',pale='#ffedb5'
        const dove=[233,88,244,170,'#98e4dc','#98e4dc','#9ae3d9']
        patch('M218 43 L225 43 L224 92 L253 91 L253 43 L259 43 L260 98 L271 107 L271 147 L266 166 L213 166 L211 135 L203 128 L204 103 L216 98Z',dove,-155,0)
        const lift=[0,5,.2,-26,-44,-46,-41,-45,-34,-9,1.8,0]
        const sway=[0,-2,-5,0,1,0,-1.7,-1,-1.6,0,-1.2,0]
        const pot=part('crate',239.5,135.9,{x:sway,y:lift,r:[0,.76,-.45,-.88,.12,.66,-1,.29,.71,-.31,0]})
        for(const i of [0,1]){
            const x=i?251.1:227.2,u=i?255.9:221.2,v=i?136:135
            const roll=part('pulley'+i,x,38.4,{r:lift.map(d=>d/6.9*180/Math.PI*(i?1:-1))})
            const rope=part('rope'+i,u,42.4,{sy:lift.map(d=>1+d/(v-42.4)),r:sway.map((d,j)=>-Math.atan2(d,v-42.4+lift[j])*180/Math.PI)})
            const umber=[x-5,33,x+5,44,'#cd923b','#6e3211','#ac5e15','#733b12']
            paint(null,oval(x,38.4,7.63),sky)
            line(rope,`M${u} 42.4 L${u} 137`,dark,1.84)
            line(rope,`M${u} 42.4 L${u} 137`,wheat,1.44)
            const fibers=Array.from({length:29},(_,j)=>`M${u-.51} ${43+j*3.23} L${u+.49} ${44.1+j*3.23}`).join(' ')
            line(rope,fibers,pale,.74)
            const radial=Array.from({length:4},(_,k)=>{
                const a=6.4*Math.cos(k*Math.PI/4),b=6.4*Math.sin(k*Math.PI/4)
                return `M${x-a} ${38.4-b} L${x+a} ${38.4+b}`
            }).join(' ')
            line(roll,radial,umber,1.43)
            line(roll,oval(x,38.4,6.62),umber,1.96)
            line(roll,oval(x,38.4,7.35),wheat,.44)
            paint(roll,oval(x+4.6,33.8,.87),pale)
            line(null,`M${x} 38.4 L${x} 28`,dark,2.52)
            paint(null,oval(x,38.4,2.19),umber,wheat,.62)
        }
        const leaf='#316316'
        const sprigs=[
            [221,136,'M219 136 Q209 121 206 123 L211 122 L208 115 L214 123 Q218 116 214 113 L222 121 Q220 112 228 108 L231 117 L235 110 L237 135Z','#81468d','#c68bda'],
            [253,135,'M236 132 Q238 119 245 115 L241 109 L250 117 L251 106 L254 116 L263 106 L261 117 L268 113 L264 123 L271 128 Q267 131 253 133Z','#fac20c','#fff21e']
        ]
        for(const [i,[x,y,s,c,b]] of sprigs.entries()){
            const stalk=part('sprig'+i,x,y,{r:[0,5,-6,4,-7,9,-4,6,-3,0],delay:.04*i},pot)
            skin(stalk,s,[x,104,x,135,c,c,'#374816'])
            for(const [j,t] of (i?[242,247,251,258,264]:[209,214,219,228,234]).entries()){
                const z=102+(j*7)%11
                detail(stalk,`M${x} 137 Q${t} 121 ${t} ${z}`,null,leaf,.94)
                const dots=Array.from({length:8},(_,n)=>oval(t+Math.sin(n*2.75)*2.1,z+1.6*n,1.46,1.92)).join(' ')
                detail(stalk,dots,[t,z,t+4,z+15,b,c])
                detail(stalk,`M${t+1} ${z+16} Q${t+13} ${z+10} ${t+5} ${z+16} L${t} ${z+18} Q${t-11} ${z+6} ${t+1} ${z+16}Z`,leaf)
            }
        }
        const red=[219,137,224,162,'#ed4528','#c8231f','#fc5032','#a10c0f']
        skin(pot,'M215 136 L264 136 L264 161 L220 162 L215 159Z',red,dark,.4)
        detail(pot,'M215 142 L264 142 M215 148 L264 148 M215 154 L264 154 M216 159 L264 159',null,'#6b1507',1.13)
        detail(pot,'M220 135 L220 159 L222 162 M259 137 L259 162',null,wheat,1.7)
        const buds=part('wildrose',246,137,{r:[0,1,1,2,-4,6,3,-4,0],delay:.079},pot)
        skin(buds,'M228 134 L237 124 L243 122 L251 128 L262 126 Q260 131 263 139 Q254 138 251 148 L243 136 L236 141Z','#66801a')
        for(const [x,y] of [[232,130],[240,126],[247,130],[256,130],[251,138],[260,136]]){
            detail(buds,Array.from({length:5},(_,k)=>oval(x+2.3*Math.cos(k*1.2566),y+2.3*Math.sin(k*1.2566),2.12)).join(' '),[x-3,y-3,x+3,y+3,'#ffa69c','#fe4471','#b61a38'])
            detail(buds,oval(x,y,1.03),pale)
        }
        patch('M309 30 L327 30 L327 46 L310 46Z','#42251b')
        for(const i of [0,1]){
            const x=i?326.5:309.8
            const curtain=part('curtain'+i,x,30,{sx:[1,1,1,.41,.23,.46,.94,1,1],r:[0,0,0,3,6,2,0,0,0].map(r=>r*(i?-1:1))})
            skin(curtain,i?'M318 29 L326.5 29 L326.5 46 L321 46Z':'M309.8 29 L318 29 L315 46 L309.8 46Z',[x,30,318,30,'#936941','#e7d6be','#fff3d5','#d0a578'])
        }
    },

    vtsemaphore({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('道口的双灯交替亮起，栏杆稳稳落下。末班车带着一排暖黄窗灯驶过，栏杆又轻轻抬高。','落杆','末班车驶过','重新放行',[.269,.539,.848])
        const sky=[236,34,293,140,'#003e59','#00415d','#004663']
        const amber='#ffc52d',dark='#0e141b',gold='#ffdb77'
        patch('M205 41 L218 30 L231 37 L302 136 L299 141 L217 57Z',sky,-164,0)
        patch('M279 113 L295 128 L318 154 L319 164 L292 135Z',sky,-156,0)
        paint(null,'M294 139 L297 137 L322 155 L320 162 L303 151 L294 150Z',[303,141,301,158,'#183d58','#102d47','#072033'])
        line(null,'M294 141 L320 158 M295 139 L319 155 M300 148 L318 161','#0e1721',1.35)
        line(null,'M296 138 L314 149 M299 148 L311 156','#30648c',.52)
        const carriage=part('train',0,194,{
            x:[[0,383],[.31,379],[.42,247],[.55,89],[.655,-101],[.71,-210],[.836,385],[1,383]],
            y:[[0,0],[.258,3.8],[.41,4.5],[.55,6.4],[.66,7.2],[.87,0],[1,0]],
            sx:[1,1,1,.78,.61,.71,1,1],sy:[1,1,1,.78,.61,.71,1,1],
            a:[[0,0],[.304,0],[.368,1],[.65,1],[.691,0],[1,0]]
        })
        const body=[0,160,0,193,'#47647e','#293f58','#1c2935','#7c5540','#15253b']
        for(let j=0;j<3;j++){
            const x=92*j
            const train=part('car'+j,x,192,{y:[0,0,0,0,-.56,.36,-.67,.41,0,0,0],delay:j*.021},carriage)
            const nose=!j?'M0 192 L2 173 Q3 163 17 162 L86 162':'M'+x+' 192 L'+x+' 163 L'+(x+86)+' 163'
            paint(train,nose+` Q${x+90} 164 ${x+90} 170 L${x+90} 192Z`,body,dark,.45)
            const windows=Array.from({length:6},(_,k)=>{
                const a=x+7+13*k
                return `M${a} 168 L${a+9} 168 L${a+9} 176 L${a} 176Z`
            }).join(' ')
            paint(train,windows,[0,168,0,177,'#d98a3d','#fff8af','#ffc658'],dark,.51)
            paint(train,`M${x+6} 198 L${x+87} 198 L${x+78} 200 L${x+3} 200Z M${x+26} 202 L${x+86} 202 L${x+81} 203 L${x+21} 203Z`,'#52ffc87e')
            line(train,`M${x+1} 181 L${x+89} 181`,j===1?'#ec9f28':'#e97a2b',2.4)
            line(train,`M${x+1} 185 L${x+88} 185`,'#e78634',.5)
            line(train,`M${x+4} 191 L${x+88} 191`,dark,2.18)
            paint(train,oval(x+17,192,2.6)+oval(x+71,192,2.6),dark,'#415469',.59)
        }
        paint(carriage,oval(3,182,2.07),gold)
        const blink=[0,.95,.1,.98,.23,1,.14,.94,.2,.98,0]
        for(const [i,x] of [310.5,336.6].entries()){
            const lamp=part('signal'+i,x,109.4,{a:blink,delay:i*.086})
            paint(lamp,oval(x,109.4,14),'#20f51a09')
            paint(lamp,oval(x,109.4,8),'#39ff1b00')
            paint(lamp,oval(x,109.4,4.4),'#8c110b')
            paint(lamp,oval(i?299:284,224,3.28,9),'#6325262c')
        }
        const bar=part('barrier',321,162.6,{r:[[0,0],[.09,-5],[.296,-50.5],[.339,-48.4],[.399,-49.3],[.7,-49.3],[.863,-26],[.944,1.2],[1,0]]})
        skin(bar,'M217.4 42 Q217 40 219 41 L324 161 L319 165Z',dark,dark,.48)
        const marks=Array.from({length:8},(_,i)=>{
            const x=222+i*13,y=46.4+i*15.04
            return `M${x} ${y+1.5} L${x+2} ${y-.32} L${x+8.5} ${y+7.1} L${x+6.3} ${y+9.3}Z`
        }).join(' ')
        detail(bar,marks,amber)
        line(bar,'M219 41 L323 161','#8cf2af65',.45)
        const tip=part('beacon',219.1,42.4,{a:[1,.63,1,.35,.91,.54,.92,.13,1]},bar)
        paint(tip,oval(219,42.6,5.2),'#46ff4429')
        paint(tip,oval(219,42.6,2.1),'#f61304','#ffc291',.51)
        paint(tip,oval(219,42.6,.92),'#fffdda')
        skin(null,'M316 162 L320 159 L341 164 L341 191 L317 191Z',[317,161,338,183,dark,amber,dark,amber],dark,.53)
        detail(null,'M318 177 L329 165 L335 165 L319 185Z',amber)
        paint(null,oval(321,162.4,1.33),dark,gold,.5)
    },
}

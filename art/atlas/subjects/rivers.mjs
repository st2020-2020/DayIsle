// Jiangshan. Every stroke uses the same 360 × 240 paper space as the original.
function eddy(s,name,x,y,rx,ry,tint,delay=0,parent='root') {
    const j=s.part(name,x,y,{sx:[.14,.85,1.3],sy:[.16,.93,1.42],a:[0,.92,.56,0],delay},parent)
    s.paint(j,s.oval(x,y,rx,ry)+s.oval(x,y+.1,rx*.6,ry*.57),null,tint,.56)
}
export default {
    mojunk(s) {
        const {describe,part,patch,skin,paint,line,detail,oval}=s
        describe('江风掠过三张朱帆，桅顶绸带接连翻起。船头微仰，青山脚下泛起一线金波。','鼓帆','乘风','回波',[.217,.474,.73])
        const mist=[185,85,285,165,'#DFE2D1','#C5D8D1','#DDE0CF']
        const wood=[258,149,257,177,'#80472A','#DA9D48','#572F1B','#371E0F','#71492B']
        const cedar='#59291B',ochre='#ECAF54',red='#C32A19'
        part('keel',258,174,{x:[0,-2,-7.6,-9,-5,-1,0],r:[0,.96,.36,-.83,-.22,.61,0],y:[0,-.9,1.2,-1.3,.4,0]})
        patch('M171 147 L182 148 L214 90 L228 96 L252 66 L257 48 Q267 47 281 59 Q294 90 299 116 L290 157 L322 158 L343 153 L343 166 L327 178 L189 178 L170 152Z',mist,-163,0)
        patch('M253 62 Q252 43 262 45 Q284 50 298 54 Q305 56 299 58 Q289 61 282 59 Q275 62 272 67Z',
            [259,48,267,65,'#CEDAD2','#BDD4CC','#DDE0D1'])
        patch('M282 144 L290 142 Q292 107 308 89 L322 93 Q332 113 332 140 L337 141 L343 149 L343 164 L285 165Z',
            [314,91,326,152,'#BCD6CA','#B3D2C8','#D4DCD0'])
        patch('M196 136 L232 120 L231 148 L220 158 L204 159Z',mist,-175,0)
        paint('keel','M181 152 Q202 131 214 96 L221 163 M196 159 L214 96 L224 97 M221 163 L258 60 L301 164 M245 165 L258 60 L269 166 M230 137 L258 60 L277 110 M286 162 L310 94 L319 96 M311 115 L312 156',
            null,'#A0794E2F',.31)
        // Sails fill at different rates around fixed luff lines. Each batten
        // follows the cloth, independently of the spar it is tied to.
        const sheets=[
            [213,95,164,[[202.6,113.1,225.8,97.1],[201,119,229.4,106],[200,125,231,115.5],[199,130,231,125],[198.4,136,230,134],[197.4,141,228.5,143],[196,146,226,151]]],
            [258.6,47,166,[[237.5,89.6,277.8,62],[237,99,284,75],[236,109,288.7,88],[236,118,291.3,102.5],[235.5,126.5,292.8,117.3],[235,134.6,292,133],[234,142.7,288.8,149.3]]],
            [309.7,93,159,[[299.8,110,320.2,95.3],[299,115.7,323,102.4],[299,119.5,325,108.8],[298,124.3,326.5,115.6],[297.5,129,327,123],[297.5,134.6,326.7,130.7],[296.6,139.6,326,139.6]]]]
        for(const [k,[x,y,b,rows]] of sheets.entries()){
            const j=part('sheet'+k,x,b-23,{sx:[1,.974,1.073,1.025,1.081,1.014,1],sy:[1,.936,1.01,.9,.978,1],r:[0,1.3,-2,1.2,-1.26,0],delay:[.16,.07,0][k]},'keel')
            const [a,c,d,e]=rows[0]
            let p='M'+[a,c]+' L'+[d,e],bars=''
            for(let n=1;n<rows.length;n++){
                const [a0,b0,r,h]=rows[n],last=rows[n-1]
                p+=' Q'+[.5*(last[2]+r)-1.2,.5*(last[3]+h),r,h]
                bars+='M'+[a0,b0]+' Q'+[(a0+r)*.5,(b0+h)*.5-1,r,h]
            }
            for(let n=rows.length-1;n>=0;n--)p+=' L'+rows[n].slice(0,2)
            skin(j,p+'Z',[a,c,d,c,red,'#F14C2D','#B42116','#F7683E','#F79460'],cedar,.49)
            detail(j,bars,null,cedar,.82)
            detail(j,bars,null,'#E88C42',.23)
            detail(j,'M'+[x-5,c]+' Q'+[x-8,c+15,x-5,b-23]+' M'+[x+5,c-6]+' Q'+[x+2,c+12,x+4,b-27],null,'#97FFBD9C',.47)
            skin('keel','M'+[x-1,y]+' L'+[x+1,y,x+1.45,b,x-1.6,b]+'Z',[x-1,y,x+1.5,y,cedar,ochre,cedar],cedar,.33)
            detail('keel',oval(x,y,1,1.5),ochre,cedar,.32)
        }
        part('silk',259,53,{r:[0,-9,7,-13,2,-7,0],sy:[1,.82,1.36,1,.69,1]},'keel')
        part('fold',271,55,{r:[0,22,-13,12,-23,9,0],delay:.043},'silk')
        part('tip',285,54,{r:[0,-24,19,-17,23,-14,0],delay:.093},'fold')
        skin('silk','M259 50 Q265 49 273 54 L272 57 Q263 54 259 55Z',[261,50,260,55,'#AB221A','#F5623D',red])
        skin('fold','M270 53 Q276 55 281 52.5 L286 53 L286 55 Q278 55 275 57.8 L270 57Z',red)
        skin('tip','M284 52 Q290 57 299 57.3 Q292 58 284 55Z',red)
        skin('keel','M276 166 L276 154 L289 154 L289 149 L303 148 L314 143 L333 143 L341 149 L337 151 L337 164Z',wood,cedar,.75)
        detail('keel','M305 151 Q311 150 312 144 L334 144 Q334 147 341 149 L337 152Z','#235954',ochre,.7)
        let windows=''
        for(let x=280;x<336;x+=4.5)windows+='M'+[x,x<290?157:153]+' L'+[x,162]
        detail('keel',windows,null,'#FFD984',2.43)
        detail('keel','M279 158 L336 155 M280 160 L336 158',null,'#B36A29',.63)
        skin('keel','M172 149 L178 150 Q238 170 340 157 L340 165 L327 177.5 L191 178 L177 161Z',wood,cedar,.69)
        detail('keel','M175 151 Q246 173 339 160 M179 158 Q234 178 338 164 M184 166 Q254 181 331 169 M198 172 Q249 180 327 173',null,ochre,.85)
        detail('keel','M181 158 Q184 165 193 159 Q194 165 199 163 M213 161 L213 167 M235 164 L235 169 M260 164 L260 171 M289 164 L289 170',null,ochre,1.33)
        for(let k=0;k<4;k++){
            const j=part('wash'+k,219,183,{a:[0,.94,.42,0],sx:[.5,1.08,1.18],x:[0,6,13],delay:k*.142})
            let streaks=''
            for(let h=0;h<9;h++){
                const x=184+17*h+Math.sin(h*3)*9,y=181+k*6+Math.cos(h)*2.4
                streaks+='M'+[x,y]+' Q'+[x+3,y-1.2,x+9+Math.sin(h)*6,y]+'Z'
            }
            paint(j,streaks,k%2?'#78FFF0D7':'#BAFFEFB4')
        }
    },

    mofalls(s) {
        const {describe,part,patch,skin,paint,line,oval}=s
        describe('泉水越过两级石壁，加速坠进碧潭。风向一转，松枝轻颤，水雾里浮出七色虹。','飞瀑','击潭','雾虹',[.225,.485,.741])
        const white='#FDFEFF',soot='#34383B'
        part('bough',249.5,36,{r:[0,-4.5,5,-2.5,2.3,-1.9,0]})
        part('needles',228,41,{r:[0,-5,-3,8,-2,4,-3,0],delay:.058},'bough')
        patch('M204 48 Q225 34 249 34 L249 37 L234 42 L223 50 L206 56Z','#E7E6E7',-140,0)
        skin('bough','M224 41 Q234 37 249 34 L251 37 Q239 39 236 43 L228 46Z',soot)
        skin('needles','M207 52 Q226 39 236 40 Q232 44 222 49 L217 51 L211 54Z','#BD34383B')
        for(const [i,x,y,r] of [[0,211,51.3,3],[1,218,47.2,4],[2,224,44,4.1],[3,230,42.6,4.1]]){
            let tuft=''
            for(let k=0;k<14;k++){
                const u=x+r*Math.sin(k*3.7),v=y+Math.sin(k*4.1)*1.6
                tuft+=oval(u,v,.84+.27*Math.sin(i+k),.58)
            }
            paint('needles',tuft,'#C53D4142')
        }
        // The two streams follow different rock ledges. Parameter steps get
        // longer as each ribbon falls; the stroke turns to follow its tangent.
        const streams=[
            [[307,63],[299,65],[291,70],[284,77],[278,89],[272,105],[266,124],[262,146],[258,169],[254,195]],
            [[323,60],[316,61],[310,64],[305,70],[302,79],[295,90],[290,108],[286,132],[282,162],[279,194]]]
        for(const [k,points] of streams.entries()){
            const [x,y]=points[0]
            const j=part('veil'+k,x,y,{a:[0,.68,.76,.44,.8,.98,0],r:[0,-.7,.45,-.19,.33,0],delay:k*.032})
            const vein=k?'M322 60 C300 62 306 81 297 88 Q286 101 280 187 Q284 124 294 91 Q301 84 302 76 Q304 62 322 60Z':
                'M309 62 C269 65 269 118 252 190 Q266 131 270 108 C278 76 287 69 309 62Z'
            paint(j,vein,[x,y,x-20,183,'#D9F4FCFF','#CCAABFCC','#6FF4FCFF'])
            for(let h=0;h<4;h++){
                const t=h*.222+.044*k
                const q=points.map(([u,v],i)=>[u+Math.sin(i*.8+h*3)*(k?2.2:4.35),v])
                const a=points.map(([u,v],i)=>{
                    const [p,b]=points[Math.max(0,i-1)],[c,d]=points[Math.min(i+1,points.length-1)]
                    return Math.atan2(p-c,d-b)*180/Math.PI
                })
                const jet=part('jet'+k+h,0,0,{x:q.map(p=>p[0]),y:q.map(p=>p[1]),r:a,
                    sy:[.24,.42,.7,1,1.56],a:[0,.97,.97,1,.94,.88,0],delay:t})
                paint(jet,'M-1 -11 Q-2 4 .3 12 Q.1 4 1 -7 Q0 9 -1 -11Z M2 -9 Q4 1 1 8 Q2 4 2 -9Z M-2 -6 Q-4 -2 -3 5 Q-2 1 -2 -6Z',
                    [0,-11,0,10,'#73C7DDE3',white,'#D7F8FFFF'])
                paint(jet,'M-2 -8 Q2 5 -2 12 Q.4 2 -2 -8Z M2 -7 Q3 1 1 10 Q4 3 2 -7Z','#998FAAB4')
            }
            const x0=k?278:253
            for(let h=0;h<2;h++){
                const sp=part('foam'+k+h,x0,197,{sx:[.53,1,1.29],sy:[.22,1.16,.99,1.35,1],a:[0,.9,.44,.82,0],delay:h*.41+k*.067})
                let splash=''
                for(let i=0;i<17;i++){
                    const u=x0+(i-8)*1.9,v=184+Math.sin(i*3.9)*5
                    splash+='M'+[x0,197]+' Q'+[u,v+2,u+(i-8),v+1]+' Q'+[u-1,v+2,x0,199]+'Z'
                    splash+=oval(u+i-8,v-2,.73,.54)
                }
                paint(sp,splash,'#97F7FCFF')
                eddy(s,'pool'+k+h,x0,201,18,4.5,'#CCFDFFFF',.22+h*.3+k*.04)
            }
        }
        const band=part('mistbow',261,176,{a:[0,0,.4,.84,1,0],y:[0,2,-8,0],sx:[1,.92,1.13,1]})
        for(const [i,c] of ['#FF755E','#FFE48B','#D0EF7E','#55EAD1','#5AC1F7','#8889FA'].entries()){
            const h=159+i*1.5
            line(band,'M223 '+(h+17)+' Q252 '+(h-12)+' 299 '+h,[223,163,298,169,'#00'+c.slice(1),'#65'+c.slice(1),'#00'+c.slice(1)],1.9)
        }
    },

    momill(s) {
        const {describe,part,skin,paint,line,detail,oval}=s
        describe('溪流推着竹轮转过四格。一只只水斗沿左缘倾出细流，水珠在石滩前跳开。','起轮','倾水','落珠',[.154,.453,.786])
        const x=275,y=117,edge='#563712',sun='#FFE7A4',dark='#2B230C'
        const gold=[206,57,337,175,'#D08934','#FFC359','#B06B1E','#D9A142','#99622E','#AF7923']
        // A quarter turn is four complete scoops. Fade the entire rotating
        // assembly together with the painted recess, keeping the axle still.
        part('recess',x,y,{a:[[0,0],[.027,1],[.973,1],[1,0]]})
        part('wheel',x,y,{r:[0,-9,-21,-34,-47,-60,-73,-84,-90]},'recess')
        paint('recess','M193 109 Q194 81 203 80 C230 27 293 28 332 68 Q350 84 348 110 C354 184 261 223 210 168 Q191 148 193 109Z',
            [215,90,325,147,'#F7EAD4','#CDD099','#859051','#687744'])
        paint('recess','M191 118 Q202 79 245 64 Q211 138 263 191 L194 180Z',
            [222,89,202,178,'#00FCF8E7','#DAD7B1','#0096AB67'])
        paint('recess','M195 146 Q235 169 240 160 C258 140 310 94 354 121 L338 150 Q285 217 216 171Z',
            [257,124,269,181,'#00EBE7A8','#79ABBD71','#486A8045','#96576337'])
        for(let k=0;k<6;k++){
            let leaves=''
            for(let j=0;j<32;j++){
                const a=.67*k+j*3.713,r=18+54*Math.abs(Math.sin(j*3.6+k))
                const u=x+Math.cos(a)*r,v=y+Math.sin(a)*r,m=3+Math.sin(u)*3
                leaves+='M'+[u-m,v]+' Q'+[u+1,v+1.7,u+m,v-m]+' Q'+[u,v-m,u-m,v]+'Z'
            }
            paint('recess',leaves,k%2?'#34647839':'#45FCF7CF')
        }
        paint('recess','M300 187 Q308 181 324 179 Q339 173 344 146 M233 175 Q228 171 206 160',
            null,'#5E839243',5.7)
        let rods='',joins='',cups='',lip='',grain='',shadow=''
        for(let k=0;k<16;k++){
            const t=k*Math.PI/8,c=Math.cos(t),d=Math.sin(t)
            const p=(u,v)=>[x+u*c-v*d,y+u*d+v*c]
            rods+='M'+p(7,-1.74)+' L'+[p(60,-1.96),p(60,1.94),p(7,1.74)]+'Z'
            grain+='M'+p(7,-.7)+' L'+p(60,-.83)
            for(let j=22;j<59;j+=12)joins+='M'+p(j,-1.7)+' L'+p(j+.17,1.68)
            cups+='M'+p(62,-3)+' L'+p(71,-5)+' Q'+[p(72,7),p(68,10)]+' L'+p(65,10)+'Z'
            lip+='M'+p(71,-6)+' Q'+[p(73,3),p(68,10)]+' M'+p(60,3)+' Q'+[p(62,0),p(65,3)]
            shadow+='M'+p(65,0)+' L'+[p(67,7),p(69,7)]+' Q'+[p(66,9),p(65,0)]+'Z M'+p(68,-3)+' L'+[p(69,5),p(69,-3)]+'Z M'+p(63,-1)+' L'+[p(66,3),p(65,4)]+'Z'
            for(let j=-2;j<=2;j+=2)joins+='M'+p(59,j)+' L'+p(65,j+.5)
        }
        paint('wheel',cups,gold,edge,.93)
        paint('wheel',shadow,'#6642250E')
        line('wheel',lip,edge,1.82)
        line('wheel',lip,sun,.66)
        paint('wheel',rods,gold,edge,.77)
        line('wheel',grain,sun,.78)
        const ring=oval(x,y,65.2)+' M334 117 C334 84.4 307.6 58 275 58 C242.4 58 216 84.4 216 117 C216 149.6 242.4 176 275 176 C307.6 176 334 149.6 334 117Z'
        paint('wheel',ring,gold,dark,.83)
        line('wheel',oval(x,y,63.6),sun,1.09)
        line('wheel',joins,'#734616',.78)
        line('wheel',oval(x,y,59.8),'#774420',.84)
        skin('wheel',oval(276,117,10.6),[271,107,289,129,sun,'#BA884D',edge],edge,1)
        detail('wheel',oval(276,117,9.6),null,sun,.87)
        skin('root','M275 137 L275 117 Q281 107 288 116 L289 137 L309 137 L310 147 L306 147 L313 182 L299 182 L294 146 L277 147 L274 193 L257 194 L267 147 L258 147 L259 137Z',
            [282,125,270,191,'#9C6529','#D8B071','#594025','#887C25','#AD8542'],dark,.75)
        detail('root','M268 146 L263 191 M267 138 L307 138 L308 146 L261 146 M277 118 L279 137 M296 147 L300 180',null,sun,.92)
        detail('root',oval(283,118,4.2),gold,dark,.72)
        skin('root','M257 196 Q268 192 273 193 Q274 182 295 181 Q313 189 299 193 Q284 192 276 197 Q265 201 261 201Z',
            [276,182,274,199,'#606B5642','#8AADB34E','#00C9B26C'])
        detail('root','M269 148 L275 148 Q269 150 272 166 Q266 166 267 180 L264 177 L265 169 Q271 164 269 148Z','#99A49118')
        detail('root','M278 137 L300 139 L297 143 L289 145 L283 144 Q287 139 278 137Z','#947F942F')
        // The first drops travel with the bucket. After spilling, gravity
        // takes over and the threads leave the rim at fixed heights.
        for(const [i,u,v,h] of [[0,233,57,31],[1,211,85,37],[2,202,111,57],[3,205,137,63],[4,216,157,44],[5,236,177,23]]){
            const j=part('spill'+i,u,v,{sy:[.58,.89,1,.76,.92,.6,1,.89,.58],sx:[1,.73,1.1,.92,1],x:[0,-1.3,1,0],a:[0,.73,.54,.9,.52,1,0],delay:i*.048})
            const n=u-11,m=v+h
            line(j,'M'+[u,v]+' Q'+[n,v+2,n-1,m]+' M'+[u-1,v+1]+' Q'+[n-4,v+2,n-5,m-7],'#DDFFFFF1',.79)
            const f=part('drop'+i,u,v,{x:[0,-7,-11,-12],y:[0,h*.1,h*.43,h],a:[0,1,.9,1,0],delay:.11*i})
            paint(f,oval(u,v,.74,1.74)+oval(u-2,v+5,.53,.8)+oval(u+1,v+3,.48,.81),'#FFFCE8')
            if(i>2)eddy(s,'ripples'+i,u-9,201,13,2.73,'#F9FFF8',.036*i)
        }
    },

    motalons(s) {
        const {describe,part,patch,skin,paint,line,detail,oval}=s
        describe('鱼鹰俯瞰雪山，肩膀先压下去，初级飞羽顺势扫开。它收起利爪，尾扇一斜再度爬升。','展翅','俯冲','升空',[.189,.456,.782])
        const sky=[247,47,282,162,'#CED2DA','#C8CCD5','#D0D0D6']
        const umber='#45332D',dark='#2B2127',light='#F5EDE4',chest='#F0DFC8'
        const back=[249,49,272,102,'#4A3C3B','#B79E8D','#533C2F','#AE8B6F','#382D2A']
        const coverts=[300,86,332,107,'#AC8C77','#E1CABA','#795A49','#584039']
        const wing=[320,37,348,61,'#382E2A','#715649','#B8937A','#EEDAC8','#796056']
        part('flight',269,128,{x:[0,-9,-22,-19,-10,-3,0],y:[0,4,13,12,-5,1,0],r:[0,-2,-6,-2,3,0]})
        part('far',267,119,{r:[0,-10,-26,-31,-18,-4,0],axis:-117,sx:[1,.93,.74,.94,1]},'flight')
        part('pinions',245,81,{r:[0,4,-14,-29,-18,4,0],delay:.045},'far')
        part('near',278,125,{r:[0,10,31,42,14,4,0],axis:-61,sx:[1,.81,.73,.62,.8,.97,1]},'flight')
        part('fan',300,82,{r:[0,4,16,19,7,-5,0],axis:-54,sx:[1,.94,.83,1],delay:.048},'near')
        part('head',257,125,{r:[0,-6,-16,-9,7,0]},'flight')
        part('tail',285,129,{r:[0,7,12,-4,-11,-5,0],axis:35,sy:[1,1.54,.91,1.35,1]},'flight')
        patch('M221 116 L240 110 L250 107 L231 75 L244 30 L264 28 L286 57 L285 75 L317 29 L334 1 L351 2 L359 14 L359 50 L330 100 L302 134 L342 160 L336 174 L275 160 L259 143 L224 135Z',sky,-185,0)
        patch('M276 128 L320 154 L307 165 L272 157Z',sky,-190,0)
        skin('pinions','M240 87 Q238 76 241 64 Q251 44 250 33 Q256 40 250 57 Q258 42 259 33 Q264 38 257 59 L266 44 Q268 50 263 57 L272 52 L270 61 L274 61 L273 69 L276 71 L275 77 L278 80 L277 85 L281 90 L269 95Z',back)
        for(let k=0;k<6;k++){
            const v=[[250,34],[259,34],[266,45],[271,53],[273,62],[275,71]][k]
            const x=242+1.9*k,y=72+k*2
            detail('pinions','M'+[x,y]+' Q'+[v[0],v[1]+7,...v]+' Q'+[v[0]+4,v[1]+11,x+2.2,y+1.2]+'Z',
                [v[0],v[1],x,y,dark,'#B19582','#E6C8A8'],umber,.42)
        }
        skin('far','M239 70 Q255 66 255 80 L281 89 Q282 109 266 117 L253 117 Q255 102 243 89Z',back)
        detail('far','M242 78 Q255 82 275 91 M242 83 Q254 86 271 97 M247 89 Q263 95 267 104 M251 95 L260 104',null,'#CEA47B',1.05)
        skin('tail','M284 120 Q315 146 331 154 L325 153 L336 163 L327 160 L332 166 L297 148 L282 140Z',
            [314,143,305,155,'#503B31','#352B29','#D3AF94','#423837','#907772'])
        detail('tail','M289 132 L328 154 M292 135 L333 161 M293 139 L328 163',null,'#D1AB88',.77)
        for(const i of [0,1]){
            const u=282+5*i
            const j=part('ankle'+i,u,142,{r:[0,4,-32-i*8,-19,12,0],delay:i*.041},'flight')
            const k=part('talon'+i,u+2,155,{r:[0,-12,-25,23,5,0],sx:[1,1.14,.68,.81,1]},j)
            skin(j,oval(u+1,146,3.4,9),[u,141,u,154,light,'#A08668','#E9A643'],umber,.36)
            skin(k,oval(u+2,155,5,5.5),'#EEB84B',umber,.41)
            line(k,'M'+[u+1,153]+' Q'+[u,159,u+4,158]+' M'+[u+3,154]+' Q'+[u+10,154,u+8,157],dark,.87)
        }
        skin('flight','M246 121 C261 93 291 112 299 134 L294 149 L287 145 L285 150 Q269 138 262 139 Q248 133 246 121Z',
            [263,114,264,141,umber,'#D5B99A',light,'#E9D8C6','#82614F'])
        skin('head','M228 124 Q233 117 241 117 L269 111 Q259 119 262 126 L257 131 L265 136 Q243 133 233 127 L227 129Z',light)
        detail('head','M232 121 Q243 124 261 118 L257 122 L262 121 Q249 129 233 125Z',umber)
        detail('head','M234 122 L228 126 L228 129 Q229 125 237 126Z','#D89537',dark,.5)
        detail('head',oval(238,122.8,1.85),'#E8A446',dark,.58)
        detail('head',oval(238,122.8,1.02),dark)
        detail('head',oval(237.8,122,.49),light)
        skin('fan','M282 95 Q293 70 310 52 Q322 33 327 15 Q328 31 320 43 Q335 19 338 8 Q343 15 331 35 L349 11 Q350 24 340 33 L355 20 Q353 33 342 44 L355 34 L347 51 L351 49 L344 61 L345 65 L337 71 L338 74 L333 79 L333 82 L319 89 L297 89Z',wing)
        for(const [n,[u,v]] of [[327,15],[339,8],[348,12],[354,20],[354,35],[351,49],[345,60],[339,71],[333,79]].entries()){
            const x=299+n*1.44,y=76+n*.61
            detail('fan','M'+[x,y]+' Q'+[u-5,v+20,u,v]+' Q'+[u+3,v+16,x+3,y+4]+'Z',
                [u,v,x,y,n<5?dark:'#A88264',n<4?'#6A534B':'#CFAD90','#FAEBDD'],umber,.41)
        }
        skin('near','M257 120 Q281 101 289 79 Q297 68 306 69 Q309 79 310 80 Q319 83 331 83 L327 93 L322 102 L314 114 L300 132 Q287 124 267 125Z',coverts)
        detail('near','M267 120 Q294 80 311 68 Q292 101 297 119 L278 129Z',[271,107,298,118,chest,light,'#AD8D73'])
        let ridges=''
        for(let n=0;n<8;n++){
            const x=301-1.48*n,y=82+5.46*n
            ridges+='M'+[x,y]+' Q'+[x+9,y+3,x+27-2.28*n,y+2+n*.77]+' Q'+[x+15-1.2*n,y+8,x,y]+'Z'
        }
        detail('near',ridges,[309,87,322,96,'#593A31','#D6BEAE','#503A34'],umber,.41)
        detail('near','M274 116 Q286 105 292 82 L304 69 L293 87 Q293 100 274 116Z',umber)
        detail('near','M269 119 Q294 119 293 95 L300 103 L297 103 L304 111 L296 108 L301 114 L285 119 L293 124Z','#D5B899')
    },

    mobeacon(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('长城的烽火迎风分作三道，火星顺着夜色旋起，城楼的四扇窗渐次映亮。','引火','分焰','传信',[.196,.448,.757])
        const night=[246,0,251,72,'#031132','#071C41','#0D2049']
        const red='#CB3421',gold='#FFB739',flame=[259,69,278,21,'#FFEB71','#FC8135','#DF301D','#8F1921']
        patch('M194 25 L194 0 L360 0 L360 28 Q333 41 314 41 Q294 46 285 64 L271 67 L270 73 L251 73 L247 66 Q233 54 218 41 Q193 38 194 25Z',night)
        let stars=''
        for(let k=0;k<23;k++){
            const x=222+129*Math.abs(Math.sin(k*3.43)),y=1+Math.abs(Math.cos(k*42))*20
            stars+=oval(x,y,.23+.24*Math.abs(Math.cos(k)))
        }
        paint('root',stars,'#BEC4D9F9')
        part('blaze',260,70,{r:[0,9,-5,4,-9,-5,6,-7,0],sx:[1,.91,1.07,.89,1],sy:[1,.84,1.12,.83,1.06,.96,1]})
        part('plume',274,42,{r:[0,-11,7,-6,9,-7,9,0],sx:[1,.87,.78,.94,1],sy:[1,.85,.77,1,.6,1],delay:.034},'blaze')
        part('smoke',244,55,{r:[0,-8,18,-11,3,0],sx:[1,.7,.97,.76,1],sy:[1,.86,.84,1],a:[0,.86,.5,.88,0]})
        skin('smoke','M246 57 Q229 56 232 40 C233 29 197 44 198 18 Q202 8 217 5 C208 22 236 16 238 40Z',
            [212,16,251,53,'#403B5672','#8E8A756E','#A0513637'])
        detail('smoke','M215 9 Q195 25 219 28 Q241 26 235 43 Q228 31 216 31 Q189 27 215 9Z','#4D535979')
        skin('plume','M252 46 Q254 26 275 23 Q301 20 310 4 Q310 11 304 16 Q325 13 337 4 Q332 24 311 29 Q321 29 326 28 Q314 38 290 37 L275 51Z',flame)
        detail('plume','M255 42 Q261 25 281 27 Q299 25 308 13 Q300 28 287 29 Q268 26 255 42Z M280 44 Q282 30 302 31 Q323 29 333 10 Q328 29 311 31 Q287 33 280 44Z',gold)
        paint('plume','M258 37 Q263 26 282 23 Q304 21 309 12 Q302 25 279 26 Q266 27 258 37Z M290 36 C306 25 317 36 335 15 Q327 28 318 29 Q303 34 290 36Z',
            [281,28,330,11,'#DDFFAA3F','#BAFD7319','#54FE5230'])
        skin('blaze','M251 72 C249 62 232 58 234 47 Q238 57 247 55 Q244 37 267 23 Q259 31 272 29 Q292 24 303 24 L293 41 Q282 51 291 54 L273 64 L269 72Z',flame)
        paint('blaze','M252 64 Q237 47 254 34 Q241 48 252 55 Q251 44 267 31 Q257 46 265 47 Q269 33 293 30 Q271 37 277 45 L274 48Z',
            [253,64,271,27,'#98FFB536','#ADFF7027','#51D03321'])
        for(const [i,u,v] of [[0,245,39],[1,260,32],[2,278,39]]){
            const j=part('tongue'+i,260,69,{r:[0,9,-8,11,-5,7,-10,4,0],sy:[1,.64,1,.77,1,.66,.9,1],delay:.033*i},'blaze')
            const x=252+5*i
            paint(j,'M'+[x,72]+' Q'+[x+4,57,u-3,v+14]+' Q'+[u+3,v+7,u+10,v]+' C'+[u+4,v+10,u+8,v+14,u+1,v+17]+' Q'+[x+8,65,x+6,72]+'Z',
                [259,72,u,v,'#FFFBA5','#FFB124','#F3661D','#20D23D11'])
        }
        paint('blaze','M252 72 Q250 63 249 60 Q256 67 257 48 Q257 59 260 56 Q261 49 270 44 Q264 58 267 58 L271 54 Q265 65 268 72Z',
            [260,72,260,49,'#FFFFDB','#FFDF69','#FF8621'])
        skin('root','M246 69 Q249 69 250 72 Q259 70 271 72 L272 68 L277 67 L275 76 Q258 73 248 78Z',
            [255,70,256,76,'#FFC770','#6E4325','#281812'])
        for(let k=0;k<7;k++){
            const j=part('spark'+k,257,68,{x:[0,2,12,27,41+6*k],y:[0,-15,-31,-45,-59],a:[0,1,.98,.4,0],delay:k*.095})
            paint(j,oval(253,65,.72)+oval(258,69,.39)+oval(250,61,.52),'#FFF380')
        }
        for(const [i,u,v,h] of [[0,245,125,9],[1,264,123,9],[2,300,124,7],[3,311,128,6]]){
            const j=part('signal'+i,u,v,{a:[0,.07,.7,.92,.5,.86,0],sy:[1,.86,1,.97,1],delay:.09*i})
            const w=i>1?2:2.68
            paint(j,'M'+[u-w,v+3]+' L'+[u-w,v-h]+' Q'+[u,v-h-3,u+w,v-h]+' L'+[u+w,v+2]+'Z',
                [u,v-h,u,v+3,'#873516','#FFAE3F','#FFEFAB'])
            line(j,'M'+[u,v-h+1]+' L'+[u,v+2],'#542B19',.58)
        }
    },

    mocliffpine(s) {
        const {describe,part,patch,skin,paint,line,detail,oval}=s
        describe('风从崖底卷上来，下枝先弯，树冠随后俯仰。三束松针打着旋儿越过远峰。','起风','低枝','飘针',[.22,.525,.787])
        const honey=[254,43,298,107,'#FDD177','#FFD37B','#FFD47C']
        const bark=[297,57,313,79,'#462210','#A37537','#482B1D','#683C24']
        part('trunk',316,118,{r:[0,1.56,-4.8,1.9,-4.1,1.7,0]})
        part('low',304,104,{r:[0,6,-9,4,-6,1,0],delay:.026},'trunk')
        part('crown',313,89,{r:[0,2,-6,4,-3,1,0],delay:.057},'trunk')
        part('branch',314,81,{r:[0,7,-11,-3,8,-5,0],delay:.094},'crown')
        part('twig',307,63,{r:[0,6,-4,-9,4,-5,0],delay:.135},'crown')
        patch('M221 107 L252 91 L272 81 L295 82 L294 75 L265 66 L279 52 L295 37 L327 36 L336 54 L330 60 L349 62 L353 81 L321 83 L321 110 L301 113 L275 112 L229 117 L220 117Z',honey,-208,0)
        skin('trunk','M317 118 Q321 113 312 108 C297 103 303 94 309 91 Q316 89 311 81 L316 80 C323 91 305 91 309 101 Q321 106 321 113Z',bark)
        skin('low','M305 106 Q299 99 291 105 Q287 109 277 108 L268 101 L283 96 Q275 108 286 105 C296 98 298 98 306 104Z',bark)
        skin('crown','M313 86 Q313 78 307 77 C294 71 307 65 305 62 L307 53 L311 49 L309 65 Q299 75 312 76 L317 83Z',bark)
        skin('branch','M314 83 Q318 76 321 77 L326 72 L333 74 Q325 76 323 80 L317 80Z',bark)
        skin('twig','M307 66 L306 60 Q299 63 292 58 L295 55 Q299 61 308 61Z',bark)
        detail('trunk','M318 115 Q320 110 308 105 Q300 98 309 92',null,'#C48847',.92)
        detail('trunk','M307 104 Q307 98 311 96 Q311 99 317 107 Q310 103 307 104Z',bark)
        line('trunk','M311 85 Q318 86 316 81 Q319 86 313 91','#594017',1.33)
        line('trunk','M310 106 Q316 109 319 114','#563722',.73)
        const boughs=[
            ['low',282,98,'M226 112 Q229 105 250 98 L248 94 Q256 91 268 90 Q277 83 299 92 L302 95 Q297 97 285 98 Q265 107 241 113Z',
                [[232,110],[240,108],[249,104],[260,100],[258,95],[268,94],[278,91],[288,92],[295,94]]],
            ['branch',327,74,'M312 72 Q320 66 330 65 Q346 70 350 77 L342 78 Q316 76 312 72Z',[[319,72],[326,69],[332,69],[338,72],[344,75]]],
            ['twig',299,58,'M270 66 Q281 55 294 52 L309 48 L320 57 Q290 58 288 64Z',[[277,64],[283,60],[291,57],[300,54],[307,53],[313,55]]],
            ['twig',310,51,'M292 46 Q311 34 333 52 Q323 57 306 50Z',[[299,46],[306,44],[313,44],[319,47],[326,51]]]]
        for(const [i,[up,u,v,path,clusters]] of boughs.entries()){
            const j=part('needles'+i,u,v,{r:[0,-3,7,-3,3,-8,1,0].map(n=>i===1?-n:n),delay:.049+i*.021},up)
            skin(j,path,'#004D4321')
            let tips='',lit='',branches='',shade=''
            for(const [k,[a,b]] of clusters.entries()){
                branches+='M'+[u,v]+' Q'+[u*.46+a*.54,v+1.8,a,b]+' M'+[a,b]+' L'+[a-1,b+1,a+1,b+2,a+4,b+1]
                shade+=oval(a,b-1,5.05+.89*Math.sin(i+k),2.33+Math.abs(1.21*Math.cos(i+k)))
                for(let n=0;n<=11;n++){
                    const t=n*.246-1.32,h=3+3*Math.abs(Math.sin(n*16+k))
                    const p='M'+[a,b+1]+' L'+[a+h*Math.sin(t),b-h*Math.cos(t),a+.71,b]+'Z'
                    if(n%4)tips+=p
                    else lit+=p
                }
            }
            detail(j,branches,null,'#402818',.84)
            detail(j,shade,[u,v-7,u,v+4,'#899219','#36340D','#624521'])
            detail(j,tips,'#32420F')
            paint(j,lit,'#AB77701C')
        }
        for(let k=0;k<3;k++){
            const j=part('fall'+k,262,100,{x:[0,-12,-36,-32,-52],y:[0,7,23,49,79],r:[0,163,259,442],a:[0,.73,1,.75,0],delay:.18+k*.17})
            paint(j,'M261 101 L265 94 L262 101 L267 96 L262 102Z','#7C672C')
        }
    },

    mobore(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('潮头层层翻卷，水舌追着浪花扣进浪窝。前浪散成一捧银珠，后浪迎面赶来。','潮涨','卷浪','碎雪',[.172,.498,.724])
        const haze=[182,72,206,144,'#CBDEE9','#C9DCE7','#C9DBE7']
        const surf=[191,91,212,134,'#DAEAF2','#FFFEFB','#F2F5F7','#84ABBF','#FDFDFC']
        const marine=[239,73,282,110,'#F4F8FD','#6A9CB7','#084E74','#15667C','#0D496F','#115176']
        part('arch',281,109,{r:[0,8,2,-8,-14,-5,0],sy:[1,1.08,1,.86,1],x:[0,5,-1,-4,5,0]})
        part('breaker',225,102,{r:[0,4,-14,-22,-32,-7,0],x:[0,3,-3,2,0],sy:[1,.9,1.17,1]},'arch')
        part('lace',192,115,{r:[0,-20,-39,-47,-25,2,0],sx:[1,.87,1.34,.96,1],delay:.08},'breaker')
        patch('M168 90 Q182 63 202 66 C212 60 236 61 247 67 Q206 118 189 151 Q176 153 169 143 Q157 122 168 90Z',haze)
        patch('M188 148 Q232 109 265 113 L269 81 Q234 73 201 82Z',haze)
        skin('arch','M217 81 C227 79 238 56 266 59 Q287 62 306 78 C305 95 315 113 278 146 C254 163 249 169 222 173 Q279 151 265 121 Q248 100 222 114 Q203 123 189 125 Q212 111 217 81Z',marine)
        detail('arch','M220 86 Q234 66 258 57 C267 48 284 63 288 61 Q304 67 304 86 Q298 77 294 75 Q284 69 276 73 L269 67 Q271 73 265 77 L259 72 L243 79 Q228 86 220 86Z',
            [259,56,256,81,'#ADDAE9F7','#E3FAFEFF','#00D5E9F6'])
        detail('arch','M219 110 Q273 65 290 93 Q320 128 245 162 Q285 143 276 116 Q267 96 219 110Z',
            [262,92,294,124,'#498D9E','#368694','#0B506F','#148091','#124167'])
        detail('arch','M245 109 Q280 112 268 145 Q298 107 251 101 Q281 103 278 128 Q275 103 245 109Z','#7ED7CA')
        detail('arch','M241 95 C266 78 317 98 259 155 M249 93 Q293 76 296 112 M253 157 Q313 122 290 89 M243 170 Q275 158 295 135',null,'#086387',.6)
        skin('breaker','M168 103 Q168 90 189 84 Q214 65 224 68 Q235 59 243 69 C236 68 230 74 235 80 Q225 85 227 97 L236 97 Q207 103 192 130 L181 130 Q165 122 168 103Z',surf)
        detail('breaker','M171 117 Q189 84 222 75 Q195 90 189 110 Q197 93 221 88 Q207 89 204 103 L197 101 L194 107 L183 121Z','#FFFDF7')
        skin('lace','M177 114 Q183 97 200 99 C204 113 185 110 188 141 L191 152 Q178 147 174 134 Q175 126 186 119Z',surf)
        detail('lace','M174 127 C181 125 181 115 197 106 Q181 129 190 144 C185 140 179 139 180 127 L174 136Z','#FFFDFC')
        // A broken, dry-brush lip joins the curling sheet to the spray.
        for(const [k,j,x,y,dx,dy] of [[0,'breaker',194,77,43,-7],[1,'arch',210,100,64,-32],[2,'arch',243,165,47,-44],[3,'arch',240,64,54,2]]){
            let rim='',inner=''
            for(let i=0;i<23;i++){
                const u=x+i*dx/23,v=y+i*dy/23+Math.sin(i*8)*2+(k===3?(i-9)*(i-9)*.068:0)
                rim+='M'+[u-3,v+3]+' Q'+[u,v-6,u+5,v-2]+' Q'+[u+1,v-3,u+1,v+3]+'Z'+oval(u-1,v-4,.83,.64)
                inner+='M'+[u-7,v+7]+' Q'+[u+1,v-3,u+2,v+2]+' Q'+[u+1,v+2,u-7,v+7]+'Z'
            }
            paint(j,rim,k===2?'#68EAF3FF':'#BEFBFBFA')
            paint(j,inner,'#BEEDF6FF')
        }
        for(const [k,j,x,y] of [[0,'lace',185,123],[1,'breaker',204,90],[2,'arch',243,79]]){
            let spray='',edge=''
            for(let i=0;i<21;i++){
                const u=x-10+i*.86,v=y+Math.sin(i+3*k)*6-i*.45
                spray+=oval(u,v,.63+Math.abs(Math.sin(i))*.93,.94+.9*Math.sin(i))
                edge+='M'+[u,v]+' Q'+[u-4,v+1,u-4,v+6]+' Q'+[u-3,v+2,u,v]+'Z'
            }
            paint(j,spray,'#CDFDFDFC')
            paint(j,edge,'#BEFCFBF7')
            const p=part('brine'+k,x,y,{r:[0,-21,-49],sy:[1,.77,1],x:[0,-9,11,25],y:[0,-9,19,40],a:[0,.96,.74,0],delay:.16*k+.14},j)
            paint(p,spray,'#EDFFFDFA')
        }
        for(let k=0;k<3;k++){
            const j=part('spindrift'+k,235,170,{x:[0,0,11,-10],y:[0,-12,-4,3],sx:[.24,1,1.16],sy:[.29,1.2,.85],a:[0,.77,.52,0],delay:.37+k*.113})
            let froth=''
            for(let i=0;i<20;i++){
                const x=200+3.8*i,y=169+Math.sin(i*k+2)*4
                froth+='M'+[x,y]+' Q'+[x+4,y-3,x-6-7*Math.cos(i*6.7),y-6-8*Math.cos(35*i)]+' Q'+[x+5,y-2,x,y+4]+'Z'
                froth+=oval(x+1,y+Math.cos(i)*12,1.43,1.22)
            }
            paint(j,froth,'#E3FCFAF8')
        }
    },

    mogibbon(s) {
        const {describe,part,patch,skin,paint,line,detail,oval}=s
        describe('白颊长臂猿扣住藤索，借着摆荡收起膝盖。空着的手向前探去，山风掀动背毛。','荡起','伸手','蜷腿',[.204,.467,.688])
        const ink='#1D1B1B',slate='#35332B',straw='#F4D48F'
        const fur=[260,100,285,132,'#151617','#23211D','#343630','#1A1B1A','#554F39']
        const moss=[205,77,228,146,'#D1E0C1','#D1E4CF','#CDE0C7']
        part('swing',306,26,{r:[0,-5,-12,-17,-9,-2,0]})
        part('waist',280,96,{r:[0,-7,-3,14,9,-1,0]},'swing')
        part('face',267,99,{r:[0,9,-14,4,11,-3,0],y:[0,-1.74,1.1,0]},'waist')
        part('reach',263,109,{r:[0,15,34,20,12,2,0],sx:[1,.86,.94,.91,1]},'waist')
        part('wrist',218,113,{r:[0,-8,5,16,-8,0],delay:.04},'reach')
        part('fingers',177,111,{r:[0,-23,8,28,-5,0]},'wrist')
        patch('M157 109 Q186 103 230 102 L236 78 Q245 70 272 76 L301 26 L311 28 L299 88 Q310 129 296 152 L280 157 L280 175 L251 176 L230 151 L228 126 L158 123Z',moss,-154,0)
        skin('swing','M272 88 Q285 63 304 26 L310 26 Q302 48 297 72 L290 100 L280 111Z',
            [283,61,303,72,'#1B1C1B','#121718','#5A563F','#22221F'])
        detail('swing','M287 82 Q306 29 307 28 L301 59 L303 57 L295 78 L297 77 L290 98Z','#514C3B')
        skin('waist','M251 97 Q262 77 284 84 Q307 110 297 143 L290 144 Q280 128 266 126 L256 115Z',fur)
        detail('waist','M259 104 Q293 113 292 142 L282 128 L284 133 Q261 127 255 107Z','#372F24')
        for(const i of [0,1]){
            const x=i?251:239,y=i?126:136
            const hip=part('thigh'+i,286,143,{r:[0,-6,15,7,-12,3,0],delay:.052*i},'waist')
            const calf=part('shin'+i,x,y,{r:[0,17,-18,10,23,-6,0],delay:.089*i},hip)
            const foot=part('foot'+i,266,i?160:163,{r:[0,-9,31,-12,21,-4,0]},calf)
            skin(hip,i?'M245 126 Q252 114 291 134 Q299 145 284 152 Q263 150 245 126Z':'M233 137 Q238 123 257 140 L279 146 L266 155Z',
                [257,y-6,249,y+11,'#75654B','#382E28','#191A1A'])
            skin(calf,i?'M245 124 Q249 116 260 134 L278 159 L267 163 Q245 145 245 124Z':'M232 136 Q237 129 245 136 L268 161 L261 165 Q239 160 232 136Z',
                [249,y,239,y+12,'#1A191B','#413B32','#62564A'])
            skin(foot,i?'M277 156 Q282 161 266 163 L262 166 L257 163 Q258 158 277 156Z':'M258 162 Q272 165 276 171 L277 169 L275 176 Q263 176 258 162Z',slate)
            detail(foot,i?'M265 159 Q260 159 260 164 M269 158 Q263 161 263 164 M274 158 Q266 162 266 165':'M269 170 Q275 174 277 169 M267 171 Q275 176 277 171',null,'#AF9C7A',.63)
        }
        skin('reach','M212 105 Q246 104 259 99 L266 113 L212 123Z',
            [215,104,215,124,'#655F49','#262520','#161719','#6F6650'])
        skin('wrist','M170 109 Q187 105 223 105 Q234 113 219 121 Q188 118 174 114Z',
            [207,105,207,122,'#493E31','#171718','#534B38'])
        skin('fingers','M158 113 Q165 109 183 108 L182 114 Q166 115 164 122 L158 120Z','#0035332B')
        detail('fingers','M158 114 Q166 109 174 110 M159 119 Q162 113 170 112 M163 121 Q165 115 172 113 M167 120 Q169 115 173 114 M167 113 L179 111 M166 114 L179 112',null,'#2D291F',1.46)
        skin('face','M238 86 Q245 72 272 77 Q287 90 274 105 Q257 109 238 102 L239 97 L237 94 L240 92Z',
            [254,76,266,104,'#504537','#221F1B','#111517','#433F35'])
        detail('face','M238 89 Q247 80 261 88 L255 89 Q258 94 256 97 L261 103 L251 101 L246 105 L239 102Z',straw)
        detail('face','M240 90 Q248 86 248 93 L246 96 Q250 102 239 102 L238 99 L241 96Z','#696252',ink,.58)
        detail('face',oval(244,92,1.6),ink)
        detail('face',oval(243.7,91.8,.56),'#FFF2C7')
        detail('face','M239 100 Q242 101 245 99 M255 90 Q261 85 258 94 Q256 96 255 94',null,ink,.66)
        for(const [j,u,v,a,b,dx,dy] of [
            ['swing',307,32,289,90,-2,3],['reach',219,106,257,105,-4,-2],
            ['wrist',182,112,220,120,-6,2],['face',243,84,272,79,5,-3],
            ['waist',290,99,298,141,2,5],['shin0',235,140,259,163,-3,-3]]){
            let strokes=''
            for(let k=0;k<25;k++){
                const x=u+(a-u)*k/25+.8*Math.sin(9*k),y=v+(b-v)*k/25+.8*Math.sin(k)
                strokes+='M'+[x,y]+' Q'+[x+dx*.8,y+dy*.5,x+dx+Math.cos(k),y+dy]+' L'+[x+.7,y+.49]+'Z'
            }
            paint(j,strokes,'#972C281F')
        }
        skin('root','M301 28 Q304 17 311 20 Q316 22 311 28 L305 32Z',slate)
        detail('root','M302 26 L306 29 M304 23 L308 28 M307 22 L310 27 M310 21 L312 25',null,'#A39667',1.02)
    },

    mowillowmist(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('石桥边，三绺柳枝被风前后推开，一片新叶落在桥洞的倒影里，打破了圆月。','抽枝','拂风','落叶',[.238,.493,.822])
        const pale=[224,52,221,155,'#F8F2ED','#FBF6F0','#F1F1EA']
        const ink='#554D40',leaf='#97A327'
        part('cane',306,49,{r:[0,2.3,-1.9,4,-1.5,0]})
        patch('M201 113 L211 70 L236 58 L235 49 L261 39 L282 46 L294 37 L307 47 L297 54 L287 70 L278 109 L270 150 L255 150 L259 80 L247 76 L225 139 L220 159 L208 158Z',pale,-178,0)
        patch('M286 96 Q288 75 309 65 L324 76 L315 83 L311 122 L297 139 L286 124Z',pale,-204,0)
        skin('cane','M241 59 Q253 46 276 50 Q295 41 307 49 Q287 48 274 54 Q250 55 245 66Z','#13554D40')
        detail('cane','M244 59 Q263 50 275 52 Q296 42 307 50 M253 55 Q258 45 270 50 M262 53 Q270 55 276 52',null,ink,1.13)
        detail('cane','M245 60 Q255 52 270 53 L292 48',null,'#F4E3B5',.77)
        const strings=[
            ['cane',[[250,57],[223,86],[220,121],[216,157]],[
                'M212 81 Q219 72 231 73 Q231 51 249 52 L258 45 L271 51 Q262 53 258 58 L251 60 L244 79 L230 94Z',
                'M205 91 L230 74 L237 96 L232 113 L224 130 L212 122 L214 110 L203 123Z',
                'M215 112 Q221 111 229 119 L216 158 L214 138Z']],
            ['cane',[[286,51],[272,77],[268,105],[267,146]],[
                'M260 85 L279 55 L287 47 L297 53 L278 80 L273 90Z',
                'M268 72 Q277 68 278 108 L267 118 L259 105Z',
                'M259 106 L280 102 L267 148 L263 125 L259 126Z']],
            ['root',[[321,77],[303,91],[300,109],[299,139]],[
                'M289 91 Q299 71 313 66 L321 74 L319 80 L306 95Z',
                'M290 88 Q305 80 309 104 L300 117 L296 106 L290 102Z',
                'M298 103 L307 104 L303 122 L300 139 L296 116Z']]]
        for(const [i,[root,nodes,paths]] of strings.entries()){
            let up=root
            for(let k=0;k<3;k++){
                const [x,y]=nodes[k],[u,v]=nodes[k+1]
                const j=part('sprig'+i+k,x,y,{r:[0,-7,6,-10,4,-7,0].map(n=>n*(1.08-.19*i+.16*k)),delay:i*.043+k*.047},up)
                const vein='M'+[x,y]+' Q'+[u+.5*(x-u)*.23,(y+v)*.5,u,v]
                skin(j,paths[k],'#05A4BC46')
                detail(j,vein,null,k?'#7F882E':'#797A36',k?.51:.87)
                let dark='',tips=''
                for(let n=0;n<21;n++){
                    const a=n/21,b=1-a,dx=(n%2?-1:1)*(1+.76*Math.cos(n*2.3))*(6-k)
                    const p=x*b*b+2*a*b*(u+.115*(x-u))+u*a*a,q=y+b*a*(v-y)+a*a*(v-y)
                    const h=q+5.5+Math.sin(k+n)*3,r=p+dx
                    let d='M'+[p,q]+' Q'+[r,q+.68,r-1,h]+' Q'+[r-1.8,q+1,p,q]+'Z'
                    if(n%3===0)d+='M'+[r-1,h-2]+' Q'+[r+dx*.53,h,r+dx*.62,h+3]+' Q'+[r+dx*.22,h,r-1,h-2]+'Z'
                    if(n%3===0)dark+=d
                    else tips+=d
                }
                detail(j,tips,k===0?'#C7CC37':'#B6B829')
                detail(j,dark,'#879927')
                paint(j,'M'+[u,v]+' Q'+[u-3,v-2,u-4,v+4]+' L'+[u,v]+'Z','#B5B0BB29')
                up=j
            }
        }
        skin('root','M306 145 Q307 128 327 115 Q312 128 312 147Z',
            [307,140,317,143,'#514744','#8B8170','#392D21'])
        const j=part('fall',225,127,{r:[0,67,-8,82,42],x:[0,-16,6,22,36],y:[0,12,24,39,62],a:[0,.92,1,1,0],delay:.17})
        paint(j,'M224 124 Q228 128 223 134 Q225 129 224 124Z',leaf)
        eddy(s,'echo',259,188,17,3.7,'#F7FDF3',.64)
        const ref=part('mirror',260,186,{sx:[1,1.12,.91,1.04,1],a:[0,.59,.07,.81,.44,0]})
        line(ref,'M216 193 L237 193 M248 196 L261 196 M258 200 L275 200 M271 190 L293 190','#D8FFFFF5',.58)
    },

    momandarins(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('鸳鸯抬头相望，雄鸟抖开两枚帆羽。雌鸟轻轻回吻，漾开的水纹推走一叶红枫。','相望','展帆','相吻',[.204,.382,.686])
        const lake=[204,96,212,130,'#FFD2A3','#FFD09D','#FED29F']
        const hen=[232,98,250,116,'#7B584B','#B08C78','#CC9A64','#EFE0BE']
        const edge='#71412A',white='#FFF2DC',fire='#EA7829',black='#3E2421'
        const plum=[265,124,285,128,'#803F43','#3B2738','#FFE3AA','#34232B']
        part('hen',244,117,{r:[0,-18,-17,-8,0,-2,0],y:[0,-1,-1.5,-.5,0,.1,0]})
        part('beak',251,96,{r:[0,8,16,5,0,1,0]},'hen')
        part('drake',285,118,{r:[0,14,19,8,0,3,0],x:[0,.8,2,1,0,.4,0]})
        part('chin',276,95,{r:[0,3,-6,-14,0,0]},'drake')
        part('pennon',306,117,{r:[0,-7,4,-2,0],sy:[1,1.17,.94,1]})
        part('sail',316,121,{r:[0,-5,4,2,-6,0],sx:[1,.83,1.1,1],sy:[1,1.1,1.05,1]},'pennon')
        patch('M226 107 Q229 82 256 86 L264 75 L292 74 L308 97 L303 111 L272 125 L239 121Z',lake,-188,0)
        patch('M297 113 L308 89 L324 90 Q344 93 332 123 L309 125Z',lake,-204,0)
        skin('root','M221 117 Q232 118 236 114 Q249 107 254 115 Q260 118 261 130 Q253 137 231 126 L220 121Z',
            [232,111,241,130,'#866B5D','#BE946C','#CE9A64','#F5CC95'])
        detail('root','M230 119 Q239 116 243 122 Q234 123 230 119Z M242 124 Q248 122 250 125 Q245 128 242 124Z M252 118 Q257 119 256 125 Q252 124 252 118Z M249 126 Q253 126 254 129 Q251 131 249 126Z M236 126 Q239 124 244 129 Q238 127 236 126Z','#FFE1B9')
        skin('root','M261 132 C260 121 265 112 274 109 Q291 110 298 107 L307 111 L317 116 L334 112 L335 122 Q322 132 304 121 L274 135Z',
            [266,119,312,116,'#653639','#4E2B35','#763F2D','#B86A3C','#774833'])
        detail('root','M292 120 Q308 122 326 109 L321 118 L329 113 L328 123Z','#43303A')
        skin('hen','M237 117 Q224 109 235 96 Q245 82 253 90 Q256 93 257 99 C241 96 242 108 248 111 Q263 123 250 123 C245 122 241 119 237 117Z',hen,edge,.43)
        detail('hen','M232 103 Q238 93 253 92 L254 97 Q242 93 232 103Z',white)
        detail('hen','M232 101 Q239 88 248 91 M236 113 Q229 101 247 98 M240 114 Q232 105 246 100',null,'#966F50',.58)
        skin('beak','M253 94 L262 104 L260 105 L252 100 L251 98Z','#D09070',edge,.48)
        skin('drake','M271 90 Q274 87 287 95 L305 97 L292 123 Q269 136 267 120 Q265 116 270 112 Q280 104 271 90Z',
            [278,97,270,127,fire,'#C9531D','#884328','#432D42'])
        skin('chin','M264 95 C253 77 286 62 301 97 L296 97 L301 108 L289 102 Q288 94 270 97 L261 104 L260 103Z',
            [277,77,275,98,'#60403C','#F5D8AA','#0A5956','#E48A34','#EB7623'],edge,.42)
        detail('chin','M264 93 Q257 73 294 84 Q283 77 272 88Z',white)
        detail('chin','M283 84 Q297 84 302 102 L296 96 L299 104 Q287 95 283 84Z','#25413C')
        detail('chin','M264 91 L260 104 L270 96Z','#CF4020',edge,.41)
        let beard=''
        for(let i=0;i<9;i++){
            const x=272+i*1.51
            beard+='M'+[x,90]+' Q'+[x+15,95,x+6,116+i*.3]+' Q'+[x+14,98,x,90]+'Z'
        }
        detail('drake',beard,'#FFD788')
        for(const [j,x,y] of [['hen',250.7,94],['chin',269.5,88]]){
            const k=part('lid'+j,x,y,{a:[0,0,0,0,0,.1,1,.68,0,0]},j)
            detail(j,oval(x,y,1.8,1.6),black,white,.28)
            detail(j,oval(x-.4,y-.44,.5),white)
            paint(k,oval(x,y,2.24,1.96),j==='hen'?'#D3AA83':'#EFAD65')
            line(k,'M'+[x-1.65,y-.22]+' Q'+[x,y+1.87,x+1.64,y-.49],edge,.61)
        }
        skin('pennon','M297 116 Q309 113 306 99 Q318 99 314 112 L307 119Z',fire,edge,.48)
        skin('sail','M309 118 C320 110 315 101 316 94 C336 94 342 114 328 132 Q323 116 309 118Z',
            [322,94,314,132,'#FFF6DA','#F99E38','#D45723','#F4B353'],edge,.56)
        detail('sail','M317 118 Q330 109 319 96 M321 119 Q332 110 324 96 M324 122 Q333 116 329 102 M327 125 L332 114',null,'#F9B963',.69)
        skin('root','M281 118 Q321 111 328 132 Q321 138 306 138 L282 138 L291 119 L281 133 L276 136Z',
            [278,123,325,124,'#4F2F3F','#F8D7A1','#E09C5E','#FCB76B'])
        detail('root','M297 121 Q316 116 325 131 M306 134 Q313 129 316 123 M300 136 Q307 125 306 122',null,'#93E4AA72',.72)
        detail('root','M292 117 Q293 128 282 138 L280 137 Q291 124 290 117Z M288 117 L276 138 L274 138Z',plum)
        part('maple',299,197,{x:[0,-2,-8,-18,-11,0],y:[0,2,-1,1,0],r:[0,-23,19,-2,0],sy:[1,.66,1.1,1]})
        patch('M280 196 Q288 185 313 188 L313 194 Q300 208 279 203Z',[290,188,290,205,'#FBD09E','#FFD09E'], -187,0)
        skin('maple','M281 196 L291 194 L286 189 L296 191 L298 186 L303 194 L306 198 L301 197 L303 201 L298 200 L287 205 L292 197Z',
            [289,195,301,194,'#CA3B21','#891F17','#CC5026'])
        line('maple','M297 195 Q307 195 312 189','#96311B',.71)
        const shade=part('glint',264,167,{x:[0,-5,2,-1,0],sx:[1,1.16,1.06,1],a:[0,.45,.74,0]})
        paint(shade,'M238 162 L261 163 L247 164Z M272 172 L292 172 L280 174Z M238 171 L266 170 L247 173Z M300 152 L334 154 L320 155Z','#DFFFE3B2')
        eddy(s,'henWake',237,141,31,1.76,'#F8DDAA',.094)
        eddy(s,'doveWake',293,146,39,3.1,'#FFDFBA',.17)
        eddy(s,'ring',292,199,19,2.75,'#BD994F31',.49)
    }
}

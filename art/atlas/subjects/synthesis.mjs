// 幻构。把玻璃折光、纸偶关节和机械运动分别画到各自的材质上。
export default {
    sfprismfire({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('棱晶火鸟朝天扬颈，肩、腕、飞羽依次下压。羽尖回挑时，三条晶莹尾翎从山脊前拂过。','压翼','振翅','回首',[.235,.547,.774])
        const blue=[220,9,230,125,'#010e21','#00132b','#02132c','#06132d','#0c122d']
        const dawn=[256,91,249,188,'#0a122d','#0d122c','#0f1334','#18153a','#231b46']
        const ice='#b5e8ff',honey='#ffb855',rim='#fff1c2'
        patch('M195 57 L201 33 L210 34 L210 17 L219 25 L222 12 L236 5 L235 16 L256 3 Q236 44 272 75 L273 98 L263 117 L225 118 L221 109 L199 95Z',blue)
        patch('M298 53 L310 3 L317 2 L334 13 L336 6 L347 28 L352 19 L352 42 L358 39 L359 72 L351 95 L321 117 L306 119 L295 104 L291 80Z',[330,10,321,120,'#000a1a','#000c20','#020c23','#080d29','#0b102e'])
        patch('M264 62 Q272 47 295 43 L297 63 L289 78 L278 77 L277 65Z',[272,43,273,76,'#020f23','#060e25','#0d1029'])
        patch('M277 100 L290 101 C314 137 272 151 265 165 Q276 180 250 188 Q237 183 229 169 C210 143 250 133 263 119Z',dawn)
        for(const r of [37,30,24,18,13,8])paint(null,oval(269,183,r,r*.86),'#07f6894d')
        const tails=[
            ['M280 108 Q276 131 247 136 Q230 143 231 158 L237 153 Q246 144 259 140 Q279 133 280 108Z','M231 154 Q228 163 235 169 Q229 158 238 151 L237 149Z',233,154,20],
            ['M283 113 C285 148 244 137 239 166 L242 170 Q248 152 274 145 Q296 133 286 113Z','M239 164 Q237 183 251 188 Q239 181 243 163Z',241,166,24],
            ['M286 110 Q300 139 278 147 Q261 150 258.5 165 L262 166 C265 152 314 153 286 110Z','M258 165 Q258 177 265 182 Q258 175 264 161Z',261,164,17]
        ]
        for(const [i,[vanes,tip,u,v,tilt]] of tails.entries()){
            const strand=part('ribbon'+i,283,109,{r:[0,-8,-tilt,-9,6,-8,-17,0],delay:i*.044})
            const end=part('curl'+i,u,v,{r:[0,14,29,-12,-18,23,8,0],delay:.092+i*.041},strand)
            const silk=i===1?[260,139,270,154,'#59123c','#e20827','#ff6eae','#b00c30']:[249,140,255,148,'#903144','#fa9e26','#fffa84','#f08c26']
            skin(strand,vanes,silk,i===1?'#ff6797':honey,.37)
            skin(end,tip,silk,i===1?'#ff6797':honey,.31)
            detail(strand,i===1?'M281 133 L266 145 L250 152 L270 145Z':i?'M294 132 L285 145 L268 154 L288 145Z':'M276 123 L265 134 L250 138 L258 138Z',rim)
        }
        const wings=[
            [[253,6,'M253 6 Q233 22 233 37 Q236 59 262 73 Q230 44 253 6Z'],
             [231,11,'M231 11 Q211 37 242 58 L260 68 Q224 40 231 11Z'],
             [215,25,'M215 25 Q204 56 247 69 L258 72 Q218 51 215 25Z'],
             [205,43,'M205 43 Q207 71 246 73 L259 74 Q221 62 205 43Z'],
             [200,62,'M200 62 Q212 85 256 77 L267 77 Q215 69 200 62Z'],
             [203,78,'M203 78 Q221 96 257 79 L267 77 Q217 83 203 78Z'],
             [212,92,'M212 92 Q227 101 252 83 L264 79 Q230 91 212 92Z'],
             [223,102,'M223 102 Q246 101 263 80 L257 81 Q235 97 223 102Z'],
             [234,112,'M234 112 Q251 105 267 82 L257 84 Q241 99 234 112Z'],
             [248,116,'M248 116 Q261 103 271 82 L260 89Z'],
             [259,112,'M259 112 Q274 91 272 79 L266 89Z M267 107 L274 89 L270 86Z']],
            [[314,6,'M314 6 Q349 31 305 65 Q335 30 314 6Z'],
             [335,10,'M335 10 Q355 37 307 68 Q341 33 335 10Z'],
             [349,27,'M349 27 Q356 58 311 70 Q343 49 349 27Z'],
             [354,45,'M354 45 Q351 69 309 74 Q342 60 354 45Z'],
             [355,63,'M355 63 Q344 81 306 77 Q343 71 355 63Z'],
             [351,79,'M351 79 Q329 95 303 77 Q340 83 351 79Z'],
             [343,92,'M343 92 Q323 100 304 81 Q329 90 343 92Z'],
             [333,102,'M333 102 Q316 100 299 81 L310 83Z'],
             [322,111,'M322 111 Q307 103 296 81 L306 85Z'],
             [310,116,'M310 116 Q298 103 296 82 L303 88Z'],
             [300,111,'M300 111 Q293 95 293 82 L297 91Z M294 105 L292 89 L295 86Z']]
        ]
        const colors=[['#00c7ff','#1051be','#122577'],['#418cdc','#27327d','#00c9fb'],['#9119cf','#4717ad','#3e6fef'],['#f52034','#b00232','#74185a']]
        for(const [i,feathers] of wings.entries()){
            const k=i?1:-1,x=i?293:272,u=i?309:253
            const down=part('shoulder'+i,x,81,{r:[0,9*k,26*k,12*k,1*k,12*k,21*k,6*k,0],sx:[1,.93,.68,.78,.93,.86,.73,.9,1],delay:i*.012})
            const fan=part('carpal'+i,u,75,{r:[0,7*k,14*k,11*k,2*k,5*k,12*k,6*k,0],delay:.033+i*.012},down)
            const tips=part('primaries'+i,u,71,{r:[0,-6*k,8*k,11*k,-4*k,8*k,2*k,0],delay:.071+i*.012},fan)
            const cover=part('coverts'+i,x,82,{r:[0,-11*k,-4*k,9*k,-6*k,2*k,0],delay:.071},down)
            paint(down,i?'M292 81 L312 63 L327 73 L313 84 L301 93Z':'M272 81 L249 63 L238 73 L251 84 L266 93Z','#182052')
            for(const [j,[a,b,s]] of feathers.entries()){
                const joint=j<3?tips:j<7?fan:down
                const [light,tone,shadow]=colors[j%4]
                const fill=[a,b,u,76,light,tone,shadow,'#724176']
                skin(joint,s,fill,j%4===3?'#ff7293':ice,.39)
            }
            detail(tips,i?'M315 7 Q344 33 311 62 L331 30 L327 27 L330 33 L325 23Z M336 12 Q349 40 319 56 L334 33 L338 31Z M349 30 Q350 48 322 62 L343 42Z':'M252 7 Q219 37 254 64 L236 33 L240 27 L236 39 L242 22Z M230 11 Q214 36 239 54 L228 32 L225 30Z M215 28 Q210 50 236 62 L219 42Z','#86a6dbff')
            detail(fan,i?'M352 48 L343 62 L321 71 L341 60Z M354 64 L341 73 L323 76 L339 71Z M348 79 L340 83 L324 83 L333 80Z M339 92 L331 89 L319 90Z':'M207 47 L217 63 L239 70 L218 60Z M201 63 L217 75 L236 77 L217 72Z M205 79 L221 85 L235 82 L222 82Z M214 92 L229 89 L237 89Z','#83faffdf')
            const filigree=i?'M292 83 Q310 72 312 55 L316 66 L324 63 L316 74 L320 76 L311 78 L315 88 L304 86 L305 93Z':'M272 82 Q252 73 251 55 L248 64 L239 57 L247 72 L238 67 L246 75 L241 76 L254 81 L248 88 L258 86 L254 92Z'
            skin(cover,filigree,[u,58,x,97,'#fffbe6','#6e4f6c','#25245a','#bb6b50'],rim,.48)
            detail(cover,i?'M294 81 L312 63 L306 77 L316 74 L302 82 L310 87Z':'M271 82 L251 63 L257 77 L246 74 L262 81 L254 88Z',null,honey,.46)
        }
        const head=part('crest',282,76,{r:[0,8,19,12,-13,-7,5,-3,0]})
        skin(head,'M267 62 Q269 57 274 57 Q282 55 285 47 L282 54 L290 46 L287 53 L295 47 Q290 56 282 57 L293 55 L284 59 L290 61 L284 61 Q289 70 293 79 L272 81 Q287 63 273 62Z',[273,55,282,77,'#ff3565','#8a1d52','#384580','#6a4763','#eeae67'],rim,.36)
        detail(head,'M268 61 L276 56 L283 54 L277 59 Q285 64 282 73 L278 80 L287 78 L283 65 L276 60Z',rim)
        paint(head,oval(275.1,58,.93),'#200d30')
        skin(null,'M271 81 L282 69 L294 80 Q297 93 282 121 Q267 93 271 81Z',[279,71,278,120,'#47336a','#ffda80','#ffecc0','#ad341d','#702844'],rim,.45)
        detail(null,'M271 81 L282 85 L282 120 L291 86 L282 97 L277 85 L272 93 L282 105Z',null,'#9e6f58',.52)
        const heart=part('fire',283,87,{a:[0,.37,.82,.2,.11,.98,.35,0],sx:[1,1.27,.86,1.19,1]})
        paint(heart,oval(283,87,8.91,9.3),'#46ffae27')
        paint(heart,'M283 76 L287 87 L283 97 L278 87Z','#fffcd5')
    },

    sffoldspace({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('花园层沿着铜柱升起，中央街区旋过一个角度。窗里的齿轮一停，拱廊和台阶便重新对齐。','顶层升起','街区旋转','重新咬合',[.178,.51,.802])
        const sky='#fef7ce',brass='#7b4119',trim='#efb75e',bone='#fff5ce'
        const cx=270.4,cy=129.8,k=.434
        patch('M187 53 L210 37 L234 32 L234 15 L250 15 L250 26 L263 9 L285 15 L323 35 L334 28 L339 38 L353 51 L353 126 L350 128 L270 167 L186 129Z',sky,-177,0)
        const slab='M189 129 L269 92 L351 127 L270 165Z'
        paint(null,slab,[240,113,268,167,'#7e5d37','#f1c06a','#83522a'],brass,.76)
        line(null,'M194 129 L270 162 L346 127 M219 119 L269 143 L325 119',trim,.81)
        paint(null,'M256 87 L284 87 L284 134 L256 134Z',[256,116,284,116,brass,bone,brass,trim,brass])
        const angle=t=>.557*Math.sin(Math.PI*t)**3
        const deck=part('table',cx,94.7,{sy:k})
        const top=part('turn',cx,94.7,{r:t=>angle(t)*180/Math.PI},deck)
        paint(top,'M189 94.7 L270.4 14 L351.4 94.7 L270.4 175.2Z','#a96231',trim,1.1)
        for(let r=0;r<3;r++)line(top,oval(cx,94.7,35+r*11),r===1?brass:trim,1.7)
        paint(top,oval(cx,94.7,20.1),'#534334',brass,3.34)
        // 立面绕竖轴转动时，横向投影既缩短又倾斜。用两次旋转夹一次缩放分解仿射矩阵。
        for(const [i,s] of [-1,1].entries()){
            const affine=t=>{
                const a=angle(t),c=Math.cos(a),u=Math.sin(a)
                const xx=c+s*u, yx=k*(u-s*(c-1))
                const sum=Math.atan2(yx,xx+1),diff=a<1e-7?Math.atan2(k,s):Math.atan2(yx,xx-1)
                const hi=Math.hypot(xx+1,yx),lo=Math.hypot(xx-1,yx)
                return [(sum+diff)*90/Math.PI,(sum-diff)*90/Math.PI,(hi+lo)/2,(hi-lo)/2]
            }
            const frame=part('side'+i,cx,cy,{x:t=>-80.88*Math.sin(angle(t)),y:t=>35.1*(Math.cos(angle(t))-1),r:t=>affine(t)[0],sx:t=>affine(t)[2],sy:t=>affine(t)[3]})
            const wall=part('street'+i,cx,cy,{r:t=>affine(t)[1]},frame)
            const section=i?'M270.4 129.8 L351 93 L351 127 L270.4 165Z':'M189 95 L270.4 129.8 L270.4 165 L189 129Z'
            const glaze=i?[270,126,350,141,'#4e7b6d','#136058','#45988e','#2a624f']:[189,126,271,129,'#9d481e','#ea9c5e','#bd572e','#d77e4a']
            skin(wall,section,glaze,brass,.91)
            for(let j=0;j<3;j++){
                const x=cx+s*(13.46+j*27)+(i&&j===1?4.5:0),y=cy-5.8-j*11.87
                const arch=`M${x-9} ${y+30+s*4} L${x-9} ${y+15+s*4} Q${x-8} ${y+6+s*4} ${x} ${y+5} Q${x+9} ${y+6-s*4} ${x+9} ${y+16-s*4} L${x+9} ${y+30-s*4}Z`
                detail(wall,arch,[x-9,y,x+8,y,brass,i?'#ffcc72':'#bd683b','#663216'],trim,.75)
                detail(wall,`M${x} ${y+6} L${x} ${y+29} M${x-8} ${y+18+s*3.5} L${x+8} ${y+18-s*3.5}`,null,brass,1.02)
                line(wall,`M${x+s*13.3} ${y-6} L${x+s*13.3} ${y+28.4}`,brass,1.18)
                line(wall,`M${x+s*12.7} ${y-6} L${x+s*12.7} ${y+28.4}`,trim,.61)
            }
            if(i){
                const slot=part('wheelwell',316.8,131.9,{sx:.71},wall)
                const gear=part('cog',316.8,131.9,{r:t=>-angle(t)*480},slot)
                paint(gear,oval(316.8,131.9,7.86),'#543e21',trim,1.1)
                let teeth=''
                for(let j=0;j<12;j++){
                    const a=j*Math.PI/6
                    teeth+=`M${316.8+Math.cos(a)*9} ${131.9+Math.sin(a)*9} L${316.8+Math.cos(a)*(j%2?7:2)} ${131.9+Math.sin(a)*(j%2?7:2)}`
                }
                line(gear,teeth,trim,1.29)
                paint(gear,oval(316.8,131.9,1.9),trim,brass,.51)
            }
        }
        const crown=part('roof',cx,91,{y:[0,-8.7,-9.8,-10,-9.8,-8.7,0]})
        const roof='M189 59 L203 50 L209 42 L218 40 L225 43 L227 40 L229 34 L235 33 L236 24 L243 17 L248 24 L249 29 L257 25 L260 14 L263 22 L269 18 L276 17 L292 25 L307 30 L322 42 L325 41 L326 35 L332 31 L337 34 L339 44 L351 57 L351 93 L270 130 L189 95Z'
        skin(crown,roof,[212,55,279,108,'#f8e8bc','#efd2a0','#ebac65','#aa5731'],brass,.53)
        detail(crown,'M189 59 L271 20 L351 57 L270 95Z','#edd59e',trim,.49)
        detail(crown,'M270 95 L351 57 L351 93 L270 130Z',[270,95,336,84,'#3a6761','#357e70','#396654'],brass,.44)
        for(let j=0;j<3;j++){
            for(let h=0;h<3;h++){
                const x=216+(h+j)*27,y=54+(h-j)*12
                detail(crown,`M${x-23} ${y} L${x} ${y-11} L${x+23} ${y} L${x} ${y+11}Z`,'#ffedbe',brass,.68)
                detail(crown,oval(x+3,y-5,7,4)+oval(x-3,y-7,5.6,4.76),[x,y-11,x,y,'#9eb542','#5b781e','#384111'])
                detail(crown,`M${x-8} ${y} L${x} ${y+4} L${x+8} ${y} L${x} ${y-4}Z`,'#efdbb9')
            }
            for(const s of [-1,1]){
                const x=270+s*(j*27+13.5),y=90-j*12
                detail(crown,`M${x-6} ${y+26+s*3} L${x-6} ${y+13+s*3} Q${x} ${y-1} ${x+6} ${y+13-s*3} L${x+6} ${y+26-s*3}Z`,[x-6,y,x+6,y,'#9b5724','#ffd27a','#753817'],trim,.68)
                detail(crown,`M${x} ${y+9} L${x} ${y+26} M${x-6} ${y+16+s*3} L${x+6} ${y+16-s*3}`,null,brass,.78)
            }
        }
        detail(crown,'M237 38 L237 24 Q243 12 249 24 L249 38Z',bone,brass,.69)
        detail(crown,'M237 24 Q243 12 249 24Z',trim,brass,.54)
        detail(crown,'M240 27 L240 35 M244 27 L244 35 M247 27 L247 35',null,brass,.83)
        detail(crown,'M324 46 L324 39 L339 39 L339 46 L332 48Z',bone,trim,.59)
        detail(crown,'M328 41 L328 45 M332 41 L332 45 M336 41 L336 45',null,brass,.93)
        detail(crown,'M259 30 Q256 22 260 14 Q265 21 261 30Z M277 23 Q273 17 276 15 Q280 19 277 23Z','#557327')
        detail(crown,'M260 56 L260 50 Q271 36 281 50 L281 56 L270 61Z',[262,46,275,54,'#fff8d7','#5c9785','#efe5a2'],brass,.43)
        detail(crown,'M264 47 L264 56 M269 44 L269 59 M274 44 L274 58 M279 48 L279 55 M260 50 L270 54 L281 50',null,brass,.42)
        const hoop=part('astrolabe',331.4,37.1,{r:[0,46,130,58,9,0]},crown)
        paint(hoop,oval(331.4,37.1,5.53,2.88),null,'#9c500c',.71)
        paint(hoop,oval(331.4,37.1,1.01),trim)
    },

    sforbitclaw({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('蓝宝石按钮陷下去，银爪垂落、合拢，托起一颗带环的星球。星球掉进软云，又从领奖口弹了出来。','合爪','运送星球','领奖',[.293,.521,.818])
        const gold='#b77934',white='#fff5ee',cream='#ffe9a8'
        const glass=[282,61,282,143,'#ad8bb5','#c9aad6','#cfb3e2','#c8abd6','#c7abd7']
        patch('M241 66 L322 66 L322 122 Q306 120 305 133 L256 135 Q253 125 241 126Z',glass)
        paint(null,'M239 58 L326 58 L323 66 L241 66Z',[280,58,280,66,'#9a6b87','#76526a','#a98298','#c497b6'])
        line(null,'M241 66 L323 66','#e3c9df',1.12)
        patch('M258 138 Q269 132 273 122 L289 122 L294 129 L306 128 L303 139 L290 150 L269 149 L258 145Z',glass)
        for(const [x,y,r] of [[260,144,7],[267,149,8],[273,145,7.21],[280,147,9.71],[289,144,6.17],[298,141,6.83],[286,154,7],[270,150,4.83],[277,151,6.37]]){
            paint(null,oval(x,y,r,r*.63),[x,y-r*.62,x,y+r*.62,'#f9e6ef','#ebd6e6','#ddc5db'])
        }
        const joystick=part('joystick',259,177.6,{r:[0,6,-4,-14,-19,8,4,0]})
        patch(oval(259,165,7.75),[259,157,259,173,'#f4e1ec','#e1cbd8','#db5878'])
        line(joystick,'M259 177 L259 165',gold,4.49)
        line(joystick,'M258 177 L258 165',cream,.86)
        skin(joystick,oval(258.9,164.7,7.26,6.74),[255,158,264,171,'#efffc8','#7ec49d','#4a785d'],gold,.37)
        detail(joystick,oval(255.9,161,.81,1.3),white)
        const gem=part('button',301,176,{sy:[1,.49,.92,1,1,.86,1],y:[0,.77,0,0,0,.18,0]})
        patch('M292 176 Q292 165 302 168 Q312 169 310 177Z','#ef778d')
        skin(gem,'M292 176 Q294 167 302 169 Q309 169 310 176 Q302 180 292 176Z',[298,169,304,178,'#77affb','#183aca','#6e6dca'],cream,.51)
        detail(gem,'M295 173 L302 175 L308 172 M296 176 L299 172 L304 169 L306 176',null,'#a9bdff',.54)
        const slide=[[0,0],[.08,3],[.182,0],[.423,0],[.577,-20.5],[.665,-20.5],[.82,3],[1,0]]
        const reach=[[0,0],[.091,-3],[.237,26],[.31,26],[.483,-7.7],[.6,-5.35],[.684,2.43],[.763,-6],[.889,2],[1,0]]
        const trolley=part('rail',282,60.7,{x:slide})
        paint(trolley,'M269 58 L295 58 L294 62 L270 62Z',[269,60,295,60,'#65455d','#b89ca5',white,'#766080','#624655'])
        const spring=part('coil',282,60.8,{sy:reach.map(([t,q])=>[t,1+q/31.1])},trolley)
        for(let j=0;j<7;j++){
            const y=62.3+j*4.21
            const cable=`M279.2 ${y-1} Q288 ${y} 284 ${y+2} L279 ${y+3} Q275 ${y+5} 285 ${y+6}`
            line(spring,cable,'#806281',2.44)
            line(spring,cable,[276,y,286,y,'#fff4f0','#dcbdcf','#9c86ad','#ddcadf'],2.07)
        }
        const barrel=part('drum',281.5,99,{y:reach},trolley)
        const silver=[276,96,287,96,'#614567','#e7d6dd','#fff5fb','#947984','#756075']
        paint(barrel,'M275 95 L277 92 L287 92 L289 95 L289 102 L275 102Z',silver,'#9d7a8e',.56)
        line(barrel,'M277 93 L287 93',cream,1.46)
        const planet=(g,x,y,r,skinOn)=>{
            const sphere=oval(x,y,r)
            const bands=[x-r*.36,y-r,x+r*.3,y+r,white,'#fb9876','#ffe1b5','#ef8b60','#e6777c']
            paint(g,oval(x,y,r*1.69,r*.249),null,'#b890e6',1.23)
            if(skinOn)skin(g,sphere,bands,'#f4a689',.43)
            else paint(g,sphere,bands,'#f5ad8c',.36)
            const curl=(p,q)=>`M${x-r*p} ${y+r*q} Q${x} ${y+r*(q-.14)} ${x+r*p} ${y+r*(q-.54)}`
            detail(g,curl(.75,-.04)+curl(.71,.57),null,'#fca084',.92)
            paint(g,oval(x-.45*r,y-.59*r,.19*r,.09*r),'#bbffffff')
            paint(g,`M${x-r*1.68} ${y+r*.41} Q${x-r*.88} ${y+r*.75} ${x+r*1.55} ${y-r*.41} Q${x+r*.35} ${y+r*.51} ${x-r*1.68} ${y+r*.54}Z`,[x-r,y,x+r,y,'#dbadf4','#9161cf','#ffc2f1'],'#ecdefb',.37)
        }
        const load=part('planet',281.4,138.7,{
            x:[[0,0],[.356,0],[.42,0],[.577,-20.5],[.672,-20.5],[.73,0],[1,0]],
            y:[[0,0],[.31,0],[.483,-33.7],[.6,-31.35],[.675,11],[.72,0],[1,0]],
            r:[0,0,0,0,-7,5,-13,-2,0,0],
            a:[[0,1],[.635,1],[.688,0],[.856,0],[.964,1],[1,1]]
        })
        planet(load,281.4,138.7,13.09,true)
        for(const [i,[x,k,path]] of [[274.6,-1,'M274 98 Q257 102 264 119 Q262 105 275 101Z'],[289.4,1,'M290 98 Q307 102 299 119 Q301 105 289 101Z']].entries()){
            const arm=part('claw'+i,x,99,{r:[[0,0],[.209,-11*k],[.292,21*k],[.577,21*k],[.656,-14*k],[.766,-4*k],[.907,3*k],[1,0]]},barrel)
            skin(arm,path,[x,99,x+k*8,120,'#fff3f6','#b39ebd','#f9e1d0','#8d6d84'],'#93748c',.51)
            paint(arm,oval(x,99,2.39),[x-1,97,x+2,101,'#fff4bf','#e1aa5f','#78462d'],white,.46)
        }
        const prize=part('prize',281.4,207.2,{y:[[0,0],[.68,-8],[.772,3.1],[.826,.31],[.881,3],[1,0]],a:[[0,0],[.69,0],[.767,1],[.878,1],[.96,0],[1,0]],r:[0,-16,22,-5,0]})
        planet(prize,281.4,207.2,8.88,false)
        const win=part('winner',282,15,{a:[0,0,0,0,0,0,.47,1,.34,0]})
        paint(win,oval(282,14.6,10.85),'#55fff387')
        paint(win,'M281 13 L282 4 L283 13 L291 15 L283 16 L282 24 L281 16 L273 15Z',white)
    },

    sftapeocean({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('双盘走带，海豚俯身钻进浪里。尾鳍一拍，它又从另一边跃出，水珠越过粉色按键。','俯冲','入水','破浪',[.212,.374,.689])
        const sea=[229,4,251,98,'#00032b','#00042b','#00052c','#020731','#040b33']
        const cyan='#69f8ff',white='#dffffd'
        const film=[225,11,212,47,'#04c3cd','#04618b','#023158','#05bdbf','#8affff']
        patch('M177 27 Q186 0 240 0 C285 0 295 38 311 68 Q326 79 319 97 L305 96 L282 107 Q248 92 204 75Z',sea)
        const leap=part('breach',245,34,{
            x:[[0,0],[.17,-8],[.286,-14],[.434,-8],[.481,0],[.5,36],[.59,43],[.728,36],[.855,15],[1,0]],
            y:[[0,0],[.15,13],[.285,41],[.416,76],[.491,91],[.523,95],[.62,68],[.747,31],[.879,7],[1,0]],
            r:[[0,0],[.131,-17],[.271,-48],[.427,-79],[.456,-89],[.518,42],[.622,33],[.759,17],[.892,7],[1,0]],
            sx:[1,1,.92,.76,.58,.5,.61,.79,.89,.97,1],sy:[1,1,.92,.76,.58,.5,.61,.79,.89,.97,1],
            a:[[0,1],[.336,1],[.423,.7],[.458,0],[.53,0],[.622,.93],[.753,1],[1,1]]
        })
        const spine=part('spine',252,36,{r:[0,-3.6,-8,6,11,2,-7,-8,9,4,0]},leap)
        const caudal=part('caudal',277.8,57.2,{r:[0,6,-7,-15,2,13,-8,9,7,-2,0],delay:.029},spine)
        const fluke=part('fluke',294.2,81,{r:[0,-17,29,-24,31,16,-20,28,-12,7,0],delay:.041},caudal)
        skin(fluke,'M292 77 Q289 90 285 103 Q290 97 298 90 Q305 87 317 91 Q310 81 294 79Z',[286,85,313,94,'#047385','#10d8d1','#0b3685'],cyan,.57)
        detail(fluke,'M293 82 L287 98 M295 85 L291 94 M298 82 L312 88 M298 84 L307 87',null,'#b7b7feff',.37)
        skin(caudal,'M270 56 Q288 65 296 84 Q296 65 277 41Z',[279,54,289,69,'#12649e','#02a8bb','#1df0da'],cyan,.41)
        detail(caudal,'M277 49 Q285 63 294 78 M276 55 Q285 65 291 77 M281 63 L287 60 M284 67 L290 65',null,cyan,.29)
        skin(spine,'M245 22 L256 22 Q274 17 281 22 Q268 25 274 37 Q284 49 286 54 L280 64 Q258 51 244 50 Q255 38 245 22Z',[260,19,263,62,'#07bcc8','#006d8c','#102954','#0eb6c6'],cyan,.55)
        detail(spine,'M248 24 Q263 22 277 22 M259 22 Q269 27 273 35 M265 21 L270 31 M248 43 Q268 49 281 60 M256 42 Q279 51 285 58 M272 38 L268 56 M277 45 L274 59',null,'#70d4f2',.34)
        const fin=part('flipper',224,37,{r:[0,-26,9,27,10,-19,29,0]},leap)
        skin(fin,'M220 33 Q214 51 230 61 Q226 56 230 41Z',[219,42,231,52,'#095a83','#1be4d5','#117082'],cyan,.48)
        detail(fin,'M220 39 L229 46 M219 43 L228 50 M220 48 L228 54 M223 42 L223 51',null,'#8affe7',.38)
        skin(leap,'M194 17 L204 17 C212 9 232 11 251 21 Q269 31 250 51 Q229 44 214 32 Q205 24 194 21Z',film,cyan,.28)
        detail(leap,'M196 18 Q213 18 218 23 M203 24 Q218 26 239 40 Q249 50 258 50 M207 17 Q233 13 256 34 M217 13 Q247 16 263 29 M199 21 Q229 23 255 43',null,'#75ebeffe',.53)
        detail(leap,'M224 13 Q234 22 227 39 M231 14 Q241 26 235 43 M240 18 Q251 28 244 48 M249 21 Q256 33 253 48',null,'#84a4ffff',.33)
        paint(leap,oval(221.6,21.9,1.17),'#082648',cyan,.41)
        const near=part('nearfin',229,34,{r:[0,-15,19,28,8,21,-18,6,0]},leap)
        skin(near,'M228 33 Q235 47 263 51 Q250 45 242 39Z',[231,33,251,54,'#0dcde0','#00a098','#85fff7'],cyan,.45)
        for(const [i,w] of [233.5,305].entries()){
            const splash=part('splash'+i,w,114,{x:[0,-4,-10,8,2,0],y:[0,0,-12,-30,-16,0],a:[0,0,.9,.41,0,0],delay:.264*i})
            paint(splash,oval(w,112,.68)+oval(w+12,104,1.16)+oval(w-4,93,.66)+oval(w+4,109,.72),'#078db4',cyan,.42)
        }
        skin(null,'M205 135 Q216 111 227 120 C227 129 238 118 241 107 Q252 96 258 99 Q250 100 251 107 Q263 97 276 107 Q257 103 275 115 Q298 118 312 99 L310 105 Q330 95 328 86 L328 111 Q337 111 335 115 Q329 111 312 130 L311 135Z',[233,117,246,137,'#08dfdd','#0c9bca','#047488','#32246f'])
        detail(null,'M206 134 Q210 122 224 119 Q216 128 240 118 L256 102 Q267 98 275 108 Q257 106 257 118 C232 130 300 124 328 91 Q310 124 249 127 Q227 121 206 134Z',[242,105,247,126,'#ffa4ff','#e0fff5','#08abae','#1948af'])
        detail(null,'M222 131 Q250 120 267 121 M249 130 L290 121 Q315 108 334 112',null,cyan,1)
        skin(null,'M210 134 L254 134 L257 131 L302 131 L303 128 L324 128 L326 134 L337 144 L201 144Z',[270,130,270,144,'#c9abff','#5651db','#591580'])
        for(let i=0;i<4;i++){
            const x=[263.7,278.3,293.6,313.5][i],w=i===3?10.42:7.1
            const key=part('key'+i,x,137,{sy:[1,.5,1,1,.78,1],delay:.116*i})
            paint(key,`M${x-w} 136 L${x-w} 131 Q${x-w} 130 ${x-w+1} 130 L${x+w-1} 130 Q${x+w} 130 ${x+w} 131 L${x+w} 136Z`,[x,130,x,136,'#ffc6c9','#fc8fa7','#bc4a80'],'#60336c',.53)
        }
        for(const [i,x] of [243.5,300.6].entries()){
            const reel=part('reel'+i,x,171.6,{r:t=>(i?360:720)*t})
            skin(reel,oval(x,171.6,24.23),[x-15,148,x+14,191,'#9268ac','#323e81','#038f9e','#423989','#bf8bc3'],cyan,.43)
            detail(reel,oval(x,171.6,20.6)+oval(x,171.6,22.31)+oval(x,171.6,18)+oval(x,171.6,14),null,'#4266dbff',.51)
            detail(reel,oval(x,171.6,11.23),[x-8,163,x+8,180,'#ece1f6','#7765af','#a3afe9'],white,.39)
            detail(reel,oval(x,171.6,7.4),'#120e31',white,.54)
            let notches=''
            for(let q=0;q<6;q++)notches+=oval(x+9.4*Math.cos(q*Math.PI/3),171.6+9.4*Math.sin(q*Math.PI/3),.83)
            detail(reel,notches,'#251249')
        }
    },

    sfupstream({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('一串银珠逆流而上，玻璃吊钟花随之合拢。两对花瓣依次松开，七根紫蕊在半空错落轻荡。','银珠升空','花瓣合拢','花蕊散开',[.147,.366,.698])
        const air=[252,45,269,163,'#77bea8','#7bc2ae','#7ec5b0','#7fc4ad','#82cbb4','#8bd9bf']
        patch('M201 69 Q218 63 228 60 L243 50 L262 44 L278 44 L301 54 Q318 62 331 64 Q342 83 329 94 L315 93 Q304 126 292 104 Q272 145 247 105 L234 111 L225 93 L208 97Z',air)
        patch('M264 113 L276 113 L277 163 L262 163Z',air)
        patch(oval(269.9,164.9,7.16,5.24),[270,160,270,170,'#88d8bf','#8bd9bd','#475852','#a9bbbb','#486854'],19,0)
        const silver=[263,164,277,165,'#cfb175','#4b8686','#ef4f94','#d098ce','#d3effa','#6d596a']
        const pearl=[270,161,270,169,'#c04a84','#fff2d2','#aafaee','#9865b0','#fffdcc']
        const rim='#ffe6ba',pink='#f27c93',ink='#722564'
        for(let i=0;i<6;i++){
            const phase=t=>(i/6+2*t)%1
            const size=t=>.94-.68*phase(t)
            const bead=part('bubble'+i,269.9,165,{
                y:t=>5-57*(1-(1-phase(t))**1.32),
                x:t=>.83*Math.sin(phase(t)*2*Math.PI),
                sx:size,sy:t=>size(t)*(.92+.17*Math.sin(phase(t)*3*Math.PI)),
                a:t=>Math.max(0,Math.min(1,(phase(t)-.05)*9,(.95-phase(t))*8))
            })
            skin(bead,oval(269.9,165,6.61,3.77),pearl,silver,.59)
            detail(bead,oval(267.2,163.8,1.49,.59)+oval(274,165,.74),'#ccffffff')
        }
        for(const [i,t] of [0,.29].entries()){
            const ripple=part('wave'+i,270,172.5,{sx:[.3,1.32,1.87,.38,1.44,2.08,.3],sy:[.3,.83,1.05,.34,.83,1.3,.3],a:[0,.63,0,0,.55,0,0],delay:t})
            line(ripple,oval(270,172.5,15,3.12),'#f9ffff',.52)
        }
        const spectrum=[208,66,210,93,'#db4c64','#fe7c78','#fbabc7','#e17d85','#ffddb9']
        const wash=[273,55,267,106,'#7e0e28','#f55957','#f8867a','#eba79b','#e3e3bf']
        const petals=[
            [262,49,-1,'M264 46 C249 52 244 73 213 67 Q198 70 213 95 Q217 88 233 90 Q249 81 264 46Z','M212 73 Q238 88 260 49 M213 92 C211 76 225 88 241 76 M225 74 Q240 82 253 61'],
            [281,49,1,'M278 46 Q305 71 325 65 Q341 66 327 92 Q324 85 306 87 Q292 81 278 46Z','M280 49 Q307 82 328 67 M327 90 Q325 79 311 79 Q302 77 294 67'],
            [263,55,-1,'M265 51 Q253 71 231 84 Q220 90 237 108 Q240 102 247 100 Q263 93 267 61Z','M261 62 Q253 76 239 83 Q228 90 237 107 M238 102 Q241 87 249 82 Q254 81 260 70'],
            [278,55,1,'M277 51 Q287 73 304 84 Q322 91 304 110 Q300 103 293 101 Q277 94 273 60Z','M278 57 Q285 70 296 77 Q310 88 304 109 M296 101 Q300 92 286 81']
        ]
        for(const [i,[x,y,k,p,vein]] of petals.entries()){
            const relay=i<2?1:.77
            const petal=part('corolla'+i,x,y,{r:[0,7*k,36*k*relay,27*k*relay,-3*k,-6*k,4*k,0],delay:.039*i})
            skin(petal,p,i<2?spectrum:wash,rim,.62)
            detail(petal,vein,null,'#ffebbf',.73)
            detail(petal,i===0?'M212 69 Q223 83 241 72 L221 81Z':i===1?'M324 70 Q304 80 296 70 L316 82Z':i===2?'M235 89 Q254 81 259 72 L242 100Z':'M307 89 Q288 80 286 73 L301 103Z','#4bffddf8')
            if(i<2)paint(null,oval(x,51.5,2.53,1.98),silver,'#713427',.44)
        }
        for(const [i,[x,y,r]] of [[254,104.4,2.15],[261.8,115.1,2.25],[260.8,99.5,1.61],[270.4,106.7,2.49],[280.1,99.1,1.81],[278.3,114.7,2.29],[286.1,104.9,2.1]].entries()){
            const k=(x-270)/16
            const stamen=part('filament'+i,270+4*k,61,{r:[0,4*k,12*k,6*k,-12*k,9*k,-5*k,0],delay:i*.021,sy:[1,.94,.95,1.02,.97,1]})
            const cord=`M${270+4*k} 60 Q${270+5*k} 83 ${x} ${y}`
            line(stamen,cord,ink,1.42)
            line(stamen,cord,'#ff83d3',.49)
            skin(stamen,oval(x,y,r,r*2.38),[x-r,y,x+r,y,'#97186a','#c54fb3','#623b97','#bd2086'],ink,.43)
            detail(stamen,oval(x-.5,y-1,.38,1.41),'#ffe6cd')
        }
        skin(null,'M265 38 L278 38 L278 46 Q290 49 292 78 Q274 54 251 76 Q250 55 264 46Z',[270,41,270,74,'#ff877a','#a91c2c','#f989ba','#ffeedb'],pink,.4)
        for(const k of [-1,1]){
            line(null,`M${271+k*10} 48 L${271+k*24} 57`,'#734237',3.32)
            line(null,`M${271+k*10} 48 L${271+k*24} 57`,'#e5c3b8',2.43)
            paint(null,oval(271+k*12,49.2,2.16),silver,'#784839',.47)
        }
        detail(null,'M265 41 Q269 55 256 65 M275 39 Q272 52 286 64 M255 69 Q273 52 289 72',null,rim,.67)
    },

    sfcircuitcarp({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('两枚黄铜齿轮相向转动，鲤鱼划动胸鳍，长尾收作一束，随即像折扇一样从浪尖甩开。','划鳍','合尾','甩尾',[.173,.386,.676])
        const rice=[210,50,215,221,'#f8c591','#f6c990','#f7cd97','#f8d09d']
        const ink='#292026',red='#c34423',navy='#1b354d',ivory='#ffe2ae',gold='#efba55'
        const veil=[193,69,215,102,'#fff0c6','#e2b683','#fff1c2','#edb87e']
        patch('M184 88 Q187 60 229 62 L241 64 L249 57 L253 77 L248 93 L226 100 L220 112 L204 102 L195 89Z',rice,-158,0)
        patch('M254 127 L255 103 L278 89 L286 93 L282 109 L268 116Z M292 138 L292 126 L295 117 L307 108 L311 122Z',rice,-167,0)
        patch('M307 116 L316 125 L334 114 L338 133 L316 158 L301 187 L288 202 L255 218 L242 231 L241 221 L249 185 Q217 191 203 203 Q210 138 282 139 L301 143Z',rice,-172,0)
        for(const [i,[x,y,r]] of [[279.9,68,10.9],[259.4,60.8,6.7]].entries()){
            const wheel=part('escapement'+i,x,y,{r:t=>(i?-360:360)*t})
            paint(wheel,oval(x,y,r),[x-r,y,x+r,y,'#403028','#52301f','#251d1c'],ink,.63)
            let spokes=''
            for(let n=0;n<18;n++){
                const a=n*Math.PI/9
                const p=m=>[x+r*m*Math.cos(a),y+r*m*Math.sin(a)].join(' ')
                spokes+='M'+p(n%3?.79:.15)+' L'+p(1)
            }
            line(wheel,spokes,'#af6e31',1.32)
            paint(wheel,oval(x,y,r*.77),null,'#d59239',.86)
            paint(wheel,oval(x,y,r*.27),'#97541d',gold,.59)
        }
        const chest=part('pectoral',251,54,{r:[0,-26,-38,-14,7,-18,-31,2,0]})
        const vane=part('fan',243,64,{axis:-34,sy:[1,.87,.48,.69,1.15,.52,.95,1],delay:.033},chest)
        const fan='M249 56 Q242 67 225 64 Q196 63 188 86 Q198 76 207 98 Q216 95 220 109 C222 86 252 102 249 76 L252 57Z'
        skin(vane,fan,veil)
        line(vane,fan,ink,.46)
        detail(vane,'M188 86 Q197 75 207 98 Q214 94 220 109 L221 99 Q202 76 193 78Z',red)
        detail(vane,'M198 73 Q231 61 243 66 L214 72 L232 69 L213 79 Q228 63 198 73Z',red)
        detail(vane,'M251 56 Q236 76 217 87 L241 71 L231 83 L246 64 L243 80Z',navy)
        detail(vane,'M201 86 Q216 66 243 65 M205 91 Q218 72 247 63 M210 95 Q225 73 248 61 M218 101 Q223 79 249 59 M228 95 Q237 75 249 59 M239 93 Q238 76 250 60 M246 86 L250 61',null,'#4e2e20',.46)
        line(chest,'M251 54 L245 62 L240 65',ink,1.42)
        line(chest,'M251 54 L245 62 L240 65',gold,.69)
        skin(null,oval(251.3,54.4,5.04),gold,ink,.46)
        const ring=part('pivot',251,54,{r:[0,37,66,25,-20,35,0]})
        line(ring,'M248 54 L254 54','#754323',.93)
        const vent=part('ventral',281.5,91,{r:[0,19,-27,-39,8,-4,0]})
        skin(vent,'M277 89 Q255 104 258 124 Q258 116 272 110 Q283 105 283 90Z',veil,ink,.41)
        detail(vent,'M261 115 L278 94 L271 109 L282 95',null,red,.64)
        const aft=part('abdomen',307,112,{r:[0,-7,8,-36,7,-8,0]})
        skin(aft,'M307 109 Q291 119 295 135 Q296 129 310 122Z',veil,navy,.42)
        detail(aft,'M297 126 L307 114 L303 124 L310 114',null,navy,.62)
        const tail=part('peduncle',322,118,{r:[0,9,24,-5,9,22,4,0]})
        skin(tail,'M313 113 Q319 132 303 145 L314 152 Q333 138 333 110 L322 125Z',[317,122,328,143,'#daac65','#343846','#612c15',red],ink,.6)
        detail(tail,'M312 142 Q325 131 328 116 Q333 131 313 148Z',red,ink,.54)
        detail(tail,'M319 128 Q322 132 327 125 M316 135 Q321 136 325 129',null,ivory,.49)
        const fins=[
            ['M314 143 C281 150 227 113 207 197 Q222 154 267 176 L313 148Z',
             'M216 175 Q234 160 267 176 L256 164 Q267 150 241 152Z',
             'M212 183 Q226 160 246 165 L224 169Z M278 145 L303 145 L280 155 L270 153Z',
             'M216 172 Q245 132 296 145 M223 170 Q247 141 310 145 M235 167 Q259 141 310 145 M249 168 Q266 146 310 145 M259 171 L307 146'],
            ['M313 144 C304 154 254 167 244 231 C254 200 294 218 315 146Z',
             'M244 230 L253 198 Q270 182 278 201 Q250 209 244 230Z',
             'M312 145 L288 168 L282 180 L300 165 L287 184 L303 170Z M247 221 Q254 206 273 204Z',
             'M253 207 Q289 194 311 148 M257 195 Q285 185 309 148 M251 214 Q295 196 313 149 M265 179 L301 154']
        ]
        for(const [i,[shape,band,spot,rays]] of fins.entries()){
            const vane=part('lobe'+i,313,144,{r:i?[0,9,1,21,29,10,0]:[0,1,-14,19,8,27,0],delay:.027+i*.042},tail)
            skin(vane,shape,[222,160,269,212,'#eec18d','#fff1d3','#dab588','#f8d1a1'])
            line(vane,shape,ink,.48)
            detail(vane,band,navy)
            detail(vane,spot,red)
            detail(vane,rays,null,'#503118',.51)
        }
        paint(tail,oval(313,144,6.02),[309,141,317,148,'#72401c','#f8c663','#73401d'],ink,.66)
        paint(tail,oval(313,144,3.8),null,ink,.73)
        line(tail,'M311 142 L315 146',ink,1.23)
        const lid=part('blink',229.3,30.3,{sy:[[0,.02],[.186,.02],[.245,1],[.292,.02],[.71,.02],[.774,1],[.829,.02],[1,.02]],a:[.02,.93,1,.8,.81,.94,.8,.02]})
        paint(lid,oval(229.3,30.3,4.24),[226,29,232,33,'#fbce89','#d7a566','#a46929'],ink,.26)
        line(lid,'M225.5 31 Q230 34 233 30',ink,.71)
    },

    sfsilkrelay({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('舞者抬肘、翻腕，一手上托，一手探向云端。肩上的绯绫向上翻卷，腰间金坠跟着轻摆。','扬手','翻腕','绫带回旋',[.213,.482,.748])
        const jade='#294941',dark='#292928',light='#f8d096',gold='#d99c4e',silk='#b7502b'
        const plaster=[184,78,223,188,'#2e4840','#2d473e','#2c463f','#2d453d','#324b43']
        const skinTone=[199,80,198,90,'#f7dbac','#d4986c','#bf7e5c']
        patch('M175 92 L179 77 L194 75 L220 83 L237 79 L244 86 L223 98 L201 86Z',plaster,-129,0)
        patch('M285 23 L309 28 L311 43 L304 65 L274 77 L273 68 L295 56 L303 35 L285 36Z','#273e38',-158,0)
        patch('M244 89 C235 104 193 96 174 120 C165 155 218 169 230 175 L261 175 Q290 199 302 192 L311 178 Q285 181 268 161 C245 146 206 147 197 132 Q187 117 216 115 Q232 115 244 102Z',plaster,-151,0)
        const jadeCloth=[273,68,299,63,'#803021','#8c3926','#375846','#3c5a45']
        const copper=[233,84,236,95,'#ddab65','#8a4827','#6a281b','#3a261c']
        const lower=part('leftarm',243,85,{r:[0,7,20,24,9,-4,5,0]})
        const elbow=part('leftelbow',222.5,91.4,{r:[0,3,16,21,8,-12,-16,0],delay:.036},lower)
        const hand=part('leftwrist',201.9,81.4,{r:[0,22,46,27,-24,-42,8,0],delay:.085},elbow)
        const rear=part('rightarm',275,70,{r:[0,7,17,22,13,1,5,0]})
        const upper=part('rightelbow',299,60,{r:[0,5,-9,-3,8,4,0],delay:.041},rear)
        const fingers=part('rightwrist',306.4,38.4,{r:[0,-12,-28,19,45,11,0],delay:.079},upper)
        skin(rear,'M273 66 L296 57 L300 64 L276 76Z',jadeCloth,dark,.44)
        skin(upper,'M295 59 Q304 43 304 37 L309 38 L303 61Z','#50634a',dark,.51)
        line(upper,'M295 59 Q304 43 304 37 L309 38 L303 61Z',gold,.36)
        detail(rear,'M278 68 L296 59 L293 63 L282 70 M280 71 L297 62',null,gold,.66)
        detail(upper,'M297 58 L304 45 L304 55 L308 40 M301 58 L303 53',null,gold,.56)
        skin(fingers,'M304 39 C310 31 294 31 293 34 L296 30 L289 33 L294 28 L288 26 Q296 25 308 32 L308 40Z',[302,28,304,38,'#ffd89e','#c9835c','#e4b284'],'#6d4228',.38)
        detail(fingers,'M293 31 Q296 27 304 31 M293 34 L295 31 L301 31',null,'#99512c',.44)
        line(upper,'M304 37.6 L308.6 38.6',gold,1.42)
        const medallion=(g,x,y)=>{
            paint(g,oval(x,y,4.58),[x-2,y-3,x+2,y+3,'#f3bb71','#995225','#c68835','#542a13'],dark,.51)
            paint(g,oval(x,y,3.34),jade,gold,.52)
            paint(g,oval(x,y,1.69),gold,light,.31)
            line(g,`M${x-4} ${y} L${x-2} ${y} M${x+2} ${y} L${x+4} ${y}`,light,.6)
        }
        medallion(upper,299,60)
        patch('M260 147 L267 150 L277 160 L267 166 L259 160Z',plaster,-137,0)
        const broad=[204,107,204,148,'#a04b2b','#c36d43','#97482c','#813925']
        const bend=part('sleeve',244,91,{r:[0,6,11,5,-4,-6,2,0],sy:[1,.83,.92,1.04,1]})
        const ribbon=part('sash',198,112,{r:[0,-6,-8,4,6,-2,0],delay:.078},bend)
        const wave=part('billow',204,155,{r:[0,6,-2,-9,5,7,0],delay:.114},ribbon)
        const end=part('train',260,171,{r:[0,-7,11,17,-5,-8,0],delay:.186},wave)
        skin(end,'M250 164 C277 166 279 183 308 178 Q308 192 269 176 L246 170Z',broad,silk,.42)
        detail(end,'M264 172 Q286 186 305 180 M271 178 Q287 188 300 185',null,'#c78250',.41)
        skin(wave,'M190 141 C215 157 247 143 274 174 C254 173 229 181 194 158Z',broad,silk,.42)
        detail(wave,'M198 148 Q223 172 270 173 Q237 154 198 148 M206 153 Q245 168 252 173',null,gold,.44)
        skin(ribbon,'M204 112 C186 124 198 146 209 159 C174 152 168 121 204 112Z',broad,silk,.44)
        detail(ribbon,'M204 113 C178 117 172 151 207 156 Q183 142 204 113',null,gold,.48)
        skin(bend,'M244 89 C237 120 185 94 175 133 Q186 116 213 115 Q242 115 247 90Z',broad,silk,.41)
        detail(bend,'M178 123 Q194 107 215 109 Q232 109 244 97 M183 122 L203 111',null,light,.58)
        skin(lower,'M222 87 Q236 84 240 78 Q247 77 247 90 L222 96Z',copper,dark,.46)
        detail(lower,'M225 88 L235 84 L243 89 L223 94Z',jade)
        detail(lower,'M226 92 Q234 84 238 89 L226 94 M239 80 L246 88',null,gold,.63)
        skin(elbow,'M202 79 L222 87 L224 96 L201 84Z',[209,82,211,93,'#768064','#32493f','#1c352e'],dark,.42)
        detail(elbow,'M205 82 L218 86 L221 90 L210 85 L215 90 M212 87 L219 91',null,gold,.63)
        medallion(elbow,222.4,91.4)
        skin(hand,'M202 79 C194 75 192 78 185 80 L191 80 L187 83 L182 79 Q183 83 187 84 L179 86 L186 86 L182 90 L195 82 L201 84Z',skinTone,'#58301d',.33)
        detail(hand,'M186 85 L192 82 Q194 79 198 80 M187 83 L193 78',null,'#a16143',.42)
        line(elbow,'M201 84 L202 79',gold,.93)
        const chain=part('tassel',264,132,{r:[0,-5,-23,-7,19,8,-15,0],delay:.047})
        const tip=part('pendant',264,147,{r:[0,-21,-4,24,14,-8,0],delay:.148},chain)
        line(chain,'M263 132 L262 139 L264 148 M265 133 L265 145',gold,.7)
        paint(chain,'M261 132 L265 132 L265 138 L262 138Z',jade,gold,.74)
        line(tip,'M264 147 L266 160 L265 156 L263 149 L265 158 M265 148 Q268 156 273 159',gold,.73)
        paint(tip,oval(266,161,.57)+oval(274,159,.51),light)
    },

    sfbrassblue({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('小铜人用脚尖打着拍子，双手跟着萨克斯的起伏按下音键。喇叭口扬起，金色舞台灯从管壁上滑过。','轻点脚尖','仰起铜管','落下音键',[.171,.321,.755])
        const stage=[270,29,269,129,'#a9672a','#723f1f','#52301d','#351e18','#2b1d1c','#281b1b']
        const flame=[238,65,249,101,'#904b13','#ffa917','#fdde73','#b1660e','#683304','#efa61c']
        const ivory=[282,74,305,80,'#f9daa6','#d5a566','#ffdfa8','#c99657']
        const gold='#cb7f1b',dark='#281412',rim='#ffe7a8',ink='#0a0e17'
        patch('M274 29 Q287 28 298 31 L298 36 L284 36 L281 43 L278 67 L285 71 L284 91 L279 101 L271 103 L254 104 L255 118 L246 131 L222 124 L220 89 L249 65 L252 74 L259 48 L267 36Z',stage)
        patch('M237 62 L251 60 L253 97 L225 98Z',[240,63,246,100,'#573422','#472a1a','#361f1a'])
        patch('M203 81 Q212 70 238 61 L220 111 Q197 110 203 81Z',[215,88,231,94,'#0b0f1b','#12111c','#17151c','#1c181c'])
        patch('M246 129 L253 94 L270 101 L259 128Z','#2d1d1a')
        patch('M297 93 L324 55 L332 60 Q314 91 305 98Z',[315,63,317,96,'#714420','#57331c','#42281c'])
        patch('M274 69 L287 71 L308 87 L304 95 L273 78Z',[278,73,294,87,'#55311d','#49271b'])
        const pivot=[300.7,33.8],deg=Math.PI/180
        const bend=t=>Math.sin(Math.PI*t)**2*(7+14*Math.sin(4*Math.PI*t-1.9))
        const rotate=(x,y,d)=>{
            const a=d*deg,u=x-pivot[0],v=y-pivot[1]
            return [pivot[0]+u*Math.cos(a)-v*Math.sin(a),pivot[1]+v*Math.cos(a)+u*Math.sin(a)]
        }
        const sax=part('sax',...pivot,{r:bend})
        const lower=part('rearhand',283,94,{r:t=>{
            const [x,y]=rotate(265.8,96,bend(t))
            return Math.atan2(94-y,283-x)/deg+6.63
        },sx:t=>{
            const [x,y]=rotate(265.8,96,bend(t))
            return Math.hypot(283-x,94-y)/17.3
        }})
        skin(lower,'M283 90 L267 92 L267 100 L283 98Z',ivory,dark,.4)
        detail(lower,'M267 92 L270 92 L269 100 L267 100Z','#a0642d')
        paint(sax,'M265 90 L269 93 L266 98 L255 98 L254 95 L262 94Z',flame,dark,.49)
        const bell='M212.5 91.5 Q227 90 229 115 C230 131 249 130 253 117 L278 38 C281 31 289 37 300 34 L300 33 Q277 24 274 38 L245 113 Q238 123 240 110 L249 69Z'
        skin(sax,bell,flame,dark,.58)
        detail(sax,'M218 92 Q232 94 233 116 C236 128 245 125 248 114 L276 38 M239 118 L244 78 M225 95 L235 108 L230 90Z',null,rim,1.05)
        detail(sax,'M248 118 L276 41 M233 110 L237 86 M226 89 L230 98',null,'#763a09',1.05)
        skin(sax,'M212.5 91 C213 85 247 65 249 69 Q253 75 222 90 Q214 94 212.5 91Z',[220,81,245,79,'#d48e23','#ffdb60','#a55209','#4e2904'],rim,.64)
        detail(sax,'M228 77 L232 85 L237 81 L234 74Z','#ffc954')
        const keyFill=(x,y)=>[x-2,y-2,x+2,y+2,'#ffda69','#ab6408','#e19316']
        for(const [i,[x,y]] of [[261,71],[259.3,78.6],[256,85.4],[251.8,98],[247.5,107]].entries()){
            const pad=part('key'+i,x,y,{sy:[1,.32,.84,1,.4,.89,.36,1],delay:.033*i},sax)
            paint(pad,oval(x,y,2.11,2.43),keyFill(x,y),rim,.33)
        }
        const glint=part('shine',229,79,{a:t=>Math.min(1,Math.max(0,bend(t)/14)),x:[0,5,-3,2,0]},sax)
        paint(glint,'M222 79 L228 78 L230 72 L231 78 L237 80 L231 81 L229 88 L228 81Z','#fff4bf')
        line(sax,'M268 94 L264 92 L258 93 M267 97 L261 97 L256 98',gold,1.57)
        line(sax,'M268 93 L264 91 L258 92 M267 96 L261 96 L256 97',rim,.49)
        // 嘴与吹口固定，金属手掌锁在按键上。由掌心位置反解肘轴。
        const x=324.8,y=58.5,u=304.3,v=90,h=279.1,j=72
        const a=Math.hypot(u-x,v-y),b=Math.hypot(h-u,j-v)
        const angles=t=>{
            const [p,q]=rotate(h,j,bend(t)),dx=p-x,dy=q-y,l=Math.hypot(dx,dy)
            const high=Math.atan2(dy,dx)-Math.acos((l*l+a*a-b*b)/(2*l*a))
            return [high/deg,Math.atan2(dy-a*Math.sin(high),dx-a*Math.cos(high))/deg]
        }
        const shoulder=part('elbow',x,y,{r:t=>angles(t)[0]-angles(0)[0]})
        const forearm=part('forearm',u,v,{r:t=>angles(t)[1]-angles(0)[1]-angles(t)[0]+angles(0)[0]},shoulder)
        paint(null,'M292 61 L311 56 L323 61 L297 89 L287 85Z',[295,70,317,85,'#fee6c7','#e8b36c','#ad7443'])
        paint(null,'M286 81 L312 53 L318 55 L305 59Z','#3b2c25')
        skin(shoulder,'M327 58 L306 93 L300 88 L321 58Z',ivory,dark,.44)
        detail(shoulder,'M323 62 L305 90',null,'#ffeec1',.76)
        skin(forearm,'M279 69 L307 87 Q309 93 304 94 L275 76Z',[281,71,277,77,'#ffe1b4','#fae4bb','#cb924d'],dark,.43)
        detail(forearm,oval(304.4,90.3,2.32,2.86),gold,rim,.32)
        detail(forearm,oval(281,77,.76)+oval(283.5,78.7,.78),gold)
        skin(sax,'M278 70 L269 56 L262 55 L259 65 L276 74Z',[266,55,274,73,'#e2aa42','#995c13','#df9a34','#723f12'],dark,.5)
        for(let i=0;i<3;i++){
            const key=part('valve'+i,272,62,{r:[0,-12,2,12,-5,7,0],delay:i*.091},sax)
            const path=`M${261+i} ${65-i*4} L${264+i} ${63-i*4} L${270+i} ${65-i*3}`
            line(key,path,dark,2.42)
            line(key,path,'#e3a841',1.28)
        }
        const tap=part('toe',278.3,220,{r:t=>8*Math.sin(4*Math.PI*t)**2})
        patch('M246 223 L260 215 L274 207 L281 211 L281 224 L245 224Z',[263,209,263,224,'#492316','#df8b25','#f8ae39','#de8e29'])
        skin(tap,'M247 222.5 Q264 217 273 207 L280 210 L281 220 L274 220 L271 219 L266 222Z',[272,210,275,223,'#8f5721','#36201c','#130e11','#392321'],dark,.54)
        detail(tap,'M259 218 L270 210 L273 213 L265 218Z',gold)
        line(tap,'M265 214 L268 216 M267 212 L270 214 M269 210 L272 212',rim,.44)
    },

    sforbittea({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('瓷衣旅人低下头，一手握住壶柄，一手托起壶底。琥珀色茶珠从壶嘴依次飘落，在杯中漾开细纹。','托壶','斟茶','茶面荡开',[.203,.424,.719])
        const sky=[223,52,320,122,'#e8b8be','#e6b5bc','#e5b3b9','#e3b3b9']
        const cream=[242,94,249,122,'#c88878','#fff8e5','#ecc1a3','#bc8462']
        const gold='#c67c1e',rim='#ffde74',navy='#292655',rose='#cf4969',white='#fff9ef'
        const mount=[256,89],deg=Math.PI/180
        patch('M208 124 L217 105 L229 104 L239 83 L249 82 L252 77 L269 77 L279 87 L277 101 L269 108 L280 113 L280 125 L247 125 L229 120 L216 120 L216 128 L209 127Z',sky)
        patch('M274 47 Q309 26 327 39 Q347 51 333 80 L327 85 L308 83 L287 85 Q277 75 274 47Z',[311,35,317,85,'#e2b1b8','#e3afb8','#e5b3bc'])
        const head=part('nod',310,82,{r:[0,-7,-12,-6,3,-2,0]})
        const visor=[287,46,305,76,'#ffefb0','#e3ac4f','#683306','#c68931','#f2b653']
        skin(head,'M286 49 Q293 33 318 38 Q339 39 337 61 Q337 76 327 83 Q307 80 291 87 Q270 74 286 49Z',[292,35,317,84,'#ffe3bf',white,'#dbbfa4','#916047'],gold,.51)
        detail(head,'M286 49 C297 44 318 73 291 85 C277 82 277 60 286 49Z',visor,gold,.92)
        detail(head,'M292 49 L295 55 L287 69 L285 63Z','#cfffebaa')
        detail(head,'M308 39 L300 44 L314 58 L316 50 L311 47 L309 51 L305 45 L313 39 M312 81 Q330 77 336 61 L330 62 L328 68 L322 72 L322 76 L317 74Z',navy,gold,.47)
        detail(head,oval(314,67,7.12),[309,61,319,72,'#7e410d','#ffda68','#bc7308'],gold,.52)
        detail(head,oval(314,67,4.36),cream,rim,.62)
        detail(head,oval(316.7,49.3,2.13)+oval(319.4,51.3,3.34)+oval(322.2,48.1,2.92)+oval(319,47.3,2.1),rose)
        detail(head,oval(319.4,49.2,1.54),null,white,.53)
        skin(null,'M288 86 Q308 80 329 82 L329 85 Q307 83 289 90Z',[289,84,322,86,gold,rim,'#77431e'],gold,.38)
        const pour=t=>Math.sin(Math.PI*t)**2
        const tilt=t=>-23*pour(t)+7*Math.sin(2*Math.PI*t)*Math.sin(Math.PI*t)
        const left=t=>-12.2*pour(t),rise=t=>-8*pour(t)-3*Math.sin(2*Math.PI*t)
        const pos=(x,y,t)=>{
            const a=tilt(t)*deg,u=x-mount[0],v=y-mount[1]
            return [mount[0]+left(t)+u*Math.cos(a)-v*Math.sin(a),mount[1]+rise(t)+v*Math.cos(a)+u*Math.sin(a)]
        }
        const reach=part('sleeve',283,93,{r:t=>21*pour(t)+5*Math.sin(2*Math.PI*t),sx:t=>1+.39*pour(t)})
        paint(reach,'M257 86 Q267 77 287 86 L283 104 Q265 105 257 94Z',[269,82,266,99,'#fffaf0','#f1dfce','#be916a'],gold,.41)
        skin(reach,'M270 82 L286 85 L282 104 L268 99Z',navy,gold,.42)
        detail(reach,'M273 83 Q279 91 271 99 M275 83 L277 87 L282 85 L280 93 L276 96 L279 101',null,rim,.53)
        const pot=part('pour',256,89,{x:left,y:rise,r:tilt})
        skin(pot,'M251.8 88 Q253 76 267 80 Q277 83 271 95 Q269 99 258 93Z',[256,81,263,94,'#fbf4e9','#ffd9b1','#ad7441'],gold,.45)
        detail(pot,'M254 88 Q256 82 261 82 L264 84 Q258 84 258 88 M266 81 Q270 87 265 94',null,'#be8066',.52)
        const porcelain='M218 112 Q219 104 228 107 L235 110 Q231 102 241 98 L252 93 Q272 100 263 114 Q259 119 247 124 L237 121 Q229 122 226 113 Q223 107 218 112Z'
        skin(pot,porcelain,cream,gold,.42)
        detail(pot,'M231 114 L240 117 Q247 122 258 114 M236 102 Q239 110 243 117 Q245 120 249 117',null,rim,.73)
        detail(pot,oval(251,107,5.47,4.29)+oval(248,105,2.62)+oval(254,104,2.61),[248,102,255,110,'#ff9eac',rose,'#9d234c'])
        detail(pot,'M248 106 Q254 100 254 107 Q252 109 250 107 Q252 105 253 106',null,'#ffdee7',.62)
        detail(pot,'M247 110 Q241 106 241 112 L246 112Z M255 106 L258 102 L260 104 L257 108Z','#58743a')
        line(pot,'M265 106 C269 87 257 83 255 89 L257 94',gold,1.52)
        line(pot,'M265 105 C269 87 257 83 255 89',rim,.5)
        const lid=part('lid',249,96.1,{r:[0,1,2,4,0,1,0],y:[0,-.4,-.3,-.73,0,.34,0]},pot)
        skin(lid,'M232 102 Q234 90 246 90 Q255 90 254 93 Q249 99 232 102Z',cream,gold,.47)
        paint(lid,oval(239.6,89.1,2.37),[238,87,241,90,'#ffdf7e','#aa5515','#fce181'],gold,.51)
        line(lid,'M232 102 Q243 101 254 92',gold,.74)
        // 托壶的手掌随壶底走，前臂始终连着护腕。
        const contact=t=>pos(271,117,t)
        const arm=part('support',292,116,{r:t=>Math.atan2(116-contact(t)[1],292-contact(t)[0])/deg+2.726,sx:t=>Math.hypot(292-contact(t)[0],116-contact(t)[1])/21.02})
        paint(arm,'M267 111 L290 106 L299 122 L271 124Z',[279,107,282,123,'#fffcf5','#edd3c0','#c18456'],gold,.34)
        skin(arm,'M275 109 L289 104 L301 122 L291 124 L277 124Z',navy,gold,.63)
        detail(arm,'M282 108 Q282 114 287 111 Q295 120 285 121 L279 116Z',null,gold,1.1)
        skin(pot,'M258 119 L263 116 Q260 112 267 110 L274 110 L278 122 Q266 126 258 119Z',[267,110,268,124,'#fff9ef','#f8dfcc','#daa383'],'#b68666',.33)
        detail(pot,'M260 119 L268 120 M263 118 L269 118 M265 116 L270 116',null,'#b06c44',.36)
        skin(null,'M283 99 Q292 89 306 89 Q326 90 319 110 L305 122 L293 124 L289 111Z',[289,89,306,121,'#fff6ea','#ead7c8','#b78557'],gold,.42)
        detail(null,oval(308,104,5.25)+oval(313,101,2.28),rose)
        detail(null,oval(308,104,3.27),null,'#ffbaba',.84)
        detail(null,'M304 103 Q299 101 299 98 Q302 99 304 103 M311 108 Q315 105 316 108 L312 109Z','#546931')
        detail(null,'M303 105 Q309 100 312 104 Q315 107 310 109 M309 100 Q315 102 314 105',null,'#f7b6bf',.53)
        detail(head,'M314 50 Q309 47 310 45 Q314 45 314 50 M323 51 L326 55 Q322 56 322 52Z','#4f7227')
        detail(head,'M301 42 Q302 45 308 44 L307 47 L309 52 L315 56 M325 77 L329 72 L333 72',null,rim,.66)
        const amber=[214,120,218,125,'#fffce2','#b8580c','#fed070','#a84f12']
        for(let i=0;i<3;i++){
            const phase=t=>(2*t+i/3)%1
            const velocity=t=>Math.min(1,Math.max(0,phase(t)*11-.61),Math.max(0,(1-phase(t))*11-.61))
            const drop=part('drop'+i,215,123.1,{
                x:t=>pos(218,112,t)[0]-215-2*phase(t),
                y:t=>{const p=pos(218,112,t)[1];return p-123.1+phase(t)**1.83*(135-p)},
                a:t=>velocity(t)*(i===2?1:Math.min(1,1.3*pour(t))),sx:t=>.38+velocity(t)*.53,sy:t=>.64+velocity(t)*.5
            })
            paint(drop,oval(215,123,2.54,2.58),amber,'#aa6b29',.36)
            paint(drop,oval(214,122,.69),white)
        }
        const ripple=part('saucer',216,134.9,{a:[0,.6,.89,.61,.95,.73,0],sx:[.6,.87,.92,.94,.97,1,.6],sy:[.5,.74,1.14,.73,1,.53,.5]})
        paint(ripple,oval(216,134.9,11.53,1.36),[214,133,217,136,'#985418','#e8972e','#9e4c0d'])
        paint(ripple,oval(216.1,134.4,4,.71),null,cream,.29)
    },

    sfsunsignet({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('圣甲虫收拢三层珐琅翼，又振翅托起日轮。背甲的齿轮啮合，七条金链依次荡回中央。','敛翼','托起日轮','金坠回摆',[.303,.504,.779])
        const gold='#ffc767',shade='#63330a',white='#fff6c7',blue='#101c4b'
        const velvet=[271,0,271,113,'#001309','#021307','#001009','#010d06']
        const metal=(x,y)=>[x-2,y-2,x+2,y+2,'#ffdb71','#fff9c0','#e28d26','#874107','#ffbf4f']
        const mirror=(s,i)=>!i?s:s.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,
            (_,a,b)=>(540.85+.038*Math.max(0,b-70)-a)+' '+b)
        const rim=(s,i)=>!i?s:s.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g,(_,a,b)=>(542.65-a)+' '+b)
        for(const i of [0,1]){
            patch(mirror('M180 38 L192 8 L206 3 Q208 38 238 55 L239 64 L251 78 L251 86 L247 91 L247 95 Q238 97 234 100 L227 109 L205 106 L180 83Z',i),velvet)
            patch(rim('M235 61 L246 29 L255 23 L263 34 L254 50 L245 61 L254 73 L250 78 L235 69Z',i),velvet)
        }
        patch(oval(270.5,33.7,23.6,20.7),velvet)
        const jade=[
            'M204.1 6 Q204 22 212.7 36 Q194 19 204.1 6Z',
            'M197.1 11.8 Q201 27 210 38.1 Q191 28 197.1 11.8Z',
            'M191.4 19.4 Q199 34 207.7 41 Q186 34 191.4 19.4Z',
            'M187.1 29 Q197 40 205.1 45.4 Q185 40 187.1 29Z',
            'M205 46 Q215 49 225 53 L230 62 Q213 58 205 46Z',
            'M203 54 Q216 58 226 60 L232 63 Q211 64 203 54Z'
        ]
        const coral=[
            'M184 39.2 Q197 55 215 56 L218 61 Q180.5 55 184 39.2Z',
            'M182.6 51 Q197 60 217 62.3 L222 65.7 Q185 67 182.6 51Z',
            'M182.7 61.8 Q197 67 219 67 L223 70 Q187 77 182.7 61.8Z'
        ]
        const lapis=[
            'M184.6 72.7 Q199 74 222 71 L216 75 Q190 86 184.6 72.7Z',
            'M188.7 83.1 Q206 81 223 75 L219 80 Q194 93 188.7 83.1Z',
            'M195 92 Q211 87 225 78 L221 84 Q202 100 195 92Z',
            'M202.4 98.8 Q218 90 228 81 L225 87 Q210 105 202.4 98.8Z',
            'M210.5 103.4 Q223 92 231 83 L230 89 Q217 108 210.5 103.4Z',
            'M219.3 106.4 Q229 95 236 85 L238 87 Q228 107 219.3 106.4Z'
        ]
        const upper=[
            'M213.5 35.6 Q218 43 227 50 L228 55 Q208 46 213.5 35.6Z',
            'M211.6 44.3 Q220 52 229 55 L230 59 Q210 54 211.6 44.3Z',
            'M212.2 50.7 Q220 56 230 58 L231 62 Q213 61 212.2 50.7Z',
            'M214 56 Q223 60 231 60 L233 65 Q217 64 214 56Z',
            'M216 61.2 L232 63 L234 67 Q218 68 216 61.2Z'
        ]
        const lower=[
            'M203 59.5 L226 62 L231 67 Q205 68 203 59.5Z',
            'M204.8 66 L227 66 L231 69 Q207 74 204.8 66Z',
            'M207.8 72 L229 69 L232 71 Q213 80 207.8 72Z',
            'M210 76.8 L231 70 L234 73 Q216 86 210 76.8Z',
            'M214.8 80.3 L231 73 L236 74 Q219 88 214.8 80.3Z',
            'M219.2 84.6 L234 75 L238 77 Q222 90 219.2 84.6Z',
            'M225.4 87 L237 76 L240 80 Q232 91 225.4 87Z',
            'M230.7 89 L238 78 L244 81 Q238 91 230.7 89Z',
            'M236.3 91 L242 80 L247 82 Q243 92 236.3 91Z',
            'M242 91 L245 81 L249 82 Q249 91 242 91Z'
        ]
        const greens=['#53ddd4','#0d867f','#56bda7','#09535a']
        const reds=['#ee751b','#a62c12','#e36621','#75271e']
        const blues=['#3a72bb','#112055','#263e89','#060d30']
        for(const i of [0,1]){
            const side=i?1:-1,x=n=>i?541-n:n
            const axle=part('axle'+i,x(249),81,{r:[0,3,13,8,.4,6,10,3,0].map(d=>d*side),sx:[1,.95,.79,.865,.953,.9,.84,.94,1]})
            const outer=part('azure'+i,x(225),66,{r:[0,3,20,15,0,8,13,1,0].map(d=>d*side),delay:.041},axle)
            const rear=part('indigo'+i,x(232),82,{r:[0,-2,-3,-1,-2,-2,-4,-2,0].map(d=>d*side),delay:.068},axle)
            const plates=(g,rows,colors,y,h)=>{
                const tint=[x(194),y,x(222),y+h,...colors]
                skin(g,mirror(rows.join(' '),i),tint,gold,.54)
            }
            paint(axle,mirror('M214 47 Q225 55 234 58 Q228 75 250 78 L247 87 Q213 86 203 54Z',i),'#302213')
            plates(rear,lapis,blues,77,21)
            plates(axle,coral,reds,48,24)
            const bridle=mirror('M213 36 L224 49 L222 58 Q212 57 203 53Z',i)
            paint(outer,bridle,[x(209),37,x(221),56,shade,'#d59635','#653717','#351908'],gold,.45)
            const hinges=[[211.8,35,220,47],[209,37,219,49],[206.6,40.7,217,51],[204.4,44.8,219,55]]
            const wire=hinges.map(([a,b,c,d])=>`M${x(a)} ${b} L${x(c)} ${d}`).join(' ')
            line(outer,wire,shade,2.3)
            line(outer,wire,gold,.93)
            paint(outer,hinges.map(([a,b])=>oval(x(a),b,1.53)).join(' '),metal(x(208),39),shade,.45)
            plates(outer,jade,greens,17,37)
            detail(outer,mirror('M204 9 L204 23 L209 31 M197 16 Q197 28 205 33 M192 24 Q195 34 201 36 M189 34 L196 40',i),null,'#91e7d6',.84)
            plates(axle,lower,reds,63,23)
            plates(outer,upper,greens,41,29)
            skin(axle,mirror('M225 49 L234 56 Q227 74 253 78 L252 85 Q221 83 225 49Z',i),[x(221),57,x(245),76,'#cf7228','#0d7c7f','#142d53','#127576'],gold,.75)
            detail(axle,mirror('M226 52 Q224 78 251 82 M225 55 L232 59 M225 61 L232 62 M226 66 L233 65 M228 70 L234 68 M231 74 L236 70 M234 77 L239 72 M238 80 L242 74 M242 82 L245 76 M247 84 L249 78',i),null,gold,.71)
            paint(axle,oval(x(226),55,1.56)+oval(x(231),73,1.35)+oval(x(245),81,1.33),metal(x(227),56),shade,.28)
        }
        // 两个肘轴由同一对握点反解，金爪始终扣在太阳石外缘。
        const phase=t=>2*Math.PI*t
        const dx=t=>1.87*Math.sin(phase(t))*Math.sin(phase(t)/2)**2
        const dy=t=>-5.43*Math.sin(phase(t)/2)**2+4.49*Math.sin(phase(t))**2
        const sun=part('sun',270.8,33.5,{x:dx,y:dy})
        const glow=part('light',270.8,33.5,{a:[0,.23,.05,.63,1,.4,.16,.55,0]},sun)
        for(const r of [27,25,23,21,20,19])paint(glow,oval(270.8,33.5,r),'#09ff9426')
        paint(sun,oval(270.8,33.5,18.4),[257,24,280,49,'#ffa44d','#dc5909','#ffcd66'],gold,.64)
        const orb=part('sunstonespin',270.8,33.5,{r:[0,8,53,123,206,301,352,360]},sun)
        skin(orb,oval(270.8,33.5,16.01),[263,17,282,49,'#ffca92','#ec6e1b','#ffb623','#df5108','#ff9723'])
        detail(orb,'M258 32 L268 21 L265 29 L275 24 L270 33 L281 30 L268 43 L278 37 M259 42 L269 32 L265 38',null,'#baffc53e',.86)
        paint(sun,'M257 29 Q266 15 280 21 Q270 11 257 25Z','#84fff9d6')
        paint(glow,'M260 24 L263 23 L266 17 L266 23 L272 24 L266 25 L263 32 L263 26Z',white)
        for(const i of [0,1]){
            const sign=i?1:-1,x=n=>i?542.65-n:n
            const a=x(252),b=x(240),c=x(248)
            const u=Math.hypot(12,15),v=Math.hypot(8,15)
            const angles=t=>{
                const h=c-a+dx(t),k=dy(t)-30,l=Math.hypot(h,k)
                const shoulder=Math.atan2(k,h)+sign*Math.acos((l*l+u*u-v*v)/(2*l*u))
                const wrist=Math.atan2(k-u*Math.sin(shoulder),h-u*Math.cos(shoulder))
                return [shoulder,wrist-shoulder].map(d=>d*180/Math.PI)
            }
            const atRest=angles(0)
            const arm=part('arm'+i,a,77,{r:t=>angles(t)[0]-atRest[0]})
            const elbow=part('elbow'+i,b,62,{r:t=>angles(t)[1]-atRest[1]},arm)
            const gear=part('clock'+i,x(257.1),110.1,{r:[0,41,54,138,214,245,321,360].map(d=>d*sign)})
            skin(arm,rim('M248 79 L238 66 L241 60 L256 75Z',i),[x(242),69,x(247),64,shade,gold,white,'#ad5e0a',shade],shade,.53)
            skin(elbow,rim('M237.6 61.7 L245.5 46 L250.6 47 L243 63Z',i),[x(241),53,x(247),56,shade,'#d27e19',white,gold,shade],shade,.47)
            paint(elbow,oval(b,62,3.36),metal(b,62),shade,.48)
            paint(elbow,oval(b,62,1.57),shade,gold,.73)
            line(elbow,rim('M244.4 49 L249.6 51',i),gold,2.13)
            line(elbow,rim('M244.4 49 L249.6 51',i),blue,1.31)
            const claw=rim('M246.3 46 Q245 34 253.8 26 L253.9 29 Q248 34 250.6 42 L255.8 36.4 Q255.2 44.5 249 47Z',i)
            skin(sun,claw,[x(246),36,x(254),38,shade,gold,white,'#ba6707',shade],gold,.35)
            detail(sun,rim('M246 36 L250 37 M248 31 L252 33 M251 39 L254 41',i),null,shade,.44)
            paint(sun,oval(c,46.5,1.83),metal(c,46),shade,.42)
            const collar=rim('M248 87 Q253 83 262 87 L261 88 L248 95Z',i)
            skin(null,collar,[x(247),90,x(260),90,'#0a1645','#334989','#192044'])
            line(null,rim('M248 95 Q248 83 260 86',i),gold,.49)
            paint(arm,oval(a,77,3.43),metal(a,77),shade,.47)
            paint(arm,oval(a,77,1.99),blue,gold,.58)
            skin(gear,oval(x(257.1),110.1,4.62),[x(253),106,x(261),114,'#379491','#53341a','#b47226','#1c776d'],gold,.45)
            detail(gear,rim('M257 106 L257 114 M253 110 L261 110 M254 107 L260 113 M254 113 L260 107',i),null,gold,.61)
            paint(gear,oval(x(257.1),110.1,1.14),shade,gold,.41)
        }
        patch('M242 137 L249 126 Q256 151 271 150 Q289 150 293 126 L301 138 L301 182 L277 226 L265 226 L242 182Z',velvet,-169,0)
        const roots=[[252,128,246,141,179],[254.6,141,253.9,154,193],[262,147,261.5,168,204],[271.1,151,271.1,155,222],[281,147,280.9,168,204],[288,141,288.5,154,193],[291,128,296.6,141,179]]
        for(const [i,[x,y,u,v,w]] of roots.entries()){
            const d=Math.abs(i-3),span=i===3?21:d===1?15:10
            const rod=part('chain'+i,x,y,{r:[0,4,-8,-14,7,12,-6,-3,0],delay:i*.018})
            const bead=part('drop'+i,u,v,{r:[0,-2,3,6,-2,-8,1,5,0],delay:.089+i*.019},rod)
            const goldChain=`M${x} ${y} Q${u} ${y+4} ${u} ${v}`
            line(rod,goldChain,gold,1.18)
            line(rod,goldChain,shade,.51)
            paint(rod,oval(x,y,1.28)+oval(u,v-2,1.16),shade,gold,.62)
            line(bead,`M${u} ${v} L${u} ${w}`,gold,1.14)
            const gem=oval(u,v+span*.47,d===0?3.11:2.46,span*.48)
            skin(bead,gem,[u-2,v,u+2,v,shade,...(d===2?reds:greens),gold],gold,.49)
            detail(bead,`M${u-.84} ${v+2} L${u-.84} ${v+span*.59}`,null,white,.48)
            paint(bead,oval(u,v+span+1,1.41)+oval(u,w-1,1.77),metal(u,w-1),shade,.35)
            const end=`M${u} ${v+span+2} Q${u-6} ${w-4} ${u} ${w-5} Q${u+6} ${w-4} ${u} ${v+span+2}Z`
            skin(bead,end,[u-2,v,u+3,v,shade,...(d===0||d===2?blues:[gold,white,'#b77612']),shade],gold,.44)
            if(d===0||d===2){
                const z=w-6,j=d===0?7.4:4.9,neck=d===0?14:7
                const fan=`M${u-2} ${z-neck} L${u-j} ${z-5} Q${u} ${z+4} ${u+j} ${z-5} L${u+2} ${z-neck}Z`
                skin(bead,fan,[u-j,z,u+j,z,shade,...(d===0?greens:[gold,white,'#af6317']),shade],gold,.46)
                detail(bead,`M${u-1} ${z-neck+1} L${u-j*.53} ${z-3} M${u} ${z-neck+1} L${u} ${z-2} M${u+1} ${z-neck+1} L${u+j*.53} ${z-3}`,null,gold,.48)
            }
        }
    },
}

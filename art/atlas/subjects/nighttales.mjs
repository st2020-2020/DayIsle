// 夜谣。用云层、衣摆、倒影和星屑补足主体动作前后的惯性。
import {arc,field,point,seeds,shine,star,tau,ripple} from './stellar-light.mjs'

function polygonStar(x,y,r,angle=-Math.PI/2) {
    let d=''
    for(let i=0;i<10;i++) {
        const s=i%2?r*.45:r
        d+=(i?'L':'M')+point(x,y,s,s,angle+i*tau/10)
    }
    return d+'Z'
}
export default {
    stfisher(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('少年抬竿，鱼线先绷紧，钓起一枚金星。星星绕着竿尖来回晃，围巾也顺着风扬起来。','竿尖弯下','钓起星星','星线摇摆',[.17,.46,.71])
        const sky=[190,30,213,157,'#07132f','#0b1732','#101e3d','#1d3155']
        const gold='#ffde81'
        patch('M186 21 Q228 23 263 84 L258 87 Q223 27 187 23Z',[194,22,246,65,'#081834','#0a1a38','#11203c','#162546'],-22,2)
        patch('M187 20 Q166 43 170 126 L173 128 C173 79 174 34 190 22Z',sky,-13,0)
        patch(oval(173,144.4,20.86,21.7),[163,121,170,171,'#303248','#303349','#34354b'])
        patch('M295 74 Q310 79 321 70 Q343 57 355 72 L359 85 L340 75 L322 80 L356 90 L338 101 L318 89 L295 82Z',[328,65,342,100,'#4b5e91','#405a96','#526ea6','#b5afc0','#f6d8c2'])
        field(api,null,101,90,rnd=>[156+35*rnd(),123+43*rnd(),.13+rnd()*.46],['#a1eaad66','#87e3c4a6'])
        const arm=part('reel',276,95,{r:[0,-6,6,8,2,0]})
        skin(arm,'M260 81 Q277 97 284 90 L279 100 Q267 102 256 85Z',[265,85,273,95,'#e8ac6b','#442331','#243049','#101428'])
        // Hanging mass lags the upward sweep. The longer reel movement shortens
        // the string, while the five-pointed star keeps its own rigid scale.
        const rod=part('rod',266,99,{r:[0,-2,2,9,10,6,1,0]})
        line(rod,'M267 101 Q231 26 188 22','#4f290d',1.78)
        line(rod,'M268 100 Q231 26 188 22',[190,22,267,101,'#bf8839','#ffe39b','#bc732a','#6d4121'],.95)
        for(let i=0;i<4;i++){
            const s=.1+i*.24
            const x=188*(1-s)**2+2*(1-s)*s*231+s*s*267, y=22*(1-s)**2+2*(1-s)*s*26+s*s*101
            paint(rod,oval(x,y,.91),'#fff8b2')
        }
        const palm=part('wrist',259,86,{r:[0,7,2,-9,0]},rod)
        skin(palm,'M257 83 L261 82 L265 89 L261 91Z','#dfad88','#6b3923',.45)
        const lineAngle=part('suspension',188,22,{r:[0,-1,-6,-18,-13,-4,-9,0],delay:.057},rod)
        const length=[0,2,-7,-22,-21,-8,-4,0]
        const string=part('line',188,22,{sy:length.map(n=>1+n/106)},lineAngle)
        line(string,'M188 22 Q170 55 172 127','#deb97e',.46)
        const catchStar=part('star',173,144.5,{y:length,r:[0,5,-18,-22,7,2,-9,0]},lineAngle)
        const starPath=polygonStar(173,144.5,18.8,-1.72)
        paint(catchStar,oval(173,144,18.42),'#0effc36a')
        paint(catchStar,oval(173,144,15.6),'#1cffa229')
        skin(catchStar,starPath,[162,132,186,152,'#ffd054','#fff9cc','#ffbf50'],gold,.88)
        detail(catchStar,polygonStar(173,144.5,11.7,-1.72),'#ffefae')
        const spark=part('spark',172,143,{sx:[1,.7,1.6,.9,1],r:[0,20,65,90],a:[0,.33,1,.37,0]},catchStar)
        shine(api,spark,172,141,5,'#fff6d6')
        for(let i=0;i<3;i++){
            const shower=part('dust'+i,183,139,{delay:.25+.13*i,x:[0,5,14,-7],y:[0,8,27,45],a:[0,.9,.65,0]})
            field(api,shower,287+i,24,rnd=>[174+21*rnd(),114+19*rnd(),.14+rnd()*.57],['#ffe69e','#ffb552'])
        }
        const ribbons=['M286 72 C322 88 334 48 356 80 L357 82 Q344 69 325 80 Q297 89 286 72Z','M290 76 Q315 83 331 84 L352 89 L339 96 Q310 83 290 81Z']
        for(let i=0;i<2;i++){
            const sash=part('scarf'+i,293,78,{r:[0,3,-5,5,-8,-2,0],sy:[1,.46,.92,.46,.84,1],delay:.12*i})
            skin(sash,ribbons[i],[317,74,316,90,'#cf4724','#811827','#4c1529'])
            detail(sash,i?'M309 83 L335 91':'M311 79 Q332 61 346 73',null,'#ff9862',.54)
        }
        const foot=part('boot',253,132,{r:[0,7,13,3,-4,0],delay:.12,a:[0,.67,.94,.43,0]})
        skin(foot,'M246 131 L256 134 L254 151 L239 158 L241 153 L248 149Z','#302232')
    },

    stflute(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('月牙上的吹笛人抬起长笛，双手指尖接连落下。赤足垂在半空，裙边和卷发被夜风扬起。','抬起长笛','指尖起落','裙纱舒展',[.21,.46,.72])
        const silk=[282,139,295,181,'#d58077','#f6b49a','#a75b65','#e5937d','#feeac6']
        const peach=[264,86,270,84,'#d1896a','#f0ad86','#ffdbbd','#ce8c75']
        const sky=[234,56,232,107,'#281532','#401f43','#381e35']
        patch('M216 74 L270 62 L273 66 L219 78Z',sky,0,13)
        patch('M235 71 L263 64 L273 98 L252 102Z',sky)
        patch('M206 182 L213 156 L229 166 L230 196 L220 212 L204 211Z',[212,161,215,212,'#331c35','#2d182c','#331e39'],-36,3)
        patch('M295 51 C317 55 325 60 329 79 Q332 95 320 103 L301 102 L297 85Z',[305,80,333,95,'#4f2941','#392139','#46223d','#ffb47a'])
        const hair=part('locks',289,64,{r:[0,-6,0,5,-9,-1,0],sy:[1,.92,.82,1.06,1]})
        skin(hair,'M284 50 C310 66 328 50 328 78 Q344 70 340 92 Q335 80 322 91 Q328 99 311 112 L314 101 Q296 103 293 82Z',[315,55,305,102,'#5d2120','#963c2d','#492636','#642d37'])
        detail(hair,'M295 64 C323 81 315 61 324 76 M293 70 Q301 85 315 84 Q331 78 330 90 M299 78 Q302 94 316 93',null,'#df8857',.72)
        skin(null,'M287 73 Q300 76 300 93 L298 102 L287 96Z',silk)
        const petals=part('rose',292,51,{r:[0,-8,7,0,-4,0],x:[0,1,2,0]})
        skin(petals,oval(292,51,5,5.2),'#c5575d','#f8bc96',.6)
        detail(petals,arc(292,52,3,2.3,-2.46,2.19),null,'#ffc493',.56)
        const flute=part('flute',273,64,{r:[0,2.2,5.6,3.1,-1.8,-.6,0]})
        skin(flute,'M218 74 L273 62.8 L274 64.8 L218 76.5Z',[242,67,244,72,'#fbce97','#7e3d2b','#fff3ba'],'#eead7c',.49)
        line(flute,'M219 74.4 L272 63.3','#f8ddb1',.47)
        for(let i=0;i<2;i++){
            const wrist=part('wrist'+i,242+i*14,75,{r:[0,-3,1,3,-2,0],delay:i*.06},flute)
            skin(wrist,i?'M253 68 L260 66 Q262 87 272 94 L267 99 L257 79Z':'M239 72 L246 70 Q249 87 258 94 L255 101 L241 78Z',peach,'#e6a283',.56)
            for(let k=0;k<3;k++){
                const x=238+14*i+2.9*k,y=76-(x-218)*.2
                paint(flute,oval(x,y-.9,.59,.6),'#482025')
                const joint=part('finger'+i+k,x+2,y+2,{r:[0,6,42,7,0,23,4,0],delay:.04+.17*i+.09*k},flute)
                line(joint,'M'+[x+2,y+2]+'Q'+[x-1,y-.8,x-2.12,y-2.6],'#e5a684',1.3)
                paint(joint,oval(x-1.94,y-2.5,.75),'#f9cfab')
            }
        }
        skin(null,'M248 91 L255 98 L268 96 L274 102 Q262 98 251 108Z',[247,95,250,105,'#f4c3aa','#915462','#ebb2aa'])
        skin(null,'M264 95 Q274 88 286 78 L293 90 L275 117 Q265 111 264 95Z',[273,87,289,107,'#f2ccaf','#aa6671','#804a5b'])
        detail(null,'M266 97 Q274 102 284 105 M270 94 L291 85 M270 97 L289 95 M255 99 L253 105 M260 99 L259 104',null,'#fde4bf',.78)
        for(let i=0;i<2;i++){
            const foot=part('ankle'+i,219,163,{delay:.14*i,r:[0,6,-6,-9,4,0]})
            skin(foot,i?'M219 161 L228 166 L226 185 Q229 192 221 195 Q217 215 214 210 L217 185Z':'M215 158 L220 159 L218 183 Q221 196 214 198 Q205 210 205 204 L210 188Z',[209,191,221,193,'#c77e62','#f8bc9d','#af6255'],'#c97a69',.41)
            detail(foot,i?'M217 200 L221 197':'M208 198 L213 196',null,'#ffe4c0',.49)
        }
        skin(null,'M210 159 L222 159 L241 177 L233 177 Q224 162 210 161Z',silk)
        const breeze=part('silk',275,136,{r:[0,-2,-8,0,-3,0],sy:[.97,.83,1.01,.92,1],a:[0,.77,.91,.56,0]})
        skin(breeze,'M259 130 Q273 177 314 158 Q333 144 361 163 L360 168 Q338 158 319 171 C296 185 274 165 259 130Z',silk,'#caf7c1ae',.54)
        const hem=part('hem',260,181,{delay:.14,r:[0,-5,-1,4,0],a:[0,.77,.86,.21,0]})
        skin(hem,'M245 159 C308 250 310 146 360 201 Q332 181 307 212 C267 234 252 185 245 159Z',silk,'#a3e6a6a0',.5)
        for(let i=0;i<3;i++) {
            const meteor=part('meteor'+i,214,25,{x:[43,21,-19],y:[-9,-4,15],a:[0,.62,1,0],delay:.16*i})
            const y=30+i*34
            line(meteor,'M216 '+y+' Q'+[231,y-12,248,y-13],[216,y,248,y-14,'#ffd986','#00e57c64'],.88)
            shine(api,meteor,216,y,2.15,'#fff5ca')
        }
    },

    stbonsai(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('风从左边吹来，枝梢上的六枚星果接力摇晃。短枝先停，最低的一枚还在晃，几片金叶飘下浮岛。','微风过树','星果摇晃','金叶飘落',[.16,.47,.78])
        const pale='#fff394',gold='#ffbd46'
        const pendulums=[[185.1,76,93.5,5.9],[206.5,102,126.1,7.4],[232.2,97,110.6,6.4],
            [257.6,70,86.7,6.73],[317.9,53,68.7,6.6],[317,96,116.4,6.4]]
        for(let i=0;i<pendulums.length;i++){
            const [x,p,y,s]=pendulums[i]
            // The limb length determines the restoring frequency. Subtract the
            // suspension line from the sky and hinge its replacement at the twig.
            patch(oval(x,y,s+1),[x,y-s-2,x,y+s+2,'#5c4116','#704400','#443115'])
            const path='M'+[x,p]+'L'+[x,y-4]
            line(null,path,'#163522',1.42)
            const k=1.95*Math.sqrt(18/(y-p))
            const string=part('branch'+i,x,p,{delay:.049*i,r:t=>-37*Math.sin(k*tau*t)*Math.exp(-1.9*t)*Math.sin(Math.PI*t)**.48})
            line(string,path,gold,.52)
            const light=part('star'+i,x,y,{r:[0,17,-13,3,0],sx:[1,1.07,.88,1]},string)
            paint(light,oval(x,y,s*1.22),'#3bffa60f')
            skin(light,polygonStar(x,y,s+.55),[x,y-s,x+1,y+s,gold,pale,gold],'#ffea6b',.69)
            const glitter=part('glint'+i,x,y,{a:[0,1,.18,.71,0],delay:.045*i},light)
            shine(api,glitter,x,y,s*.63,'#fffbe0',gold)
        }
        const sprigs=[[201,71,187,43],[212,68,225,38],[265,64,258,33],[287,60,319,23],[309,92,346,79],[319,56,355,61]]
        for(let i=0;i<sprigs.length;i++) {
            const [x,y,a,b]=sprigs[i]
            const leaves=part('leaves'+i,x,y,{delay:i*.045,r:[0,9,-4,7,-2,0],a:[0,.97,.84,.61,0]})
            const u=a-x,v=b-y
            const p=(t,d)=>[x+t*u-d*v/Math.hypot(u,v),y+t*v+d*u/Math.hypot(u,v)]
            line(leaves,'M'+p(0,0)+'Q'+[...p(.55,2),...p(1,0)],'#b18541',.67)
            for(let j=0;j<7;j++){
                const t=.21+.107*j,sign=j%2?-1:1
                const leaf='M'+p(t,0)+'Q'+[...p(t+.08,sign*7),...p(t+.17,sign*8)]+'Q'+[...p(t+.18,sign*2),...p(t,0)]+'Z'
                skin(leaves,leaf,j%2?'#988139':'#435b39','#d4a547',.43)
            }
        }
        for (let i=0;i<3;i++) {
            const [x,y]=[[204,117],[328,129],[231,148]][i]
            const leaf=part('fallen'+i,x,y,{x:[-4,6,2,11,20],y:[0,8,24,39,64],r:[0,43,172,260,309],
                sx:[1,.43,1.06,.37,.9],delay:.22+i*.13,a:[0,.98,.91,.76,0]})
            paint(leaf,'M'+[x-5,y+2]+'Q'+[x-1,y-4,x+5,y-3]+'Q'+[x+2,y+2,x-5,y+2]+'Z','#da9826','#ffd36a',.34)
        }
    },

    stcatnap(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('书上的小猫安睡着，背脊随着呼吸起落。尾巴从根部慢慢卷起，托着一颗发光的星，小耳朵忽然一颤。','吸气','尾尖卷星','耳朵轻颤',[.24,.55,.77])
        const fur=[278,92,270,147,'#814d4a71','#7d311b36','#b61d1024','#861a0f25']
        const rose='#c485a6'
        const sky=[326,37,330,113,'#422c56','#3d2857','#34234e','#342148']
        patch('M314 133 Q325 112 309 92 C291 70 308 38 322 37 Q343 36 341 55 L337 63 Q320 68 330 80 Q358 103 334 144 L313 151Z',sky)
        patch('M200 98 L218 69 L234 99Z',[213,72,220,99,'#362044','#362749'])
        field(api,null,775,116,rnd=>[294+rnd()*62,35+rnd()*104,.13+rnd()*.44],['#bcc4c2ff','#cce4b4c5'])
        const breath=part('breath',271,145,{sy:[1,1.09,1.04,.97,1.06,1],y:[0,-1,0,0,-1,0]})
        skin(breath,'M234 112 Q274 62 323 110 L321 143 L262 139 L248 145 L239 130Z',fur,'#6da97eb2',.35)
        detail(breath,'M240 110 Q280 77 317 104 M256 104 Q283 85 304 107 M260 134 Q277 115 305 133',null,'#ce899f',.74)
        const curl=part('tail',314,134,{r:[0,4,-5,-14,-6,1,0],axis:-75,sx:[1,.95,1.02,1]})
        skin(curl,'M301 132 Q335 121 315 92 L332 82 Q362 121 328 147 L311 147Z',fur,'#754678',.47)
        const tip=part('tip',325,96,{r:[0,-18,-33,-19,4,0],delay:.085},curl)
        skin(tip,'M319 98 Q290 69 326 59 Q340 59 335 63 Q314 68 338 86Z',[312,61,331,95,'#ffbfc0','#714973','#2d192d','#664569'],rose,.53)
        detail(tip,'M329 62 C303 66 308 83 326 92',null,'#ffb3b5',.81)
        const stone=part('star',326.2,54.1,{r:[0,13,42,17,1,0],y:[0,-1.5,-2,-1,0]},tip)
        skin(stone,polygonStar(326.2,54.1,9.5),[325,48,326,66,'#fff5c1','#fabe61','#fff09e'],'#ffdc89',.81)
        const glow=part('light',326.2,54.1,{a:[.32,.84,.25,1,.37,.32],sx:[.62,.94,.77,1.25,.62]},stone)
        shine(api,glow,326.2,53.7,6.9,'#fff7d8','#ffc263')
        const ear=part('ear',219,101,{delay:.34,r:[0,8,-3,0,0,10,-5,0]})
        skin(ear,'M202 100 Q213 72 219 72 Q226 76 233 104 Q216 99 202 100Z',[212,78,217,103,'#d993a9','#79364b','#231125'],rose,.72)
        detail(ear,'M212 100 L219 79 L226 102Z','#9b5874')
        const paw=part('paw',216,147,{x:[0,-2,-3,0,1,0],sy:[1,.94,1.08,1]})
        skin(paw,oval(206,146,14.8,6.6),[199,138,202,153,'#bd9b9e','#e3c7b4','#8f675d'])
        detail(paw,'M199 150 L199 146 M203 151 L203 147 M207 150 L207 147',null,'#6c4243',.6)
        const whiskers=part('whiskers',230,130,{r:[0,-1,3,2,-5,2,0],delay:.22})
        line(whiskers,'M233 130 Q245 119 258 122 M237 132 Q247 127 257 129 M238 134 Q249 130 261 136','#c1e7bcdb',.36)
    },

    stteapot(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('蓝釉壶慢慢倾身，壶盖轻跳，壶嘴流出的细星汇成一道光。最后一滴落进杯子，金色涟漪在茶面漾开。','提起茶壶','星河入盏','余波未平',[.21,.48,.79])
        const gold='#ffcb74'
        const glaze=[299,40,293,107,'#19285f','#193671','#12183b','#060c24','#14265a','#ad742c']
        patch('M233 86 Q245 64 265 74 L268 53 Q273 44 282 40 L280 29 L292 23 L298 31 L314 33 C316 5 363 10 357 51 L347 73 Q349 95 319 108 Q282 118 254 94 L244 80Z',[261,72,328,61,'#141d40','#121b3a','#080e22','#060a19'])
        patch('M241 78 C245 111 257 123 252 161 L212 161 Q218 145 216 122 Q220 81 241 78Z',[233,78,231,165,'#11183d','#101632','#1d1f39','#594143','#c48a48'])
        field(api,null,26,55,r=>[228+116*r(),37+80*r(),.14+.29*r()],['#aabdc5ff','#b9ffdc9c'])
        field(api,null,193,39,r=>[211+41*r(),86+74*r(),.08+.35*r()],['#8baeb7e9','#99deac75'])
        const pot=part('porcelain',238,82,{r:[0,6,1,-10,-11,-8,5,3,0],y:[0,-6,-9,-2,0,1,-6,-3,0],x:[0,3,2,-1,-2,-1,0,1,0]})
        skin(pot,'M320 46 C310 24 344 8 354 34 C360 52 345 61 345 75 L338 75 C337 62 356 52 350 36 C343 20 315 23 324 41 L331 48Z',[337,20,334,64,'#fff0b7','#815022','#ffd676','#7b3b17','#dfac59'],'#d89234',.7)
        detail(pot,'M323 41 C313 10 376 16 344 64',null,'#fff3c6',1.1)
        skin(pot,'M271 75 Q267 67 274 60 L275 55 L311 41 L315 44 C357 47 353 99 307 107 Q288 111 277 99 C258 101 259 70 237 84 Q242 65 259 74 Q268 78 271 75Z',glaze,gold,.76)
        detail(pot,'M239 82 C256 69 257 95 280 94 Q298 112 329 92 M270 75 Q273 84 281 98 M276 59 Q297 58 312 43',null,'#e99f55',.96)
        detail(pot,'M316 51 C337 58 320 76 310 68 C325 69 327 54 316 51Z','#ffe1a5')
        detail(pot,star(296,76,13)+star(296,76,6.5,16),'#ffdd88')
        detail(pot,arc(293,70,29,16,-1.54,1.64,-.94)+arc(297,70,25,18,-2.1,.96,1.7),null,'#cc9c69',.36)
        field(api,pot,277,34,r=>[281+49*r(),61+28*r(),.12+r()*.62],['#a9d2f7',gold],true)
        const lid=part('lid',292,47,{r:[0,1,-6,3,-2,8,-1,0],y:[0,-.5,-3,0,-.2,-2.8,0,0],delay:.09},pot)
        skin(lid,'M270 55 Q275 41 284 40 L281 34 Q280 27 287 27 Q293 28 291 35 L294 36 Q306 31 313 37 Q314 45 294 53 Q272 61 271 55Z',glaze,gold,.88)
        detail(lid,oval(285.5,32,3.84),'#da9941',gold,.47)
        detail(lid,'M273 54 Q294 54 312 38 M282 40 L293 36',null,gold,1.02)
        shine(api,part('rim',298,48,{a:[.1,.85,.2,1,.3,.1]},lid),298,48,3,'#fff5cc')
        const stream=part('pour',232,162,{a:[.24,.01,.76,1,.95,.18,.02,.24],sy:[1,1.1,1.1,1.01,.99,1,1.06,1]})
        line(stream,'M238 82 C222 101 234 135 233 163 M237 83 Q225 96 237 157','#74ffc768',1.1)
        field(api,stream,493,96,(r,i)=>{
            const t=i/96
            return [238-7*(1-Math.exp(-t*11))+t*t*3+(r()-.5)*(1.9+t*18),82+t*81,.16+r()*.84]
        },['#fffad0','#ffb95c','#ebef8643'])
        for(let i=0;i<9;i++){
            const u=t=>Math.max(0,Math.min(1,(t-.12-i*.064)/.276))
            const k=part('drop'+i,238,82,{x:t=>3*t-14*u(t)+(5+Math.sin(4*i)*11)*u(t)**2,
                y:t=>-7*Math.max(0,1-u(t)*4)+23*u(t)+58*u(t)**2,
                a:t=>Math.max(0,Math.min(1,u(t)*6,(1-u(t))*6)),r:[0,10,45,84,119,140]})
            shine(api,k,238,82,[3.3,2.05,4.1,2.7][i%4],'#fff7cb','#ffb437')
        }
        const cup=part('cupLight',232,162,{sx:[.6,.55,1,1.02,.89,.41,.6],sy:[.7,.54,1,1.15,1,.38,.7],a:[.48,.16,.95,1,.72,.22,.48]})
        paint(cup,oval(232,162,27,4.5),'#74ffa035')
        paint(cup,oval(232,162,17,3.7),'#8ffff49a')
        shine(api,cup,232,160,7,'#fffddf','#ffdc5c')
        ripple(api,'sip',232,162,26,4,.32,'#ffea9a')
        ripple(api,'last',232,162,25,3.6,.67,'#ffedbd')
    },

    stpopup(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('摊开的书页轻轻拱起，纸城堡沿着折痕弹开，三座尖塔依次竖起，红色的小旗也迎风舒展开来。','纸页拱起','高塔立起','旗帜飘扬',[.23,.47,.72])
        const sky=[272,40,273,140,'#152045','#1b2a54','#27365d','#303b5a','#42496d']
        const stone=[243,85,248,154,'#856053','#d09262','#f9dca9','#fed580']
        const tile=[259,86,283,94,'#adc5e7','#3b5475','#132746','#0b1740','#385886']
        const gilt='#ffe4ac'
        patch('M214 119 C198 16 343 15 326 120 L315 134 L265 153 L224 132Z',sky)
        line(null,arc(270,102,56.5,61,-3.49,.32),'#987989bb',.56)
        line(null,arc(270,102,54,59,-3.43,.26),'#6ea99fcd',.34)
        field(api,null,672,151,r=>{const a=-Math.PI*r(),s=Math.sqrt(r());return [...point(270,106,59*s,61*s,a),.11+r()*.53]},['#cbc5d8fd','#9bedd5b7'])
        line(null,'M230 84 L241 70 L256 74 L266 55 L287 79 L310 62 L318 98','#50d5d6ff',.53)
        for(const [x,y,r] of [[230,84,1],[241,70,1.8],[256,74,1],[266,55,2.64],[287,79,1.6],[310,62,1.9]])paint(null,star(x,y,r,r*1.3),'#facf8c')
        field(api,null,467,97,r=>[223+98*r(),54+79*r(),.09+r()*.46],['#dcf0d7bd','#9abbdbff'])
        for(let i=0;i<2;i++) {
            const k=part('leaf'+i,264,199,{r:i?[0,-7.4,1,-.4,0]:[0,8.6,-1,1,0],delay:.06*i,sy:[1,1.1,.98,1.02,1]})
            skin(k,i?'M262 200 Q275 174 348 174 L335 141 L267 156Z':'M262 200 Q246 175 169 175 L197 139 L267 165Z',
                i?[347,167,265,169,'#f7ecdf','#fff0db','#eed9b0','#ffebaf']:[173,168,262,175,'#ebd7bd','#f4e5d3','#eac392','#fff5c6'],'#ffebce',.64)
            detail(k,i?'M264 199 Q282 176 352 179':'M262 200 Q241 171 168 181',null,'#cda580',.8)
        }
        const spread=part('book',265,163,{sy:[1,.85,.64,.83,1.06,.97,1.02,1],sx:[1,.97,.93,1.02,1,1],y:[0,1.2,-2,2,0]})
        skin(spread,'M240 129 L251 125 L281 127 L302 125 L303 141 L261 160 L240 138Z',stone)
        for (const [i,x,y,z] of [[0,239,88,1],[1,304,88,-1],[2,272,58,0]]){
            const t=part('tower'+i,x,147,{r:[0,-z*3,-z*14,z*4,-z*2,0,0],sy:[1,.83,.91,1.03,.99,1],delay:i*.045},spread)
            const radius=i===2?15:7.4
            const roof=i===2?93:111
            const left=x-radius,right=x+radius
            skin(t,'M'+[left,140]+'L'+[left,roof-5,right,roof-5,right,140]+'Z',stone,'#fed59e',.51)
            const p=part('cap'+i,x,roof,{sy:[1,.85,.92,1.08,.98,1],r:[0,2,0,-2,0],delay:.17+i*.035},t)
            const wing=radius+4
            skin(p,'M'+[x,y-2]+'Q'+[x-wing*.46,roof-7,x-wing-2,roof+1]+'Q'+[x-9,roof+3,x,roof-9]+'Q'+[x+8,roof+3,x+wing+2,roof+1]+'Q'+[x+6,roof-11,x,y-2]+'Z',tile,'#7895b3',.4)
            detail(p,'M'+[x,y-1]+'Q'+[x-1,roof-8,x-wing,roof+2]+'L'+[x,roof-9]+'Z','#284679')
            line(p,'M'+[x,y]+'L'+[x,y-7],'#e9c387',.8)
            const f=part('banner'+i,x,y-6,{sy:[1,.68,1,.56,1.3,.74,1],r:[0,-6,5,-9,6,-8,0],delay:i*.065},p)
            const w=i===2?29:16
            skin(f,'M'+[x,y-7]+'C'+[x+w*.43,y-10,x+w*.51,y-1,x+w,y-4]+'Q'+[x+w*.76,y-1,x+w*.5,y-2]+'Q'+[x+w*.2,y-4,x,y-2]+'Z',[x,y-9,x+w,y-2,'#fc7b54','#c72223','#e65543'])
            const window=part('candle'+i,x,roof+8,{a:[.21,.12,.94,.43,.99,.56,.21],delay:.29+i*.085},t)
            paint(window,'M'+[x-2.6,roof+13]+'Q'+[x-3,roof+5,x,roof+2]+'Q'+[x+3,roof+5,x+2.6,roof+13]+'Z','#fff69b')
            paint(window,oval(x,roof+8,5,7),'#37ffce62')
            detail(t,'M'+[left+1,roof+1]+'L'+[right-1,roof+1],null,'#996040',.59)
        }
        skin(spread,'M254 109 L289 109 L289 120 L286 120 L286 149 L255 149 L255 120 L254 120Z',[256,108,256,149,'#c79f78','#c99779','#fbcb93','#fff4cc'])
        skin(spread,'M263 159 L263 138 Q263 131 272 126 Q281 132 280 139 L280 155Z',[274,126,274,156,'#9c4b11','#ffd162','#fffbb1'],gilt,1.2)
        detail(spread,'M254 119 L289 119 M258 113 L260 113 M265 113 L268 113 M274 113 L276 113 M281 113 L283 113',null,'#b67557',2.4)
        const lamp=part('opening',271,152,{sx:[1,.73,.87,1.5,1,.83,1],a:[.12,.04,.63,.96,.54,.19,.12],delay:.28},spread)
        paint(lamp,oval(271,149,9,12),'#70ffda76')
        shine(api,lamp,271,150,6,'#fffab5','#ffbe2c')
        for(const [i,d] of [
            [0,'M201 145 C188 125 202 128 207 131 Q226 115 238 131 Q262 128 266 173 Q254 149 201 145Z'],
            [1,'M265 173 Q277 127 300 134 Q308 125 315 132 Q344 124 332 145 Q276 150 265 173Z']
        ]){
            const c=part('paperCloud'+i,265,165,{r:i?[0,-1.4,-2,1,0,0]:[0,1.7,3,-1,1,0],sx:[1,.99,1.01,1]})
            skin(c,d,[253,120,252,157,'#bca692','#fae3c0','#c19f7e','#ffe5ab'])
            detail(c,i?'M269 158 Q291 130 316 140 Q326 134 316 131':'M258 156 Q241 126 213 139 Q206 131 214 129',null,'#fff6c6',1.1)
        }
        for(const [i,x,y,r] of [[0,215,60,6.8],[1,242,41.4,4.3],[2,272,33,10],[3,308,43.2,6],[4,334,68,4.1]]){
            const s=part('star'+i,x,y,{r:[0,9,24,-8,0],sy:[1,1.36,.73,1.31,1],a:[.15,.95,.69,1,.15],delay:.22+i*.11})
            paint(s,polygonStar(x,y,r),gilt)
            shine(api,s,x,y,r*.6,'#fffbea','#fac664')
        }
    },

    stgalleon(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('一阵风掠过桅顶，燕尾旗从旗杆开始翻卷。后桅与前桅的六面帆依次吃满风，船尾舷窗里的灯也亮了。','长旗翻飞','风过两桅','船舱点灯',[.17,.48,.74])
        const sea=[280,60,282,170,'#021819','#031819','#062326','#113131']
        const gold='#d89e57', rigging='#b88850'
        patch('M285 62 Q305 59 314 71 L331 71 L344 72 L358 85 L348 85 L339 83 L348 91 Q330 87 321 82 L303 74 L286 72Z',sea)
        const fore=part('pennant',284,64,{r:[0,-8,-13,2,-4,7,0,-7,0]})
        const scarlet=[304,64,309,80,'#d46931','#921909','#62140a','#c6532d']
        skin(fore,'M284 63 C299 65 305 61 312 70 L317 81 C302 74 308 71 284 71Z',scarlet,gold,.46)
        const mid=part('ribbon',311,73,{r:[0,-9,-10,11,-7,2,8,0],delay:.06},fore)
        skin(mid,'M309 66 Q317 76 330 72 L329 80 Q314 83 308 74Z',scarlet,gold,.36)
        for(const [i,d] of ['M326 74 Q339 68 345 77 Q349 82 356 83 C343 85 347 71 326 78Z','M325 77 C339 75 332 83 346 88 Q338 89 335 84 Q328 79 325 80Z'].entries()){
            const end=part('fork'+i,328,77,{r:[0,6,-22,12,-12,16,-5,0],delay:.115+i*.042},mid)
            skin(end,d,'#b22b17',gold,.39)
        }
        const silk=['#95612d','#e2b46d','#f3d188','#b67936','#e4b665']
        const sails=[
            [284,80,267,83,298,79,263,102,300,96,'M268 84 L298 79 Q288 87 300 96 Q278 88 263 102 Q261 91 268 84Z'],
            [285,102,258,104,307,97,253,133,312,127,'M260 104 L307 97 Q294 109 312 127 Q271 112 253 133 Q249 117 260 104Z'],
            [286,130,253,133,314,128,251,169,303,165,'M254 133 L315 128 Q294 143 303 165 Q269 149 251 169 Q242 154 254 133Z'],
            [229,90,218,91,240,88,212,107,241,102,'M219 91 L240 88 Q231 95 241 102 Q222 94 212 107 Q211 99 219 91Z'],
            [229,105,208,108,246,103,203,133,247,128,'M210 108 L246 103 Q233 117 247 128 Q212 115 203 133 Q199 118 210 108Z'],
            [229,132,201,134,249,130,194,170,242,166,'M203 134 L249 130 Q227 145 242 166 Q206 149 194 170 Q184 156 203 134Z']
        ]
        for(const [index,[x,y,u,v,m,n,l,b,h,e,d]] of sails.entries()){
            patch('M'+[u-2,v-1]+'L'+[m+2,n-1,h+2,e+1]+'Q'+[x,b-7,l-1,b+2]+'Q'+[l-8,(b+y)/2,u-2,v-1]+'Z',sea)
            line(null,'M'+[x,y-.4]+'L'+[x-.38,b]+'M'+[m,n]+'L'+[h,e]+'M'+[u,v]+'L'+[l,b],rigging,.42)
            line(null,'M'+[x+1,y+1]+'L'+[x+.6,b],'#6d3e20',1.57)
            if(index===2 || index===5) {
                for(let i=-2;i<=2;i++)line(null,'M'+[x+1.1*i,y+4]+'L'+[x+6.5*i,179],'#94633a',.31)
            }
            const axis=Math.atan2(n-v,m-u)*360/tau
            const sheet=part('canvas'+index,x,y,{
                axis,sy:[1,.78,.96,1.16,1,.84,1.06,1],sx:[1,.94,1.02,1.05,.99,1],
                r:[0,5,11,6,0,-2,3,0],delay:.024+index*.064
            })
            const base=[u,v,h,e,...silk]
            skin(sheet,d,base,'#f4cc7b',.54)
            for(let j=1;j<4;j++){
                const f=j/4
                const a=u+(m-u)*f,c=l+(h-l)*f
                detail(sheet,'M'+[a,v+(n-v)*f]+'Q'+[c-6,(b+y)*.5,c,e-3*Math.sin(f*Math.PI)-1],null,'#98ffecab',.44)
            }
            line(null,'M'+[u-2,v]+'L'+[m+3,n],'#a96538',1.13)
            line(null,'M'+[u-2,v-.5]+'L'+[m+3,n-.5],'#dfae71',.52)
        }
        for(let i=0;i<3;i++){
            const glow=part('cabin'+i,318+8*i,172,{a:[.07,.96,.37,1,.09,.07],delay:.41+i*.093})
            paint(glow,oval(318+8.5*i,172,5,8),'#51ff9711')
            shine(api,glow,318+8.5*i,172-i*.52,2.7,'#fff5c8','#f8ca58')
        }
        for(const [i,x,y] of [[0,268,21],[1,322,46]]){
            const spark=part('compass'+i,x,y,{r:[0,16,32,68,90],a:[.03,.98,.25,.6,.03],delay:i*.4})
            line(spark,'M'+[x-15,y]+'L'+[x+15,y]+'M'+[x,y-15]+'L'+[x,y+15],'#ffd875',.4)
            shine(api,spark,x,y,10-i*3,'#fff8d9','#ffd885')
        }
    },

    stgateway(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('门把手转了半圈，铜门沿右侧铰链缓缓打开。门后的流星掠过一道银河，门缝里的光沿石阶一级一级地漫下来。','转动把手','推开星门','光落石阶',[.19,.53,.8])
        const opal=[276,37,298,151,'#311c3a','#442455','#f4819c','#753577','#663769','#f5b577']
        const gold='#ffd492'
        patch('M249 162 L249 67 C251 31 302 18 313 61 L314 160 Q300 165 273 166 L273 162Z',opal)
        const galaxy=part('nebula',282,97,{sx:[1,1.02,.94,1],sy:[1,.97,1,.98,1],a:[.72,.58,1,.76,.72]})
        for(let i=0;i<4;i++){
            line(galaxy,'M254 105 Q278 70 306 63',['#18fba7af','#39ec94b8','#67ffabab','#8fffe9cd'][i],22-7*i)
        }
        field(api,galaxy,451,235,r=>{const t=r();return [254+t*51,106-54*t+8*t*t+(r()-.5)*35,.09+r()*.77]},['#b2ffefff','#9de4e5ec','#ffc482'])
        field(api,null,432,127,r=>[250+60*r(),57+r()*101,.08+r()*.47],['#a1e8c7f9','#f5eeda'])
        for(const [i,x,y] of [[0,258,83],[1,291,74],[2,268,103],[3,297,111],[4,275,58]]){
            const s=part('distant'+i,x,y,{a:[.02,.97,.16,.78,.14,.02],sx:[.45,1.4,.6,1,.45],delay:i*.08})
            shine(api,s,x,y,i%2?2.5:3.4,'#fffad4','#ee969d')
        }
        const wish=part('meteor',297,58,{x:[0,-6,-23,-41],y:[0,12,36,54],a:[0,.23,.99,.73,0],delay:.34})
        line(wish,'M297 58 L307 45',[297,58,307,45,'#fff3d1','#25fff0fc'],1.1)
        shine(api,wish,297,58,3.9,'#fff9de')
        const hinge=part('hinge',313,160,{sx:[1,1.05,1.03,.73,.39,.14,.18,.51,.85,1],sy:[1,1,1,.985,.915,.84,.86,.944,.99,1]})
        const leaf='M272 35 Q310 30 313 67 L313 158 Q292 165 272 165Z'
        const lacquer=[272,88,315,86,'#715c44','#273e45','#263238','#192c34','#0e181d']
        skin(hinge,leaf,lacquer,'#deb079',.93)
        detail(hinge,'M280 41 Q305 42 308 68 L308 112 L280 112Z M280 124 L308 124 L308 153 L280 158Z',null,'#887669',.84)
        detail(hinge,star(295,76,8.4,14),'#b0936b')
        detail(hinge,arc(294,76,11,24,-3,2.7)+arc(294,141,10,12,-3.4,2.3),null,'#9a865e',.63)
        detail(hinge,'M282 106 Q286 94 292 104 Q297 110 305 99 M283 129 Q293 145 303 132 M281 152 Q300 150 306 130',null,'#ca9661',.8)
        paint(hinge,'M272 35 L274 34 L275 165 L272 165Z',[272,88,275,88,'#ffe2a3','#fffabb','#a37549'])
        const knob=part('handle',283,115,{r:[0,42,65,72,44,22,0],sx:[1,1.04,1,1]},hinge)
        skin(knob,oval(283,115,5.75,5.42),[280,109,287,121,'#ffbf76','#a36731','#51261d','#ecaa60'],gold,.5)
        detail(knob,star(283,115,4.7),'#ffd488')
        line(knob,arc(283,115,4.6,4.6,2.4,4.63),'#ffe6b4',.7)
        const sun=part('threshold',250,162,{sx:[1,.67,.93,1.53,2.13,1.93,1.27,1],a:[.12,.03,.18,.61,.95,.42,.12]})
        paint(sun,'M249 74 Q250 141 276 161 L249 162Z',[250,80,251,161,'#00fcbaa6','#15ffce94','#46ffe9ac'])
        paint(sun,'M249 161 L274 161 L267 166 L238 170Z','#81ffe9be')
        for(const [i,x,y,r] of [[0,257,168,29],[1,248,179,26],[2,231,190,25],[3,218,203,23],[4,205,217,15],[5,194,228,12]]) {
            const step=part('stairs'+i,x,y,{delay:.21+i*.087,sx:[.3,1,1.24,.86,.38],a:[0,.6,.9,.41,0]})
            paint(step,oval(x,y,r,2.9),'#51ffb76d')
            paint(step,oval(x,y,r*.76,1.1),'#baffebae')
            line(step,arc(x,y,r,1.9,.28,2.77),'#ffe695',.72)
        }
    },

    stmidnight(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('一只青蛾扇着透明的翅，停在花上方。昙花先轻轻收拢，里外三层花瓣错落舒开，花心流动着一小片银河。','青蛾飞近','花瓣舒展','星蕊流转',[.22,.56,.77])
        const sky=[191,99,313,44,'#061c25','#071e29','#0b1c2b','#132337','#273047']
        patch('M220 54 L226 19 Q245 20 253 40 L229 50Z',[237,22,240,51,'#0b1e29','#0b2027','#102431'])
        patch('M159 119 Q168 108 179 108 L165 94 Q166 87 189 87 L186 65 L213 71 Q213 48 236 46 Q286 26 296 34 Q305 55 307 88 L272 141 L208 142 Q172 122 159 119Z',sky)
        field(api,null,977,269,r=>[191+r()*129,33+95*r(),.08+.31*r()],['#b0afd5d9','#cfedb882'])
        skin(null,'M161 142 Q165 126 213 137 L262 152 Q206 143 192 142 Q166 132 161 142Z',[163,137,255,142,'#7d4940','#98645c','#a67652','#805642'])
        const stem=part('corolla',304,164,{r:[0,1.5,-1.25,.48,0],y:[0,-1,0,.8,0]})
        const veil=[241,37,265,144,'#ae808178','#b8dfdaf1','#eaedceac','#ba986557','#ffe29159']
        const pearl=[240,82,269,156,'#e8e4f1ff','#cac2aa8b','#ecfaebce','#d891684b']
        const ochre='#74ffecce'
        const petals=[
            [287,144,-1,'M285 150 Q205 122 185 77 Q209 68 242 78 L279 125Z','M201 80 Q231 82 249 109'],
            [272,139,1,'M273 140 Q195 122 167 95 C195 82 223 107 242 108Z','M175 94 Q199 93 217 110'],
            [267,147,1,'M271 147 Q220 153 161 119 Q190 96 234 123Z','M164 118 Q197 113 218 132'],
            [267,140,1,'M268 141 Q195 116 189 66 Q201 82 228 73 Q257 66 268 141Z','M196 76 Q207 96 233 104'],
            [274,138,1,'M275 137 Q223 94 215 53 Q229 59 246 62 Q282 63 275 137Z','M219 58 Q248 70 252 107'],
            [284,121,-1,'M290 129 Q276 65 294 36 Q292 50 300 57 Q311 83 290 129Z','M294 44 Q284 68 293 99'],
            [281,137,-1,'M285 134 Q249 70 260 38 Q275 54 282 55 Q305 75 285 134Z','M264 44 Q295 68 289 91'],
            [302,121,-1,'M303 126 Q307 88 311 50 Q318 91 310 93Z','M311 60 L308 96'],
            [289,146,-1,'M289 146 C300 105 313 51 345 51 Q330 53 329 76 Q326 102 289 146Z','M294 133 Q327 77 331 62'],
            [284,145,1,'M282 133 Q229 118 200 78 Q243 88 253 89 L281 124Z','M201 80 Q224 100 237 101'],
            [279,135,-1,'M284 126 Q230 96 243 50 Q250 55 258 56 Q287 61 284 126Z','M247 54 Q260 64 267 76'],
            [286,145,-1,'M286 146 C290 102 275 66 274 42 Q318 72 286 146Z','M279 55 Q301 69 291 119'],
            [271,142,1,'M270 144 Q211 138 182 107 Q231 86 270 144Z','M189 108 Q221 102 230 119']
        ]
        for(const [i,[x,y,side,shape,vein]] of petals.entries()){
            const a=side*(i%2?7.8:5.3)
            const petal=part('unfurl'+i,x,y,{r:[0,a,.76*a,-a*.75,-a*.56,-a*.25,0],
                sx:i===2?[1,.94,.94,.984,1]:[1,.92,.95,1.02,1,1],axis:side>0?28:112,delay:.016*i},stem)
            skin(petal,shape,i<8?veil:pearl,ochre,.44)
            detail(petal,vein,null,'#bdfff6d1',.64)
        }
        const core=part('galaxy',258,108,{axis:-28,sx:[1,.84,1.03,1.09,.94,1],sy:[1,.89,1.08,1]},stem)
        const torsion=part('whorl',258,109,{r:[0,15,41,62,38,6,0]},core)
        skin(torsion,oval(258,109,17.9,15.7),[263,91,255,131,'#413136','#98502a','#ee8132','#945624','#463832'])
        field(api,torsion,229,74,r=>[...point(258,109,18*Math.sqrt(r()),16*Math.sqrt(r()),tau*r()),.15+r()*.73],['#f8bc70','#d38552','#ffeed2'],true)
        for(let i=0;i<4;i++){
            const g=part('halo'+i,258,109,{r:[0,45,97,153,238,305,360],delay:.165+i*.059,a:[.09,.53,1,.18,.09]},torsion)
            line(g,arc(258,109,6+i*3.1,5+i*2.4,i*2,i*2+3.89,0),'#fbbe79',.56)
            field(api,g,i+67,17,r=>[...point(258,109,6+i*3.1,5+i*2.7,i*2+5*r()),.2+.53*r()],['#ffeda0','#fdf7c5'])
        }
        shine(api,part('stamen',258,109,{a:[.04,.21,.08,1,.2,.04]},core),258,109,5.4,'#ffeda5','#fda349')
        for(const [i,d] of [
            'M285 149 Q300 82 309 68 C321 106 294 138 285 149Z',
            'M273 151 C227 144 226 135 211 118 Q230 126 273 128Z',
            'M292 154 Q298 124 326 113 Q318 133 294 139Z',
            'M282 151 Q231 144 239 137 C237 124 270 116 282 151Z',
            'M292 150 Q245 141 266 123 C290 109 289 139 292 150Z'
        ].entries()){
            const p=part('heart'+i,283,147,{delay:.24+i*.043,r:i%2?[0,4,-12,-7,0]:[0,-7,11,2,0],sy:[1,1.04,.89,.94,1]},stem)
            skin(p,d,pearl,'#e4caac',.51)
        }
        const moth=part('moth',241,36,{r:[0,16,-7,15,5,0],x:[0,-18,-34,-21,0],y:[0,1,15,6,0,-3,0]})
        for(const [i,d] of ['M243 37 Q229 31 227 23 Q236 21 243 37Z','M243 37 C230 47 220 32 243 35Z'].entries()){
            const w=part('wing'+i,243,36,{axis:-72,sy:t=>.68+.32*Math.cos(t*tau*7),sx:t=>.56+.44*Math.cos(t*tau*7),r:t=>Math.sin(t*tau*7)*(i?19:-26)},moth)
            skin(w,d,[235,24,242,40,'#2a6e73','#62c1ae','#ffeac2'],'#f9db97',.38)
        }
        skin(moth,'M234 41 Q245 30 246 37 Q245 40 234 41Z','#fff2b8')
        line(moth,'M243 36 Q246 29 245 27 M244 36 Q248 32 251 35 M241 37 Q236 45 224 49','#ffdc8a',.42)
    },

    stacrobat(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('吊环带着舞者荡过夜空。脚尖划出弧线，长绸慢半拍翻飞。她在回荡的高处抬起头，伸手碰亮一颗星。','绷足起荡','舒展长绸','指尖触星',[.26,.47,.71])
        const sky=[270,34,278,202,'#0a1627','#0f1e32','#0e1f31','#10223b','#172944']
        const skinTone=[250,74,248,98,'#b3693e','#ecaf75','#ffdbab','#c2855a']
        const satin=[277,110,259,148,'#cc4a21','#902017','#4e0e12','#8f1714','#410e13']
        const silk=[306,153,337,191,'#e96427','#9b201b','#52101b','#87261f','#c8371c']
        const gold='#f7b95b',rim='#e8aa56'
        patch(oval(265,95,61.75,61.7),sky)
        patch('M264 37 L266 0 L269 0 L269 27 L272 34 L272 37Z M231 48 Q240 35 245 37 L245 44Z M302 75 L319 42 L336 34 L338 45 L327 54 L313 74Z',sky)
        patch('M237 124 L252 144 Q228 184 206 194 L189 208 Q182 207 188 190 L197 159 L223 126Z',[201,141,203,204,'#0d1a2e','#0f1b32','#13243b'])
        patch('M278 127 Q300 113 306 145 C327 168 351 135 359 174 C363 218 323 227 268 222 Q280 205 296 201 Q339 200 284 173Z',sky)
        field(api,null,1728,135,r=>[...point(263,94,61*Math.sqrt(r()),59*Math.sqrt(r()),tau*r()),r()*.55+.05],['#beffd47d','#7deddac4'])
        field(api,null,422,78,r=>[294+r()*59,131+r()*74,r()*.44+.05],['#9dbecaee','#85fbe3bb'])
        for(const [x,y,r] of [[212,113,1.8],[232,98,2.6],[243,110,3.5],[311,90,3.4],[293,61,2.8]])paint(null,star(x,y,r),'#f9ca91')
        // Pivot above the picture. Everything attached to the ring follows one pendulum.
        const hoop=part('trapeze',268,-18,{r:[0,3.1,5.6,3.4,0,-4,-6.2,-3.3,0]})
        line(hoop,'M268 -4 L268 32','#c38940',.96)
        line(hoop,oval(268,32.6,3.1,3.3),'#d59836',.8)
        const ring=oval(264.6,94.3,59.85,59.17)
        line(hoop,ring,[210,41,308,155,'#8d4a10','#ffc666','#97511b','#efbc62','#85460d'],2.53)
        line(hoop,ring,'#ffdc93',.59)
        const sash=part('train',282,122,{r:[0,2,-5,3,5,-9,0],delay:.065},hoop)
        skin(sash,'M279 120 C306 123 292 159 324 155 Q350 150 354 171 L321 169 C302 165 301 143 279 120Z',silk,'#e99449',.39)
        skin(sash,'M280 120 C308 138 276 169 321 186 L348 195 L352 169 C298 166 306 129 280 120Z',silk,'#d67937',.4)
        detail(sash,'M282 122 Q304 171 344 174 M282 124 Q293 171 314 177',null,'#ef7839',.68)
        const wave=part('trainFold',311,174,{r:[0,14,6,-7,-14,8,0],delay:.12},sash)
        skin(wave,'M295 167 Q311 180 312 175 Q338 177 352 168 C366 188 347 206 331 203 L317 205 Q319 187 310 182Z',silk,'#d07439',.54)
        detail(wave,'M312 175 C333 173 349 183 337 199 M309 178 Q340 193 326 203',null,'#eb8641',1.11)
        const fold=part('hem',327,195,{r:[0,-8,11,21,2,-10,0],delay:.21},wave)
        skin(fold,'M315 184 Q347 190 324 212 Q313 224 302 215 C291 210 283 222 273 221 Q279 220 284 212 Q291 200 308 203 Q323 201 315 184Z',silk,rim,.57)
        detail(fold,'M281 217 C301 191 311 232 329 202',null,'#f3a654',.91)
        const anchor=part('grip',241,42,{r:[0,.84,0,-1,0]},hoop)
        skin(anchor,'M262 87 L247 80 L235 71 L235 53 Q240 49 246 41 Q239 35 232 43 Q226 57 227 73 C237 91 253 86 259 103Z',skinTone)
        detail(anchor,'M232 45 Q236 36 242 39 Q244 42 236 48Z','#ffcc94')
        detail(anchor,'M232 44 L239 39 L242 42 M235 40 L237 43 M238 39 L240 42',null,'#aa5733',.6)
        const torso=part('waist',278,120,{r:[0,.96,.6,0,-1.7,0]},hoop)
        skin(torso,'M255 90 Q263 85 268 83 L267 68 L276 67 L278 80 L284 81 L292 91 L282 114 L284 121 L262 124Z',skinTone)
        const reach=part('reach',285,86,{r:[0,4,8,5,1,-3,-5,1,0]},torso)
        skin(reach,'M283 83 Q287 76 294 74 L306 66 L312 71 Q299 85 292 87 L284 100Z',[288,74,299,87,'#9e532c','#ffcc94','#bc7c4e'])
        const forearm=part('forearm',309,70,{r:[0,2,7,0,-3,-5,-1,0],delay:.12},reach)
        skin(forearm,'M304 68 L319 47 L324 50 L312 71 Q307 76 304 73Z',[310,52,320,63,'#c28354','#fed9ac','#b05f36'])
        const hand=part('hand',322,49,{r:[0,6,-12,11,-4,0],delay:.23},forearm)
        skin(hand,'M319 49 Q329 38 333 37 L327 42 L335 41 L327 44 L333 44 L325 48 L321 52Z','#ffc599')
        detail(hand,'M322 47 L327 44 L333 44 M324 44 L333 41',null,'#ac5f3c',.4)
        const head=part('chin',272,78,{r:[0,6,5,0,-8,-4,0],delay:.1},torso)
        skin(head,'M255 74 Q253 55 264 54 C273 50 275 59 279 59 L278 63 Q285 69 276 71 L273 75 L267 79Z',[253,66,280,65,'#7d3f29','#dc8960','#ffd4a4'])
        skin(head,'M267 80 Q241 80 252 65 Q255 53 268 53 Q273 53 274 56 Q264 53 269 63 Q270 70 266 69Z',[253,58,266,78,'#150f19','#4e2b24','#1a0b14'])
        detail(head,'M275 60 Q273 59 271 60 M277 65 L280 64',null,'#572018',.74)
        detail(head,'M254 70 L252 62 L257 68 L258 60 L259 68 L266 62 L259 71Z',gold)
        skin(torso,'M265 81 Q261 103 271 106 L278 78 C280 85 289 101 282 121 Q294 151 271 151 L255 136 L262 121 Q251 93 265 81Z',satin,'#ce552b',.37)
        detail(torso,'M264 84 Q255 105 282 121 Q269 111 278 82 M284 117 Q278 99 279 84',null,'#ed6129',.91)
        detail(torso,'M263 120 L282 121 L273 114 M282 121 L280 113 M282 121 L285 114',null,'#ffd386',.74)
        // The knees stay bent on the hoop. Feet lead the swing, then point and follow through.
        skin(hoop,'M283 136 Q269 142 243 139 L234 158 L253 153 L277 149Z',satin)
        const back=part('rearKnee',239,149,{r:[0,-5,13,4,-10,-4,0],delay:.05},hoop)
        skin(back,'M241 140 Q223 158 210 174 L214 180 Q227 181 242 156Z',satin)
        skin(back,'M211 174 L217 178 Q194 205 187 205 Q189 195 211 174Z',[196,188,202,194,'#b77543','#ffd8ad','#af603c'])
        const leg=part('knee',235,132,{r:[0,5,18,8,0,-5,-2,0],delay:.1},hoop)
        skin(leg,'M239 125 L239 142 C231 159 213 176 204 166 Q206 157 217 147 Q228 121 239 125Z',satin,'#d56832',.38)
        detail(leg,'M209 166 Q229 162 231 129 M211 157 L226 140',null,'#ce4727',.78)
        const toe=part('toe',206,168,{r:[0,7,-6,4,0,-5,0],delay:.18},leg)
        skin(toe,'M204 166 Q191 187 190 195 L194 194 L201 186 L202 181 L211 169Z',[193,180,201,185,'#b96d4a','#ffd5a0','#ab6443'])
        skin(hoop,'M283 127 C297 152 273 155 254 142 L231 136 Q222 120 245 122 L271 130Z',satin)
        detail(hoop,'M231 128 Q257 126 278 145 M252 130 Q272 138 279 138',null,'#ce5526',1)
        const touch=part('touch',339,30,{a:[.03,.37,.18,.98,.4,.03],r:[0,7,51,98,167],delay:.51})
        shine(api,touch,339,30,11,'#fffae6','#ffe3a6')
        line(touch,arc(339,30,13,13,.74,4.5),'#96fec697',.41)
    },
}

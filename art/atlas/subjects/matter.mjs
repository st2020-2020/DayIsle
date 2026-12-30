import {arc,field,point,shine,star,tau,ripple} from './stellar-light.mjs'

export default {
    // A rotating procession of four paper horses. The drum is stationary.
    // Foreshortening and the jointed gait are baked into the existing book.
    vxroundabout(api) {
        const {describe,part,patch,paint,line,skin,detail,oval}=api
        describe('一点灯火带起马灯内轮。四匹剪纸马轮番屈膝、腾空，从灯罩背后转出来，又在侧缘变窄。穗子在下方轻晃。','屈膝起跑','转过灯面','疾驰入影',[.14,.47,.72])
        const red='#9f1710',shadow='#771510',gold='#ffc36d'
        const glow=[218,119,330,119,'#c4621c','#fbab4e','#ffdc83','#ffb04e','#cb691e']
        patch('M217.8 83Q272 75 330 83L330 143Q272 139 217.8 143Z',glow)
        // The paper's fine warp and weft stay still while the horses pass.
        let weave=''
        for(let x=219;x<330;x+=2)weave+='M'+[x,84]+'L'+[x,141]
        for(let y=85;y<143;y+=2)weave+='M218 '+y+'Q274 '+(y-6)+' 330 '+y
        line(null,weave,'#1da44411',.31)
        const flicker=part('candle',273,112,{sx:[1,.84,1.28,.95,1.14,1],a:[.3,.65,.21,.78,.38,.3]})
        for (const r of [28,24,18,12,7]) paint(flicker,oval(273,110,r,r*.96),'#15fff4ba')
        const turn=t=>tau*t*t*(3-2*t)
        for (let i=0;i<4;i++){
            const phase=t=>tau*(.125+i*.25)-turn(t)
            const stride=t=>tau*(3*t+i*.32)
            // Hide the far side by folding the silhouette edge-on. This avoids
            // a separate opacity animator on every cutout in the launcher.
            const horse=part('horse'+i,274,113,{
                x:t=>43*Math.sin(phase(t)),y:t=>1.78*Math.sin(stride(t)),
                sx:t=>Math.max(0,1.18*Math.cos(phase(t)))})
            // Stagger the gallop on the near and far side of the horse.
            for(const [j,x,y,dx] of [[0,261,116,-12],[1,285,116,11],[2,263,117,-9],[3,284,117,7]]){
                const back=j%2===1
                const thigh=part('stride'+i+j,x,y,{r:t=>Math.cos(stride(t)+j*1.89)*(back?-42:37)},horse)
                const knee=part('hock'+i+j,x+dx*.65,121,{r:t=>Math.sin(stride(t)+j*1.89)*(back?23:35)},thigh)
                const tint=j<2?shadow:red
                line(thigh,'M'+[x,y]+'Q'+[x+dx*.2,121,x+dx*.65,121],tint,j<2?1.68:2.37)
                line(knee,'M'+[x+dx*.65,121]+'L'+[x+dx,128,x+dx-1.4,128],tint,1.57)
            }
            const tail=part('tail'+i,286,110,{r:t=>Math.sin(stride(t)-.72)*18},horse)
            paint(tail,'M285 111Q293 100 299 106Q301 109 304 106Q304 112 295 109Q302 114 306 110Q301 118 295 112Q290 108 285 115Z',red)
            line(tail,'M289 110Q296 102 303 108',gold,.39)
            paint(horse,'M257 100L258 94L263 98Q266 95 270 99Q275 103 281 98Q280 102 274 104Q269 104 269 107Q276 113 282 108Q291 105 289 115Q286 120 279 118L267 121Q260 121 260 113L262 104L254 108L251 105Z',red)
            line(horse,'M260 103Q268 98 271 103M267 103Q275 108 281 104M267 106Q273 111 276 108M278 110Q285 109 286 111',red,.98)
            let cutouts=oval(257,102,1.02)
            for(const x of [264,275,284]){
                for(let j=0;j<5;j++) cutouts+=oval(...point(x,114,1.73,1.75,tau*j/5),1.02,1.19)
                cutouts+=oval(x,114,.59)
            }
            paint(horse,cutouts,gold)
            line(horse,'M264 101Q271 110 264 111M268 116Q272 113 272 117M280 115L280 111',gold,.58)
        }
        for(const [i,x] of [[0,238],[1,310]]){
            const cord='M'+[x-1.7,162]+'L'+[x+1.7,162,x+5.5,171,x+9.4,221,x+8,225,x-12,225,x-16,219,x-6,190,x-4.6,171]+'Z'
            patch(cord,[x,212,x,225,'#2a0101','#2d0101','#310202','#430a03'],i?31:-22,0)
            const tip=part('jade'+i,x,162,{r:[0,8,-11,6,-2,0],delay:i*.098})
            line(tip,'M'+[x,162]+'L'+[x,185],'#cc7b32',1.14)
            for(const y of [165,168,179])paint(tip,oval(x,y,1.24),[x-1,y-1,x+1,y+1,'#fff3a7','#cc711f','#812e0e'])
            paint(tip,oval(x,174.55,3.74),[x-3,171,x+3,177,'#996928','#bfb876','#858855','#61531c','#b6ac6e'],'#cea953',.31)
            paint(tip,oval(x+.92,173.19,.62),'#fff1bc')
            const fringe=part('fringe'+i,x,182,{r:[0,14,-7,6,-1,0],delay:.061},tip)
            const silk='M'+[x-2.7,185]+'Q'+[x,177,x+3,185]+'C'+[x+5,199,x+6,219,x+6.5,222]+'Q'+[x-2,227,x-14,219]+'C'+[x-5,213,x-5,196,x-2.7,185]+'Z'
            skin(fringe,silk,[x-7,196,x+4,197,'#670404','#d91a13','#ab1009','#820807'])
            for(let j=0;j<6;j++)detail(fringe,'M'+[x-2+j*.93,185]+'Q'+[x-4+j*1.5,211,x+j*3.1-11,220+2*Math.sin(.54*j)],null,j%2?'#aaea5620':'#936e0001',.47)
            detail(fringe,'M'+[x-3,186]+'Q'+[x,176,x+3,186]+'Z','#c87921','#ffdb83',.45)
            for(const dx of [-1.9,0,1.9])detail(fringe,oval(x+dx,184.95,.67,1.23),'#892602','#ffe388',.32)
        }
    },
    vxbronze(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('镜里的圆月从山后升起，红帆越过一道道月光。船帆转向，船影碎开，镜沿的葡萄纹接住最后一点光。','月出山口','船过月径','金边流光',[.16,.46,.73])
        const lake=[292,114,292,140,'#809694','#456561','#2e4f4e']
        const gold='#ffdb99',milk='#fff1c5'
        patch(oval(272,63,14.18),[272,49,272,76,'#59605c','#607a71','#a6a28d','#a5a699'])
        const orb=part('moon',272,62,{y:[0,6,1,-6,0],x:[0,3,-3,-6,0],r:[0,6,-8,6,0]})
        const glow=part('glow',272,62,{a:[.2,.53,.81,.41,.2]},orb)
        for(const n of [19,16,14])paint(glow,oval(272,62,n),'#26ffdf9a')
        skin(orb,oval(272,62,12.85),[270,49,275,76,'#fff5c8','#ead89e','#fffbe5'],milk,.48)
        detail(orb,oval(275,61,3.7,2.58)+oval(267,64,1.9,1.55)+oval(268,56,2.2,1.7),'#45a39260')
        detail(orb,arc(272,62,11.34,11.34,.78,2.37),null,'#d1fff6db',1)
        const veils=part('clouds',269,79,{x:[0,5,-3,2,0],a:[0,.85,.46,.68,0]})
        paint(veils,'M241 79Q246 73 254 77Q266 68 275 72Q280 76 299 76Q293 80 283 80Q260 74 241 79Z','#a3c3c4ab')
        patch('M284 119Q294 112 296 119L298 130Q298 141 290 140Q285 137 281 126Z',[291,114,291,141,'#78938f','#557677','#486565','#36585c'],-28,-3)
        for(let i=0;i<6;i++)line(null,'M'+[281+i%3,122+i*2.4]+'L'+[296+i%4,122+i*2.4],'#34d2e7dc',.42)
        const track=part('path',271,125,{sx:[1,.58,1.36,.82,1],a:[.34,.62,.94,.5,.34]})
        for(let i=0;i<11;i++){
            const r=4+Math.sin(i*2)+i*.49
            line(track,'M'+[272-r,117+2*i]+'Q'+[265+r,118+2*i,271+r,117+2*i],i%3===1?milk:'#99ffdfb6',.44)
        }
        const boat=part('boat',290,125,{x:[0,-10,-27,-15,0],y:[0,1,3,0,0],r:[0,-6,4,-8,0]})
        const shadow=part('reflection',290,128,{sy:[1,.45,1.2,.47,1]},boat)
        paint(shadow,'M284 129L293 128L290 136Z','#6a731c0e')
        skin(boat,'M282 125L296 125Q292 130 282 125Z','#261c12')
        const fan=part('silk',291,125,{sx:[1,1.43,.63,1.27,1],r:[0,5,-8,7,0]},boat)
        line(fan,'M291 114L291 126','#432412',.56)
        skin(fan,'M288 124L289 119L293 116L294 124Z',[288,122,294,123,'#8d2d1b','#bf4120','#591608'])
        line(fan,'M289 121L293 119M289 123L293 122',gold,.31)
        line(boat,'M292 127Q299 126 302 127M291 129L295 129','#f3d99c',.42)
        const light=part('rim',267,94,{r:[0,64,108,166],a:[0,.76,.23,1,0]})
        shine(api,light,267,27,4,milk,gold)
        line(light,arc(267,94,67,67,-1.9,-1.62),'#a9ffdb86',.55)
    },
    vxjoinery(api) {
        const {describe,patch,skin,part,detail,paint,line}=api
        describe('把孔明锁沿着三条榫路拆开给你看。先退侧木，再提起中柱，浅色的最后一根顺槽滑入，余下几根依次归位。','错开木榫','提柱让槽','滑入咬合',[.15,.39,.69])
        const paper=[219,60,217,176,'#dabca0','#ddc1a3','#e1c3a8']
        const sap='#ebb674',top='#ffda9d',grain='#92532b',edge='#57301c'
        patch('M196 104L219 97L230 101L230 54L251 46L274 52L267 92L288 92L311 99L308 130L310 161L288 173L255 156L206 181L190 172Z',[222,161,290,59,'#eacaad','#e2c3a7','#d8baa0','#d0b399'])
        patch('M268 70L329 46L346 51L346 77L299 98L268 91Z',[271,80,349,57,'#d5b79d','#cbad93','#c2a58a'])
        // Isometric view. The front face of each timber and the visible
        // end grain are separately painted in the launcher.
        const slide=[[0,0],[.23,1],[.39,1],[.63,.08],[.71,0],[1,0]]
        const back=part('rear',283,113,{x:slide.map(([t,z])=>[t,z*16]),y:slide.map(([t,z])=>[t,z*-7.35])})
        patch('M263 116L291 97L310 104L308 135L282 149Z',paper)
        skin(back,'M252 121L289 99L304 104L304 124L266 143L252 138Z','#bb642b',grain,.43)
        detail(back,'M252 121L289 99L304 104L269 127Z','#eaae68')
        detail(back,'M267 127L304 104L304 124L266 143Z','#975021')
        const split=part('beam',241,129,{x:[0,-5,-16,-3,0,0],y:[0,-2,-6,-1,0,0]})
        skin(split,'M201 110L219 102L234 108L238 127L215 141L202 133Z',sap)
        detail(split,'M201 110L219 102L239 109L221 117Z',top)
        paint(null,'M234 135L249 128L267 137L267 190L251 201L234 195Z',[234,166,267,166,'#6a3015','#864322','#4d240f','#26130c'])
        skin(null,'M234 159L267 157L267 191L251 200L234 195Z',[234,160,264,160,'#8e4727','#3b1b0c'])
        const post=part('keyway',247,95,{y:[[0,0],[.19,-2],[.34,-19],[.52,-19],[.69,0],[1,0]]})
        skin(post,'M232 58L249 49L266 54L266 81L258 85L258 96L266 92L266 120L255 125L233 117Z',[232,85,264,85,'#a7653d','#784125','#482416','#4d2614'],edge,.45)
        detail(post,'M232 58L249 49L266 54L250 63Z','#91532d')
        detail(post,'M232 58L250 63L250 122L233 117Z','#86401d')
        line(post,'M233 58L250 63L250 113','#d99362',.55)
        let bark=''
        for(let j=0;j<5;j++)bark+='M'+[234+j*3,61+j*.63]+'Q'+[238+j,93,235+j*3,114+j*.61]
        detail(post,bark,null,'#54311e',.6)
        const plank=part('side',278,144,{x:[0,8,18,13,0,0],y:[0,3,6.6,4,0,0],delay:.078})
        skin(plank,'M245 125L267 119L306 134L306 157L290 168L250 154Z',sap,'#b67e53',.44)
        detail(plank,'M245 125L267 119L306 134L290 143Z',top)
        detail(plank,'M290 143L306 134L306 157L290 168Z',grain)
        line(plank,'M249 127L290 143L305 135','#ffdda3',.71)
        for(let i=0;i<4;i++)detail(plank,'M251 '+(132+i*5)+'L288 '+(147+i*5),null,'#d39968',.38)
        const face=part('tongue',220,143,{x:slide.map(([t,z])=>[t,-z*18]),y:slide.map(([t,z])=>[t,8*z])})
        skin(face,'M198 144L232 126L252 132L252 154L216 174L198 168Z','#ab5621',grain,.55)
        detail(face,'M198 144L232 126L252 132L216 151Z','#eeb369')
        detail(face,'M198 144L216 151L216 174L198 168Z','#cb722f')
        line(face,'M198 144L216 151L252 132','#f7be76',.66)
        const key=part('key',274,79,{x:[0,4,0,-15,-16,-14,0],y:[0,-2,0,8,8,6,0],delay:.17})
        skin(key,'M271 72L329 49L344 53L344 74L298 95L288 91L288 86L278 89L271 86Z','#c4824b',grain,.53)
        detail(key,'M271 72L329 49L344 53L284 77Z',top)
        detail(key,'M271 72L284 77L284 87L278 89L271 86Z',sap)
        detail(key,'M284 77L344 53L344 74L298 95L298 82L284 87Z','#d49053')
        for(let i=0;i<3;i++)line(key,'M299 '+(73+i*6)+'L342 '+(56+i*6),'#7b924c20',.58)
        line(key,'M272 73L284 77L344 53','#ffdda3',.6)
    },
    vxclepsydra(api) {
        const {describe,part,patch,skin,paint,line,detail,oval}=api
        describe('两滴水在龙嘴凝成，先后落进铜壶。水面漾开时，浮标随每滴水一颤，分两次升起。铜盖边缘映着晃动的水光。','龙口凝珠','第一滴入水','水满标升',[.13,.36,.75])
        const night=[225,88,226,104,'#19291a','#1b2b1a','#1d2d1c']
        const brass=[207,92,213,96,'#63380b','#fbf099','#bc832e','#ffe38a','#6f3921']
        const silver='#fff6d9'
        patch('M223.6 87L227 87Q233 99 226 101Q217.4 100 223.6 87Z',night,9,0)
        patch('M206 90L214 90L214 99L212 100L212 129L208 129L208 99L206 98Z',[211,92,211,127,'#152718','#192a1b','#1f2d1c'],-9,0)
        // The brass ball remains round. A collar at the waterline hides the
        // foot of the rising gauge. Each impact precedes the buoy's response.
        const level=[[0,0],[.32,0],[.35,1],[.407,-8],[.50,-5],[.692,-5],[.71,-4],[.77,-15],[.83,-11],[.91,-11],[1,0]]
        const buoy=part('rod',210,139,{sy:level.map(([t,y])=>[t,1-y/44])})
        paint(buoy,'M208.5 95L211.9 95L211.9 139L208.5 139Z',[208.4,100,212,100,'#6c4011','#f1c778','#fff2c6','#c88e3e'],'#753d12',.28)
        const bead=part('bead',210,94,{y:level})
        let marks=''
        for(let i=0;i<12;i++)marks+='M208.6 '+(99+i*3)+'L'+(i%3===0?210.8:209.6)+' '+(99+i*3)
        line(bead,marks,'#a36a4115',.42)
        skin(bead,oval(210.3,94.7,3.37,3.5),brass,'#7f531a',.52)
        detail(bead,oval(209,93,.73),'#fff8d5')
        for(const [i,t] of [[0,0],[1,.375]]){
            const keys=times=>times.map(([at,v])=>[at+t,v])
            const drop=part('fall'+i,225.5,87,{
                y:keys([[0,0],[.12,0],[.18,2],[.23,8],[.29,24],[.335,45],[.352,47]]),
                sy:keys([[0,i?.15:1],[.17,1.23],[.24,1.44],[.3,1.02],[.35,.26]]),
                sx:keys([[0,i?.25:1],[.17,1.28],[.24,.95],[.3,1.14],[.35,1.5]]),
                a:keys([[0,i?0:1],[.12,1],[.32,1],[.347,0]])})
            paint(drop,'M225.5 87C226 90 233 98 225.5 99.6Q219 98 225.5 87Z',[223,91,225,100,'#57476c69','#ada0b29f','#b3adbb92','#fff9e2'],'#d5faf9dd',.49)
            line(drop,'M224 92Q222 97 224 97',silver,.64)
            paint(drop,oval(227,96,.78,1.15),silver)
            const splash=part('splash'+i,225,135,{
                a:keys([[.326,0],[.346,1],[.38,.91],[.43,0]]),
                y:keys([[.326,0],[.37,-7],[.43,2]]),
                sx:keys([[.326,.2],[.374,1.45],[.43,2.32]])})
            field(api,splash,84+i,11,r=>[216+r()*18,130+r()*5,.33+r()*.56],['#fdf8cf','#f9cc70'])
            const crown=part('crown'+i,225.5,136.2,{
                a:keys([[.325,0],[.34,1],[.395,0]]),
                sy:keys([[.325,.1],[.349,1.3],[.395,.05]]),sx:keys([[.326,.3],[.38,1.3]])})
            paint(crown,'M217 135Q222 137 218 129Q222 133 224 131L225 128Q226 134 232 130Q228 135 234 135Q226 138 217 135Z',[225,129,225,136,'#92e9fbeb','#a2f5cf79','#628a7240'],'#e6ffedba',.72)
            for(let j=0;j<2;j++){
                const start=.329+.031*j
                const waves=part('surface'+i+j,225,135.9,{
                    sx:keys([[start,.12],[start+.055,.57],[start+.132,.92],[start+.205,1.04]]),
                    sy:keys([[start,.12],[start+.08,.81],[start+.205,1]]),
                    a:keys([[start,0],[start+.016,1],[start+.092,.9],[start+.205,0]])})
                line(waves,arc(225,135.9,31,3.65,-.12,2.82)+arc(225,135.9,31,3.65,3.36,5.92),j?'#d4ecf6de':'#fff3bb',.9)
                line(waves,arc(225,136,24,3,.15,2.95)+arc(225,136,24,3,3.9,5.6),'#d8ffc266',.55)
            }
            const flash=part('rim'+i,221,140,{
                a:keys([[.33,0],[.4,.93],[.52,.54],[.59,0]]),
                x:keys([[.33,-33],[.48,11],[.59,34]])})
            shine(api,flash,221,140,3.6,'#fff5ce','#fff3a3')
            line(flash,'M210 140Q223 141 231 140','#b7fff1b7',1.27)
        }
        const glint=part('reflection',283,51,{a:[0,.23,.9,.22,.61,0],x:[0,18,31,42,48]})
        shine(api,glint,278,49,2.7,'#fffcea','#feb843')
        const glow=part('pool',246,215,{a:[0,.61,.13,.72,0],sx:[1,.86,1.16,.9,1]})
        line(glow,arc(219,213,43,3,.4,2.65)+arc(231,217,21,2,2.4,5.8),'#c6ffdb80',.54)
    },
    vxcoronet(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('凤凰点头，衔珠向外荡。三股珠串从短到长依次偏开，红宝石慢一拍折回，余光沿着金丝翎羽向上走。','凤首低垂','流珠错落','红坠回旋',[.17,.47,.71])
        const velvet='#230102',gold='#ffc36c',edge='#8a460c'
        const wire=[196,42,213,62,'#e6a45a','#815015','#ffe79a','#ad610f','#ffe089']
        const gem=(x,y,r)=>[x-r*.4,y-r,x+r*.42,y+r,'#ad773b','#fffdec','#efd7ac','#bd8351','#c09057']
        patch('M180 88L186 48Q197 24 226 21L245 24L242 46L220 53L221 69L203 74L209 57L198 53L198 89Z',velvet,-155,0)
        const head=part('phoenix',216,65,{r:[0,-8,5,-2,0]})
        skin(head,'M188 54Q191 44 207 40L208 30L232 22L243 27L237 45L217 52Q225 65 211 79L204 77Q219 50 188 54Z',wire)
        detail(head,'M189 53Q191 41 210 42L211 31L235 22L243 27L237 45L215 50Q216 43 189 53Z',velvet)
        detail(head,'M190 53Q197 38 213 44Q223 51 216 67Q214 57 208 51Q203 48 190 53Z',wire,gold,.47)
        for(let i=0;i<5;i++){
            const x=210+i*7,y=30-4*Math.sin(i*.86)
            detail(head,'M201 44Q'+[x+3,40,x,y],null,gold,.74)
            detail(head,oval(x,y,1.45),wire)
        }
        paint(head,oval(203,47,1.65),'#c30119','#ffe9a2',.45)
        const beak=part('pearl',190,54,{r:[0,11,-13,6,-3,0],delay:.075},head)
        line(beak,'M190 54L190 79','#dfab55',.49)
        for(let j=0;j<7;j++)paint(beak,oval(190,56+j*2.8,.59,.9),gold)
        skin(beak,oval(190,78,4.7),gem(190,78,4.7),edge,.44)
        paint(beak,oval(189,77,.96),'#fffdea')
        patch('M212 100L222 101L222 142L209 142Z M227 112L238 112L240 193L223 193Z M244 114L255 114L255 150L242 150Z',velvet,-142,0)
        for(const [i,x,y,beads] of [[0,217,102,[[107,1.78],[114,2.1],[121.5,3],[133,4.72]]],
            [1,232.6,113,[[125,2.3],[135,3.3],[146,4.4],[160,5.3]]],[2,249,114,[[123.5,2.1],[131,2.9],[142.5,4.3]]]]){
            const arcSwing=part('chain'+i,x,y,{r:[0,13-i,-10,7,-3,0],delay:.043*i})
            const below=part('pearls'+i,x,y+15,{r:[0,4,-5,3,-1,0],delay:.03+i*.03},arcSwing)
            const floor=beads.at(-1)[0]+5
            line(arcSwing,'M'+[x,y]+'L'+[x,y+15],gold,.72)
            line(below,'M'+[x,y+15]+'L'+[x,floor],gold,.75)
            for(const [j,[v,r]] of beads.entries()){
                const g=v<y+15?arcSwing:below
                paint(g,oval(x,v-r-1,1.04,1.6),null,gold,.44)
                skin(g,oval(x,v,r),gem(x,v,r),edge,.31)
                paint(g,oval(x-r*.24,v-r*.41,.38+r*.09),'#fff8db')
                if(j===beads.length-1 && i===1){
                    const ruby=part('ruby',233,165,{r:[0,10,-14,8,-2,0],delay:.135},below)
                    line(ruby,'M233 164L233 176','#fbcc55',.77)
                    skin(ruby,'M233 168Q247 184 233 189Q221 187 233 168Z',[229,173,238,188,'#b25a0f','#85112e','#dc0015','#5e0003'],edge,.36)
                    line(ruby,'M230 175L233 171L236 176',gold,.75)
                    detail(ruby,'M228 182L234 176L237 183L231 186Z','#9c000d')
                    line(ruby,'M230 183L231 185','#fff2b9',.86)
                }
            }
        }
        for(let i=0;i<3;i++){
            const glow=part('gold'+i,259,68,{a:[0,.2,.9,.07,.3,0],delay:i*.124})
            shine(api,glow,253+16*i,95-31*i,3.56,gold,'#f08c06')
            line(glow,'M'+[233+i*9,77-i*3]+'Q'+[259+i*7,74-i*5,289+i*4,60-i*11],'#eedb8b',.56)
        }
    },
    vxqin(api) {
        const {describe,part,patch,paint,line,skin,detail,oval}=api
        describe('手腕稍沉，食指先勾，中指随后一挑。七根弦中的两根由大到小振颤，旁边一缕香烟绕过竹叶。','下指','勾弦','轻挑余韵',[.18,.42,.68])
        const wash=[280,90,278,124,'#cccbb9','#c9c7b6','#c5c3b2']
        const tone=[278,94,293,117,'#efdbc7','#e8c9ad','#d7b091','#c99e79']
        const string='#ede8d0',shadow='#a57c5e'
        // Keep the paper, the edge of the table and the slanting soundboard separate
        // when a finger lifts. The first two borrow their own grain from nearby.
        patch('M252 118L262 100L275 98L303 81L311 82L308.7 99L302 111L291 119L282 124L258 124L261 114Z',wash,-90,-6)
        patch('M256 124L283 124L280 127.2L256 137.4Z',[270,124,270,137,'#a69884','#ae9f88','#b3a48e'],-27,3)
        paint(null,'M266 133L279 127.3L279 136.3L266 140Z',[270,131,274,141,'#898376','#796f63','#615c52'])
        line(null,'M265 137.8L280 130.6M266 141.6L280 134.1M271 138.7L279 134.6','#beebdfc9',.43)
        // Only redraw the lengths under the fingertips. Keep the two sounding
        // strings attached to the bridges while the centre of each one vibrates.
        for(let i=0;i<7;i++){
            const x=199.55+i*6.78,y=[178.4,177.4,177,177.4,178.4,180,182][i]
            const u=310,v=[116.6,118.4,120.5,123.8,127.2,130.5,132.5][i]
            const h=(X)=>y+(v-y)*(X-x)/(u-x)
            if(i===0||i===2){
                const note=part('voice'+i,260,140,{axis:-30,
                    y:t=>Math.sin(t*tau*7)*2.4*Math.exp(-t*4),
                    a:[[0,0],[.05,.91],[.35,.69],[.8,0],[1,0]],delay:i===0?.254:.58})
                line(note,'M'+[x,y]+'Q'+[258,h(258)-1.1,u,v],string,.72)
            }
        }
        const hand=part('palm',313,90,{r:[[0,0],[.2,-3],[.36,5],[.55,-4],[.72,5],[1,0]],y:[0,.9,-.8,1.4,0,0]})
        const little=part('little',278,102,{r:[0,9,-5,4,-2,0]},hand)
        skin(little,'M279 98L275 100L265 100.5Q264 100 262 103L253.4 116.6Q256 117 259 114L266 105L274 106Z',tone,shadow,.34)
        const last=part('ring',278,104,{r:[0,-4,10,-6,0]},hand)
        skin(last,'M280 101L273 104L266 115Q266 119 269 122L274 134L277.6 135.6Q278 132 276 128L273 118L282 108Z',[271,114,278,130,'#e0bfa0','#c19a77','#ae8361'],shadow,.29)
        const middle=part('middle',278,102,{r:[[0,0],[.34,5],[.51,-8],[.56,-10],[.61,13],[.78,0],[1,0]]},hand)
        skin(middle,'M281 100Q278 96 274 101L264 112L260 124L258 134.7Q262 135 263.3 130L267 118L275 106Z',[265,119,268.7,120,'#edd4ba','#dbb696','#c09775'],shadow,.38)
        detail(middle,'M259 129Q261 128 260.8 130L259.6 133.5L258.2 134Z','#f3dfc9')
        skin(hand,'M313 82Q311 79 306 82L276 99L272 106L280 112L287.6 110Q286 113 280 116L277 121L287 121L296 114.4Q302 110 307.6 99.2Q310 96.5 316 96.5Z',tone,shadow,.34)
        const thumb=part('thumb',286,117,{r:[0,8,-8,5,-6,0]},hand)
        skin(thumb,'M287 113L280 117Q276 120 275 127Q277 129 281 125L286 121L291 117Z',[284,114,289,121,'#edd3bc','#dab494','#c49875'],shadow,.27)
        detail(thumb,'M276 127Q278 121 280 122Q282 124 279 126Z','#eed1b9',shadow,.31)
        const first=part('index',282,103,{r:[[0,0],[.18,-8],[.24,-10],[.29,13],[.44,0],[.67,5],[1,0]]},hand)
        skin(first,'M286 106Q284 99 279 100Q276 100 270 115L268.9 129L268.3 139Q272 138.7 272.9 134L276.5 119Q281 112 286 109Z',[269,121,276,123,'#f0d6bd','#e0bd9e','#c69975'],shadow,.37)
        detail(first,'M268.8 138.5L269 133Q270 132 271.3 134Q271 138 268.8 138.5Z','#f5ddc5')
        detail(first,'M270 118Q272 117 274 119',null,'#bc9270',.3)
        skin(null,'M300 84Q308 74 316 81L322 95L321 107L316.4 102Q315 75 300 84Z',[311,77,319,94,'#999b87','#e3dfc8','#989985'])
        for(let i=0;i<2;i++){
            const smoke=part('incense'+i,235,109,{r:[0,-14,9,-3,0],sy:[.72,.92,1,.84,.69],a:[0,.63,.16,.7,0],delay:.118*i})
            line(smoke,'M234 108C226 85 264 89 245 71C223 57 259 54 271 43Q284 37 273 25','#aefdf7e3',1.51)
        }
    },
    vxjadebowl(api) {
        const {describe,part,patch,paint,line,skin,detail,oval}=api
        describe('枝头的一滴水先落入天青釉碗，红枫循着涟漪旋转。第二片叶在空中翻身，掠过碗沿才轻轻贴住水面。','雨珠先至','枫叶翻面','两叶相逢',[.19,.48,.74])
        const sky=[228,58,265,96,'#c7cbd1','#c3c8cd','#c1c6cb']
        const rust='#ad4118',red='#972216'
        patch('M232 70L258 64L264 58L267 61L262 94L243 102L231 98L228 83Z',sky)
        patch('M259 47L266 45L268 56L260 56Z',sky,-12,0)
        const drop=part('rain',262,47,{x:[0,-2,-1,0],y:[[0,0],[.1,3],[.19,26],[.285,85],[1,85]],sy:[1,1.28,.8,1],a:[[0,1],[.277,1],[.295,0],[1,0]]})
        paint(drop,'M263 46Q258 54 263 53Q267 53 263 46Z',[263,47,263,53,'#503a32','#bcc9ce','#ffffff'])
        paint(drop,oval(263.5,50.55,.61),'#fffdfa')
        ripple(api,'drip',261,139,34,6,.28,'#e6f5fcfc')
        ripple(api,'crest',261,139,45,9,.36,'#c386a3a1')
        patch(oval(251,144,24,10),[249,134,249,154,'#789293','#b0c3c5','#859e9d','#b2c9cc'])
        line(null,arc(252,144,27,6,.04,3)+arc(252,144,30,8.5,3.5,5.95),'#c9eceef3',.78)
        const drift=part('float',251,144,{x:[0,2,-6,-13,-11,0],y:[0,-1,1,-1,0],r:[0,-4,7,1,-4,0],sx:[1,1.02,.83,.94,1]})
        skin(drift,'M231 144L244 143L240 137L250 142L260 135L258 143L274 140L258 146L262 149L251 147L236 151L246 146Z',[248,136,254,150,'#ce4832','#7c0811','#d95843'],red,.27)
        line(drift,'M238 153L259 137M254 144L267 142','#bf592b',.36)
        const fall=part('maple',254,79,{
            x:[[0,0],[.22,-18],[.47,19],[.68,17],[.85,21],[1,23]],
            y:[[0,0],[.24,21],[.42,30],[.59,52],[.68,63],[.82,62],[1,64]],
            r:[0,69,-38,-124,-107,-90],
            sx:[1,.92,.93,.87,.71,.4,.32],sy:[1,.67,.98,.83,.83,.79,.8]})
        skin(fall,'M260 77L264 61L259 76L250 67L253 76L236 74L249 80L233 93L251 86L245 99L257 86L257 91L260 83Z',[265,62,239,96,'#9d3818','#d5621c','#ffb347','#c6471b'],rust,.29)
        line(fall,'M265 61L258 78L236 91M258 78L241 75M259 78L248 94','#9c3812',.54)
        const touch=part('tap',271,143,{sx:[.4,.83,1.1],a:[0,.89,0],delay:.665})
        line(touch,arc(271,144,31,6,.04,5.2),'#fff8eb',.78)
        const image=part('reflection',251,213,{r:[0,2,-1,2,0],sx:[1,1.11,.9,1.07,1],a:[0,.58,.24,.76,0]})
        line(image,arc(254,201,28,5,.15,2.93),'#ffe4c4',.39)
        shine(api,image,241,214,1.79,'#fff6ed','#f4a469')
    },
    vxabacus(api) {
        const {describe,part,paint,line,skin,patch,detail,oval}=api
        describe('先拨上珠，再从左到右把下珠推到横梁。每次碰到梁都会弹一下，清盘时角上的红缨才慢慢停下。','进一珠','连拨三档','归珠清盘',[.14,.47,.8])
        const back=[265,119,265,180,'#8e4a16','#cc7936','#df9852','#d98a3f','#9a501e']
        const top=[213,85,214,115,'#5e2e17','#915124','#a4672d','#58280f']
        const edge='#551f11',gold='#e2a74a'
        // A short deceleration into the beam, followed by a small rebound.
        // Move only the open slots. The parked beads keep the original grain.
        const slide=(a,b,d)=>[[0,0],[a-.033,0],[a+.03,d],[a+.056,.949*d],[a+.081,d],[b,d],[b+.063,0],[b+.089,.04*d],[1,0]]
        const rail=(x,from,to,fill)=>{
            patch('M'+[x-6.86,from]+'L'+[x+6.86,from,x+6.86,to,x-6.86,to]+'Z',fill)
            line(null,'M'+[x,from]+'L'+[x,to],edge,2.47)
            line(null,'M'+[x+.3,from]+'L'+[x+.3,to],gold,1.61)
            line(null,'M'+[x-.11,from]+'L'+[x-.11,to],'#ffda74',.58)
        }
        function bead(g,x,y,upper) {
            const colors=upper?['#17100e','#6a4a34','#382721','#190909']:['#762315','#cd5326','#982915','#541907']
            const shape=oval(x,y,6.22,3.85)
            skin(g,shape,[x,y-4,x,y+4,...colors],edge,.62)
            detail(g,arc(x,y,5.55,2.99,3.55,4.82),null,'#bfffdeb4',.65)
            detail(g,oval(x-1.7,y-.82,.69,.43),'#fbd699')
            line(g,arc(x,y+.5,5.9,3.34,.3,2.65),'#933d1309',.66)
        }
        for(const [i,x,y,d,t] of [[0,217.8,96.4,12,.082],[1,231.4,106.5,-9,.266],[2,286.5,96.4,12,.389],[3,314.8,96.4,12,.51]]){
            rail(x,i===1?84.2:92.48,112.25,top)
            const upper=part('upper'+i,x,y,{y:slide(t,.77+i*.031,d)})
            bead(upper,x,y,true)
            if(i===1)bead(upper,x,y-7.35,true)
        }
        for(const [i,x,y,d,t,n] of [[0,204,147,-23,.2,2],[1,231.6,147.1,-23,.32,1],[2,244.9,134.7,-10,.43,2],[3,272.6,140,-16,.55,2],[4,301,129.4,-5.5,.65,2]]){
            rail(x,120,y+(n-1)*8+4,back)
            const lower=part('lower'+i,x,y,{y:slide(t,.82-i*.02,d)})
            for(let j=0;j<n;j++)bead(lower,x,y+j*8,false)
        }
        // The narrow slot for the tassel does not overlap the right frame.
        patch('M332 109L345 106L354 150L332 151Z',[342,103,340,151,'#e5a96e','#efae68','#e4a568'],0,0)
        const silk=part('knot',338,104,{r:[0,-4,2,-4,1.3,-6,1,0],delay:.065})
        skin(silk,'M338 104Q345 103 349 146Q341 151 333 147Z',[334,128,349,126,'#980f05','#ef4220','#9a1904'],edge,.48)
        for(let j=0;j<4;j++)detail(silk,'M338 105L'+[334+j*3.93,147],null,'#fb7951',.43)
        const light=part('coin',238,201,{a:[0,.48,.15,.79,.2,.94,0]})
        shine(api,light,252,198,2.7,'#fef3d0',gold)
    },
    vxcasket(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('匣盖上的螺钿蝶脱离漆面，扇翅飞进窗光。另一只小蝶在原地应和，光从翡翠镯上滑向一串珍珠。','蝶翼初开','向窗飞去','落回梅枝',[.14,.47,.78])
        const ink='#110c0f',gold='#edbf7b',iris='#c1e1d9'
        const nacre=[305,82,318,95,'#e4cf94','#f6ead4','#91bdcc','#e8a89f','#8a986f']
        const pearl=[295,99,297,91,'#a68974','#faf5df','#93b4b0','#f7d7b1']
        patch('M302 83Q305 80 311 81Q311 76 318 79Q321 74 327 75L326 87Q327 95 319 95L313 96L310 92Z',[317,75,317,96,'#292e28','#1a201d','#141716','#0e100f','#0b0d0c'])
        const flight=part('escape',316,88,{x:[0,-7,-23,-9,8,0],y:[0,-5,-38,-44,-15,0],r:[0,14,-15,8,-15,0],sx:[1,1.1,1.4,1.19,1],sy:[1,1.12,1.37,1.15,1]})
        const shadow=part('wake',315,88,{sx:[1,2.3,.85,2,1],a:[0,.53,.14,.43,0]})
        paint(shadow,star(315,88,2,3.7),'#b3ffe389')
        const flap=[1,.31,1,.22,1,.23,1,.14,1,.23,1,.36,1]
        for(const [i,d] of [
            [0,'M317 89Q307 91 304 83Q303 80 311 82Q315 82 317 89Z'],
            [1,'M317 89Q317 78 326 76Q329 81 321 87Z'],
            [2,'M317 87Q319 96 314 95Q309 92 315 87Z'],
            [3,'M318 86Q328 86 324 94Q320 96 318 86Z']
        ]){
            const wing=part('inlay'+i,317,88,{axis:-19,sx:flap,r:flap.map(k=>(i%2?1:-1)*(k-1)*14),delay:i*.009},flight)
            skin(wing,d,nacre,gold,.42)
            const x=[305,326,314,323][i],y=[82,77,94,93][i]
            line(wing,'M317 88L'+[x,y],'#d9ab65',.33)
            detail(wing,oval(x,y,1),iris)
        }
        paint(flight,oval(317.5,87.9,.72,2.73),gold,ink,.23)
        line(flight,'M317 86Q314 81 312 81M317 86L317 81',gold,.44)
        patch('M290 104L294 91L298 91L301 97L307 97L306 102L298 106Z',[295,91,300,106,'#181510','#11120d','#0b0e0b'])
        const small=part('sister',298,100,{r:[0,-16,21,-12,0],x:[0,-3,1,2,0],y:[0,-2,-5,-2,0],delay:.16})
        for(const [j,d] of [
            [0,'M298 100Q291 97 296 92Q300 91 298 100Z'],
            [1,'M298 100Q300 98 306 98Q307 100 302 102Q299 104 298 100Z'],
            [2,'M298 100Q293 96 292 102Q292 104 298 100Z'],
            [3,'M298 100Q303 102 296 105Q295 102 298 100Z']
        ]){
            const wing=part('echo'+j,298,100,{axis:42,
                sx:[1,.37,.92,.25,1,.38,.93,.24,1],delay:.14+j*.009},small)
            skin(wing,d,pearl,gold,.35)
            detail(wing,oval([296,302.5,294,297][j],[94,100,101,103][j],.79),iris)
        }
        line(small,'M295 103L299.4 99M299.4 99L301 95',gold,.65)
        const glint=part('bangle',233,144,{r:[0,2,-2,0],a:[0,.76,.38,.91,0]})
        line(glint,arc(234,146,27,9,.2,2.6),'#bdffed',.94)
        shine(api,glint,212,150,3.56,'#fffde7','#a9f8ca')
        for(const [i,x,y] of [[0,297,148],[1,274,159],[2,255,178],[3,242,209]]){
            const spark=part('glint'+i,x,y,{a:[[0,0],[.12,1],[.35,.2],[.53,.49],[.82,0],[1,0]],r:[0,47,0],delay:.135*i+.16})
            shine(api,spark,x,y,3.5,'#fff4d5',gold)
        }
        const motes=part('dust',286,66,{x:[0,23,38],y:[0,-25,-43],a:[0,.82,.42,0]})
        field(api,motes,839,24,r=>[274+r()*30,47+56*r(),.18+r()*.61],[gold,'#e4e4c2'])
    },
    vxchime(api) {
        const {describe,part,patch,paint,skin,detail,line,oval}=api
        describe('木槌敲在大钟的下缘，红穗被甩起。三口编钟微微振摆，钟乳上的金线随余韵从右向左亮过。','提起木槌','钟口受击','余音渐弱',[.12,.28,.6])
        const back=[202,109,299,177,'#411b0f','#391408','#351409']
        const gold='#edab49',edge='#573118'
        patch('M283 168L302 162L318 180L340 190L342 201L318 198L293 181L280 182Z',back)
        patch('M333 201L353 208L356 228L337 225Z','#391609')
        line(null,'M323 174L323 199','#9d2e15',3.8)
        line(null,'M325 174L325 193','#e89b43',.61)
        for(const [i,x,bottom,r,neck,width] of [[0,203,145,13.4,108,8.9],[1,238,157,19.8,101,12.5],[2,286,173,29.6,96,19.2]]){
            const start=.242+(2-i)*.058,k=i===2?1:.38
            const ring=part('bell'+i,x,85,{r:[0,3*k,-2.41*k,1.89*k,-1.55*k,1.04*k,-.71*k,.4*k,-.24*k,0],delay:start})
            const top=neck-2
            const lower=bottom-2
            const w=width
            const metal=[x-r,135,x+r,130,'#5b3921','#b49b59','#665327','#8a7948','#3a351e','#795224']
            patch('M'+[x-w-2,top]+'L'+[x+w+2,top,x+r+2,bottom+2,x-r-2,bottom+2]+'Z',back)
            line(ring,'M'+[x,85]+'L'+[x,neck+4],'#a67739',1.68)
            const d='M'+[x-r,lower]+'L'+[x-w,neck+7]+'Q'+[x,neck,x+w,neck+7]+'L'+[x+r,lower]+'Q'+[x,bottom+2,x-r,lower]+'Z'
            skin(ring,d,metal,'#ce933b',.42)
            paint(ring,oval(x+.28,lower-2.45,r*.983,r*.237),[x,lower-r*.31-1,x,lower+2,'#171309','#2b2213','#43280b'],'#bf7b30',.47)
            line(ring,'M'+[x-w*.41,neck+4]+'L'+[x-w*.46,neck-5,x,neck-5,x+w*.45,neck-5,x+w*.45,neck+4],'#a2773b',1.59)
            line(ring,'M'+[x-1,neck-6]+'L'+[x,neck-10,x+1,neck-6],'#c99249',.66)
            detail(ring,'M'+[x-1,neck+4]+'L'+[x-1,lower-r*.46]+'M'+[x+1,neck+4]+'L'+[x+1,lower-r*.46],null,'#d29946',.59)
            const light=part('echo'+i,x,lower,{a:[0,.85,.22,.58,.15,.32,0],delay:start+.018},ring)
            for(let j=0;j<3;j++){
                const y=neck+11+(lower-neck-20)*.31*j
                const pins=[-.68,-.42,.42,.68]
                const studs=pins.map(c=>oval(x+((w+r)/2)*c,y,r*.068)).join('')
                detail(ring,studs,[x-w,y,x+w,y,'#b77725','#dfb15d','#e5d182','#a8662a'],edge,.44)
                paint(light,studs,'#82ffe292')
            }
            line(light,arc(x,lower-2,r*.98,r*.23,Math.PI,tau),'#ffda85',.63)
            shine(api,light,x-w*.56,neck+12,2.35,'#ffeb94','#e5871c')
        }
        // The handle leads the silk fringe. The two contacts are unequal.
        const arm=part('mallet',335,197,{r:[[0,0],[.14,-24],[.247,21],[.294,9],[.47,-19],[.595,16],[.637,8],[.8,-8],[1,0]]})
        const wood=[295,160,304,180,'#a5622c','#7b3919','#3c140e']
        line(arm,'M295 172L335 197','#61300e',3.8)
        line(arm,'M295 172L335 197','#c97039',1.67)
        skin(arm,'M285 170Q285 163 300 163Q307 164 303 175Q299 182 287 179Z',wood,'#bd8243',.63)
        detail(arm,oval(289,173,4.52,6.34),'#a86728',gold,.37)
        line(arm,'M300 165L304 169','#c29a57',.52)
        const fringe=part('tassel',335,197,{r:[0,19,-56,7,27,-46,12,0],delay:.06},arm)
        paint(fringe,'M335 197Q343 207 350 222L338 220Q340 213 335 197Z','#b42817')
        line(fringe,'M332 201Q340 195 336 204Q330 199 339 201L346 221','#e84b25',1.19)
    },
}

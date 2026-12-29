// 异生。每种生物都有自己的生长、觅食或行进节律。
export default {
    sfsilkgill({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('风把一粒金色种子送到鼻尖。绒鳃兽探出脑袋，眯起眼睛，花瓣般的鳃和垂在树下的尾鳍依次张开。','追种子','轻轻一嗅','绒鳃舒展',[.18,.44,.74])
        const sea=[250,24,237,99,'#0a3038','#0e2c34','#0b363e']
        const tail=[233,162,298,220,'#103337','#123d40','#0d2627','#0f2926']
        const silk=[251,54,239,88,'#ffece0','#e4bbaf','#aa7666','#604630']
        const blush=[273,71,295,54,'#ad4544','#ffad98','#bd4180','#ffc0d3']
        const petal=[298,201,284,145,'#775773','#f5a680','#ffb6cb','#5e4f60']
        const rim='#ffd6be',pink='#fb90b7'
        patch('M163 61 L180 50 L194 51 L198 80 L167 78Z',sea,-102,0)
        patch('M198 69 L215 39 L225 33 L243 29 L258 7 L266 12 L286 19 L298 26 L305 34 L322 44 L321 69 L293 74 L251 96 L220 91 L210 92Z',sea,-172,0)
        patch(oval(301,40,3.1),sea,-156,0)
        patch('M236 158 Q243 141 271 142 L276 148 L288 147 L312 129 L347 123 L347 163 Q326 205 280 212 L236 194 L230 172Z',tail)
        patch('M298 145 Q300 127 323 127 L323 136Z',tail)
        const base=part('tailbase',338.5,120.3,{r:[0,-4,6,10,2,-4,0]})
        const fin=part('tailfan',312,169,{r:[0,-8,1,-7,-15,7,0],delay:.046},base)
        const tip=part('tailtip',268,185,{r:[0,9,7,-18,4,9,0],delay:.08},fin)
        skin(tip,'M271 149 Q258 142 247 155 Q256 166 280 168 L298 191 Q284 209 252 197 Q225 189 235 158 Q251 135 271 149Z',petal,'#ebacc7',.46)
        detail(tip,'M271 149 Q246 143 240 165 Q243 189 279 188 M240 165 Q234 178 253 194 M252 159 Q260 175 276 181',null,rim,.54)
        paint(fin,'M269 173 Q300 150 327 152 Q324 179 281 195Z',petal)
        skin(fin,'M259 177 Q267 190 297 171 L326 149 L337 166 Q329 188 306 195 Q279 220 248 194 Q270 200 282 190Z',petal,'#f7c6d6',.52)
        detail(fin,'M264 183 Q295 210 334 164 M274 201 L300 196 M287 200 L301 190 M317 188 L327 169',null,pink,.56)
        skin(base,'M328 103 Q350 109 348 134 Q348 159 329 165 Q302 164 289 172 Q270 189 259 177 Q276 181 278 159 L310 133 Q335 131 328 103Z',petal,'#f7c6d6',.56)
        detail(base,'M340 113 Q359 142 308 161 Q287 164 267 179 M333 123 Q329 142 286 156 M344 130 Q346 150 320 162',null,rim,.86)
        const neck=part('reach',261.6,83.7,{r:[0,4,-6,-10,-3,4,0],x:[0,1,-4,-6,-3,2,0],y:[0,-1,0,2,-2,0]})
        paint(null,'M250 73 Q270 72 288 79 Q277 90 261 94 L246 86Z',silk)
        skin(null,'M270 77 Q300 72 309 83 Q292 93 268 87Z',[274,74,304,82,'#de746b','#ca8a69','#9a5138'])
        for(const [i,x,y,path] of [
            [0,224,65,'M222 65 Q208 60 217 41 Q225 47 226 61Z'],
            [1,220,68,'M222 71 Q206 72 207 57 Q209 64 222 64Z'],
            [2,223,74,'M225 75 Q208 87 205 75 Q211 79 221 71Z M228 79 Q224 89 216 88 L224 80Z']
        ]){
            const gill=part('far'+i,x,y,{r:[0,8,-13,12,-16,5,0],delay:.034*i},neck)
            skin(gill,path,blush,pink,.38)
        }
        const hair=part('crown',241,56,{r:[0,-5,2,12,-7,4,0]},neck)
        for(const [i,x,y] of [[0,227,37.4],[1,237,35],[2,248,23.6],[3,254,21.8],[4,259,12.3],[5,266,15.7],[6,274,21],[7,285,24.5],[8,295.2,29],[9,301,40.5]]){
            line(hair,`M${233+i*3} 56 Q${x+(i<6?10:-4)} ${y+11} ${x} ${y}`,rim,.38)
            line(hair,`M${233+i*3} 56 Q${x+(i<6?10:-4)} ${y+10} ${x} ${y+8}`,'#85fff6c1',.95)
            paint(hair,oval(x,y,i%2?.74:1.09),'#fff5aa','#6dfa925a',1.41)
        }
        skin(neck,'M220 68 Q229 43 265 56 Q279 63 285 83 Q264 97 244 90 Q217 84 220 68Z',silk,'#e6b4a1',.52)
        detail(neck,'M220 71 Q223 74 238 75 Q224 84 220 71Z','#8c3c30','#ffb784',.45)
        detail(neck,oval(228,67,1,.87),'#8a5b4f')
        detail(neck,oval(246.5,64.3,7.2,6.35),[244,59,247,71,'#223a46','#0b0a0a','#b06a09'],'#803f30',.75)
        detail(neck,oval(243.5,61.6,1.36),'#f8ffee')
        const lid=part('blink',246.5,64.3,{sy:[[0,.016],[.32,.016],[.392,1],[.465,1],[.53,.016],[1,.016]]},neck)
        paint(lid,oval(246.5,64.3,8.05,6.74),[241,58,246,72,'#dba59b','#f4cfbf','#bb837f'])
        line(lid,'M239 63 Q245 69 254 63','#7f473e',.79)
        for(const [i,x,y,bend,path,rib] of [
            [0,266,66,-14,'M265 66 Q275 51 281 52 Q276 63 266 66Z','M266 65 L276 55'],
            [1,267,69,-11,'M265 70 Q272 69 281 60 Q298 42 317 46 Q297 66 265 70Z','M266 69 Q282 68 297 54 L314 47 M280 63 L279 59 M284 61 L286 55 M294 54 L295 49 M298 52 L308 51'],
            [2,267,72,8,'M266 69 Q293 70 319 60 Q300 77 266 74Z','M267 71 Q285 77 309 66'],
            [3,266,76,16,'M264 73 Q286 80 300 81 Q287 96 264 73Z M266 75 Q275 85 272 91 Q262 86 266 75Z','M267 75 Q283 87 290 84 M267 78 L271 90']
        ]){
            const gill=part('petal'+i,x,y,{r:[0,8,bend*.6,-bend,bend,-8,0],delay:i*.025},neck)
            skin(gill,path,blush,pink,.36)
            line(gill,rib,rim,.41)
        }
        const seed=part('drift',185.6,66.3,{x:[0,11,15,21,22,16,12,6,0],y:[0,-8,5,10,10,-3,-7,6,0],r:[0,-17,-46,-74,-58,-33,-12,7,0]})
        line(seed,'M185.6 66.3 L191 72.8','#ffd068',.38)
        paint(seed,oval(191,73.4,1.87,2.15),'#fff18c','#79ffb948',1.98)
        for(let i=0;i<8;i++){
            const a=1.33*Math.PI*i/8-.45
            line(seed,`M185.6 66.3 Q${185.6-Math.cos(a)*7} ${66.3-Math.sin(a)*5} ${185.6-9*Math.cos(a)} ${66.3-10*Math.sin(a)}`,'#ffce6e',.29)
        }
    },

    sfdunefin({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('风从沙丘上掠过，背帆从前缘开始一折折收低。沙行兽蹬直双足，再次扬帆，尾须在身后划出一道波。','收帆','蹬沙','扬帆',[.235,.474,.8])
        const air=[182,14,272,151,'#f6bc9e','#fac0a1','#fac6a6']
        const vermilion='#d54227',bone='#ffdaa0',dark='#632412'
        patch('M191 155 Q220 99 307 36 L313 78 L311 151 L295 147 L255 147Z',air,-177,0)
        paint(null,'M191 155 Q220 99 307 36 L313 78 L311 151 L295 147 L255 147Z',[294,37,296,150,'#2bde845c','#00de845c'])
        patch('M194 185 L217 168 L225 169 L209 182 L205 187Z M260 162 L273 160 L282 168 L271 180 L268 177 L275 168Z','#ffc798')
        const glide=part('keel',236,159,{y:[0,-2.5,1,2,-1,-2.55,0],r:[0,-1,2,1,-1,0]})
        const shade=[273,149,274,67,'#ffb357','#ff8960','#ee5a4d','#c52a2b']
        for(const [i,x,y,deg,panel,linework] of [
            [0,264,147,3.7,'M253 146 Q276 126 302.6 115.1 Q288 132 305 152 Q283 144 276 150Z','M262 146 Q276 137 302 144 M272 141 L294 125'],
            [1,253,146,9,'M243 147 Q266 105 302.6 76 Q289 103 302 115 Q273 126 259 147Z','M246 147 Q272 123 302 115 M264 131 L287 101 M271 124 L281 127'],
            [2,244,146,18,'M232 148 Q252 75 306 39 Q288 67 303 76 Q270 105 246 147Z','M242 146 Q263 110 303 76 M249 129 L290 70 M277 90 L299 76 M259 119 L274 114'],
            [3,206,152,15.3,'M199 154 Q228 95 306.2 39.6 Q250 94 235 147Z','M200 153 Q240 95 306 40 M234 147 Q250 90 305 40 M223 149 Q227 119 253 86 M243 111 L257 104 M246 98 L278 70']
        ]){
            const sail=part('ray'+i,x,y,{r:[0,.46*deg,deg,.71*deg,.24*deg,.37*deg,0],delay:(3-i)*.012})
            skin(sail,panel,shade,vermilion,.48)
            detail(sail,linework,null,bone,.69)
            const point=[[303,115],[303,76],[306,40],[306,40]][i]
            if(i<3)line(sail,`M${x} ${y} Q${x+19} ${point[1]+31} ${point[0]} ${point[1]}`,'#70ffedb3',.46)
        }
        skin(glide,'M191 155 Q213 149 227 141 Q233 149 250 146 L277 149 Q286 155 295 155 Q251 156 218 160Z',[203,153,252,148,'#ff9664','#ffce9a','#e98b61'],vermilion,.46)
        detail(glide,'M207 154 L232 156 Q250 150 271 151 M220 152 L229 153 M245 151 L256 151',null,'#ffefcd',.65)
        const ribbon=part('ribbon',289,156,{r:[0,-10,6,-11,5,-4,0]},glide)
        patch('M293 155 L313 150 L345 136 L359 136 L359 145 L318 161 L293 160Z',air,-167,0)
        skin(ribbon,'M285 155 C306 162 314 145 326 144 C342 134 349 147 360 138 C350 157 337 140 330 149 Q310 168 285 157Z',[295,154,351,141,'#db603d','#b93520','#ff9872','#b32512'],vermilion,.4)
        paint(ribbon,'M279 154 Q291 156 306 157 L293 159 L278 157Z','#c66345')
        line(ribbon,'M295 156 Q307 151 319 156 Q337 139 350 143','#ffac79',.49)
        // Feet glide on the slope and unweight in turn. The inverse solution keeps each segment rigid.
        patch('M181 189 L213 183 L216 187 L181 192Z','#fdb27a',39,-5)
        patch('M256 180 L284 177 L284 181 L256 183Z','#f8ad72',39,-2)
        for(const [i,x,y,k,s,L,M] of [[0,221,168,199,187.8,19,11.1],[1,266,161,269,179.4,14.8,14.8]]){
            const lift=t=>Math.sin(Math.PI*t)**2
            const dx=t=>(i?-13:11)*lift(t)
            const dy=t=>-.135*dx(t)-(i?4:6)*lift(t)*Math.max(0,Math.sin((i?-1:1)*2*Math.PI*t))
            const pose=t=>{
                const h=k-x+dx(t),v=s-y+dy(t),d=Math.hypot(h,v)
                const a=Math.atan2(v,h)+(i?-1:1)*Math.acos((L*L+d*d-M*M)/(2*d*L))
                const b=Math.atan2(v-L*Math.sin(a),h-L*Math.cos(a))
                return [a*180/Math.PI,(b-a)*180/Math.PI]
            }
            const step=part('stride'+i,x,y,{r:t=>pose(t)[0]})
            const shin=part('shin'+i,x+L,y,{r:t=>pose(t)[1]},step)
            const foot=part('ski'+i,k,s,{x:dx,y:dy,r:t=>(i?-11:8)*lift(t)})
            paint(step,`M${x} ${y-2} Q${x+11} ${y-1.5} ${x+L} ${y} L${x} ${y+2}Z`,dark,dark,.51)
            line(shin,`M${x+L} ${y} L${x+L+M} ${y}`,dark,1.64)
            paint(foot,`M${k-14} ${s+1} Q${k-8} ${s+3} ${k} ${s-1} L${k+12} ${s-1} Q${k+4} ${s+1} ${k-14} ${s+1}Z`,dark,dark,.52)
        }
        for(let i=0;i<3;i++){
            const grain=part('gust'+i,225,185,{a:[0,.88,.11,.57,.12,0],x:[0,16,31,46,57,0],y:[0,-9,-5,0,-4,0],delay:.18*i})
            paint(grain,oval(213,182,.8)+oval(208,187,.87)+oval(235,176,.72),'#fff1cb')
        }
    },

    sfvioletfleet({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('六片蓝鳍从前往后依次划动，紫色甲片在背上错开。一道波传到尾巴，双叶尾鳍顺势散开。','划鳍','弓背','展尾',[.19,.48,.785])
        const moon=[211,33,342,142,'#0c123b','#0c1642','#131c4d']
        const ink='#6e5a92',lilac='#e7c6fa',sky='#91e8ff'
        patch('M173 69 Q195 26 252 26 L280 32 Q348 61 350 130 Q319 130 299 129 L263 124 L226 114 L209 106 L204 90 L182 74Z',moon)
        patch('M313 126 Q338 120 350 124 L350 151 L320 150Z',[335,126,341,152,'#111b4a','#111b50','#25296a','#2e2f70'])
        const body=part('mantle',185,81,{r:[0,1.5,-1,-2.3,1,1.5,0]})
        const rows=[
            [245,61,'M237 43 Q254 32 269 32 C256 34 285 64 257 77 L239 80Z',243.5,83.7,'M243 84 Q239 92 229 96 L213 106 Q242 99 245 84Z',216,104],
            [263,63,'M253 41 Q279 33 291 41 C273 40 302 72 279 80 Q267 82 258 76Z',262.2,84.2,'M262 84 C257 93 244 89 234 113 Q265 109 264 84Z',235,113],
            [284,67,'M278 44 Q302 46 310 55 C293 52 321 74 294 85 L274 81Z',280.5,86.8,'M280 86 Q265 92 258 115 Q287 104 282 86Z',260,113],
            [301,73,'M294 54 Q317 60 324 70 C312 63 333 87 307 91 L289 83Z',296,92,'M296 92 Q282 96 270 119 Q301 111 297 93Z',271,119],
            [315,81,'M308 62 Q327 69 334 84 C324 75 341 99 318 98 L306 90Z',309.4,98.7,'M309 98 C306 104 300 104 288 120 Q314 116 310 99Z',290,119],
            [326,90,'M318 72 Q345 89 342 117 L329 106 L319 98Z',320.4,105.4,'M320 105 Q313 108 303 126 Q324 121 321 105Z',304,126]
        ]
        let parent=body
        const links=rows.map(([x,y],i)=>{
            const curve=t=>Math.sin(Math.PI*t)*Math.sin(t*3*Math.PI-i*.71)
            const plate=part('scale'+i,x,y,{r:t=>2.62*curve(t)},parent)
            parent=plate
            return plate
        })
        const tail=part('peduncle',335,105,{r:[0,-8,7,8,-4,0]},parent)
        skin(tail,'M324 94 Q345 95 342 127 L337 131 Q334 111 320 103Z',[330,99,343,121,'#0b1249','#b966c1','#5b3377'],ink,.67)
        for(const [i,k,path] of [
            [0,1,'M339 125 Q322 134 323 147 Q339 139 339 125Z'],
            [1,-1,'M339 126 Q346 136 344 148 Q353 140 339 126Z']
        ]){
            const fork=part('fluke'+i,339,126.5,{r:[0,k*12,-k*10,k*11,-k*5,0]},tail)
            skin(fork,path,[338,125,342,147,'#65357e','#9e77d9','#bfe2ff'],lilac,.53)
            detail(fork,i?'M340 128 Q346 141 345 146':'M338 128 L327 142',null,lilac,.51)
        }
        for(let i=rows.length-1;i>=0;i--){
            const [x,y,shell,u,v,fin,ex,ey]=rows[i]
            const g=links[i]
            const paddle=part('fin'+i,u,v,{r:t=>-43*Math.sin(4*Math.PI*t-i*.76)*Math.sin(Math.PI*t),axis:-44,sx:[1,.88,1,.89,1]},g)
            line(g,`M${x} ${y} L${u} ${v+1.5}`,ink,3.5)
            skin(paddle,fin,[u,v,ex,ey,'#163b5e','#2597b9','#53c7e0','#608fcc'],sky,.41)
            detail(paddle,`M${u} ${v} L${ex} ${ey} M${(u+ex)*.5} ${(v+ey)*.5} L${ex+3} ${ey-5}`,null,sky,.45)
            skin(g,shell,[x-5,y-24,x+8,y+23,'#1b285c','#8656ae','#372e73','#cf90d8'],lilac,.44)
            detail(g,`M${x-6} ${y-6} Q${x+6} ${y} ${u} ${v-5}`,null,'#9392d9',.56)
            detail(g,oval(x+4,y,1.66)+oval(x+1.3,y+5,.76),'#89bafb')
        }
        skin(body,'M192 76 L225 68 L248 77 Q226 95 192 76Z',[225,71,225,90,'#651d6e','#59275d','#130f36'],ink,.56)
        skin(body,'M176 73 Q168 70 196 49 Q228 26 254 29 Q244 31 249 46 Q256 52 255 77 Q241 68 222 77 Q207 86 185 80 L189 75Z',
            [204,38,235,82,'#5784c4','#2b2f76','#9866a9','#442656'],lilac,.58)
        detail(body,'M214 79 Q217 83 217 87 M221 78 L224 86 M227 78 L234 86 M237 77 L240 83',null,'#b478be',.72)
        detail(body,'M177 71 Q216 34 251 29 Q229 41 189 80Z M198 77 Q226 50 252 75 Q224 67 198 77Z','#826ab3','#ebbaef',.54)
        detail(body,'M188 78 Q199 59 239 37 M190 81 Q221 60 249 58 M216 48 L221 39 M221 61 L246 47 M237 67 L250 67',null,lilac,.63)
        for(const [x,y,r] of [[187,68,3.92],[208.5,73,5.4]]){
            const lens=part(x<200?'far':'near',x,y,{a:[0,.36,.06,.93,.47,0],sx:[1,.6,1.15,1]},body)
            detail(body,oval(x,y,r,r*.83),'#834be1','#ffd1ef',.63)
            paint(lens,oval(x-1,y-.8,r*.69,r*.51),'#ffdbff')
        }
    },

    sfwindseed({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('金色果荚先把珍珠籽拢在心口，随后向四面弹开。薄翼迎风扑动，六粒种子绕着花心盘旋。','藏籽','果荚绽开','乘风远游',[.22,.48,.76])
        const sky=[257,5,267,113,'#a4b795','#a4b997','#a9c09c','#b0c5a3']
        const seam='#b8741c',glint='#ffefaf'
        const wax=[265,65,294,109,'#fff8be','#d29432','#aa650c','#ffd356']
        patch('M194 31 L214 13 L232 8 L237 0 L349 0 L334 39 L296 54 L253 70 L228 61Z',sky,-186,0)
        paint(null,'M194 31 L214 13 L232 8 L237 0 L349 0 L334 39 L296 54 L253 70 L228 61Z',[188,30,343,22,'#072c371e','#133f432d','#1f292a14'])
        patch('M239 99 Q238 54 305 47 Q340 45 334 91 Q323 113 301 112 L267 114 Q247 108 239 99Z',sky,-170,0)
        paint(null,'M239 99 Q238 54 305 47 Q340 45 334 91 Q323 113 301 112 L267 114 Q247 108 239 99Z',[261,41,287,111,'#16252d16','#0c2d3924'])
        paint(null,'M274 95 Q277 53 291 59 Q317 62 300 110Z',wax,seam,.59)
        for(let j=0;j<6;j++){
            let pearls=''
            for(let k=0;k<5;k++)pearls+=oval(285+(j%2)*2+k*4.25,66+j*5.18+Math.sin(k*1.2+j)*2,3.07)
            paint(null,pearls,[288,68,298,90,'#fff5af','#f3ae45','#ffffd0'],glint,.32)
        }
        line(null,'M289 111 Q311 101 319 106 M279 109 Q279 107 263 107','#92802f',1.67)
        const sepals=[
            [288,111,24,'M288 111 Q246 87 257 68 Q268 55 281 56 Q256 80 290 109Z','M260 69 Q263 93 287 110 M257 74 L269 65'],
            [298,106,-19,'M298 106 Q308 73 303 49 Q337 50 331 88 Q322 105 298 106Z','M301 102 Q331 89 324 66 M310 57 Q329 72 319 83'],
            [278,112,24,'M278 112 Q246 117 244 86 Q246 74 254 70 Q236 91 278 109Z','M247 82 Q241 103 279 111'],
            [296,107,-26,'M296 107 Q305 77 314 66 Q321 55 304 50 Q338 52 331 83 Q325 99 296 107Z','M303 103 Q331 86 319 62 M308 98 Q314 87 313 76 M315 95 L326 85'],
            [294,112,16,'M294 112 C248 112 261 72 292 60 Q281 78 299 83 Q312 102 294 112Z','M294 111 Q267 92 287 66 M295 108 Q283 88 284 76 M290 110 Q264 99 270 79']
        ]
        for(const [i,[x,y,k,path,veins]] of sepals.entries()){
            const lobe=part('husk'+i,x,y,{r:[0,k*.8,k*.49,-k*.9,-k*.57,-k*.79,-k*.21,0],delay:i*.03})
            skin(lobe,path,wax,seam,.43)
            detail(lobe,veins,null,glint,.65)
        }
        const seeds=[
            [302.6,25,.92,0],[246,15.6,.44,-6],[213.9,36,.44,-28],[261,39.8,.53,-23],[288,51,.44,-24],[241.8,61.8,.33,8]
        ]
        for(const [i,[x,y,s,r]] of seeds.entries()){
            const dx=[-29,6,-22,-41,-19,-28][i],dy=[14,15,18,-9,-20,-27][i]
            const seed=part('seed'+i,x,y,{r:[r,r-5,r+7,r+12,r-3,r],x:[0,-4,i?12:4,dx,dx*.58,0],y:[0,12,14,dy,dy*.51,0],delay:.027*i})
            for(const side of [-1,1]){
                const reach=side>0?43:29
                const tip=x+side*s*reach,h=y-20*s
                const path=`M${x} ${y} Q${x+side*13*s} ${y-24*s} ${tip} ${h} Q${tip+side*6*s} ${h+6*s} ${x} ${y}Z`
                const joint=i<4?part((side<0?'left':'right')+i,x,y,{r:t=>side*20*Math.sin(t*6*Math.PI)*Math.sin(Math.PI*t)},seed):seed
                paint(joint,path,'#70ffffd2','#ffe1a3',.45)
                line(joint,`M${x} ${y} Q${x+6*s*side} ${y-10*s} ${tip} ${h} M${x+side*15*s} ${y-11*s} L${x+side*22*s} ${y-11*s}`,'#ffe4ac',.42)
            }
            paint(seed,oval(x,y,4*s,3.72*s),[x-s,y-4*s,x,y+4*s,'#fffde9','#ffdc8b','#aa731a'],glint,.39)
            paint(seed,oval(x-s,y-s,1.26*s),'#fffbe1')
        }
    },

    sfrainstride({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('长脚云菌伸出眼睛探看水面，两只蹼足一前一后踏进浅水。伞沿的水珠颤了颤，落下两个小圆圈。','提起前足','踏水','甩落雨滴',[.232,.476,.76])
        const blue='#2869b1',edge='#664084',white='#f7feff'
        const air=[259,103,260,182,'#cde1fc','#d5eafe','#d2e7fe','#afc7ee','#d7e9ff']
        patch('M208 174 L235 130 L249 130 L217 180Z',[243,121,243,183,'#d2e1fb','#afc8f6','#dae8ff','#c6d7f8'],-21,0)
        patch('M232 136 L239 123 L275 107 L284 115 L247 136Z','#d0e3fe',-102,-3)
        patch('M179 192 L185 180 L208 174 L217 169 L217 181 L212 193Z','#cadcfb',0,-15)
        line(null,oval(201,189,18,2.75),'#a5b9eb',.68)
        patch('M289 97 L304 92 L319 110 L323 141 L314 143 L306 111Z',air,-143,0)
        patch('M315 142 L322 133 L333 169 L322 173Z',[326,136,326,171,'#b8c9ed','#7884c6','#a28ed3','#c3d8f8'],15,0)
        patch('M322 168 L334 169 L338 185 L303 186 L304 179 L321 174Z','#c4d5f7',-45,0)
        line(null,oval(322,184,17,2.92),'#a5b9eb',.71)
        patch('M212 58 L225 59 L241 66 L254 62 L254 72 L219 79 L213 76Z','#d6ebfc',-129,0)
        const water=(i,x,y,wait)=>{
            const ripple=part('ring'+i,x,y,{sx:[.18,.61,1.2,.61,.18],sy:[.12,.65,1,.88,.12],a:[0,.86,.17,.17,0],delay:wait})
            line(ripple,oval(x,y,28,3.58)+oval(x,y,20,2.44),white,.78)
            line(ripple,oval(x,y+.21,24,3.13),'#789cd0',.52)
        }
        water(0,209,189,.274)
        water(1,315,184,.624)
        // Solving both bent limbs against the moving ankle keeps the toes level until lift-off.
        for(const [i,x,y,u,v,f,g,sign,toe] of [
            [1,292,88,314,115,327,173,-1,'M305 183 Q311 179 317 179 Q324 178 325 167 L329 167 Q330 177 336.7 183 L330 181 L326 185 L326 181 L315 185 L317 181Z'],
            [0,279,111,242,128,214,175,1,'M181.5 188 Q187 181 196 181 Q209 181 214 170 L217 177 L210 191 L208 189 L208 182 Q197 185 193 191 L202 182Z']
        ]){
            const a=Math.hypot(u-x,v-y),b=Math.hypot(f-u,g-v)
            const wave=t=>Math.sin(Math.PI*Math.min(1,t*(i?1:1.96)))**2
            const tx=t=>sign*wave(t)*18
            const ty=t=>-17*wave(t)
            const angles=t=>{
                const dx=f+tx(t)-x,dy=g+ty(t)-y,d=Math.hypot(dx,dy)
                const alpha=Math.atan2(dy,dx)+sign*Math.acos((a*a+d*d-b*b)/(2*d*a))
                const beta=Math.atan2(dy-a*Math.sin(alpha),dx-a*Math.cos(alpha))
                return [alpha*180/Math.PI,(beta-alpha)*180/Math.PI]
            }
            const rest=angles(0),delay=.49*i
            const thigh=part('thigh'+i,x,y,{r:t=>angles(t)[0]-rest[0],delay})
            const calf=part('calf'+i,u,v,{r:t=>angles(t)[1]-rest[1],delay},thigh)
            const foot=part('web'+i,f,g,{x:tx,y:ty,r:t=>-27*wave(t),delay})
            const joint=[x,y,u,v,'#a379a3','#ddbddc','#936798']
            skin(thigh,i?'M287 88 Q302 103 312 119 L318 113 Q301 92 296 86Z':'M281 107 L283 115 Q268 117 241 132 L239 125 Q268 115 278 108Z',joint,edge,.58)
            skin(calf,i?'M311 113 L317 113 L330 174 L325 175Z':'M239 125 L247 128 Q226 162 216 176 L209 178Z',[u,v,f,g,'#c183a7','#dcc6e0','#7f529d','#3356a5'],edge,.45)
            detail(calf,`M${u} ${v} L${f} ${g}`,null,'#d8c7dc',.73)
            paint(calf,oval(u,v,i?3.6:3.8,3.2),'#b387ad',edge,.48)
            paint(foot,toe,[f,g-4,f-1,g+15,'#494d9b','#2484c9','#6ac2ef'],blue,.67)
            line(foot,`M${f} ${g-1} L${f-4} ${g+5} L${f-14} ${g+8}`,white,.71)
        }
        skin(null,'M266 92 L276 92 L283 111 L275 112Z',[274,95,280,110,'#895792','#cd9cc8'],edge,.35)
        for(const [i,x,y] of [[0,216.7,64.1],[1,217.6,73.9]]){
            const eye=part('stalk'+i,254.3,63.1,{r:[0,-17,5,7,-11,0],sx:[1,.88,1.11,.98,1],delay:i*.037})
            const stalk=`M254 63 Q241 75 ${x+3} ${y}`
            line(eye,stalk,edge,2.64)
            line(eye,stalk,'#c896c4',1.45)
            skin(eye,oval(x+1.4,y,4.81,3.65),'#dba9cc',edge,.56)
            detail(eye,oval(x,y,2.72,3.33),blue,white,.53)
            paint(eye,oval(x-.6,y,.98,1.52),'#131130')
            paint(eye,oval(x-1.38,y-.79,.69),white)
        }
        for(const [i,x,y] of [[0,196,65],[1,245,85],[2,333,87]]){
            const droplet=part('rain'+i,x,y,{y:[0,1,7,41,181-y,181-y,0],a:[0,.7,1,.95,.54,0,0],delay:.23*i})
            paint(droplet,oval(x,y,1.37,2.32),'#a9b7e4fc','#8572ca',.39)
            paint(droplet,oval(x-.51,y-.4,.55),white)
        }
    },

    sfburrowsun({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('地底巨兽探出岩甲，低下头把六根触须拢向风口。金珠抖开，脚下几块碎石滚落。','低头','听风','金须张开',[.18,.415,.744])
        const sky=[230,18,250,123,'#510d12','#5b1115','#671417','#741619','#85211f','#a73827']
        const lava='#ff9825',coal='#301712',rim='#ffda68'
        patch('M165 51 Q172 21 200 10 Q218 12 228 40 Q295 3 321 35 Q354 60 349 117 L336 99 L281 117 L278 89 L241 64 L212 104 Q165 89 165 71Z',sky)
        const lower=part('rise',310,125,{r:[0,-4,-3,3,-2,1,0],y:[0,4,8,0,-1,3,0]})
        const upper=part('bow',306,92,{r:[0,-4,-8,-2,3,1,0]},lower)
        const neck=part('nape',280.6,63.6,{r:[0,-6,-10,0,1,-3,0]},upper)
        const head=part('prow',254,55.1,{r:[0,-9,-14,-7,5,-2,0]},neck)
        const armor=[297,58,297,101,'#150b09','#432019','#462d25','#24191b','#9b401a']
        skin(lower,'M268 135 Q275 119 283 101 L311 79 L346 99 L343 131 Q324 102 268 135Z',armor,coal,.65)
        detail(lower,'M274 126 Q295 88 315 82 Q352 79 344 127 Q319 107 274 126Z',[311,92,316,126,'#221114','#34201f','#62311b'])
        detail(lower,'M270 134 L291 119 L302 117 L317 113 L342 129 L331 122 L298 125Z','#a14c1d')
        line(lower,'M270 134 Q288 121 305 121','#ff8d20',.97)
        skin(lower,'M278 119 Q286 94 275 73 L304 57 Q346 57 348 106 Q324 80 291 103Z',armor,coal,.62)
        detail(lower,'M293 99 L302 83 L313 76 L328 72 L310 83 L338 88 L319 84 L295 95Z','#664230')
        line(lower,'M291 103 Q318 88 339 98',lava,1.05)
        skin(upper,'M251 71 Q269 39 301 39 Q338 50 340 73 Q317 55 292 82 Q271 81 251 71Z',[285,38,278,80,'#231210','#614038','#2c1b19','#ba521e'],coal,.56)
        detail(upper,'M270 71 L290 58 L310 52 L298 65 L310 67 L291 78Z','#633c30')
        line(upper,'M290 80 Q315 59 338 70',lava,.81)
        skin(neck,'M243 67 C249 30 292 26 319 44 Q303 34 280 65 Q270 74 243 67Z',[280,33,286,67,'#482720','#6a4836','#1c0e0b','#d35617'],coal,.55)
        detail(neck,'M263 42 L282 34 L305 40 L281 42 L289 48 L278 46 L287 52 L263 53Z','#2e1d1d')
        line(neck,'M267 58 L280 65 L293 52',lava,.81)
        const tips=[[203,18,227,22,-1],[185.4,32,207,31,-.7],[173.1,50.5,198,38,-.32],[173.4,69,195,56,.23],[188.4,81.2,207,73,.61],[206.9,93.4,224,86,1]]
        for(const [i,[x,y,u,v,k]] of tips.entries()){
            const plume=part('ray'+i,237,56.4,{r:[0,-6*k,21*k,27*k,-4*k,-6*k,0],delay:.026*i},head)
            const shape=`M237 56.4 C217 ${56+k*7} ${u} ${v} ${x} ${y}`
            line(plume,shape,'#55ff6b19',2.08)
            line(plume,shape,[237,56,x,y,'#ffbd2f','#df5a0c','#cb3b13','#ff9835'],.84)
            let barbs=''
            for(let j=1;j<10;j++){
                const t=j*.076,m=1-t
                const h=237*m**3+651*t*m*m+3*u*t*t*m+x*t**3
                const l=56.4*m**3+3*(56+7*k)*t*m*m+3*v*t*t*m+y*t**3
                barbs+=`M${h} ${l} Q${h-3} ${l} ${h-6} ${l-k*4}`
            }
            line(plume,barbs,'#bdff7020',.28)
            paint(plume,oval(x,y,3.71),'#27ff8325')
            paint(plume,oval(x,y,2.01),'#ffe057',rim,.36)
            paint(plume,oval(x-.5,y-.7,.91),'#fff3c7')
        }
        skin(head,'M237 50 Q256 26 289 28 Q274 30 266 53 Q249 57 244 70 Q234 66 237 50Z',[249,36,265,56,'#d57c22','#5f4033','#291b19','#75350e'],coal,.48)
        detail(head,'M242 52 L249 41 L267 33 L256 42 L272 37 L265 46 L249 54 L261 51 L246 59Z','#201312')
        line(head,'M243.5 68 Q244 58 266 53 L272 38',lava,.68)
        for(let i=0;i<3;i++){
            const grit=part('rubble'+i,258,151,{x:[0,-3,-6,-10,-18,-29,0],y:[0,-4,-9,-5,7,28,0],a:[0,.16,.68,.79,.47,0,0],delay:i*.1})
            paint(grit,oval(258+i*3,151-2*i,1.36,1.8)+oval(265,157,.62)+oval(269,152,1.07),coal)
        }
    },

    sfthermalbell({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('浮囊兽循着热浪下压两片翼鳍，薄膜沿着指骨一层层折起。琥珀色的心核来回轻荡，卷尾跟着摆动。','压翼','收拢','乘风展开',[.18,.32,.69])
        const air=[238,122,266,178,'#43283f','#492c45','#4f304b','#603a4f']
        const gold='#ffcd62',copper='#9f4518',rust='#7c2a13',shadow='#2f1423'
        patch('M185 143 Q203 120 244 122 L270 120 L310 121 Q345 134 345 156 Q340 187 306 176 L270 157 L272 172 L257 173 L253 154 L225 171 L205 179 L187 169Z',air)
        const heart=part('seed',277,37.5,{r:[0,9,6,-8,-16,-3,5,0],x:[0,-1,1,2,-1,0]})
        paint(null,oval(274.1,71.3,10,13.26),[263,66,285,75,'#a35332','#d37023','#c16930'])
        line(heart,'M277 37 Q275 56 275 63',gold,.49)
        skin(heart,'M276 56 Q291 72 272 85 Q256 74 276 56Z',[268,68,284,73,'#ef740c','#ffdf5f','#ffab10'],gold,.41)
        detail(heart,'M275 57 Q277 73 272 84 M275 60 Q264 68 273 76 M276 65 Q282 68 274 79',null,'#fff5a8',.68)
        const warm=part('pulse',274,71.6,{a:[0,.43,0,.19,.64,.15,0],sx:[1,.76,1.05,1]},heart)
        paint(warm,oval(274,71,7.34,9.38),'#ffefa1')
        const stem=part('tail',260,133,{r:[0,9,-18,13,0,18,0]})
        skin(stem,'M257 133 Q261 135 267 134 Q264 142 269 150 Q260 145 257 133Z','#ad5227',rust,.43)
        const tip=part('leaf',268,149,{r:[0,27,14,-31,6,26,0],delay:.05},stem)
        skin(tip,'M268 148 Q273 158 268 163 Q256 170 264 171 Q255 170 260 159 Q269 154 268 148Z',[259,161,269,153,'#f39956','#b44f22','#de7b36'],copper,.46)
        for(const [i,x,y,knuckles] of [
            [0,246,124,[[194,144],[191,158],[196.4,168],[207.5,174.1],[221.4,168],[232,160],[242.4,154],[250,144],[255,135]]],
            [1,268,124,[[337,142],[342,155],[336.4,167],[322.9,175.5],[310.5,174],[299.1,168.5],[290.4,161],[281,151],[267,132]]]
        ]){
            const s=i?1:-1
            for(let j=0;j<4;j++){
                const [u,v]=knuckles[j*2],[a,b]=knuckles[j*2+1],[c,d]=knuckles[j*2+2]
                const k=s*(1-j*.105)
                const finger=part('rib'+i+j,x,y,{r:[0,18*k,31*k,6*k,-14*s,-12*s,19*k,-3*k,0],delay:j*.017+i*.015})
                const l=j===0?`M${x} ${y} Q${x+40*s} ${y-1} ${u} ${v}`:`M${x} ${y} L${u} ${v}`
                const film=l+` Q${(a+u)*.5-4*s} ${(b+v)*.5-3} ${a} ${b} Q${(c+a)*.5-2*s} ${(b+d)*.5-3} ${c} ${d} Q${(c+x)*.5+7*s} ${(d+y)*.5} ${x} ${y}Z`
                skin(finger,film,[x,y,a,b,'#79301c','#aa522e','#b56d61','#ce8981'],'#ce773b',.54)
                line(finger,l,copper,.78)
                line(finger,`M${x} ${y} Q${(x+a)*.5+s*6} ${(y+b)*.5-5} ${a} ${b}`,'#e88956',.61)
                paint(finger,oval(a,b,.98)+oval(u,v,.87),gold)
            }
        }
        const head=part('face',257.3,121,{r:[0,-10,-3,11,6,-5,0]})
        skin(head,'M244 119 Q251 101 266 114 Q275 122 264 135 Q249 134 244 124Z',[254,110,245,134,'#75382c','#4e231e','#d56c24'],copper,.48)
        detail(head,oval(247.1,116.4,1.47,1.89)+oval(259.8,117,3.1,2.15),shadow,gold,.41)
        detail(head,'M249 122 Q251 124 253 122',null,shadow,.63)
        paint(head,oval(258.7,116.2,.57),'#ffda9f')
    },

    sfglaciermoss({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('雪原上的驮园兽把长鼻弯到小红花旁边。花梗被轻轻碰弯，它卷起鼻尖，耳朵一动，背上的冰晶透出一抹晨光。','嗅花','卷鼻','抖耳',[.247,.58,.746])
        const air=[199,128,200,173,'#f4bece','#f9c9d0','#dbc0db','#d9bfd5','#dbbfd7']
        const cold='#7c688a',rim='#fff4e1'
        const fur=[196,134,200,151,'#fff9df','#cfb9bf','#a699b3','#795561']
        patch('M174 161 L180 146 L201 128 L211 141 L202 150 L191 155 L189 162 Q208 168 194 178 L188 178 L183 170 L176 169Z',air,-31,0)
        patch('M221 119 L226 106 L235 105 L234 117Z','#c1adbc')
        const ear=part('ear',224.9,120,{r:[0,11,-15,-7,26,-9,18,-5,0]})
        skin(ear,'M222 119 Q224 111 233 107 Q238 116 224 121Z',[224,113,233,118,'#ffefd1','#ab525e','#4f3a51'],rim,.52)
        detail(ear,'M225 118 L232 109 L229 116Z','#922c51')
        const close=part('blink',212.9,132,{sy:[[0,.01],[.24,.01],[.283,1],[.32,.02],[.66,.01],[.715,1],[.78,.03],[1,.01]]})
        paint(close,oval(212.8,132,3.24,2.52),'#bfaab0')
        line(close,'M210 132 Q212 134 215 131',cold,.68)
        patch('M178 173 L184 171 L187 175 L185 181 L180 180Z','#dec2c9',-42,0)
        detail(null,oval(205,140,5.18,7.05),fur)
        const base=part('bridge',205.1,141.1,{r:[0,-3,-6,-4,22,31,7,-2,0]})
        const mid=part('trunk',183.2,154.4,{r:[0,14,25,18,9,18,29,-12,0]},base)
        const tip=part('curl',188,166.1,{r:[0,13,28,12,-19,-44,-10,17,0]},mid)
        skin(base,'M207 132 Q187 133 178 155 L187 158 Q193 150 208 147Z',fur,cold,.37)
        skin(mid,'M178 153 Q173 173 190 170 L194 163 Q185 166 187 153Z',[176,160,187,162,'#fce9d8','#be96a6','#936880'],cold,.41)
        skin(tip,'M187 164 C201 158 203 181 190 177 L190 174 Q199 169 188 169Z',[189,166,197,173,'#bf8793','#a86971','#f5c9b6'],cold,.34)
        detail(base,'M192 139 L204 132 L199 137 M197 141 L208 135 M199 146 L207 142 M202 142 L209 139',null,'#ece4e1',.66)
        detail(base,'M192 144 L205 139 M195 146 L205 144',null,'#a48582',.43)
        detail(base,'M194 139 L198 146 M191 142 L195 148 M187 145 L190 150 M184 149 L187 154',null,rim,.56)
        detail(mid,'M178 155 L186 156 M177 159 L186 160 M178 163 L186 162 M180 167 L186 164',null,rim,.54)
        detail(tip,'M191 164 L191 168 M193 164 L192 168 M195 165 L193 168',null,'#f8bab4',.67)
        paint(tip,oval(191.8,175.5,1,.62),'#88495c')
        const flower=part('stem',182.5,184.6,{r:[0,0,-17,-31,9,-7,2,0],delay:.05})
        line(flower,'M182.5 184 L182.4 175','#89321a',.84)
        for(let i=0;i<6;i++)paint(flower,oval(182.4+2*Math.cos(i*Math.PI/3),175+2*Math.sin(i*Math.PI/3),1.01),'#ec3829')
        paint(flower,oval(182.4,175,1.15),'#ffb640')
        const pollen=part('pollen',183,175,{x:[0,1,4,-6,-8,4,6,0],y:[0,1,0,-8,-21,-28,-32,0],a:[0,0,0,.92,1,.58,0,0]})
        paint(pollen,oval(183,175,.78)+oval(186,174,.52)+oval(181,177,.45),'#ffec92','#ed8d43',.28)
        for(const [i,x,y] of [[0,244,81],[1,278,72],[2,315,82],[3,339,101]]){
            const gleam=part('prism'+i,x,y,{a:[0,.08,.72,.2,.03,0],r:[0,25,63,9,0],delay:.148*i})
            paint(gleam,`M${x-6} ${y} L${x-1} ${y-1} L${x} ${y-10} L${x+1} ${y-1} L${x+6} ${y} L${x+1} ${y+1} L${x} ${y+9} L${x-1} ${y+1}Z`,rim)
        }
    },

    sflanternbat({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('萤翼兽倒悬在枝上，收起两片蓝翼裹住自己的脸。耳尖抖动，尾灯从翅下探出来，它又睁开了眼。','收翼','合眼','探灯',[.21,.445,.752])
        const night=[218,48,219,212,'#300420','#330523','#380927','#3b0b2a','#430f32']
        const pink='#ed538b',rim='#b82c6a',blush='#ff958c',fur='#270f29'
        for(const shape of [
            'M276 42 L259 93 L244 109 C217 138 208 163 227 195 L207 178 L188 127 L201 81 L226 62 L269 45 L273 38Z',
            'M287 40 L294 90 Q311 102 314 118 C313 135 328 165 297 201 L332 169 L350 127 L347 95 L335 73 L304 53 L290 42Z',
            'M247 145 L256 153 L252 174 L238 204 Q215 166 247 145Z M270 158 L285 152 C302 186 274 208 269 217Z',
            'M289 118 C307 120 322 139 315 166 L289 177 L292 150 L305 145 Q314 130 288 128Z'
        ])patch(shape,night)
        const amber=[299,157,308,163,'#f6762f','#ffed7d','#ffac15']
        const tail=part('tail',289,124,{r:[0,-7,14,3,-18,9,-11,0]})
        const light=part('tip',308,145,{r:[0,-35,9,36,-12,6,-2,0],delay:.063},tail)
        line(tail,'M289 124 Q313 121 308 145',[289,124,308,145,fur,'#72244b','#dd6731'],2.34)
        line(tail,'M291 122 Q312 119 308 145','#c76773',.53)
        line(light,'M308 144 Q308 151 305 155','#e68235',1.4)
        const glow=part('wick',303.3,160,{a:[.33,.61,.23,.54,1,.6,.84,.33],sx:[1,1.16,.8,1.3,1],sy:[1,1.16,.8,1.3,1]},light)
        for(const r of [14,11,8])paint(glow,oval(303.4,160,r),'#32ff8a18')
        paint(light,'M307 151 Q302 153 299 159 C296 168 313 169 307 151Z',amber,'#ffe497',.66)
        paint(light,oval(302,160,1)+oval(304,162,.51)+oval(305,158,.65),'#fffeb7')
        const ears=[[249,153,'M246 146 C221 169 239 184 237 202 C232 184 263 171 251 149Z','M250 150 Q247 161 238 179 L237 195 M235 168 L239 175 L250 166 M235 184 L244 177',-1],
            [279,156,'M272 157 C265 173 279 189 270 215 C283 193 297 172 284 153Z','M276 155 Q285 171 273 205 M272 168 L279 174 L286 167 M273 179 L278 184 L284 177',1]]
        for(const [i,[x,y,shape,vein,k]] of ears.entries()){
            const ear=part('ear'+i,x,y,{r:[0,11*k,-4*k,-12*k,15*k,-15*k,3*k,0],delay:.037*i})
            skin(ear,shape,[x-9,y+5,x+9,y+34,'#641239','#cd345f','#ae296e','#ff5485'],rim,.49)
            detail(ear,vein,null,blush,.48)
        }
        for(const [i,[x,y]] of [[257,139.2],[278.2,146.1]].entries()){
            const shut=part('blink'+i,x,y,{a:[[0,0],[.19,0],[.225,1],[.53,1],[.59,0],[.82,0],[.847,1],[.89,0],[1,0]],sy:[ [0,.01],[.192,.01],[.228,1],[.525,1],[.615,.01],[.795,.01],[.85,1],[.89,.01],[1,.01] ],axis:17})
            paint(shut,oval(x,y,5.9,5.72),[x,y-5,x,y+5,'#35142c','#2e102b','#2a102a','#471b3a'])
            line(shut,`M${x-5} ${y-1} Q${x} ${y+3} ${x+5} ${y+1}`,'#120c19',.9)
        }
        const wings=[
            [272,40,260,87,-1,
            'M272 40 Q269 51 227 65 L202 85 L217 91 L260 90 Q258 73 272 40Z',
            'M202 85 C221 75 245 82 260 87 Q239 59 267 48 M260 87 Q250 73 234 68',
            'M260 86 C240 77 211 77 202 85 L192 126 L206 161 L225 191 Q195 140 260 89Z',
            'M194 134 C184 113 219 92 260 88 Q223 113 218 162',
            'M204 93 L201 108 L213 93 L209 104 M201 123 L205 139 L213 119 L216 135 M208 155 L213 144'],
            [287,40,292,86,1,
            'M287 40 C294 54 324 62 334 76 L345 100 L315 94 L292 87 Q299 63 287 40Z',
            'M292 86 Q317 75 343 96 M292 86 C314 64 306 60 291 46',
            'M292 86 Q331 72 345 100 L348 130 L329 165 L300 198 Q346 131 292 88Z',
            'M292 87 Q330 87 347 129 M292 87 Q337 98 329 165',
            'M313 86 L318 93 L331 86 M335 100 L340 115 L344 108 M330 136 L334 118 L341 131 L333 144']
        ]
        for(const [i,[tx,ty,x,y,k,cap,upper,fan,rays,thread]] of wings.entries()){
            const arm=part('humerus'+i,tx,ty,{sx:[1,.89,.64,.57,.89,1.04,1],delay:i*.028})
            const hand=part('membrane'+i,x,y,{r:[0,7*k,33*k,36*k,11*k,-1*k,0],sy:[1,.98,.93,.97,1.02,1,1],delay:.041+i*.028},arm)
            const blue=[x,y,x+50*k,y+62,'#842262','#251255','#2445aa','#753a9b']
            skin(arm,cap,blue,pink,.5)
            detail(arm,upper,null,rim,.93)
            paint(arm,i?'M292 86 L339 98 Q328 109 312 118 Q312 99 292 86Z':'M260 87 L205 84 Q218 103 230 124 Q231 99 260 87Z',blue)
            skin(hand,fan,blue,pink,.68)
            detail(hand,thread,null,'#997893cd',.43)
            detail(hand,rays,null,rim,1.82)
            line(hand,rays,'#98ff6fb1',.53)
            paint(arm,oval(x,y,2.68),[x,y-3,x,y+3,'#f55491','#a71b59','#6a1a44'])
            paint(arm,oval(x-.73,y-.89,.54),'#fc87b6')
        }
    },

    sfpoolsong({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('高低三支海喇叭在潮池里轮唱。细茎摇摆时，花冠一开一收，歌声化成三串水泡升向天空。','低音领唱','小花接唱','合声',[.183,.485,.739])
        const sky='#aee1fb',rim='#fff6cc',coral='#ff8572',sea='#145564'
        patch('M194 136 L195 124 L206 111 L206 80 L224 81 L224 100 L242 101 L255 106 L255 119 L267 102 L268 96 L262 91 L250 91 L250 73 L222 69 L219 47 L248 29 L252 2 L281 2 L282 27 L320 25 L320 49 L306 62 L307 85 L299 86 L290 112 L294 126 L315 123 L315 100 L340 99 L340 151 L326 162 L312 164 L300 171 L291 158 L282 146 L264 145 L257 161 L250 164 L213 149 L209 136Z',sky,-183,0)
        const choir=[
            [270,147,282,88,-14,
                'M258 157 C235 111 275 111 269 84 L293 79 C291 119 262 115 283 151 Q267 147 258 157Z',
                'M254 143 Q261 133 276 131 M255 135 Q263 115 282 111 M264 112 Q267 104 289 97 M270 101 L290 90',
                'M250 59 Q268 67 269 91 Q281 93 283 95 L292 90 Q289 66 302 46 Q282 42 278 59Z',
                'M226 63 Q224 59 228 56 Q227 47 237 48 Q242 38 251 42 Q255 37 258 40 Q266 31 272 36 Q279 28 288 33 Q296 22 306 34 Q321 25 318 42 C315 52 297 43 291 53 Q281 51 282 67 Q272 54 260 64 Q250 59 244 62 Q234 69 226 63Z',
                'M232 61 Q267 47 281 65 M239 49 Q258 46 276 61 M249 44 Q270 44 276 58 M258 40 Q270 41 277 55 M270 36 L280 58 M284 34 L280 59 M300 34 Q288 38 283 55 M312 38 Q291 42 284 55',
                284.8,75.6,3.9,275.3,72.3,290.3,69,262,11.7,7.42,1],
            [248,165,233,143,-21,
                'M239 167 Q240 160 227 144 L239 141 Q257 150 260 169 Q248 162 239 167Z',
                'M237 161 Q242 156 256 161 M230 149 Q236 153 249 150',
                'M210 129 Q223 130 227 145 L243 147 Q235 129 244 115 L229 117Z',
                'M197 131 Q196 125 202 124 Q202 117 212 116 Q214 112 218 113 Q222 105 231 109 Q237 101 243 107 Q255 104 251 115 L244 116 Q231 116 230 131 Q221 123 215 130 Q211 128 207 132 Q199 135 197 131Z',
                'M201 128 Q216 124 227 127 M206 120 Q220 118 228 128 M215 116 Q222 118 228 125 M221 113 L228 124 M228 110 L229 124 M238 108 L230 123 M244 110 L233 123',
                233,135.2,2.7,227.1,133.4,236.1,130.1,214,90,4.66,-1],
            [297,176,307,158,24,
                'M290 179 Q290 168 301 155 L312 159 Q300 167 305 177 L291 182Z',
                'M292 173 Q296 169 304 171 M294 168 L305 165',
                'M298 133 Q306 145 298 160 L310 160 Q320 145 329 147 L312 136Z',
                'M293 134 Q291 129 297 129 Q301 123 310 130 Q318 128 321 133 Q331 134 333 141 Q341 144 334 150 Q332 152 327 147 Q320 148 316 145 Q313 145 309 148 Q307 140 300 138Z',
                'M297 131 Q306 135 308 143 M304 128 L309 142 M310 131 L310 143 M317 131 Q312 136 311 143 M322 135 L312 144 M330 140 L315 144',
                307.5,151.5,2.22,304.7,147.2,312.9,150.4,328,109.5,5.1,1]
        ]
        for(const [i,[x,y,u,v,axis,stem,fold,face,bell,veins,m,n,r,e,f,h,j,b,c,a,k]] of choir.entries()){
            const delay=[0,.133,.259][i]
            const sway=part('stalk'+i,x,y,{r:[0,-8*k,5*k,8*k,-7*k,4*k,0],delay})
            const call=part('head'+i,u,v,{r:[0,8*k,-12*k,4*k,-6*k,10*k,0],delay:delay+.042},sway)
            const open=[1,.74,1.09,.83,1.05,.91,1]
            const cup=part('bell'+i,m,n-r*3.7,{axis,sx:open,sy:[1,1.1,.94,1.14,.97,1.08,1],delay:delay+.066},call)
            const aqua=[x-16,y-30,x+16,y-35,'#0f5969','#27938c','#539b8d','#b4db9d','#267e7a']
            if(!i)skin(null,'M254 148 Q264 134 279 139 L287 167 L259 169Z',aqua)
            skin(sway,stem,aqua,sea,.31)
            detail(sway,fold,null,sea,.94)
            detail(sway,fold,null,'#a1f4ba',.47)
            for(const side of [-1,1]){
                let frill=''
                for(const w of [-1,0,1])frill+=`M${m+side*r*1.0} ${n} Q${m+side*r*4} ${n+r*w} ${m+side*r*6.5} ${n+1.62*r*w-k*side*r*.7}`
                line(call,frill,'#db6052',r*.45)
                line(call,frill,'#ffb992',r*.24)
            }
            skin(call,face,[m-6*r,n,m+r*5,n,'#164959','#286965','#61b6a2','#bef2ca','#3b8279'],sea,.34)
            for(const [l,o] of [[e,f],[h,j]]){
                detail(call,oval(l,o,r*.81,r*.84),[l,o-r,l,o+r,'#141c2a','#123344','#40d5d1'],sea,.36)
                detail(call,oval(l+.25*r,o-.39*r,r*.197),'#ffffff')
            }
            const mouth=part('note'+i,m,n,{axis,sy:[1,.21,1.17,.17,1.07,.46,1],delay:delay+.044},call)
            paint(call,oval(m,n,1.15*r,1.04*r),'#82c8aa')
            const smile=`M${m-r} ${n-r*.36} Q${m} ${n+r*.04} ${m+r*.8} ${n-r*.96} Q${m+r*1.49} ${n+r*1.12} ${m} ${n+r*.84} Q${m-r*.75} ${n+r*.72} ${m-r} ${n-r*.36}Z`
            paint(mouth,smile,'#661921')
            paint(mouth,oval(m,n+r*.55,r*.51,r*.24),'#ffa498')
            skin(cup,bell,[m-3*r,n-10*r,m,n-r,'#ff9c65','#ffbd0e','#ffe35b','#f88736'],coral,.81)
            detail(cup,bell,null,coral,1.17)
            detail(cup,veins,null,rim,.79)
            const bubble=part('chorus'+i,b,c,{x:[0,8,3,-8,-15,0],y:[0,-9,i?-21:-12,i?-45:-18,i?-53:-19,0],a:[0,.88,1,.61,0,0],delay,sy:[.63,.91,1,1.08,1.3,.63],sx:[.58,.86,1,1.08,1.3,.58]})
            for(const [p,q,l] of [[b,c+a*2,a],[b-k*a*1.46,c+3.6*a,a*.56],[b-k*a,c+4.86*a,a*.28]]){
                paint(bubble,oval(p,q,l),[p-l,q-l,p+l,q+l,'#92fffffc','#977dc4df','#85fde8a5','#45ffffff'],'#cbffffff',.66)
                paint(bubble,oval(p+l*.41,q-l*.43,l*.23,l*.13)+oval(p-l*.4,q+l*.53,l*.15),'#ffffff')
            }
        }
    },
}

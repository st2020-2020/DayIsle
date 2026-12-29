// 跃动。关节转动、道具接触与离手抛物线都以同一组姿态定时。
export default {
    dunk({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('球员挺肩压腕，篮球从网中落下。屈膝接住反弹的球，再度举过肩头。','扣进篮圈','篮网鼓起','接回反弹球',[.24,.38,.75])
        const sky='#0b162b',orange='#df3219',gold='#efaa54',paper='#ffe1aa'
        patch('M252 1 L304 1 L309 26 L296 48 L304 73 L313 78 L311 163 L288 196 L229 201 L192 210 L191 115 L247 82Z',sky,-178,0)
        patch('M296 49 L308 44 L308 74 L293 74Z M302 9 L309 9 L308 30 L301 32Z M180 152 L229 142 L258 140 L272 204 L213 215 L180 217Z',sky,-139,0)
        patch('M304 37 L348 37 L343 82 L316 82Z',sky,-179,0)
        // Each row gives time, shoulder, elbow, wrist and the lift of the player's centre of mass.
        const poses=[
            [0,0,0,0,0,0],[.12,11,3,-6,3,-3],[.2,22,6,-15,8,-5],
            [.28,23,18,-2,8,-3],[.36,15,20,28,7,2],[.43,9,33,17,0,7],
            [.54,48,-27,30,-5,12],[.64,83,-59,70,-9,15],[.75,127,-77,12,-13,14],
            [.8,118,-87,2,-11,12],[.87,80,-99,21,-10,11],[.94,42,-60,28,-7,10],[1,0,0,0,0,0]
        ]
        const track=i=>poses.map(p=>[p[0],p[i]])
        const body=part('leap',280,131,{x:track(4),y:track(5)})
        const rear=part('rearKnee',267,174,{r:[0,7,22,28,15,-14,-24,-9,15,0]},body)
        skin(rear,'M269 174 Q255 163 247 164 L238 158 L233 168 L264 184Z',gold)
        const shoe='M238 159 Q232 143 225 150 Q201 170 207 177 Q211 180 221 172 L233 170Z'
        skin(rear,shoe,'#cb2511',paper,.78)
        detail(rear,'M210 177 Q207 170 231 150 M220 170 L221 165 L225 169 L227 164 L228 168 L230 163',null,paper,1.22)
        const calf=part('calf',276,183,{r:[0,13,20,11,5,1,-2,7,0]},body)
        skin(calf,'M278 173 Q268 169 242 180 L231 180 L231 192 Q257 190 278 191 Q286 189 282 178Z',[256,172,258,191,gold,'#ae6124',sky])
        detail(calf,'M231 182 L244 180 L245 191 L232 192Z',paper)
        const foot=part('ankle',233,186,{r:[0,4,24,5,-11,4,0]},calf)
        skin(foot,'M233 181 Q222 169 219 181 L209 197 Q202 216 214 209 L221 200 L235 194Z',orange,paper,.68)
        detail(foot,'M211 210 Q205 206 223 176 M216 201 L217 196 L220 198 L221 193 L224 196 L225 191 L228 194 L230 190',null,paper,1.27)
        skin(body,'M253 152 Q256 148 261 143 Q255 126 273 122 L300 126 L295 134 Q302 141 297 146 L298 169 L289 172 Q286 189 277 190 L269 185 L269 172 L262 166Z',orange)
        detail(body,'M268 166 L282 155 L289 161 Q287 190 275 190 L270 180Z',gold)
        detail(body,'M262 166 L282 155 L297 167',null,paper,1.63)
        detail(body,'M263 146 Q268 136 284 133 L274 137 L263 151 M283 139 Q296 137 295 155Z',sky)
        const balance=part('balance',269,94,{r:[0,11,23,16,-5,-25,-32,-18,0]},body)
        skin(balance,'M267 86 Q259 88 248 100 Q235 104 219 121 L198 126 L210 127 L198 132 L209 129 L198 137 L213 131 L204 139 L216 131 L219 139 L222 127 L266 101Z',gold)
        detail(balance,'M225 124 L254 103 L245 105 L267 93 L267 101Z',sky)
        const face=part('chin',287,77,{r:[0,-4,-6,5,14,19,10,-8,0]},body)
        skin(face,'M280 78 Q269 62 282 56 Q294 52 298 63 L302 66 L301 73 L295 77 L299 87Z',gold)
        detail(face,'M281 78 C270 60 285 50 294 57 Q286 59 288 67 L285 67 L294 75 L301 71 L294 78Z',sky)
        detail(face,'M291 62 Q296 60 297 64 M297 70 L301 69',null,sky,1.11)
        skin(body,'M264 92 Q278 84 284 76 L302 86 L308 101 L305 118 L301 132 L269 126 L267 118 L272 108 Q264 105 264 87Z',orange)
        detail(body,'M268 124 L296 104 L283 114 Q303 108 300 130 L292 117 L276 119 M303 96 L306 114 L302 122Z',sky)
        detail(body,'M282 76 L301 87 M265 92 Q277 107 286 79',null,paper,1.66)
        const upper=part('shoulder',273.6,84.3,{r:track(1)},body)
        skin(upper,'M267 95 Q255 81 262 49 L268 46 Q272 52 274 69 Q296 86 267 95Z',[261,60,278,76,gold,'#d5813d','#f9af5c'])
        detail(upper,'M263 70 L266 63 L268 75 L270 71 L277 86 L267 79Z',sky)
        const lower=part('elbow',266,47.8,{r:track(2)},upper)
        skin(lower,'M261 50 Q257 41 264 26 L265 20 L271 20 L272 43 L269 52Z',gold)
        detail(lower,'M262 44 L265 27 L264 41 L267 47Z',sky)
        const hand=part('wrist',267.5,20,{r:track(3)},lower)
        // The far rim passes behind the ball; the falling ball presses into the woven net.
        const net=part('net',327,39,{sy:[1,1,1,1.12,1.31,.93,1.08,.97,1],r:[0,0,0,-4,6,-5,3,-1,0]})
        paint(null,oval(327.9,39.37,22.6,4.8),null,orange,1.71)
        let mesh=''
        for(let i=0;i<=6;i++) {
            const x=309.25+i*6.2,y=316+i*3.76
            mesh+=`M${x} 40 Q${y-4} 60 ${y+2} 77 M${x} 40 Q${y+5} 62 ${y-2} 77`
        }
        line(net,mesh,'#b19367',.62)
        const ball=part('ball',291.2,18.8,{
            x:[[0,0],[.12,19],[.2,34.8],[.29,36.4],[.38,37],[.61,38],[.75,37.6],[.8,43.3],[.87,23.12],[.94,10.56],[1,0]],
            y:[[0,0],[.12,-1],[.2,4.1],[.29,25],[.38,55],[.52,126],[.615,195],[.75,99.05],[.8,76.8],[.87,35.54],[.94,19.32],[1,0]],
            r:[0,10,22,76,139,187,237,293,336,360]
        })
        skin(ball,oval(291.2,18.8,14.65),'#f5660c',sky,.86)
        detail(ball,'M277 16 Q284 9 302 28 M278 12 Q296 27 303 25 M283 7 Q306 9 301 27',null,sky,1.04)
        const front=part('front',327,39,{a:[[0,1],[.785,1],[.83,0],[.925,0],[.965,1],[1,1]]},net)
        let links=''
        for(let i=0;i<5;i++) {
            const x=317+5*i
            links+=`M${x} 53 L${x+4} 59 L${x-2} 67 L${x+4} 76 M${x+4} 53 L${x-2} 59 L${x+4} 67 L${x-2} 76`
        }
        line(front,links,paper,.86)
        line(front,'M305 40 Q327 47 350 40',orange,1.97)
        skin(hand,'M264.7 22 Q272 10 285 5 L280 11 L286 11 L277 15 Q274 23 269 22Z',gold)
        detail(hand,'M270 17 L282 8 M273 15 L284 12',null,'#ad6325',.67)
    },

    fencing({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('剑手收肘致意，剑尖在面罩前划出小弧。后手翻腕，重心回到预备姿势。','屈肘','翻腕行礼','回防',[.17,.41,.75])
        const paper='#fce9ab',navy='#283958',red='#ae3422'
        patch('M244 53 L252 11 L302 12 L305 48 L314 52 L319 26 L318 14 L350 14 L354 62 L308 81 L300 104 L271 106 L254 108 L231 107 L220 80 L221 57Z',paper,-217,0)
        patch('M202 61 L230 62 L230 91 L205 87Z',paper,-149,0)
        patch('M142 21 L222 66 L217 76 L141 29Z',paper,-116,0)
        const coat=[274,68,286,105,'#fff1cc','#ffedc4','#d9d1b7','#faf0d7','#bdbebe']
        const swing=part('waist',283,103,{r:[0,1,3,3,5,4,2,1,0]})
        const rear=part('backArm',297,61.6,{r:[0,6,9,4,-4,-6,-3,0]},swing)
        skin(rear,'M292 58 Q303 51 317 54 Q336 51 339 49 Q346 49 347 59 Q325 69 307 73 L298 73Z',[320,54,321,69,'#ffefc6','#f9e8bf','#99abc3'],navy,.47)
        detail(rear,'M305 72 L320 56 L316 66 L331 57 L317 69Z','#bdc1c2')
        const rearHand=part('backWrist',342.6,55,{r:[0,-12,-29,-14,-12,-7,4,0]},rear)
        skin(rearHand,'M336 54 Q342 44 340.5 34 L341 22 L334 24 L326 29 L326 23 L320 27 L325 20 L319 19 Q328 14 343 16 Q348 23 349.6 37 L347 60 L342 62Z','#ebbf90',navy,.5)
        line(rearHand,'M340 33 Q342 36 349.6 37 Q350 43 347 59 Q343 61 342 61',navy,.48)
        detail(rearHand,'M342 22 Q331 20 327 25 M334 18 L324 22',null,navy,.39)
        detail(rearHand,'M337 51 L341 33 L350 37 L347 59 L340 61Z',[341,37,348,58,'#fff6d6','#e9dbbc','#b7bfd0'],navy,.38)
        skin(swing,'M272 58 L274 53 L289 47.8 L292 54 Q309 57 307 77 L301 92 L298 105 L273 104 Q270 94 263 83 L255 70 Q254 63 272 58Z',coat,navy,.51)
        detail(swing,'M274 56 Q285 58 291 50 M265 61 Q281 68 282 103 M299 57 Q311 76 299 92 L296 104',null,'#888d9d',.55)
        detail(swing,'M274 87 L304 74 L290 87 L281 93 L276 90 M280 101 L299 92 L295 99Z','#c4c2b7')
        const mask=part('mask',280,51,{r:[0,-5,-14,-7,3,-3,0],delay:.08},swing)
        skin(mask,'M267 54 C251 51 254 23 268 19 Q288 14 295 29 Q294 33 297 37 Q299 45 289 47 L289 49 L278 54Z',navy)
        detail(mask,oval(291.5,40.1,5.63),'#58392f')
        detail(mask,'M271 23 L274 35 L272 48 Q264 49 263 41 L260 38 L263 36 Q260 29 271 23Z','#f6bc85')
        detail(mask,'M263 31 L268 32 M264 38 L266 38 M260 35 L265 31',null,navy,.73)
        detail(mask,'M271 19 Q259 22 257 33 Q253 53 268 54 Q279 48 276 26 Q275 19 271 19Z','#6dbcc6cc','#ece6d3',1.02)
        let mesh=''
        for(let i=0;i<9;i++)mesh+=`M${257.5+i*1.7} ${i<2?30:23} L${257+i*1.68} ${i>6?48:50} M258 ${29+i*2.1} L274 ${27+i*2.1}`
        detail(mask,mesh,null,'#8c39425a',.3)
        // The elbow draws in before the hand rotates. Counter-rotating the back wrist keeps balance.
        const upper=part('shoulder',261.5,69,{r:[0,-21,-34,-39,-33,-41,-34,-22,0]},swing)
        skin(upper,'M254 67 Q265 58 270 73 Q267 87 253 104 L245 103 L242 93 L249 85 Q253 74 254 67Z',[247,83,267,88,'#f8e9bf','#fff2ce','#c3c2b8','#efe3c1'],navy,.52)
        detail(upper,'M254 82 L266 74 L261 85 L250 96 M253 89 L246 92 L254 96Z','#a9b7c4')
        const fore=part('elbow',249,96,{r:[0,-8,12,12,20,28,9,-5,0]},upper)
        skin(fore,'M233 83 L247 89 Q258 89 252 104 Q246 110 230 93Z',[242,86,239,102,'#fff7d6','#f3dfb8','#a7b1bc'],navy,.49)
        const sword=part('wrist',227,82,{r:[0,38,31,50,26,5,21,36,0]},fore)
        skin(sword,'M209 75 Q208 67 217 64 L222 65 L221 69 Q228 69 231 78 L238 85 Q239 94 231 95 L227 87 L216 82 L214 76Z',red,navy,.47)
        detail(sword,'M211 78 Q205 68 218 64 Q223 63 220 69Z',[211,66,217,74,'#fff7d3','#949ba5','#dfd8c2'],navy,.53)
        detail(sword,'M216 73 L226 79 M218 76 L224 74 M221 81 L224 78 M230 80 L227 87',null,navy,.67)
        // Match the original tip exactly at rest. The foil points slightly
        // towards us as the wrist turns inward for the salute.
        const blade=part('blade',212,69,{axis:32.9,sx:[1,.96,.93,.9,.86,.94,.96,.93,1]},sword)
        line(blade,'M145 25.7 L212 69',navy,1.05)
        line(blade,'M145 25.4 L211 68.8','#f4f0e2',.47)
        paint(blade,oval(145,25.7,1.41),[145,24.2,145,27.2,'#fffde8','#577095'],navy,.29)
        skin(null,'M272 103 L299 103 L295 109 L267 108Z',coat)
    },

    hoop({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('脚尖定住，后腿与长袖反向舒展。手掌托着金环沉下再扬起，金环绕着指尖旋转一周。','托环下沉','金环侧转','抬腿展袖',[.19,.36,.76])
        const dark='#012218',gold='#f4d38b'
        const jade=[282,111,285,126,'#77b49b','#276e57','#165439','#0b3022']
        const chiffon=[279,91,278,111,'#e5d9ad','#588f7c','#9ea782','#396755','#b8c29f']
        const skinTone=[252,67,257,82,'#ffdba6','#c2815d','#834932']
        patch('M176 2 L239 2 L240 65 L277 57 L278 83 L247 83 L236 115 L210 105 L193 67 L169 53Z',dark,-151,0)
        patch('M256 73 L271 73 L269 83 L259 85 L247 83Z',dark,-150,0)
        patch('M252 110 L294 106 L296 107 L296 131 L265 132Z',dark,-174,0)
        patch('M263 84 L295 81 L295 110 L272 111 L263 98Z',dark,-169,0)
        // Restore the pillars behind the free arm and leg before the performer changes balance.
        patch('M295 87 L315 82 L332 86 L330 96 L352 95 L354 104 L297 122 L295 109Z',[295,90,350,104,'#031d12','#083624','#01281d','#00261a'])
        for(const x of [295.4,301.6,305.7,308.2,314,336.9,348.8,351.2]){
            const y=x<315?81:94,low=x<315?132:113
            line(null,`M${x} ${y} L${x} ${low}`,x===336.9?'#604a26':'#916219',.51)
        }
        const lift=[0,14,23,16,8,-6,-9,4,0]
        const leg=part('extension',261.5,122.7,{r:lift})
        skin(leg,'M254 119 Q258 110 268 115 Q290 114 300 111 Q310 105 318 105 L331 104 L333 108 Q297 120 266 130 Q255 133 254 119Z',jade,gold,.26)
        detail(leg,'M266 129 Q277 119 276 115 M273 128 L293 113 M284 125 L306 109 M300 118 Q309 108 320 105',null,gold,.64)
        detail(leg,'M270 117 L293 114 L272 120Z M302 112 L316 106 L310 111Z','#679e83')
        const point=part('instep',331,106,{r:[0,-4,-9,-2,2,7,2,-4,0]},leg)
        skin(point,'M331 104 Q344 97 350 97 Q357 103 333 108Z',[342,99,345,107,'#ffdfb1','#da9e67','#96522d'],gold,.33)
        const far=part('sleeve',260.8,92.4,{r:[0,3,-8,-18,-13,-23,-17,-9,0]})
        skin(far,'M257 90 Q268 89 276 91 Q293 92 310 85 L312 89 C307 108 300 100 295 108 Q285 116 263 97 Q254 101 257 90Z',chiffon,gold,.41)
        detail(far,'M264 94 Q298 103 310 86 M266 97 Q293 116 299 93 M269 99 Q293 97 297 90',null,'#d2d4ad',.63)
        const fingers=part('fingers',311,86.8,{r:[0,-11,-17,8,13,9,-17,4,0]},far)
        skin(fingers,'M310 85 Q313 83 318 86 L330 89 L325 90 L329 95 L322 90 L320 95 L317 90 L311 89Z',skinTone,gold,.24)
        skin(null,'M246 86 Q262 84 267 91 L260 98 Q247 110 262 114 L255 131 Q237 115 235 101 Q235 88 246 86Z',[238,102,263,112,'#016346','#13402a','#418768','#153d22'])
        detail(null,'M239 106 Q239 89 260 87 M243 117 Q243 100 260 94 M245 116 Q245 104 255 100 M254 124 Q242 89 264 91',null,gold,.76)
        const chin=part('head',255.5,84,{r:[0,-6,-16,-8,-1,6,-2,-5,0]})
        skin(chin,'M248 74 L251 68 Q254 68 255 66 C258 61 266 61 270 65 Q276 63 276 69 Q276 75 270 74 L260 82 L259.5 85 L251.8 85 L253 77Z',skinTone)
        detail(chin,'M258 64 C264 60 269 62 270 66 C277 59 280 75 271 74 Q263 81 260 78 Q265 68 258 64Z','#251a14')
        detail(chin,'M255 67 Q257 69 259 67 M251 72 L253 72',null,'#261a11',.56)
        detail(chin,'M269 65 L271 74 M251 84 L260 84',null,gold,.87)
        const u=[0,-14,-23,-18,-6,-10,-23,-14,0],f=[0,-9,-12,-6,2,-4,-9,-8,0]
        const shoulder=part('arm',243.7,89,{r:u})
        skin(shoulder,'M246 86 Q238 86 229 81 L221 79 Q218 105 236 112 Q236 95 246 86Z',chiffon,gold,.4)
        detail(shoulder,'M224 79 Q233 93 243 88 Q227 106 224 79Z','#b1ae88')
        const elbow=part('silk',229.7,83.4,{r:f},shoulder)
        skin(elbow,'M234 85 Q219 73 211 66 Q209 75 216 89 Q217 112 228 102 L235 93Z',[222,74,217,100,'#aebba3','#386750','#aec09d','#60735f'],gold,.5)
        detail(elbow,'M214 71 Q225 91 235 90 M219 76 Q219 109 234 93 M218 75 L217 94',null,gold,.48)
        const palm=part('hand',210.6,66.2,{r:u.map((v,i)=>-v-f[i])},elbow)
        skin(palm,'M211 68 Q206 65 203 65 L195 61 L202 62 L198 60 L211 63Z',skinTone,gold,.31)
        // Perspective of a vertical ring rolling over a fixed point of the palm.
        const turn=t=>2*Math.PI*t-.62*Math.sin(2*Math.PI*t)
        const rim=part('rim',208,62.4,{sx:t=>Math.max(.036,Math.abs(Math.cos(turn(t))))},palm)
        line(rim,oval(208,34.2,26.55,28.2),[186,9,232,61,'#fff7af','#b57d16','#fde67f','#ce8f19','#ffea99'],1.31)
        line(rim,oval(208,34.2,26.03,27.7),'#fffde3',.32)
        const edge=part('edge',208,34.2,{a:t=>Math.max(0,1-Math.abs(Math.cos(turn(t)))*6)},palm)
        line(edge,'M208 6 L208 62.4',gold,1.18)
        const sparkle=part('glint',208,34.2,{r:[0,67,173,265,360],a:[.55,.89,.05,.97,.53,.02,.7,.55]},rim)
        paint(sparkle,'M227.5 8 L227.9 14 L232 14.7 L228.1 15 L227.5 20 L227 15 L221 14.8 L227 14Z','#fff6cd')
    },

    harpist({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('琴师俯首听弦，双腕在高低音区交替翻动。指尖收拢，余弦轻颤，发辫慢半拍荡回。','拨低音','换指','听余音',[.19,.45,.77])
        const parchment='#fad5a5',ink='#88471d',gold='#e3a143'
        const fingers=[244,99,242,112,'#e79854','#ffdbaf','#f8ce97','#bc6e43']
        patch('M226.5 100 L240 95 L270 104 L275 106 L275 118 L258 114 L233 113 L226.5 111Z',parchment,-175,0)
        patch('M236 64 L250 62 L268 72 L273 80 L269 96 L252 81 L236 77Z',parchment,-159,0)
        paint(null,'M226.5 100 L240 95 L270 104 L275 106 L275 118 L258 114 L233 113 L226.5 111Z M236 64 L250 62 L268 72 L273 80 L269 96 L252 81 L236 77Z','#36fff4d1')
        const far=part('high',270.5,86.6,{r:[0,-7,-19,-9,12,17,9,-13,-7,0]})
        skin(far,'M269.9 94 L258 78.8 Q255 72 260 74 Q267 77 271.4 82 L272 91Z',[267,76,262,90,'#f9d398','#efbc8c','#ad5b27'],ink,.41)
        const knuckles=part('highWrist',259,76,{r:[0,-15,11,21,-14,-27,4,24,-12,0]},far)
        skin(knuckles,'M260 79 L249 75 L245 74 Q246 71 251 73 L244 70 L250 66 L261 74Z',[250,66,247,74,'#fff4d3','#f7bc88','#cf7847'],ink,.34)
        const high=part('highFingers',249.7,70,{r:[0,28,2,-12,17,36,3,24,-8,0]},knuckles)
        skin(high,'M252 69 L247 64 L241 64 L241 66 L248 67 L239 70 L240 71 L246 69 L241 75 L243 75 L249 71Z','#f6c285',ink,.29)
        // Each played string is two rigid sections returning to its peg and soundboard.
        let strings=''
        const pegs=[227.5,230.2,232.9,235.4,237.6,240.6,243.5,246.6,249.8,252.9,255.7,257.4,260.3,262.5,264.9,267.6]
        for(const [i,x] of pegs.entries()) {
            const top=i<6?54:i<12?60:65
            const bottom=Math.min(126,183-(x-216)*1.47)
            if(i!==1&&i!==6&&i!==9) {
                strings+=`M${x} ${top} L${x} ${bottom}`
                continue
            }
            const y=i===1?103:i===6?86:72
            const d=i===1?.153:i===6?.421:.608
            function release(t) {
                const q=t-d
                if(q<-.07)return 0
                if(q<0)return -1.86*(1+q/.07)
                return q>.31?0:-1.86*Math.cos(q*39*Math.PI)*Math.exp(-13.5*q)
            }
            for(const [j,end] of [top,bottom].entries()) {
                const g=part('string'+i+'side'+j,x,end,{r:t=>Math.atan(release(t)/(end-y))*180/Math.PI})
                line(g,`M${x} ${end} L${x} ${y}`,'#b68348',.39)
            }
        }
        line(null,strings,'#ad7a45',.195)
        const soundboard=[267,103,276,110,'#c37926','#ffce72','#fee4ab','#9e4f0c']
        paint(null,'M260.8 120.3 L274 99.7 L278 102.5 L268.1 120Z',soundboard)
        line(null,'M264 120 L276 101','#fff4b4',.72)
        skin(null,'M270 79 L281 84 L274 102 L266 107Z',[272,79,275,102,'#8c7b71','#c4c4cd','#82705e'])
        const arm=part('bass',274.3,111.7,{r:[0,12,22,6,-17,-8,14,24,9,0]})
        skin(arm,'M274.4 106 Q260 106 252 104 L250 110 Q261 115 274.7 117Z',fingers,ink,.39)
        const low=part('bassWrist',252,107.2,{r:[0,-10,-32,4,25,12,-9,-19,4,0]},arm)
        skin(low,'M253 104 Q244 100 239.7 97 L239 101 L234 101 L236 109 L253 111Z',fingers,ink,.32)
        const touch=part('bassFingers',240,105,{r:[0,7,30,-9,-23,27,1,22,-9,0]},low)
        skin(touch,'M242 100 Q235 96 230 101 L236 100 L242 103 L236 102 L228.8 107 L235 105 L229 108 L237 106 L243 108 L233 111 L239 110 L244 109Z',fingers,ink,.36)
        skin(null,'M273.2 105.3 L278 107 L279 119.7 L273.2 119.7Z',[274,112,279,112,'#a96419','#ffe7b8','#9f7947','#a49788'])
        patch('M288 32 L307 24 L334 25 L344 74 L329 77 L305 65 L296 62 L291 57 L290 50 L284 44Z',parchment,-161,0)
        patch('M332 72 L344 70 L343 126 L340 130 L329 114Z',parchment,-164,0)
        skin(null,'M283 52 L291 49 L292 58 L281 60Z',gold)
        const head=part('tilt',311.2,69,{r:[0,-3,-8,-4,2,4,-1,-6,-3,0]})
        skin(head,'M287 43 Q293 25 318 27 Q340 32 326 51 L320 55 L328 74 L306 77 L304 62 Q298 66 291 57 L291 52Z',[302,45,300,65,'#f3b679','#ffe1b2','#efa973','#f7ce9d'])
        detail(head,'M287 41 Q293 26 316 27 C332 28 340 52 318 56 L306 47 Q308 41 287 41Z',[294,31,316,53,'#d89a42','#af5d19','#f5bd57','#864417','#ca872e'])
        detail(head,'M300 47 Q297 51 293 50 M291 55 L295 55 M295 59 L299 58',null,ink,.54)
        detail(head,'M287 40 Q304 35 327 45 M297 39 Q312 43 321 55 M322 29 Q327 41 309 45',null,'#ffc879',.82)
        detail(head,'M295 47 Q297 45 299 46 M293 59 L296 58 M290 52 Q291 50 293 50 M308 48 Q314 44 309 51',null,'#9e5130',.59)
        detail(head,'M289 39 Q308 25 325 33 Q318 27 296 33Z','#ebac47')
        paint(head,'M316 48 Q326 46 327 54 L332 70 L327 72 Q323 60 316 48Z',[319,50,321,72,'#683713','#ab5b19','#efb561','#a2521a'])
        const braid=part('braid',325,53,{r:[0,3,-3,5,7,-3,0],delay:.07},head)
        skin(braid,'M319 51 Q344 60 340 95 Q338 104 339 124 Q329 118 331 101 Q334 78 319 51Z',[327,75,341,76,'#783612','#bc7831','#f1ba5a','#8a4515'])
        for(let i=0;i<9;i++) {
            const y=65+i*5.65,x=i>2?334:328+i*2
            detail(braid,`M${x} ${y} Q${x+7} ${y+4} ${x+3} ${y+8}`,null,'#78380c',.74)
        }
        skin(null,'M304 81 Q311 80 322 74 L328 78 L311 83Z','#bacde0')
    },

    conductor({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('指挥棒划过下拍，左手由胸前展开。她点头收住长音，再提腕准备下一拍。','落棒','展开左手','收拍',[.18,.4,.71])
        const hall='#020f2f',thread='#f1b561',ivory='#ffebbf'
        const satin=[266,108,270,137,'#0b0b11','#343138','#131119','#08090c','#12131b']
        const face=[277,51,297,74,'#ffdfad','#d78756','#efa369','#8f421f','#351911']
        patch('M317 0 L348 0 L349 112 L311 120 L300 83 L321 57Z',hall,-204,0)
        patch('M252 30 L314 34 L323 53 L321 87 L277 89 L253 72Z',hall,-177,0)
        patch('M210 88 L247 82 L273 88 L263 131 L255 151 L209 151Z',hall,-145,0)
        const lead=part('lead',308,103,{r:[0,12,23,15,27,33,17,25,22,13,0]})
        skin(lead,'M304 90 Q319 92 328 87 Q337 84 341 93 L331 106 L313 118 Q306 111 304 90Z',[312,93,329,110,'#bf833c','#262126','#090811','#13121a'])
        detail(lead,'M309 91 Q315 92 320 105 L319 97 L326 101 L322 91 Q330 93 335 89',null,thread,.67)
        const batonArm=part('upbeat',334.6,93,{r:[0,-8,-19,-10,-18,-29,-11,-21,-15,-9,0]},lead)
        skin(batonArm,'M323 92 Q327 83 327 73 L342 72 Q343 89 340 99 L333 103Z',[324,89,341,73,'#29262b','#06060c','#2d2928','#161318'])
        detail(batonArm,'M326 85 L334 77 L330 79 L333 72 L326 74 M340 94 Q337 89 328 88',null,'#b98649',.75)
        skin(batonArm,'M327 74 L327 62 Q331 58 336 62 L342 74 Q333 66 327 74Z',[327,63,338,74,ivory,'#c9aa80','#f0d6b1'])
        const baton=part('baton',330.6,55.4,{r:[0,-17,-34,-13,6,-12,-31,-34,10,-10,0]},batonArm)
        skin(baton,'M328 64 Q324 47 322 42 L323 32 Q329 29 335 37 Q338 41 333 51 L336 63Z',[322,46,334,49,'#f1aa6f','#9d4928','#f6b871','#a75224'])
        detail(baton,'M323 34 Q332 32 331 39 Q330 44 326 45 M325 35 L325 41',null,'#71361e',.81)
        paint(baton,'M320.6 1.21 L321.21 1.08 L327.5 35 L326 35Z','#ffedd5')
        const glance=part('head',284,84,{r:[0,0,-6,-2,-5,3,2,-4,-6,1,0]})
        skin(glance,'M263 71 L265 62 L263 59 L270 56 Q271 52 275 48 C269 36 297 30 312 50 Q327 54 315 78 L304 85 Q290 78 277 85 L273 77 Q264 76 263 71Z',face)
        detail(glance,'M274 49 C269 36 292 33 308 48 Q330 52 315 77 L300 83 Q294 78 290 62 Q280 56 283 46Z',[285,39,303,82,'#eed8c0','#c4a580','#76665e','#c8b5a7','#2f2b2d','#171316'])
        detail(glance,'M274 47 C282 31 300 56 307 50 M281 42 Q298 62 307 54 M284 43 Q293 66 311 59',null,'#dcc9af',1.33)
        detail(glance,oval(287.6,64.2,2.79,3.58),'#b86542')
        detail(glance,'M306 53 C321 47 326 69 312 76 Q319 66 311 58Z','#a68762')
        detail(glance,'M289 39 Q309 48 318 62 M307 66 Q314 71 308 79',null,'#ead9bf',.62)
        detail(glance,'M271 55 L276 56 M269 58 L267 62 M264 66 L269 66 M285 65 Q292 60 287 67',null,'#4f251b',.93)
        detail(glance,'M269 54 Q273 49 277 52 M264 61 L269 58',null,'#ffc688',.87)
        skin(null,'M273 92 Q287 76 299 80 L312 92 L319 114 L300 136 L258 143 L259 104Z',satin)
        detail(null,'M274 92 Q287 75 298 81 L305 90 Q282 86 274 92Z','#18161a','#cca16a',.41)
        detail(null,'M304 90 Q321 98 311 116 L315 104 L305 125',null,'#ac762e',1.46)
        detail(null,'M275 90 Q280 80 296 80',null,ivory,1.42)
        const left=part('left',266.4,108.3,{r:[0,7,19,30,38,26,10,-2,-9,-3,0]})
        skin(left,'M274 95 Q286 100 274 126 L242 147 L231 144 L229 125 L245 116 Q255 111 259 98Z',satin)
        detail(left,'M233 125 Q250 113 258 109 Q256 98 266 94 L274 97 M240 124 Q256 125 261 133',null,'#c18e4e',.78)
        const elbow=part('leftElbow',239.3,135.4,{r:[0,9,4,0,-10,-19,-4,4,13,6,0]},left)
        skin(elbow,'M235 146 L224 137 L223 126 L231 116 L241 124 L247 121 L250 138 L240 147Z',[228,121,240,142,'#b58147','#26232a','#100f14','#09080c'])
        detail(elbow,'M239 135 Q242 120 248 123 M224 130 L231 119 L239 124',null,'#d9a865',.74)
        skin(elbow,'M217 127 Q219 114 225 113 L234 119 Q225 123 223 133Z',ivory)
        paint(elbow,oval(220.8,126.7,1.23),'#be8c4d')
        const palm=part('leftWrist',223.4,114.1,{r:[0,-16,4,26,21,5,11,-15,-24,4,0]},elbow)
        skin(palm,'M220 117 Q215 106 225 97 L229 95 L227 99 L235 100 L229 102 L239 101 L231 106 L225 111 L229 114Z',[217,107,230,109,'#ffe5b2','#cc7b47','#e6a768','#9f4425'])
        const index=part('index',224.7,101.7,{r:[0,-8,-19,-27,-18,9,0,13,-4,0]},palm)
        paint(index,'M222 102 Q224 95 233 90 Q236 90 232 93 L226 101Z','#e5ad7a','#8b4021',.35)
        line(palm,'M227 101 L237 96 M229 105 L238 102','#db8954',1.58)
    },

    archery({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('弓手放松后肘，竹弓两梢顺势回弹。再将羽箭引至脸侧，稳住弓弦，红缨在风中轻摆。','松弓','重新开弓','稳住弓弦',[.32,.58,.84])
        const paper='#f8e2bd',ink='#222735',red='#a72b1d',gold='#eaba78'
        patch('M200 0 L247 0 L281 63 L258 65 L204 69Z',paper,-164,0)
        patch('M188 67 L242 67 L244 76 L188 76Z',paper,-151,0)
        patch('M202 93 L220 93 L242 139 L244 175 L208 176Z',paper,-156,0)
        patch('M233 167 L275 101 L278 106 L237 169Z',paper,-154,0)
        patch('M185 74 L292 74 L292 76.45 L185 76.45Z',paper,-148,0)
        patch('M322 98 L331 98 L334 132 L318 135 L312 126Z',paper,-168,0)
        patch('M310 101 L331 98 L314 127 L308 121Z',paper,-175,0)
        const wind=part('ponytail',321,98,{r:[0,-3,-7,2,-8,2,-3,0]})
        skin(wind,'M313 98 L329 98 Q333 120 314 132 Q320 124 318 118 L312 115 Q316 108 313 98Z',ink)
        detail(wind,'M318 104 Q319 121 314 125 M326 103 Q330 118 315 130 M323 105 L321 120',null,'#756557',.6)
        const pull=t=>(1-Math.cos(2*Math.PI*t))*.5*(.75+.25*Math.cos(2*Math.PI*(t-.28)))
        const nockX=t=>296.7-18*pull(t),nockY=t=>75.25+2.25*pull(t)
        const rad=Math.PI/180
        // Bend the two bamboo limbs independently. Compute both string spans from the actual moving tips.
        for(const high of [true,false]) {
            const name=high?'top':'bottom',x=207.15,y=high?68:94
            const a=210,b=high?49:120,c=high?240.25:235.6,d=high?5.6:166.5
            const r=t=>(high?-2.14:3.2)*pull(t),u=t=>r(t)*2.29
            const root=part(name,x,y,{r})
            const limb=part(name+'Limb',a,b,{r:t=>u(t)-r(t)},root)
            line(root,high?'M207.15 69 Q207 56 210 49':'M207.15 93 Q207 109 210 120',ink,3.05)
            line(root,high?'M207.15 69 Q207 56 210 49':'M207.15 93 Q207 109 210 120',gold,2.23)
            const curve=high?'M210 49 Q215 29 235 13 L241 3.6':'M210 120 C214 137 236 155 236 170.5'
            line(limb,curve,ink,2.92)
            line(limb,curve,gold,2.15)
            line(limb,high?'M235 13 L241 3.6':'M232 158 Q236 165 236 170.5',red,2.18)
            line(limb,high?'M218 29 L221 31 M238 4 L243 7':'M216 138 L220 136 M233 167 L238 166',ink,.64)
            function span(t) {
                const j=r(t)*rad,k=u(t)*rad
                const dx=x-nockX(t)+(a-x)*Math.cos(j)-(b-y)*Math.sin(j)+(c-a)*Math.cos(k)-(d-b)*Math.sin(k)
                const dy=y-nockY(t)+(a-x)*Math.sin(j)+(b-y)*Math.cos(j)+(c-a)*Math.sin(k)+(d-b)*Math.cos(k)
                return [Math.atan2(dy,dx)/rad,Math.hypot(dx,dy)/90]
            }
            const string=part(name+'Thread',0,0,{x:nockX,y:nockY,r:t=>span(t)[0],sx:t=>span(t)[1]})
            line(string,'M0 0 L90 0',ink,.46)
        }
        skin(null,'M278 58 L281 53 L287 55 L294 72 L279.4 74 L278 71 L276.6 67Z','#ffdeaf')
        detail(null,'M282 53 Q277 54 278.8 62 L276.6 67 L278.7 68 L279 72 Q280 75.5 285 74 M282 53 Q287 53 289 65 L291 69 M278.7 57.8 Q281 54 285.8 53.7 M281 61.9 Q283 60.5 285.4 61 M291 69 L292 65',null,ink,.42)
        detail(null,oval(282,62.2,.5,.74),ink)
        detail(null,'M278 69.9 L280.4 70.3',null,red,.57)
        skin(null,'M205 67.6 L209 67.6 L209 93.9 L205 93.9Z',red,ink,.44)
        skin(null,'M205 76 L215 79 L233 80 L238 88 L215 86 Q210 87 202 86 L202 78Z','#f7ca92',ink,.4)
        detail(null,'M202 79 L208 80 L208 84 M202 82 L209 82 M202 84 L209 84',null,ink,.38)
        // The drawing arm passes across the tunic as the draw length changes.
        patch('M296 72 L344 72 L345 88 L332 99 L321 98 L316 95 L315 86 L297 83Z',paper,-207,0)
        paint(null,'M301 69 L320 71 L322 78 L307 80 L301 77Z',ink)
        line(null,'M308 66 Q314 76 310 78 M317 63 Q320 74 316 78','#71614d',.51)
        paint(null,'M301 77 Q328 76 343 81 Q338 93 331 98 L309 99Z','#fbe6ca',ink,.49)
        line(null,'M308 94 L330 82 M338 87 L328 89 M318 89 L320 94 M330 98 L323 90',ink,.47)
        const arrow=part('arrow',296.7,75.25,{x:t=>nockX(t)-296.7,y:t=>nockY(t)-75.25,r:t=>1.32*pull(t)})
        line(arrow,'M192 75.25 L299 75.25',ink,1.12)
        line(arrow,'M192 75.25 L299 75.25',gold,.48)
        paint(arrow,'M187 75.25 L194 74 L193.2 75.25 L194 76.5Z','#b5a994',ink,.41)
        paint(arrow,'M283 75 L286 73 L296 73 L295 75Z M283 75.75 L286 77 L296 77 L295 75.75Z','#f4e2b1',ink,.39)
        const gauntlet=part('gauntlet',296.7,75.25,{x:t=>nockX(t)-296.7,y:t=>nockY(t)-75.25,r:t=>11*pull(t)})
        skin(gauntlet,'M307 73 L332 73 Q339 72 344 80 Q339 86 334 85 L309 81Z',ink)
        detail(gauntlet,'M332 73 Q341 74 344 80 L337 85 L332 84Z','#f4d19a',ink,.41)
        detail(gauntlet,'M313 74 L312 81 M325 74 L324 82 M328 74 L327 83',null,'#d89963',.52)
        const grip=part('grip',298,75.25,{r:t=>-11*pull(t)},gauntlet)
        skin(grip,'M296 74 Q301 70 309 73 L310 80 Q294 85 296 74Z','#fdd49f',ink,.45)
        detail(grip,'M296 76 L301 74 M297 79 L303 75 M300 81 L305 77',null,ink,.5)
        const tassel=part('tassel',321,82,{r:[0,15,-20,14,-19,10,-7,0]},gauntlet)
        line(tassel,'M321 82 Q317 91 320 94 M321 82 Q324 92 323 95',ink,.81)
        const ribbon=part('ribbon',305,53,{r:[0,-14,-32,-7,-22,-11,-18,0]})
        paint(null,'M302 55 L309 53 L313 71 L302 71Z',ink)
        skin(ribbon,'M302 53 L307 53 L311 70 L307 69 L305 60 L306 71 L303 71Z',red)
    },

    goalie({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('门将高高跃起，十指扣住来球。双肘向外弯曲卸力，屈膝护球，脚尖交错收回。','十指封球','屈肘缓冲','交错收腿',[.21,.51,.76])
        const blue=[224,4,229,225,'#0216d1','#0114cb','#0214cc'],cyan='#62edff',shirt='#ffdc20',shade='#9f6c02',black='#161721'
        const sock=[269,172,274,191,'#c69800','#ffe42e','#d79800']
        patch('M225 2 L339 2 L338 151 L326 215 L291 228 L220 228Z',blue,-202,0)
        const load=t=>(1-Math.cos(2*Math.PI*t))*.5
        const rhythm=t=>Math.sin(2*Math.PI*t)*load(t)
        const jump=part('jump',274,138,{x:t=>-17*load(t)-7*rhythm(t),y:t=>13*load(t),r:t=>-8*load(t)})
        const kick=part('farLeg',306,178,{r:[0,6,11,14,16,13,8,2,0]},jump)
        skin(kick,'M306 188 Q291 196 282 197 L266 204 L261 194 Q286 184 294 174Z',sock,cyan,.52)
        detail(kick,'M263 198 Q278 196 290 184 L300 184 L274 200Z',shade)
        const boot=part('farShoe',266,198,{r:[0,-17,-22,4,11,-4,0]},kick)
        skin(boot,'M266 192 Q262 199 269 203 Q251 226 247 222 L247 211 L254 205 L258 192Z',black,cyan,1.12)
        detail(boot,'M260 201 L264 204 M257 205 L260 209 M253 210 L257 212',null,'#524949',.79)
        skin(jump,'M285 151 L305 156 Q322 172 312 184 L302 189 L295 182 L277 173Z',[302,160,300,188,'#ad6232','#f7bb8a','#7b3619'])
        skin(jump,'M248 135 Q257 125 277 132 L304 159 L278 164 L255 179 Q223 163 248 135Z',black,cyan,.71)
        detail(jump,'M242 154 Q265 129 290 148 Q259 143 242 161 M249 170 Q263 149 280 154Z','#343333')
        const near=part('nearLeg',285,169,{r:[0,-3,18,34,30,6,-4,0]},jump)
        skin(near,'M282 165 L286 180 L251 197 L242 186 Q262 176 270 166Z',sock)
        detail(near,'M249 188 Q277 172 278 169 L284 177 Q257 183 254 191Z',shirt)
        const cleat=part('nearShoe',248,187,{r:[0,16,-10,-15,5,23,-7,0]},near)
        skin(cleat,'M247 182 L251 181 Q242 196 254 194 L245 215 Q234 220 234 211 L239 187Z',black,cyan,.84)
        detail(cleat,'M239 189 L243 193 M237 197 L243 199 M235 203 L240 205',null,'#3f4143',1.44)
        skin(jump,'M263 158 Q277 141 294 157 Q304 169 292 177 Q281 179 278 166 Q272 164 262 171Z',[275,152,278,176,'#f7be8e','#d1854f','#854321'])
        skin(jump,'M252 133 L248 128 L258 113 L254 93 L266 81 L299 86 L312 81 L309 111 L288 147Z',[271,86,299,148,'#fff042',shirt,'#ffd023','#a27002'])
        detail(jump,'M249 128 Q278 113 302 115 L257 123 M261 110 Q271 99 287 99 L272 104 M262 130 Q286 128 289 144Z',shade)
        const chin=part('chin',288,86,{r:[0,4,12,17,10,-4,-1,0]},jump)
        skin(chin,'M273 83 Q259 67 282 55 Q294 51 298 66 L300 77 L295 84 L296 92 L280 89Z',[277,68,298,73,'#8b492c','#fcbd8c','#e0925b','#f0b98b'])
        detail(chin,'M275 84 Q263 77 271 65 Q269 61 278 60 Q282 49 292 56 L294 60 Q277 59 283 72 L280 74 L282 86Z','#271b18')
        detail(chin,'M285 67 L291 65 L293 67 M295 74 L299 74',null,'#451b11',.82)
        detail(chin,oval(290,66.6,.85),'#171413')
        detail(chin,oval(280.6,74.6,2.7,2.34),'#c17947')
        detail(chin,'M281 73 L279 74 L282 76 M293 68 L297 70 L294 71',null,'#63301b',.68)
        detail(chin,'M276 84 Q292 99 297 89',null,'#efba00',2.5)
        // Both wrists share the ball's displacement. Solve each elbow triangle at authoring time.
        const bx=t=>-6.2*load(t)+4*rhythm(t),by=t=>21.5*load(t)
        for(const left of [false,true]) {
            const tag=left?'left':'right'
            const [x,y,m,n,s,w]=left?[266,93,260,59,270,38]:[304,92,325,65,319,44]
            const a=Math.hypot(m-x,n-y),b=Math.hypot(s-m,w-n)
            const alpha=Math.atan2(n-y,m-x),beta=Math.atan2(w-n,s-m)
            function reach(t) {
                const dx=s+bx(t)-x,dy=w+by(t)-y
                const bend=(left?1:-1)*Math.acos(Math.max(-1,Math.min(1,(dx*dx+dy*dy-a*a-b*b)/(2*a*b))))
                const turn=Math.atan2(dy,dx)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend))
                return [(turn-alpha)*180/Math.PI,(bend+alpha-beta)*180/Math.PI]
            }
            const upper=part(tag+'Shoulder',x,y,{r:t=>reach(t)[0]},jump)
            const lower=part(tag+'Elbow',m,n,{r:t=>reach(t)[1]},upper)
            skin(upper,left?'M258 102 Q245 78 252 56 L265 55 Q266 79 276 88Z':'M303 85 L319 65 Q326 58 332 67 Q327 87 309 105Z',[x-9,y-12,x+5,y-14,shade,shirt,'#feec4b'])
            skin(lower,left?'M251 59 Q253 48 266 36 L274 41 L264 66Z':'M318 68 L315 44 L325 43 Q334 63 332 71Z',[m-5,n,m+5,n,'#f7b000','#fff035','#ffce0c'])
            detail(lower,left?'M262 42 L252 56 L255 60Z':'M316 49 L330 63 L321 58Z',shade)
            detail(upper,left?'M251 60 Q250 83 265 99 L258 72Z':'M322 67 L310 97 L325 78Z','#f5cb02')
        }
        const gather=part('hold',299,21,{x:bx,y:by},jump)
        const ball=part('football',299.5,21,{r:[0,-10,-18,-14,-5,0]},gather)
        skin(ball,oval(299.5,21,15.72),[292,8,299,37,'#fffff5','#f4ebdb','#ac977e'])
        detail(ball,'M300 8 L306 9 L308 15 L303 18 L298 15Z M296 27 L301 24 L306 28 L304 35 L298 35Z M284 18 L288 16 L290 23 L286 26Z',black)
        detail(ball,'M288 16 L298 15 M301 16 L301 26 M305 28 L313 22 L308 14',null,'#9d8c7e',.63)
        for(const [i,x,y] of [[0,270,38],[1,319,44]]) {
            const glove=part('glove'+i,x,y,{r:[0,2,-6,-4,2,-1,0].map(r=>i?r:-r)},gather)
            skin(glove,i?'M305 35 L314 30 Q318 22 310 8 Q318 5 322 28 L326 46 L316 47 L312 38Z':'M264 36 L273 18 Q280 6 289 5 L290 12 Q279 21 282 30 L290 29 Q290 37 279 36 L275 43Z',[x-7,y-19,x+4,y-1,'#fffced','#dacdb5','#fff6dd'])
            detail(glove,i?'M313 15 L318 28 M312 40 L324 36 M316 43 L326 40':'M276 24 L288 9 M273 20 L287 6 M268 31 L278 36',null,'#ae9580',.7)
        }
    },

    hockey({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('冰球手压低肩膀，两手扣住球杆，先拉回冰球，再向前送。后脚冰刀一挑，卷起细碎冰屑。','回拉球杆','送球','后脚起刀',[.225,.48,.78])
        const ice='#becfdf',navy='#183154',red='#b34446',chalk='#f7f3ed'
        patch('M246 114 L244 135 L161 207 L185 224 L106 224 L107 190 L207 134 L208 95 L216 68 L239 64Z',ice,-104,0)
        patch('M212 117 L238 115 L243 149 L208 155Z',ice,-181,0)
        patch('M277 15 L335 15 L338 101 L308 101 L293 70 L292 45Z',ice,-188,0)
        patch('M287 130 L346 129 L350 179 L308 173 L281 153Z',ice,-201,0)
        const bend=part('trailing',291.5,144,{r:[0,-19,-29,-9,12,-4,-23,-36,-13,0]})
        skin(bend,'M278 138 Q285 125 301 132 Q312 131 325 141 L323 156 L292 155 Q278 153 278 138Z',[311,133,311,155,'#db6457','#a74346','#642532'])
        detail(bend,'M302 132 Q312 142 300 154 M312 134 Q321 143 313 155',null,'#ece4e0',4.18)
        detail(bend,'M307.5 132 Q318 142 306 154',null,navy,5.3)
        const blade=part('trailSkate',325,146,{r:[0,12,-4,-9,8,-15,7,0]},bend)
        skin(blade,'M322 140 Q334 136 339 141 L346 140 Q345 156 337 176 Q331 179 326 158 L320 156Z',[325,153,341,157,'#48668c',navy,'#284871','#dddddf'])
        detail(blade,'M344 142 L337 175 M324 155 L331 151 L326 155 L332 155 L326 158 L332 158 L327 162',null,chalk,1.02)
        // Repaint the shirt and shorts under the vacated stick.
        paint(null,'M236 74 L260 65 L288 42 Q293 69 304 88 L271 121 L244 117Z',[252,81,263,106,'#cfa39d','#a73d40','#551e30'])
        paint(null,'M238 98 L255 104 L304 91 Q307 104 289 120 Q261 107 248 132Z',[260,100,268,128,navy,'#365b86',navy])
        skin(null,'M242 73 L290 40 L296 72 Q271 95 241 99Z',[245,74,262,101,red,'#f1eadc',red])
        paint(null,'M292 53 Q297 75 292 79 L303 91 Q299 73 292 53Z','#862e39')
        detail(null,'M254 84 Q279 71 292 55 L294 66 Q278 90 255 94Z','#ece4db')
        detail(null,'M257 98 Q285 88 296 73 L290 87 L299 82 L277 101Z','#793342')
        line(null,'M247 104 Q253 109 269 107 L284 103 M261 118 L277 113',navy,.67)
        const turn=t=>2*Math.PI*t
        const sweep=t=>(1-Math.cos(2*turn(t)))*.5
        const slide=t=>sweep(t)*(31+3*Math.sin(turn(t)))
        const rotate=t=>-sweep(t)*(5.5+.9*Math.sin(2*turn(t)))
        const rad=Math.PI/180
        // Map both grip points on the rigid shaft to the bends in the striped sleeves.
        for(const near of [false,true]) {
            const tag=near?'near':'far'
            const [x,y,p,q,u,v]=near?[237,72,226,106,223,139]:[279,39,312,37,305,80]
            const l=Math.hypot(p-x,q-y),m=Math.hypot(u-p,v-q)
            const a=Math.atan2(q-y,p-x),b=Math.atan2(v-q,u-p)
            function arms(t) {
                const angle=rotate(t)*rad
                const dx=143+slide(t)-x+(u-143)*Math.cos(angle)-(v-201)*Math.sin(angle)
                const dy=201-y+(u-143)*Math.sin(angle)+(v-201)*Math.cos(angle)
                const hinge=(near?-1:1)*Math.acos(Math.min(1,Math.max(-1,(dx*dx+dy*dy-l*l-m*m)/(2*l*m))))
                return [(Math.atan2(dy,dx)-Math.atan2(m*Math.sin(hinge),l+m*Math.cos(hinge))-a)/rad,(hinge+a-b)/rad]
            }
            const arm=part(tag+'Arm',x,y,{r:t=>arms(t)[0]})
            const wrist=part(tag+'Forearm',p,q,{r:t=>arms(t)[1]},arm)
            skin(arm,near?'M217 73 Q223 54 246 66 L252 81 L239 110 L211 109Z':'M263 31 Q279 20 293 23 L309 19 Q328 20 327 37 L302 47 L282 61Z',[x-12,y-7,x+17,y+12,'#b53b40','#c04e4f','#7c2d3a'],navy,.39)
            detail(arm,near?'M215 86 Q228 76 248 87 L245 96 Q228 90 213 98Z':'M295 22 Q306 27 299 48 L306 45 Q315 29 305 20Z','#e6dddc')
            skin(wrist,near?'M211 109 Q218 88 244 101 L233 124 L215 127Z':'M299 35 Q310 21 324 29 L327 46 L320 69 L298 68Z',[p-12,q,p+10,q+13,'#d1655a','#962d3c','#5e2839'])
            detail(wrist,near?'M214 116 Q224 105 239 114 L236 120 Q227 113 217 121Z':'M302 49 Q313 40 326 46 L325 51 Q313 48 303 56Z',chalk)
        }
        const stick=part('shaft',143,201,{x:slide,r:rotate})
        line(stick,'M153 202 Q212 138 305 80',navy,5.71)
        line(stick,'M153 201 Q211 138 305 79',chalk,1.4)
        skin(stick,'M162 192 Q155 201 127 194 Q119 200 126 205 Q140 210 157 205 L167 197Z',[127,197,164,204,'#3c556e','#efe9df','#f0e6dd','#183454'],navy,.4)
        detail(stick,'M131 195 L129 205 M137 196 L136 206 M143 196 L142 206 M150 196 L150 206',null,'#acabae',.58)
        for(const [i,x,y] of [[0,224,136],[1,305,77]]) {
            skin(stick,i?'M292 83 L298 71 Q299 56 310 55 L325 64 L319 74 L317 88 L300 93Z':'M210 124 Q224 108 237 126 L234 132 Q242 146 225 152 Q206 149 210 124Z',[x-9,y-5,x+12,y+10,'#5a7fa2','#234975',navy,'#416582'],navy,.51)
            detail(stick,i?'M298 67 Q309 62 323 72 M302 58 L324 65':'M211 131 Q219 121 235 130 M214 120 L230 118 L235 124',null,'#d6dde6',1.65)
            detail(stick,i?'M301 75 L299 90 M306 74 L307 91 M311 75 L314 88':'M217 130 L223 148 M224 132 L230 147 M230 131 L236 141',null,navy,1.31)
        }
        const puck=part('puck',120.3,210.5,{x:t=>slide(t)+4.1*Math.sin(2*turn(t)),y:t=>-.72*sweep(t)})
        paint(puck,oval(120.3,213.2,8,1.64),'#7052667e')
        skin(puck,'M114 209 Q121 207 127 209 L127 213 L114 213Z',navy)
        detail(puck,oval(120.3,209,6.3,.92),'#617b99')
        const reflection=part('ice',141,211,{x:slide,a:[.57,.38,.67,.47,.57]})
        paint(reflection,'M125 210 L163 211 L176 221 L139 218 L162 217 L155 213Z','#7398b2')
        const chips=part('chips',237,202,{x:[0,13,24,0,6,18,0],y:[0,-12,0,0,-16,0,0],a:[0,.92,0,0,.92,0,0]})
        paint(chips,'M240 200 L245 196 L242 200Z M252 197 L256 193 L254 198Z M237 193 L239 189 L239 194Z','#ffffff')
    },

    boxer({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('拳手交替轻击速度球，皮球绕着吊扣荡出两道弧。她收紧双臂，等它摆回正中。','左拳点球','右拳接击','皮球回摆',[.17,.55,.78])
        const yellow='#ffdf36',purple='#39113d',gold='#ffdc8b',red='#c92028'
        const leather=[200,108,234,143,'#ff5541','#d61e28','#9e0f2b','#501337']
        const flesh=[233,176,258,213,'#c06029','#eb9340','#d37029','#631b2e']
        patch('M190 41 L213 41 L217 34 L226 34 L230 42 L243 42 L245 95 L246 156 L248 218 L218 217 L190 169Z',yellow,-167,0)
        patch('M201 163 L267 163 L269 226 L240 233 L208 228Z',yellow,-161,0)
        patch('M234 88 L271 88 L278 101 L288 112 L288 151 L258 206 L237 191Z',yellow,-202,0)
        const swing=part('bag',221,34.5,{r:[[0,0],[.058,0],[.115,26],[.187,51],[.305,-8],[.376,12],[.465,-4],[.512,18],[.592,52],[.717,-8],[.82,13],[.924,-6],[1,0]]})
        skin(swing,'M218 34 L224 34 L227 42 Q230 55 238 66 C251 98 215 114 200 90 C190 66 214 57 218 34Z',[201,61,239,89,'#ff6342','#e52c28','#c51d2b','#631034'],purple,.71)
        detail(swing,'M217 42 C214 66 190 77 214 99 M225 41 Q239 87 224 100',null,gold,.61)
        detail(swing,'M218 40 L224 40 L226 53 L216 53Z',red,purple,.53)
        detail(swing,oval(221,44,1.44)+oval(221,49,1.46),gold)
        detail(swing,'M207 73 L209 66 L217 60 L220 67 L213 76Z','#ffbd78')
        const hit=[[0,0],[.053,-.6],[.12,5],[.19,11],[.26,5],[.35,0],[.51,-6],[.626,-5],[.796,1],[1,0]]
        const farUpper=part('leadShoulder',302,155,{r:hit})
        paint(farUpper,'M303 128 Q274 156 244 187 L228 221 Q235 233 268 206 L308 161Z',flesh,purple,.88)
        line(farUpper,'M245 219 Q256 209 262 199','#89402a',1.95)
        const lead=part('leadElbow',237,210,{r:hit.map(([t,v])=>[t,-.8*v])},farUpper)
        skin(lead,'M212 174 L233 168 Q251 197 251 209 Q251 224 234 225 Q219 211 212 174Z',flesh,purple,.72)
        detail(lead,'M216 184 Q234 202 231 217 L224 211Z','#e09b50')
        const left=part('left',220,171,{r:hit.map(([t,v])=>[t,-.2*v])},lead)
        skin(left,'M210 175 L202 154 Q183 108 221 103 Q246 104 238 135 L230 147 L235 169Z',leather,purple,.85)
        detail(left,'M202 153 Q213 154 230 146 M200 128 Q212 128 216 134 L211 135 L222 134 L226 129',null,purple,1.35)
        detail(left,'M219 150 L230 156 L221 163 L231 164 M229 147 L219 158 L228 161 L223 169',null,gold,1.43)
        detail(left,'M202 121 Q205 110 219 112 L225 117Z','#fc7747')
        const returnHand=[[0,0],[.13,-2],[.26,1],[.38,-1],[.44,2],[.515,15],[.57,17],[.665,8],[.73,1],[.82,-2],[1,0]]
        const rear=part('rearShoulder',335,140,{r:returnHand})
        // The shoulder rotates independently; the turquoise vest remains fitted against the rib cage.
        paint(null,'M267 190 L295 139 L316 121 Q342 125 343 177 L323 218 L288 235 L268 226Z',[281,140,322,208,'#26b8ba','#147380','#39163f'])
        paint(null,'M269 203 L302 176 L328 179 L320 213 L310 220 L287 229 L269 222Z',[309,175,302,222,'#3a103c','#172643','#138687','#1f9c9a'])
        line(null,'M284 228 L315 212 L311 219 M311 200 L293 212',purple,1.67)
        skin(rear,'M353 117 Q366 134 357 156 Q334 203 289 233 L278 228 L274 211 L303 173 Q307 130 338 117Z',[303,150,338,187,'#ed9850','#d77531','#c15c28','#621735'],purple,.84)
        detail(rear,'M303 181 L327 144 L332 147 L313 180Z','#ef913e')
        const elbow=part('rearElbow',292,210,{r:returnHand.map(([t,v])=>[t,-v*1.15])},rear)
        skin(elbow,'M258 166 Q273 156 282 161 C289 185 302 182 305 210 Q303 234 280 232 Q263 209 258 166Z',[260,206,302,197,'#92322b','#dc702f','#e28b3b','#9f3626'],purple,.84)
        detail(elbow,'M279 170 L291 188 L286 197 L274 171Z','#f79e54')
        const glove=part('guard',269,165,{r:returnHand.map(([t,v])=>[t,.09*v])},elbow)
        skin(glove,'M257 170 L248 145 Q239 137 234 115 C234 83 282 81 285 116 Q288 129 279 141 L283 161Z',[244,105,280,141,'#f44035','#d91925','#bf142b','#72152d'],purple,.91)
        detail(glove,'M248 143 Q267 127 279 139 L283 160 Q260 161 255 168Z',red,purple,.86)
        detail(glove,'M238 121 Q240 105 252 102 L247 112 L246 123 Q240 118 238 121Z','#7a1635')
        detail(glove,'M247 106 L256 98 L260 102 L269 122 L257 109Z','#ff9364')
        detail(glove,'M266 138 L278 145 L269 151 L280 154 M275 137 L268 144 L280 149 L272 155 M249 148 Q258 136 276 137 M256 167 Q266 159 281 159',null,gold,1.32)
        let stipple=''
        for(let j=0;j<5;j++)for(let i=0;i<5-j;i++)stipple+=oval(269+1.43*i,116+j*1.86,.42)
        detail(glove,stipple,'#6d102b')
        const gaze=part('blink',284,65,{sy:[1,1,1,1,1,.07,1,1,1,1,1]})
        paint(null,'M280 64 L288 63 L285 67 L281 68Z','#b65023')
        paint(gaze,'M280 65 Q284 61 288 64 Q285 67 280 65Z',gold,purple,.65)
        paint(gaze,oval(282.3,65,1.35),purple)
    },

    magician({describe,part,patch,skin,paint,detail,line,oval}) {
        describe('魔杖向下一点，小兔缩进帽沿。再探头时，两只软耳朵一前一后弹起，举爪向观众招手。','魔杖落下','藏进礼帽','举爪招手',[.22,.415,.722])
        const velvet=[202,41,341,67,'#3f0f2b','#3a0e28','#350c23','#2f0b1f']
        const cream=[248,76,260,127,'#fff4d5','#f9dbb7','#dfae80','#b97b4f']
        const gold='#e1a446',brown='#8a4b22',black='#311611',brim='#241116'
        patch('M199 100 L220 86 L211 12 L255 4 L260 44 L301 45 L307 84 L294 87 L303 109 L271 118 L222 119 L201 115Z',velvet)
        patch('M222 14 L233 4 L252 6 L252 42 L211 44Z',velvet)
        patch('M302 44 L310 40 L345 112 L333 115Z',velvet)
        patch('M214 57 L239 66 L238 111 L224 110Z',velvet)
        paint(null,oval(264,127,54,12.7),[263,114,263,137,'#271319','#0e0608','#0b0404'])
        const duck=[[0,0],[.15,3],[.29,21],[.407,41],[.48,33],[.632,-2.6],[.69,3.7],[.78,1],[.86,4],[1,0]]
        const rabbit=part('peek',258,124,{y:duck,x:[0,-3,-4,5,4,-2,0],r:[0,4,-4,7,2,8,3,-7,-4,0]})
        const ear=part('upright',234.7,80.1,{r:[0,-6,-23,6,-17,13,-7,3,-5,0],delay:.046},rabbit)
        skin(ear,'M229 87 Q209 58 223 28 Q240 -3 250 13 Q257 26 245 61 L241 80Z',[216,39,252,55,'#f8e1c8','#edba93','#f9ceb4','#bc794b'],brown,.33)
        detail(ear,'M234 80 Q211 48 240 15 Q254 11 243 50 L236 77Z',[224,35,242,57,'#ca784b','#f4a18b','#bc5d3a'])
        detail(ear,'M235 78 Q225 54 241 23',null,gold,1.28)
        for(let i=0;i<5;i++)detail(ear,oval(239-i*1.7,26+i*10,1.66,1.2),'#ffda69',brown,.35)
        const curl=part('curl',257.6,77.7,{r:[0,7,-14,16,-11,16,-7,5,-2,0],delay:.12},rabbit)
        skin(curl,'M251 78 C260 38 303 47 303 75 Q303 99 280 69 Q266 72 265 81Z',[285,51,280,83,'#ffefd0','#fee3bb','#c99561','#a85a2e'])
        detail(curl,'M256 71 Q266 50 280 69 Q267 67 259 77Z','#c27c57')
        detail(curl,'M278 53 Q291 57 296 75 M284 58 L290 58 M292 66 L288 67',null,gold,.9)
        skin(rabbit,'M225 112 Q226 86 235 81 Q262 63 274 89 Q293 108 270 124 L276 137 L245 137 L241 126 Q224 122 225 112Z',cream)
        detail(rabbit,oval(269,102,9.5,5)+oval(237,110,10,5.3),'#e7a386')
        const eyes=part('eyes',254,92,{sy:[[0,1],[.29,1],[.35,.09],[.42,.08],[.48,1],[.755,1],[.77,.05],[.79,1],[1,1]]},rabbit)
        for(const [x,y,r] of [[240.5,95.7,6.05],[268,88.6,4.65]]) {
            paint(rabbit,oval(x,y,r+1,r+1),'#e4bf95')
            skin(eyes,oval(x,y,r,r+.4),[x-r,y,x+r,y,'#301314','#080405','#5c2b15'])
            detail(eyes,oval(x+1,y-1,r*.24),'#fff9e6')
        }
        detail(rabbit,'M250 106 Q258 109 268 104 Q266 118 256 113Z','#5e2215')
        detail(rabbit,oval(261,111.3,3.27,1.77),'#dc6959')
        detail(rabbit,'M256 97 Q265 91 265 96 L261 101Z','#c95851')
        line(rabbit,'M239 106 Q220 102 208 102 M239 107 Q218 107 206 111 M238 107 Q222 110 210 116 M273 98 Q286 90 295 91 M273 98 Q287 93 300 97 M273 99 Q289 98 300 105',gold,.28)
        // Front of the hat occludes the body as the rabbit disappears beneath the brim.
        skin(null,'M215 143 L312 140 L311 185 L214 185Z',[221,167,306,161,'#281311','#090101','#040001','#1a0b0a'])
        detail(null,'M215 164 Q266 181 311 164 L311 179 Q266 193 214 179Z',[218,175,308,177,'#b61e3a','#6e0527','#ff184e','#68021b'])
        skin(null,'M217 133 Q258 139 309 131 L314 147 Q271 157 214 148Z',brim)
        paint(null,'M219 131 Q261 139 305 131 L306 141 Q261 146 220 141Z',brim)
        let braid=''
        for(let i=0;i<11;i++) {
            const x=214.5+i*8,y=146.8-(i-5)*(i-5)*.1
            braid+=`M${x} ${y} Q${x+3} ${y-3.1} ${x+8} ${y} Q${x+4} ${y+2.4} ${x} ${y}Z`
        }
        detail(null,braid,null,gold,.58)
        line(null,'M205 141 Q258 154 319 141','#ad7131',.77)
        skin(null,'M282 171 L290 168 L293 160 L297 167 L303 168 L299 174 L301 182 L294 179 L287 183 L287 176Z','#f3c573')
        const reach=part('pawArm',281,134,{r:[0,0,0,0,0,-38,-7,0],sy:[[0,.12],[.55,.12],[.702,1],[.82,.58],[1,.12]],a:[[0,0],[.56,0],[.683,1],[.8,.6],[.88,0],[1,0]]})
        paint(reach,'M275 131 Q273 125 282 121 Q290 116 296 122 C298 130 277 138 275 131Z',[279,132,298,119,'#ad6f41','#ecc499','#ffdfb6'])
        const pawA=part('pawLeft',242,133,{y:[0,1,3,-1,1,-3,0],r:[0,-8,17,2,-4,0]})
        const pawB=part('pawRight',288,134,{y:[[0,0],[.42,2],[.6,-2],[.7,-13],[.79,-10],[.91,-2],[1,0]],r:[0,5,-6,4,7,-23,11,-15,0]})
        for(const [g,x] of [[pawA,241.9],[pawB,287.9]]) {
            skin(g,oval(x,131.6,12.7,9.7),[x-4,123,x+5,142,'#ffedcf','#ebba89','#a36540'])
            detail(g,`M${x-3} 129 L${x-2} 140 M${x+5} 128 L${x+6} 139`,null,gold,.9)
        }
        const wand=part('wand',323,78,{r:[0,-26,6,22,-5,-22,14,0],x:[0,-5,-5,2,1,-4,0],y:[0,-11,1,7,-13,-18,-4,0]})
        line(wand,'M307.8 46 L338 110.5',[307,46,338,110,'#160910','#0b0305','#170a12'],5.9)
        line(wand,'M311.3 54 L333 100','#755259',.61)
        line(wand,'M307.8 46 L312.6 56 M334 101 L338 110.5','#f5cc92',5.86)
        line(wand,'M310 58 L316 55 M331 103 L337 100',gold,2.06)
    },
}

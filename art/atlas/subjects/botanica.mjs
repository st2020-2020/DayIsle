import {arc,field,point,shine,star,tau,ripple} from './stellar-light.mjs'

export default {
    // A twig in the rain. The weight leaves the petal before the rebound,
    // and the much lower unopened bud comes to rest one beat later.
    vxcrabapple(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('一颗雨珠把海棠的下瓣压弯。珠子坠下，花心轻颤，未开的花苞还在摆。水面由里向外漾开两圈。','花瓣承雨','雨滴离枝','花苞回摆',[.23,.49,.74])
        const silk=[229,57,244,203,'#e9c28e','#e7bf89','#e6bf89']
        const tea='#8f5530',hair='#c97763',ochre='#b6681b'
        const ivory=[282,80,308,46,'#eed2a5','#f3c9a6','#e99985']
        const face=[289,81,275,114,'#f1d8ae','#edc8a5','#f1b298']
        const rose=[248,94,207,132,'#e39576','#f2d5aa','#efb59b','#e28b71']
        patch('M264 92L255 79L271 68L268 50L282 41Q297 39 299 54L320 55L329 72L321 85L328 103L307 116L296 126L278 124L268 112L271 96Z',silk,-170,0)
        patch('M230 165L239 144L244 140L248 167L250 187L239 198L227 191L227 171Z',silk,-130,0)
        line(null,'M265 102Q278 87 304 52',tea,2.24)
        const bloom=part('branch',295,65,{r:[[0,0],[.23,5.5],[.4,8],[.55,-6],[.77,2.3],[1,0]],y:[0,1,3,-2,1,0]})
        const petals=[
            [0,'M290 86Q285 75 274 66Q264 45 287 44Q306 54 297 81Z',ivory,-5,[288,79,287,45]],
            [1,'M290 80Q309 49 320 61C338 81 308 87 291 86Z',ivory,6,[293,82,320,70]],
            [2,'M288 80C306 75 330 92 321 103Q306 121 288 83Z',face,9,[295,83,315,104]],
            [3,'M290 81Q269 58 259 76C244 101 274 104 290 81Z',face,-6,[288,80,257,87]],
            [4,'M290 78Q308 91 294 118Q278 122 275 105Q273 95 290 78Z',face,5,[291,83,289,111]]
        ]
        for (const [i,d,color,s,[x,y,u,v]] of petals) {
            const limb=part('corolla'+i,291,82,{r:[0,s,-s*.7,s*.4,0],sy:i===4?[1,1.05,1.1,.85,1.05,1]:[1,.92,1.09,.97,1],delay:i*.019},bloom)
            skin(limb,d,color,hair,.29)
            detail(limb,'M'+[x,y]+'Q'+[(x+u)/2+2,(y+v)/2-4,u,v],null,'#77c58260',.38)
        }
        const stamens=part('anthers',291,81,{r:[0,-11,13,-4,0],sx:[1,.85,1.04,.98,1]},bloom)
        skin(stamens,oval(291,81,9.3,8.8),[288,73,295,91,'#f1b672','#e8bc65','#f0c0a8'])
        let pollen='',threads=''
        for(let i=0;i<24;i++) {
            const p=point(291,81,8+(i%5),8+(i%3),i*tau/24)
            threads+='M291 81L'+p
            pollen+=oval(...p,.79,.55)
        }
        detail(stamens,threads,null,ochre,.39)
        detail(stamens,pollen,'#dfa935','#ac620f',.26)
        const bud=part('bud',246,140,{r:[0,-11,15,-8,4,0],delay:.1})
        line(bud,'M246 140Q238 154 238 170',tea,1.2)
        skin(bud,'M239 164C247 170 253 186 238 195Q221 189 239 164Z',[235,168,247,190,'#b8593b','#e7a07e','#e06e61','#ab483c'],hair,.49)
        detail(bud,'M236 190Q232 181 240 168Q244 178 242 182M233 172L236 164L240 166',null,'#9b4935',.57)
        // A side flower opens slightly without moving the supporting stalk.
        const nod=part('blush',233,111,{r:[0,-3,4,-2,0],sx:[1,1.09,1,1.04,1],sy:[1,1.02,1.09,1.03,1]})
        skin(nod,'M233 108Q225 97 211 97L207 106Q192 108 197 117L222 130Q212 151 225 152L236 139Q255 145 240 121Z',rose,'#d2846f',.31)
        detail(nod,'M210 104Q231 118 239 137M207 111Q218 111 230 122',null,'#e89b83',.67)
        field(api,nod,974,32,r=>[210+r()*14,122+r()*14,.33+r()*.54],['#ac6c1f','#da9036','#fdda70'],true)
        const drop=part('weight',288,120,{
            x:[[0,0],[.38,-5],[.59,-6],[1,-6]],
            y:[[0,0],[.24,4],[.36,7],[.43,13],[.5,35],[.58,86],[1,86]],
            sy:[[0,1],[.34,1.5],[.43,1],[.56,1.7],[.59,.3],[1,.3]],
            a:[[0,1],[.55,1],[.59,0],[1,0]]})
        paint(drop,'M288 116C287 119 282 124 288 125Q294 124 288 116Z',[287,117,288,125,'#47f6cd93','#a2957653','#e1fff3d8'],'#a9917248',.5)
        paint(drop,oval(289,121,.78,1.1),'#fffce6')
        ripple(api,'touch',282,207,28,3.52,.566,'#a077512b')
        ripple(api,'echo',282,207,43,5,.64,'#91fff4d5')
    },
    vxriches(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('朱漆牡丹先合拢蓄力，后瓣从花托两侧展开，前瓣向下翻，露出一圈金蕊。青螺钿叶照着花影摇曳。','花房合拢','重瓣盛放','金蕊轻点',[.2,.5,.76])
        const gold='#edaa4b',umber='#9f3716',ink='#020102'
        const deep=[245,45,241,103,'#ef531e','#c61315','#5e0307','#260103']
        const bright=[205,129,215,93,'#a61210','#ec3b2c','#930100','#380202']
        const high=[295,41,260,93,'#fe8763','#da221d','#8b020a','#330003']
        const blue=[246,162,234,206,'#124548','#65877a','#113133','#367070','#232323']
        patch('M171 88L180 63L207 41L226 25L303 21L331 38L328 73L341 88L335 120L293 125L270 122L261 160L210 164L189 145L194 137L171 130Z',ink,-169,0)
        patch('M198 188L219 160L254 159L276 167L256 183L252 203L209 222Z',ink,-145,0)
        line(null,'M268 171Q275 165 282 171','#a36d2d',1.3)
        const leaf=part('shell',274,168,{r:[0,5,-5,3.5,0],sy:[1,.9,1.11,.927,1]})
        const tip='M273 168Q236 156 218 169L206 181L209 188L206 203L215 197Q209 207 214 216Q227 194 238 202L244 191L253 199L256 184L269 181Z'
        skin(leaf,tip,blue,gold,.51)
        line(leaf,'M272 167Q243 171 214 211M246 179L236 175M244 181L242 193M229 191L219 190','#e7b665',.55)
        const open=part('calyx',268,120,{r:[0,4,-1,1,0],sx:[1,.91,1.02,.988,1],sy:[1,.96,1.04,.98,1]})
        const bowl='M211 118Q182 70 253 44Q331 58 293 107Q275 142 211 118Z'
        skin(open,bowl,deep,umber,.46)
        paint(open,'M200 91L221 77L257 87L306 72L301 109L260 124L237 128L212 123Z',deep)
        const layers=[
            ['crown',254,100,'M212 74Q209 44 232 38Q245 39 250 30Q279 20 271 37L281 55Q302 69 288 89Z',deep,-7],
            ['left',246,110,'M231 110Q209 108 196 90Q178 87 191 75Q201 72 197 65Q196 58 208 64Q204 52 224 50L238 57Z',deep,15],
            ['right',269,105,'M262 106L278 52Q274 34 297 38Q305 27 313 41Q331 50 317 59L308 77L286 100Z',high,-16],
            ['far',273,118,'M263 111Q301 102 309 81Q327 72 331 86Q337 93 326 95Q343 104 325 116Q312 108 304 116Q287 125 263 119Z',high,-19],
            ['low',257,105,'M260 111Q253 136 227 129Q213 132 202 137Q184 132 190 126Q172 129 177 115Q179 98 193 96Q222 94 248 111Z',bright,13],
            ['lip',265,117,'M264 116Q283 145 251 147Q243 164 225 156Q201 164 211 145Q195 143 216 129Q246 131 264 116Z',[238,161,238,123,'#e32622','#a70815','#470302','#260102'],-16]
        ]
        for(const [i,[key,x,y,path,lacquer,tilt]] of layers.entries()){
            const petal=part(key,x,y,{r:[0,tilt,-tilt*.29,tilt*.11,0],sy:[1,.92,1.04,.991,1],delay:i*.021},open)
            skin(petal,path,lacquer,gold,.54)
            detail(petal,path,'#0ef18463','#ef9458',.75)
        }
        const heart=part('heart',258,104,{sy:[1,.72,1.15,.9,1],delay:.09},open)
        skin(heart,'M220 87Q202 66 234 57Q256 37 271 47Q302 48 288 86Q264 104 236 99Z',deep,gold,.53)
        let beads='',filaments=''
        for(let i=0;i<37;i++){
            const p=point(251,85,18*Math.sqrt(i/37),13*Math.sqrt(i/37),i*2.4)
            beads+=oval(...p,1.09,1.32)
            filaments+='M253 98Q'+[p[0]-3,p[1]+2,...p]
        }
        detail(heart,filaments,null,gold,.66)
        detail(heart,beads,[228,85,265,91,'#a44f0b','#ffcf57','#ce7909','#fff48e'],gold,.26)
        for(let i=0;i<3;i++){
            const light=part('dew'+i,249,84,{a:[0,.2,.86,.08,.51,0],delay:i*.092},heart)
            shine(api,light,243+i*9,80+(i%2)*8,2.9-i*.51,'#fff5b0',gold)
        }
        const front=part('fold',253,119,{r:[0,-7,3,-3,0],sy:[1,1.24,.87,1.02,1],delay:.091},open)
        skin(front,'M218 107Q198 97 205 72Q219 70 228 89L237 96Q255 82 269 90Q267 53 285 70Q306 76 281 97Q265 126 251 122Q230 144 214 129Q191 135 203 117Q200 107 218 107Z',bright,gold,.66)
        detail(front,'M219 99Q216 87 218 74L229 95Q231 118 244 114Q252 92 270 98L289 80Q276 116 263 117Q241 132 219 99Z',high,umber,.68)
        line(front,'M205 115Q213 107 225 111Q233 116 239 119Q247 118 249 123M265 90Q265 65 282 68M228 99Q243 87 264 89','#ffbe72',.61)
        const shineLeaf=part('glaze',222,191,{a:[0,.14,.74,.22,0]},leaf)
        line(shineLeaf,'M219 200Q237 173 267 169','#fff6c7',.85)
    },
    vxwisteria(api) {
        const {describe,part,skin,patch,paint,line,detail,oval}=api
        describe('风从藤顶往下走。长穗三段依次荡开，短穗回摆得更早。一瓣紫藤花在石阶前翻面，慢慢落定。','起风','花穗相逐','花落石阶',[.22,.48,.79])
        const rice=[230,41,230,188,'#f5eee7','#f4ece5','#f2eae2']
        const back='#dfc5d9',stem='#79744c'
        const blues=['#5b418d','#b6a2d1','#896ca7','#c2b6d5']
        patch('M225 52L250 46L264 44L272 86L257 116L245 152L226 195L208 217L187 222L199 172L184 117L198 85L213 62Z',rice,-172,0)
        patch('M304 46L323 52L336 75L330 126L309 148L291 144L294 65Z',rice,-176,0)
        patch(oval(269,165,10,8),rice,-162,0)
        // Each cluster is articulated at a change of direction along
        // the real raceme. The distal flowers lag behind the top.
        const long=part('spray',260,37,{r:[0,3.7,-9,3,-1,0]})
        const mid=part('cluster',221,104,{r:[0,3,-9,4,-1,0],delay:.08},long)
        const end=part('pendant',210,154,{r:[0,4.5,-9,6,-2,0],delay:.13},mid)
        const short=part('shortStem',306,42,{r:[0,8,-14,7,-3,0],delay:.064})
        const flick=part('shortPendant',317,91,{r:[0,6,-12,8,-3,0],delay:.11},short)
        const load=[
            [long,'M259 38Q233 52 220 107','M257 37L254 55L263 65L259 83L251 89L239 109L223 113L199 110L215 96L209 67L221 59L226 53Z',[
                [230,59,5],[232,65,5.5],[256,64,5.9],[218,77,7],[249,73,7],[239,85,8],[224,83,6],[231,92,8.5],[242,99,7],[206,99,7],[216,104,6.5]]],
            [mid,'M221 100Q211 125 210 155','M213 98L231 98L249 112L239 123L224 145L221 157L196 157L192 137L197 119Z',[
                [214,108,7.5],[228,110,6],[240,121,4],[202,121,6.6],[222,126,6],[211,128,6],[228,137,6],[203,141,6],[215,145,5.5],[224,151,4],[201,152,4]]],
            [end,'M211 151Q208 187 192 215','M204 146L221 147L224 166L216 176L208 194L194 218L190 217L198 198L195 160Z',[
                [215,161,4.1],[201,165,3.4],[207,174,3.8],[211,181,3.6],[198,183,3.5],[204,191,2.7],[197,199,2.4],[194,207,2.2],[193,214,1.58]]],
            [short,'M306 43Q311 68 317 91','M303 45L316 49L316 58L329 61L329 86L324 95L307 94L295 75L300 61Z',[
                [317,65,4],[309,61,4],[322,69,5.4],[304,72,5.4],[311,79,5.6],[319,76,5],[309,88,4.2],[321,89,4.29]]],
            [flick,'M317 89Q324 107 310 139','M312 87L322 86L332 94L324 118L310 142L307 139L309 123Z',[
                [322,99,3.3],[314,96,3.5],[316,107,3],[322,110,2.76],[312,119,2.6],[316,124,2.2],[312,132,1.6],[310,138,1.33]]]
        ]
        for (const [j,[g,vine,path,flowers]] of load.entries()) {
            line(g,vine,stem,.79-j*.07)
            skin(g,path,rice)
            detail(g,vine,null,stem,.58)
            let accents='',twigs='',tips=''
            const washes=['','','','']
            for (const [i,[x,y,r]] of flowers.entries()) {
                const base=[245-(y-57)*.56,221-(y-100)*.19,211-(y-151)*.29,306+(y-43)*.24,318-(y-95)*.11][j]
                twigs+='M'+[base,y-5]+'Q'+[base,y-2,x,y]
                tips+=oval(x+.14*r,y-.16*r,r*.21,r*.16)
                washes[(j+i*3)%4]+=oval(x,y,r,r*.79)
                washes[(j+i+1)%4]+=oval(x+r*.4,y-r*.32,r*.84,r*.72)
                accents+=oval(x-r*.4,y,r*.47,r*.65)
            }
            detail(g,twigs,null,'#968558',.39)
            washes.forEach((p,k)=>detail(g,p,[210,57,223,147,blues[k],blues[(k+1)%4]]))
            detail(g,accents,'#9dd5bfe8')
            detail(g,tips,'#f6dc9f')
        }
        line(null,'M273 61Q272 74 278 87','#908446',.62)
        const leaf=part('drift',269,165,{x:[0,18,4,17,20],y:[0,6,21,29,33],r:[0,-86,-197,-239,-224],sx:[1,.35,1,.42,1]})
        skin(leaf,'M263 166Q264 161 271 163L277 157L273 166Q270 173 263 166Z',[265,161,271,169,'#e6d5ec','#906ba6',back])
        line(leaf,'M270 165L275 160','#a17190',.56)
    },
    vxjasmine(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('手指拎起茉莉花串，花环在光里侧转，翠珠把重心往下牵，细细的红流苏晚一步扫过石台。','提花串','侧转迎光','流苏回荡',[.21,.49,.73])
        const wall=[219,108,263,123,'#f2daae','#edd4a9','#e3c8a1','#d4bb98']
        const stem='#9c3018',white='#fff8d4'
        // Match the warm wall at the left and the dappled shade at the right.
        patch('M238 62L245 62L246 71Q277 81 263 120Q251 145 238 146Q200 141 209 101Q210 80 236 74Z',wall)
        patch('M229 142L242 141L240 167L232 194L214 190L229 158Z',[221,163,243,171,'#efd3a9','#e1c7a3','#e5cba9'])
        const handle=part('grip',239.8,61,{r:[0,8,-10,5,-1,0],sy:[1,.94,1.03,.99,1]})
        const ring=part('thread',240,77,{r:[0,-2,3,-2,0],sx:[1,.86,.61,.93,1],axis:4,delay:.05},handle)
        line(handle,'M239 61Q242 68 240 77M242 61L240 75',stem,.85)
        paint(handle,oval(240,77,2.32,1.96),stem)
        line(ring,'M240 76C206 85 209 140 234 142C262 144 276 86 240 76',stem,.73)
        // The two sides have different textures and opposite turns.
        const jasmine=[216,101,256,124,'#fbf6dc','#fffae0','#d5cb91','#faeeb9']
        const left='M241 75Q212 76 211 111Q207 140 235 144L239 135Q223 131 223 110Q222 95 242 83Z'
        const right='M240 76Q273 79 261 123Q253 143 235 144L232 135Q247 132 250 116Q257 90 238 83Z'
        skin(ring,left,jasmine)
        skin(ring,right,jasmine)
        for(let i=0;i<15;i++){
            const [x,y]=point(237,109,19.5,31,i*tau/15,.105)
            const phi=i*2.4
            detail(ring,oval(x,y,6,5.8),[x-3,y-4,x+3,y+4,white,'#fcf5cc','#afa057'],'#bba266',.29)
            let ears=''
            for(let j=0;j<5;j++) ears+=oval(...point(x,y,3,2.9,phi+j*tau/5),2.55,2.5)
            detail(ring,ears,[x-5,y-5,x+1,y+5,'#fffde6','#f6e6a2','#ccb66c'],'#c9b475',.27)
            detail(ring,oval(x,y,1.24),'#cda641')
        }
        const bead=part('jade',236,140,{r:[0,9,-12,9,-5,0],delay:.09},ring)
        line(bead,'M236 140L236 158',stem,.92)
        skin(bead,oval(236,152,4.6,4.45),[231,150,240,155,'#76952f','#c9d67f','#73873f'],'#e3c461',.61)
        paint(bead,oval(234,151,1.02,1.4),'#bcfff7cf')
        const silk=part('silk',236,158,{r:[0,18,-23,16,-9,0],delay:.16,sy:[1,1.18,.94,1.05,1]},bead)
        skin(silk,'M235 157L238 159Q238 180 225 189L218 184Q234 175 235 157Z',[225,175,237,179,'#b8360a','#ee7539','#bd190a'],'#b83311',.34)
        for(let i=0;i<5;i++){
            line(silk,'M236 159Q'+[237+i,172+i,218+i*3,184+i%3*3],i%2?'#e65625':'#ae2c15',.48)
        }
        paint(silk,oval(236,159,1.84),'#b23f18')
        const glaze=part('caustic',236,152,{a:[0,.89,.17,.8,0]},bead)
        shine(api,glaze,235,151,3.24,'#ffffd1','#feec8b')
    },
    vxsilktree(api) {
        const {describe,part,patch,skin,detail,line,paint,oval}=api
        describe('暮色里，合欢的成对羽叶沿着叶脉慢慢收拢。蓬松的粉丝向风倾斜，金色花药沿着同一阵风先后闪过。','羽叶轻收','绒丝倾斜','叶尖舒展',[.24,.52,.8])
        const night=[230,3,211,131,'#0a131f','#070e1c','#080e1b']
        const vein='#a79644',bark='#7a4a25'
        patch('M184 93L201 46L261 8L299 0L320 0L342 25L343 49L309 62L288 93L222 108L183 106Z',night,-171,0)
        patch('M162 139Q166 97 222 101L260 105L254 126L228 136L174 146Z',night,-154,0)
        patch('M176 229Q189 149 250 144L264 139L292 138L310 153L314 190Q278 220 237 232Z',night,-170,0)
        line(null,'M284 87Q302 109 313 137M268 117L241 114M314 154L289 160',bark,1.65)
        // Compress perpendicular to each pinna, not in screen coordinates.
        for(const [i,x,y,t,turn,wave] of [[0,254,115,-2,2,0],[1,299,156,-21,-3,.072]]){
            const branch=part('petiole'+i,x,y,{r:[0,turn,-turn,turn*.7,0],delay:wave})
            const leaf=part('fold'+i,x,y,{axis:t,sy:[1,.86,.34,.65,1],r:[0,2,0,-1,0],delay:.11+wave},branch)
            const d=i?'M300 153Q276 133 247 154Q202 163 192 211L201 202L193 219L223 200L219 227Q244 225 250 203L267 218L278 198L291 206L297 183L311 184Z':
                'M255 113Q232 102 202 104Q171 105 165 135L180 126L176 146L201 128L201 143L223 126L220 139L238 122L246 123Z'
            skin(leaf,d,night)
            const stem=i?'M304 155Q242 166 193 217':'M260 116Q216 106 168 131'
            detail(leaf,stem,null,vein,.65)
            let spines='',pinnae='',greens=''
            const sprigs=i?[[282,161,304,184],[278,161,285,199],[265,166,266,214],[253,172,225,226],[240,178,193,215],[265,163,205,182],[284,159,254,145]]:
                [[249,115,222,135],[231,113,202,139],[213,114,178,141],[207,114,167,130],[242,113,185,109]]
            for (const [u,v,p,q] of sprigs) {
                spines+='M'+[u,v]+'Q'+[(u+p)/2-1,(v+q)/2-3,p,q]
                const a=Math.atan2(q-v,p-u),c=Math.cos(a),s=Math.sin(a)
                for(let j=0;j<9;j++) for(const side of [-1,1]){
                    const z=(j+side*.084)/9,r=(i?6:4.8)*(1-.45*z)
                    const x0=u+(p-u)*z,y0=v+(q-v)*z-6*z*(1-z)
                    const u1=x0+c*4-s*r*side,v1=y0+s*4+c*r*side
                    const path='M'+[x0,y0]+'Q'+[x0+c*5,y0+s*5,u1,v1]+'Q'+[x0-s*r*side,y0+c*r*side,x0,y0]+'Z'
                    if(side===1)pinnae+=path
                    else greens+=path
                }
            }
            detail(leaf,spines,null,'#bd9e51',.41)
            detail(leaf,pinnae,[x,y,x-18,y+48,'#637d31','#a7a84e','#526421'])
            detail(leaf,greens,[x,y,x-35,y+21,'#464c1d','#626e29','#87943e'])
        }
        const crown=part('powder',285,86,{r:[0,-4,11,-3,0],sy:[1,.96,.913,.985,1],delay:.05})
        const blossom='M284 86Q265 94 216 104L191 84Q209 43 251 24Q284 1 310 3Q328 25 314 50L289 84Z'
        skin(crown,blossom,night)
        for(let i=0;i<5;i++){
            const g=part('filament'+i,285,86,{r:[0,-3,6,-2.5,0],delay:.05*i},crown)
            let threads='',dots=''
            for(let j=0;j<24;j++){
                const u=(i*24+j)/120,a=3+u*2
                const h=87+5*Math.cos(j*4.2)+2*Math.sin(i+j*3)
                const [u1,v1]=point(285,86,h,h*.93,a)
                const p=[u1,v1]
                threads+='M284 86C'+[268-u*8,82-u*22,u1+8+u*25,v1+23,...p]
                dots+=oval(u1,v1,.54)
            }
            const grad=[285,86,207+i*24,69-i*15,'#efce65','#ffe4bb','#f79eae','#cf577d']
            detail(g,threads,null,grad,.64)
            line(g,threads,'#4cf692a9',.24)
            const light=part('gold'+i,284,86,{a:[.46,.91,.31,1,.46],delay:i*.074},g)
            paint(light,dots,'#ffd77d')
        }
        line(crown,'M288 87Q278 81 260 87','#aaa243',1)
    },
    vxfengxian(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('果柄受力微弯，凤仙花的两片果壳从缝里弹开。三粒种子沿着不同弧线抛向草叶，花柄轻轻反弹。','果柄绷紧','荚壳弹开','种子飞落',[.19,.39,.61])
        const blue=[183,96,241,139,'#c9d8e1','#c4d5dd']
        const rim='#9a9e42'
        const green=[226,105,230,132,'#e5e8ae','#c9c76a','#c6bd4e','#808134']
        patch('M191 121Q207 93 233 100L251 109L250 120Q237 150 208 138L189 133Z',blue,-151,0)
        const spring=part('stem',249,115,{r:[[0,0],[.23,8],[.31,-5],[.38,4],[.57,-4],[.68,2],[1,0]],x:[0,-1,2,-1,0]})
        const split=[[0,0],[.2,-.09],[.258,-.14],[.33,1],[.41,.81],[.48,.89],[.68,.78],[.9,.15],[1,0]]
        const upper=part('lid',246,115,{r:split.map(([k,d])=>[k,d*24]),sx:split.map(([k,d])=>[k,1-d*.2])},spring)
        const lower=part('husk',246,115,{r:split.map(([k,d])=>[k,-d*28]),sx:split.map(([k,d])=>[k,1-d*.34])},spring)
        skin(upper,'M197 130Q204 108 221 104Q237 99 247 114Q232 111 211 124Z',green,rim,.49)
        line(upper,'M197 130C214 112 228 114 245 113','#eede88',.78)
        skin(lower,'M199 130Q221 118 244 113L249 116C242 145 212 141 199 130Z',[215,121,221,143,'#d4be68','#93983c','#98a049','#6c802b'],rim,.48)
        line(lower,'M203 130Q222 122 245 114','#e3da85',1.32)
        const curl=part('unroll',242,116,{a:split.map(([k,d])=>[k,Math.max(0,d)])},lower)
        line(curl,'M243 116Q225 127 209 130Q198 132 199 125C201 119 212 126 204 127','#e3db88',2.5)
        for(let i=0;i<3;i++) {
            const from=222+i*7, len=47+i*7, apex=14+i*6
            // Delay the release slightly for each individual seed.
            const seed=part('seed'+i,from,122-i*2,{
                x:[[0,0],[.19,-2],[.42,-len*.44],[.72,-len*.8],[1,-len]],
                y:[[0,0],[.2,0],[.43,-apex],[.62,0],[.8,42],[1,100]],
                a:[[0,0],[.18,0],[.25,1],[.79,1],[.94,0],[1,0]],
                r:[0,-32,-156,-243,-397],delay:.11+i*.052})
            const y=122-2*i
            paint(seed,oval(from,y,3.93-i*.34,2.68),[from-2,y-3,from+1,y+2,'#af6f3a','#804522','#311e1b'],'#6c3e19',.4)
            paint(seed,oval(from-1.6,y-1,1.2,.6),'#fae3b9')
        }
        paint(null,oval(248,115,2.35,3.28),'#999333')
        const snap=part('coral',304,70,{r:[0,-2,4,-2,1,0],sx:[1,1.02,1.09,.99,1],delay:.17})
        skin(snap,'M303 63C287 48 298 43 290 40L276 37Q252 44 251 71L238 84L249 95Q263 66 272 88Q285 91 303 63Z',[266,38,280,87,'#ffa98f','#f78570','#ea5245','#fa9180'])
        detail(snap,'M241 83Q265 69 275 92Q271 75 297 65L282 73Q270 55 290 39Q268 50 267 70L244 74Z','#da5247')
        line(snap,'M244 79Q257 63 271 68C276 49 289 52 291 41','#ffc69d',.74)
    },
    vxorchidfox(api) {
        const {describe,part,skin,patch,line,detail,paint,oval}=api
        describe('小狐狸侧卧兰叶上，肚子跟着呼吸起伏，耳尖偶尔跳一下。蓬松的尾梢先垂下，再蜷向脸颊。','吸气','耳尖一颤','蜷起尾梢',[.24,.51,.76])
        const teal=[235,127,270,193,'#10353f','#0c3037','#113541']
        const fur=[244,132,265,163,'#a6b9b2','#fcf4dd','#fbedd2','#98a7a0']
        const clear='#edf2d3'
        patch('M224 157Q229 136 259 128L293 126Q286 167 264 194Q254 200 259 207Q235 208 224 188Z',[247,141,247,208,'#10343b','#12383f','#143c44','#183f48','#234c52'])
        // The sleeping head and leaf remain weighted at their point of contact.
        paint(null,'M213 145Q247 157 287 131Q254 167 213 145Z',[230,146,260,150,'#233c2a','#305230','#425e2d'])
        line(null,'M223 151Q250 155 273 144Q293 119 310 143','#425d37',5.55)
        line(null,'M226 153Q250 159 280 137Q293 122 308 143','#a6aa51',.97)
        paint(null,'M216 135Q242 143 269 126L263 145L234 152Z','#324a2a')
        const chest=part('chest',262,140,{sx:[1,1.05,1,1.042,1],sy:[1,1.13,1,1.09,1]})
        skin(chest,'M233 137Q237 112 253 107Q278 100 290 132L281 143L256 153Z',fur)
        detail(chest,'M248 120Q270 106 283 128Q263 116 254 141Z','#e5dfc3')
        const fox=part('temple',237,138,{r:[0,2,-1,1.5,0],y:[0,-2.2,0,-1.5,0]})
        const ear=part('ear',236,119,{r:[[0,0],[.32,0],[.39,-15],[.46,11],[.49,0],[.55,-14],[.6,6],[.69,0],[1,0]]},fox)
        patch('M227 117L236 95L248 114Z',teal,-130,0)
        skin(ear,'M226 119Q229 105 237 100Q244 109 243 123Z',fur)
        detail(ear,'M231 116L236 104L240 119Z','#b5907e')
        skin(fox,'M232 117L241 110Q254 109 251 130Q243 148 212 134L202 121L220 123Z',[220,115,224,139,'#fff6d7','#ded8c1','#93a5a4'])
        detail(fox,'M207 123L221 125L216 129Z','#ab7567')
        detail(fox,'M228 132Q231 130 233 132M244 125Q246 123 248 126',null,'#534035',.82)
        detail(fox,oval(243,137,1.53,1.09),'#301e1f')
        detail(fox,oval(231,127,1.4)+oval(240,124,1.2),'#bc5b41')
        const tail=part('tail',281,126,{r:[0,9,-13,17,0],delay:.01})
        const fluff=part('sweep',253,163,{r:[0,11,-18,20,0],sx:[1,1.04,.96,1.03,1],delay:.06},tail)
        skin(fluff,'M235 158Q232 168 240 177L236 181L240 179Q235 196 255 206Q246 197 253 183C268 175 269 165 266 151Q244 146 235 158Z',[238,158,254,201,'#eee8c9','#d7ceb5','#879893','#687b7c'])
        detail(fluff,'M253 198Q237 186 245 163Q243 180 253 185L250 181Z','#a2c0af')
        for(let i=0;i<7;i++) line(fluff,'M'+[244+i*3.35,162-i*.8]+'C'+[238+i*5,178,231+i*3,189,238+i*3.4,193+i%3*4],'#8fdcdacb',.4)
        line(fluff,'M249 166Q238 181 251 193M248 186Q253 190 256 199','#a0fffbe2',.69)
        skin(tail,'M290 130Q275 117 259 129Q232 141 234 168Q237 160 238 159C240 181 274 177 280 158Q281 138 290 130Z',fur)
        detail(tail,'M275 136Q247 139 237 161Q244 154 256 153L250 158L266 153Q274 151 275 136Z','#ffefd1')
        line(tail,'M283 131C276 127 249 135 238 156M272 141Q265 153 257 159','#affff8e0',.73)
        const wing=part('lip',270,52,{r:[0,8,-7,4,0],sy:[1,.95,1.08,.98,1]})
        skin(wing,'M270 55Q254 48 241 55L254 47Q265 48 267 33L276 26Q266 40 270 55Z',[253,35,273,50,'#dca94a','#ffed97','#eec754'])
        const glow=part('firefly',285,85,{x:[0,-8,4,11,0],y:[0,7,-2,-11,0],a:[0,.8,.25,1,0]})
        shine(api,glow,287,85,2.66,'#fdffa1','#ebde3e')
    },
    vxplumfrost(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('枝梢把积雪轻轻弹下，绣线勾出的梅瓣顺势舒展，金丝花蕊跟着松开。一滴雪水从细枝尖上落下。','枝头抖雪','红梅舒瓣','融雪滴落',[.22,.47,.66])
        const paper=[224,87,214,197,'#bec6cf','#b9bec8','#b4bbc6']
        const wine='#8d1017',rose='#db1822',gold='#f7d994'
        const shoot=part('tip',246,101,{r:[0,3,-7,3,-1,0]})
        patch('M196 127L214 122L222 112L231 106L243 109L219 131L210 137L211 151L197 151Z',paper,-120,0)
        skin(shoot,'M199 130Q215 129 225 116L239 104L241 107Q219 128 208 133L201 132Z',[206,127,209,135,'#95816b','#493225','#301f18'])
        line(shoot,'M200 131Q217 130 226 120','#f3f6fd',1)
        for (const [i,x,y,r] of [[0,224,99,19.5],[1,283,54.5,21.5],[2,307,86,21],[3,272,129,18.3]]){
            const base=part('brocade'+i,x,y,{r:[0,5,-5,3,0],delay:i*.065})
            // Pairs of petals open around the embroidered centres.
            for (let j=0;j<5;j++){
                const a=tau*j/5+[-1.7,-1.84,-1.61,-1.7][i]
                const [u,v]=point(x,y,r*.56,r*.56,a)
                const limb=part('lobe'+i+j,x,y,{axis:a*180/Math.PI,sx:[1,1.04,1.26-i*.019,1.08,1],r:[0,-3,2.6,0],delay:j*.018},base)
                skin(limb,oval(u,v,r*.5,r*.5),[x,y,u,v,wine,'#b30911',rose],'#eca177',.39)
                let embroidery=''
                for(const skew of [-.8,-.45,0,.41,.91]) {
                    embroidery+='M'+[x,y]+'Q'+[u+1,v-2,...point(u,v,r*.46,r*.44,a+skew)]
                }
                detail(limb,embroidery,null,'#80f76758',.45)
            }
            const lens=part('heart'+i,x,y,{r:[0,-12,9,-3,0],sx:[1,.91,1.12,.98,1]},base)
            skin(lens,oval(x,y,r*.6),[x-9,y-4,x+12,y+9,'#c31011','#790804','#be0b0d'])
            let silk='',stitch=''
            for (let j=0;j<17;j++){
                const p=point(x,y,r*(.39+.15*(j%2)),r*.55,j*tau/17)
                silk+='M'+[x,y]+'L'+p
                stitch+=oval(...p,.72)
            }
            detail(lens,silk,null,gold,.55)
            detail(lens,stitch,'#ffe482')
        }
        const drop=part('thaw',205,141,{
            x:[[0,0],[.17,2],[.36,-4],[.76,-5.5],[1,-6]],
            y:[[0,0],[.2,-2],[.32,5],[.46,10],[.59,37],[.75,89],[1,108]],
            a:[[0,1],[.52,1],[.77,0],[1,0]],sy:[1,1.25,1.67,.87,1]})
        paint(drop,'M205 135Q212 146 205 146Q198 146 205 135Z',[204,137,206,146,'#8aa7adba','#b7746555','#f5ffffff'])
        paint(drop,oval(206.5,144,1.14,.85),'#fffcf8')
        for(let i=0;i<3;i++){
            const snow=part('flake'+i,218,93,{x:[0,-17-i*2,3,-17],y:[0,27+i*4,76,120],a:[0,.86,.42,0],r:[0,-136,71,0],delay:.12+i*.09})
            field(api,snow,39+i,17,r=>[210+r()*18,82+r()*22,.41+r()*.77],['#fef9ef','#fffafa','#dbf2fd'])
        }
    },
    vxlotusroot(api) {
        const {describe,part,patch,skin,paint,detail,line,oval}=api
        describe('红蜻蜓四翅前后错开，离开莲蓬悬停再落回。莲蓬被蹬得微微低头，一线雨滴接连叩开秋水。','展翅','悬停','点回莲蓬',[.15,.42,.8])
        const paper=[201,48,202,155,'#e0d6cd','#dcd0c4','#d6c9bf']
        const dark='#463023',ochre='#967154',ash='#86705e'
        patch('M177 96L189 55L217 44L245 49L243 80L250 96L231 144L199 146L199 198L187 203L188 147L174 132Z',paper,-139,0)
        const head=part('seedhead',244,87,{r:[[0,0],[.21,-4.5],[.32,3],[.52,-1],[.69,0],[.79,-3],[.9,.74],[1,0]]})
        line(null,'M239 94L253 77',dark,1.6)
        const cone='M242 83Q253 109 219 137L192 146Q175 145 181 121Q188 92 218 83Q229 80 242 83Z'
        skin(head,cone,[203,96,228,121,'#50352b','#a58a64','#312720','#76634f'],dark,.69)
        detail(head,'M181 121Q190 99 212 88Q233 78 232 92Q227 118 199 142Q175 149 181 121Z',[187,116,219,118,'#b6926c','#927050','#664b39'],dark,.54)
        for(const [x,y] of [[209,95],[218,93],[195,110],[204,105],[215,107],[188,119],[198,121],[210,117],[187,132],[196,134],[202,127]]){
            const socket=arc(x,y,2.8,5,0,tau,.48)+'Z'
            detail(head,socket,'#2b221f',ochre,.52)
            detail(head,arc(x,y,2.77,5,.2,2.85,.48),null,'#dcbb8d',.74)
        }
        for(let i=0;i<6;i++){
            detail(head,'M'+[209+i*5,131-i*5]+'Q'+[235,118-i*4,241-i*2,88],null,'#66785b43',.44)
        }
        line(head,'M192 139L194 153M241 84Q249 94 248 103M240 85L237 104',ash,.55)
        const insect=part('dragonfly',214,76,{
            x:[[0,0],[.17,1],[.34,12],[.59,30],[.73,13],[.81,0],[1,0]],
            y:[[0,0],[.15,0],[.28,-21],[.39,-30],[.47,-26],[.58,-34],[.73,-20],[.8,0],[1,0]],
            r:[0,-11,4,-4,3,0]})
        for(const [i,angle,length] of [[0,-68,27],[1,197,22],[2,-44,30],[3,167,17]]){
            const wing=part('wing'+i,214,75,{
                r:t=>(Math.sin(t*Math.PI*18+i*.62)*26+(i%2?-22:20))*Math.min(1,t*8,(1-t)*6),
                axis:angle,sy:t=>1-.74*Math.sin(9*Math.PI*t)**2},insect)
            const u=point(214,75,length,length,angle*Math.PI/180)
            const l=point(214,75,length*.87,length*.87,(angle-12)*Math.PI/180)
            const v=point(214,75,length*.88,length*.88,(angle+14)*Math.PI/180)
            const membrane='M214 75C'+[...l,...l,...u]+'Q'+[...v,214,75]+'Z'
            paint(wing,membrane,'#90efe6ce','#715742',.49)
            line(wing,'M214 75L'+u,'#968265',.37)
            const vein=point(214,75,length*.88,length*.88,angle*Math.PI/180)
            line(wing,'M'+vein+'L'+u,dark,.76)
        }
        const flick=part('abdomen',214,74,{r:[0,-12,8,-13,6,0]},insect)
        skin(flick,'M211 75L214 72L242 79L217 76Z',[214,73,240,79,'#5c1e19','#be3819','#8e240a'])
        line(flick,'M214 74L238 78','#a03719',.95)
        paint(insect,oval(213,75,4,2.5),'#732416')
        paint(insect,oval(209,77,2.25,2.1),dark)
        paint(insect,oval(208.5,76,.59),'#fef2dc')
        line(insect,'M213 76L216 79L212 83M216 77L220 79L218 83M213 76L210 80L208 80',dark,.57)
        for(let i=0;i<3;i++){
            const time=i*.187
            const bead=part('rain'+i,194,152,{delay:time,
                x:[0,-2,1,0],y:[[0,0],[.09,5],[.26,62],[1,62]],
                sy:[1,1.3,.75,1],a:[[0,i?0:.96],[.065,1],[.23,1],[.265,0],[1,0]]})
            paint(bead,'M194 149Q198 156 194 157Q190 156 194 149Z',[195,150,194,157,'#2596867a','#a17c6850','#fff8e1'],'#9a735740',.37)
            paint(bead,oval(194.8,155,.65),'#fff8de')
            ripple(api,'rainCircle'+i,194,213,36+i*7,5+i,.247+.74*time,'#b4685549')
        }
    },
    vxteahill(api) {
        const {describe,part,skin,patch,paint,detail,line,oval}=api
        describe('两指轻拈茶尖，嫩枝先顺着手劲弯下去。手腕一提，芽尖离枝，舒展开的两片老叶弹回原位。','拈住一芽','提腕采下','茶枝回弹',[.2,.47,.69])
        const mist=[203,53,229,142,'#dce7cf','#dce8cb','#dce6ca']
        const skinTone=[267,46,300,84,'#ffe4bb','#d69660','#ab6136','#edb889','#ad6b3e']
        const leaf=[237,93,247,126,'#ebf371','#97b529','#4e7511','#7c9b29']
        patch('M231 49L264 32Q282 12 311 27L329 30L346 73Q330 86 303 92L275 105L261 116L254 118L249 134L237 134L231 112Z',mist,-160,0)
        // Pinch is a pivot on the dark blue cuff, not a floating sprite.
        const wrist=part('pick',335,57,{
            r:[[0,0],[.2,-2.2],[.29,.7],[.48,14],[.64,12],[.82,4],[1,0]],
            x:[0,1,5,6,1,0]})
        const hand='M320 31Q342 42 345 70Q325 84 303 88Q291 89 281 97C270 103 258 114 251 114Q245 113 246 103Q244 108 236 106Q234 76 239 55C243 49 255 44 270 33C282 22 285 22 299 27Q309 30 320 31Z'
        // The gap between the curled fingers and the thumb catches the light.
        // Their folds stay attached to the wrist in the launcher version.
        skin(wrist,hand,skinTone,'#955f45',.42)
        detail(wrist,'M236 91Q240 58 252 50Q263 43 273 45Q289 41 289 53C288 65 283 76 277 75Q273 82 269 83Q267 89 263 90Q262 99 254 101L246 103Q241 109 236 105Z',[254,51,272,90,'#bb8054','#784126','#a65f36','#874227'])
        detail(wrist,'M271 65Q278 57 284 56L285 70Q279 73 276 70Q273 75 270 76Q264 72 271 65Z',[273,63,282,72,'#6a3924','#b16a42'])
        detail(wrist,'M270 76Q273 75 276 70Q279 73 285 70Q278 78 270 81Z','#dce6ca')
        detail(wrist,'M271 65Q268 72 270 81M261 69Q257 72 262 75Q264 77 262 84M276 70L273 66M285 70Q282 62 285 51',null,'#88411f',.51)
        detail(wrist,'M281 34C273 36 249 49 246 63Q239 76 240 89Q233 103 238 106Q244 110 248 95Q251 90 251 81Q257 74 259 68C273 62 274 58 275 51Q276 44 281 40Q284 37 281 34Z',[240,57,259,81,'#ffdda5','#f1a36b','#c97850','#a85535'])
        detail(wrist,'M238 102Q238 89 241 84M243 81Q247 79 250 84M248 62Q254 60 258 65M250 60Q256 58 259 62',null,'#a7633a',.45)
        detail(wrist,'M341 62Q322 84 301 87C287 89 279 96 271 101Q256 112 252 113C245 114 244 104 248 99C254 91 265 86 271 80Q284 73 289 64Q297 52 302 43Q321 39 341 62Z',[289,57,304,92,'#00efbd8c','#81efbd8c','#f7c68e','#d68c5b','#b4673f'])
        detail(wrist,'M263 92Q272 84 283 79Q290 73 292 67Q291 79 278 85Q268 89 263 92Z','#68ffe1b6')
        detail(wrist,'M248 109Q245 102 255 98Q258 97 260 99L262 103Q263 105 258 108Q251 114 248 109Z','#ecb492','#ab6841',.5)
        detail(wrist,'M248 105Q251 101 256 100M239 99Q239 93 242 89',null,'#fae1bf',.74)
        line(wrist,'M274 83Q281 86 280 95M278 82Q283 85 283 92','#bb7344',.43)
        // The blue cuff wraps over the wrist at the edge of the card.
        skin(null,'M318 31Q330 25 360 6L360 100Q342 106 334 101Q329 96 324 82Q336 75 345 70Q340 40 318 31Z',[333,32,348,76,'#294158','#142843','#314961'])
        for(const [x,y] of [[339,33],[351,48],[335,92],[357,15],[352,73]]){
            let petals=''
            for(let j=0;j<5;j++)petals+=oval(...point(x,y,2.75,2.75,j*tau/5),1.7,2.0)
            detail(null,petals,'#d4cead')
            detail(null,oval(x,y,.9),'#e9b077')
        }
        const pluck=part('bud',245,101,{r:[0,2,-7,13,-3,0],delay:.06},wrist)
        skin(pluck,'M243 133Q233 117 246 93Q252 111 243 133Z',leaf,'#4e721b',.53)
        line(pluck,'M243 133Q240 117 246 94','#d6f544',.91)
        const recoil=part('snap',249,159,{r:[[0,0],[.18,5],[.3,-3],[.36,7],[.49,-4],[.63,2.5],[.8,-1],[1,0]]})
        line(recoil,'M250 167Q248 147 243 130','#617621',3.15)
        line(recoil,'M249 162L242 129','#a8a940',.65)
        patch('M251 145C267 111 287 106 314 108L315 114Q301 119 281 132Q264 142 253 158Z',mist,-162,0)
        const blade=part('rightLeaf',251,157,{r:[0,-1,-8,8,-5,0],delay:.16},recoil)
        skin(blade,'M251 157Q256 134 284 117Q293 111 312 112Q302 113 289 125C278 134 265 138 251 157Z',[264,120,278,136,'#cede3f','#517b22','#88ac20','#355718'],'#558325',.47)
        line(blade,'M252 155Q268 125 305 113','#b2c654',.76)
        detail(blade,'M267 134L274 123M274 129L284 128M280 123L282 119M284 121L297 117',null,'#5a8124',.51)
        const light=part('dew',243,109,{a:[0,.2,1,.15,0]},pluck)
        shine(api,light,243,109,2.55,'#ffffc1','#eaff62')
    },
}

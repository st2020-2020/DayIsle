// Original stills are in the matching atlas folder. Local joint pivots and
// hand-drawn surfaces use the shared 360 by 240 picture coordinates.
const n = x => Math.round(x*100)/100
const pt = (x,y) => n(x)+','+n(y)
const pi = Math.PI
const arc = (x,y,r,a)=>pt(x+Math.cos(a)*r,y+Math.sin(a)*r)
const fleck = (x,y,rx,ry=rx) =>
    'M'+pt(x-rx,y)+' Q'+pt(x,y-1.95*ry)+' '+pt(x+rx,y)+' Q'+pt(x,y+1.95*ry)+' '+pt(x-rx,y)+'Z'

export default {
    vhsilkdragon(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('龙珠先探，彩龙循着珠子抬头张口，再朝灯火点下巴，腮边的红缨和长须还在摆动。','龙珠探路','抬头追珠','龙须回摆',[.159,.362,.678])
        const gold='#F7B538',sun='#FFE697',red='#C61C0B',dark='#711108',indigo='#002054'
        const sky=[295,18,292,117,'#001942','#011E4C','#012153','#0D2954']
        patch('M215,65 L280,5 L349,13 L360,37 L360,109 L305,115 L277,110 L255,123 L200,91Z',sky,-196,0)
        patch('M168,168 L176,96 L193,83 L221,82 L213,137 L199,159 L178,164 L174,166Z',
            [212,107,206,166,'#032052','#092650','#153558'])
        patch('M198,131 Q193,147 178,149 Q165,160 171,167 Q176,178 194,178 Q201,194 222,195 L231,198 Q230,184 217,185 L208,183 L217,184 C211,172 195,174 188,169 C160,167 202,142 202,136Z',
            [182,153,226,188,'#0E2D56','#1C3559','#233C5B','#4A4750'])
        patch('M198,153 L235,118 L249,93 L282,105 L269,168 L246,187 L214,173Z',
            [238,127,254,190,'#0F2A53','#323447','#48434B','#8C603A'])
        patch('M181,227 L196,129 L200,130 L183,227Z','#243956',-19,0)
        const times=[0,.09,.164,.26,.362,.492,.645,.764,.872,1]
        const key=a=>a.map((v,i)=>[times[i],v])
        const pearl=part('pearl',182,223,{r:key([0,4,5,1,-1,4,6,2,4,0]),
            sy:key([1,1.13,1.06,1.13,1.22,1.09,.96,1.04,1,1])})
        const string=part('ribbon',197,136,{r:[0,14,-7,11,-4,-8,0],sy:[1,1.06,.87,.93,1]},pearl)
        const fabric='M198,134 C194,150 172,148 176,166 C182,179 194,170 208,182 Q229,195 230,195 Q208,192 200,178 C166,175 165,158 188,147Z'
        paint(string,fabric,[190,140,210,186,'#BE150D','#F14921','#98100A','#EB330D'],red,.28)
        line(string,'M181,152 Q165,156 172,166 M178,165 Q193,178 212,177',gold,.57)
        line(pearl,'M182,225 L197,125','#773312',3.41)
        line(pearl,'M181.5,225 L196,125','#F69A36',1.34)
        const fire=part('flame',197,119,{r:[0,-14,19,-17,9,-13,0],sx:[1,1.12,.86,1.09,1],sy:[1,.89,1.13,.91,1]},pearl)
        const blaze='M183,125 C169,110 190,109 187,96 Q183,107 191,102 Q190,93 212,87 C205,95 196,96 202,101 L216,96 L211,109 L219,106 Q216,128 197,128Z'
        skin(fire,blaze,[198,90,198,125,'#E42B06','#FF8D18','#FFDA41','#FE6618'],gold,.57)
        detail(fire,'M183,119 Q179,114 186,109 Q187,112 192,99 Q191,110 202,101 Q196,114 211,107 L211,119Z',sun)
        skin(pearl,oval(198,118,14.84),[191,103,199,132,'#FF6D22','#E8210A','#A90E05','#FB5011'],gold,.59)
        detail(pearl,'M185,121 Q189,126 194,122 C191,115 202,114 198,120 Q202,121 202,117 Q207,110 212,120 M186,113 Q191,109 203,107',
            null,gold,2.2)
        const motion=key([0,1,-3,-8,-3,-4,3,-2,4,0])
        const head=part('dragon',285,107,{x:key([0,-4,-6,-14,-9,-3,-7,-4,-9,0]),
            y:key([0,-3,5,-5,-9,-2,9,2,-6,0]),r:motion})
        const collar='M272,91 Q305,84 333,103 L331,130 Q315,121 306,130 Q289,118 279,121Z'
        paint('root',collar,[295,101,300,128,'#A00305','#EE5712','#A11606','#76050B'],gold,.76)
        paint('root','M282,102 L296,98 L310,111 L328,108 L324,119 L301,115 L291,118 L277,111Z','#A9370A')
        line('root','M297,119 Q307,115 318,122 L325,118',gold,.72)
        for(let i=0;i<3;i++) {
            const x=294+i*12
            const motif='M'+pt(x-7,106)+' Q'+pt(x-2,122)+' '+pt(x+8,108)+' Q'+pt(x,111)+' '+pt(x-7,106)
            paint('root',motif,'#C94A13',gold,.78)
        }
        const horns=[
            ['M280,46 C307,46 309,24 300,31 Q300,37 297,33 C295,24 315,22 311,38 Q305,49 290,51Z',291,45],
            ['M299,56 C314,32 328,53 335,32 C338,20 323,22 330,27 Q317,25 328,18 C350,11 350,47 324,54Z',310,53]
        ]
        for(const [path,x,y] of horns){
            skin(head,path,[x,y-23,x+13,y,'#FFBF23','#FEE28A','#E2850D','#A94708'],gold,.49)
        }
        const mane=part('mane',315,94,{r:[0,8,-9,7,-7,1,0],sx:[1,.87,1.03,.9,1]},head)
        const flair='M308,71 C329,53 341,65 353,42 Q353,63 333,72 Q350,65 358,54 Q355,76 339,80 Q356,77 360,96 Q349,86 337,95 Q347,91 352,97 Q341,108 318,113 L302,101Z'
        skin(mane,flair,[334,56,348,109,'#DC220A','#F7AA24','#BE2809','#FFC858'],gold,.46)
        detail(mane,'M322,91 Q328,72 349,68 M319,102 Q339,109 347,97 M334,87 Q348,79 355,91',null,sun,1.87)
        const snout='M220,75 Q226,66 232,67 Q244,50 254,64 Q273,26 303,48 Q325,40 319,60 Q341,97 314,108 L295,107 L280,103 L252,102 Q220,101 220,75Z'
        skin(head,snout,[247,45,269,106,'#F31B0A','#FD4E18','#CD1E0A','#8C1303','#EF3609'],gold,.88)
        detail(head,'M226,79 Q240,73 253,78 Q280,89 290,83 Q304,90 293,101 L253,103 L229,94Z','#500911',gold,1.41)
        const teeth='M230,93 Q228,84 236,84 Q232,90 235,96Z M238,87 L240,82 L248,81 L247,86Z M254,84 Q254,92 258,92 L260,85Z M283,88 Q284,94 288,97 L291,88Z'
        detail(head,teeth,'#FFF0C5','#E0A450',.51)
        for(const [x,y,r] of [[258,62,5.2],[284,67,10.42]]){
            detail(head,oval(x,y,r),[x-r,y,x+r,y,'#DD9343','#FFFAE9','#D59B6D'],gold,1.22)
            detail(head,oval(x-r*.39,y+.1,r*.54),'#1B0B0D','#AA4B12',.83)
            detail(head,oval(x-r*.48,y-r*.23,r*.16),'#FFF5C5')
        }
        detail(head,'M263,60 Q262,49 254,54 Q253,55 256,58 M274,62 C282,41 293,63 307,55 Q299,67 284,58Z','#22666B',gold,1.17)
        detail(head,oval(277,47,6.12),'#DC200B',gold,.68)
        detail(head,'M224,81 C223,73 240,74 237,66 Q243,73 251,69 Q249,64 260,65 Q268,71 276,79 Q247,70 224,81Z','#ED3D09',gold,1.16)
        const flower=(x,y)=>{
            for(let j=0;j<2;j++){
                let ring=''
                const r=j===0?12:6
                for(let i=0;i<8;i++){
                    const a=i*pi/4+j*.44
                    ring+='M'+pt(x,y)+' C'+arc(x,y,1.4*r,a-.58)+' '+arc(x,y,1.4*r,a+.57)+' '+pt(x,y)+'Z'
                }
                detail(head,ring,j?'#FFD585':'#F49723',sun,.48)
            }
        }
        flower(309,89)
        const jaw=part('jaw',287,98,{r:key([0,0,18,11,-4,8,17,-5,5,0])},head)
        paint(head,'M236,92 Q263,87 289,91 L287,104 Q257,106 247,118 L251,106Z','#620B08')
        const lower='M287,95 Q280,92 266,98 L249,99 Q242,101 236,118 Q235,129 252,128 Q268,124 279,107 L291,100Z'
        skin(jaw,lower,[253,101,262,125,'#5A0C12','#B81208','#F02B11','#E89510'],gold,.73)
        detail(jaw,'M239,118 Q247,123 263,116 Q270,106 286,98',null,'#FFE4AC',3.26)
        detail(jaw,'M243,117 Q237,116 240,109 L245,118Z M257,116 Q255,109 258,106 Q260,112 263,114Z','#FFEBC3')
        detail(jaw,'M237,121 Q249,126 264,118 L280,104',null,sun,1.57)
        const sections=[
            ['M236,121 Q246,141 216,143 Q208,145 207,155 Q213,147 226,144 L247,130 L248,122Z',241,123],
            ['M245,121 Q241,149 223,151 C209,159 206,171 202,166 Q207,174 223,160 Q251,147 256,119Z',251,122],
            ['M252,119 C251,132 242,148 235,158 Q221,164 240,183 Q233,170 244,162 C265,141 263,135 266,115Z',260,118],
            ['M262,116 Q260,139 250,154 C240,180 250,173 254,177 Q247,165 261,154 Q270,150 274,108Z',269,114]
        ]
        sections.forEach(([path,x,y],i)=>{
            const hair=part('beard'+i,x,y,{r:[0,-3,-17,12,-8,3,-7,0],sy:[1,.79,1.05,.93,1],delay:.024*i},jaw)
            skin(hair,path,[x,y,x-14,y+43,'#BF5F09','#FAD236','#FB8A0C','#FFC534'],gold,.35)
            detail(hair,'M'+pt(x,y+1)+' Q'+pt(x-4,y+25)+' '+pt(x-22,y+41),null,sun,.77)
        })
    },

    vhtigerboot(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('一双虎头鞋轮流蹦起来，小老虎的耳朵一扇，红带在草垫上打个弯，金铃晃两下。','右脚探路','左脚跟上','铃铛轻响',[.191,.394,.688])
        const red='#B51A0B',sun='#FFCE62',scarlet='#E73612',rose='#F89F86',cream='#FFE8BA',cocoa='#521909'
        patch('M161,157 L171,109 L193,95 L229,93 L246,106 L261,75 L315,45 L339,61 L350,111 L320,150 L251,146 L225,149 L202,146Z',
            [225,71,273,148,'#FEC38C','#FFC793','#FFD0A1'])
        patch('M174,153 Q208,141 263,146 Q278,155 262,168 Q203,170 175,164Z',
            [191,147,192,171,'#FED598','#F6BA7C','#E6A770'],9,49)
        patch('M180,162 L264,161 Q276,170 265,181 Q221,186 178,179Z',
            [201,163,201,180,'#FFD196','#FFD4A2','#F6BE87'],7,32)
        patch('M181,177 L268,177 Q275,199 182,192Z',
            [207,176,211,193,'#F6BF82','#F3C089','#FFCE8B'],5,18)
        patch('M163,168 Q166,154 193,150 L196,173 L163,177Z',
            [176,157,178,173,'#FFD096','#F8BC7C'],52,40)
        patch('M163,171 L196,170 L200,190 L177,195 Q157,176 163,171Z',
            [178,172,192,193,'#FFCB88','#FBC789','#EAA465'],46,21)
        patch('M315,145 L342,140 L342,155 L319,154Z','#FDCC8C')
        const t=[0,.098,.194,.295,.415,.507,.617,.737,.853,.934,1]
        const gait=[0,.32,1,.46,0,.17,.82,.54,.07,.03,0]
        const stride=[0,-.4,-.6,-.03,.91,.48,-.36,-.32,.32,-.22,0]
        const by=(v,n,c=0)=>v.map((a,i)=>[t[i],c+a*n])
        paint('root',oval(269,162,17,6.36),'#25752F11')
        let braid=''
        for(let k=0;k<9;k++){
            const y=155+3.31*k
            braid+='M'+pt(195-k*3.5,y)+' Q'+pt(201,161+k*4)+' '+pt(257,148+4.3*k)
        }
        detail('root',braid,null,'#A6FFD2A2',1.2)
        let plait=''
        for(let i=0;i<83;i++){
            const x=173+(i*41%89),y=156+(i*7%32)
            plait+='M'+pt(x-2,y-1.6)+' Q'+pt(x,y-2.66)+' '+pt(x+2.75,y)+' L'+pt(x+5,y-2.55)
        }
        detail('root',plait,null,'#8CD88B50',.67)
        const steps=[]
        for(let i=0;i<2;i++){
            const values=i?stride:gait
            const x=i?291:224,y=i?140:183
            const cx=i?287:236,cy=i?116:157
            const foot=part('step'+i,x,y,{r:by(values,i?-7:6),x:by(values,i?1:-4),
                y:by(values,i?15:-24),sy:by(values,i?-.073:.07,1)})
            const cast=part('shade'+i,x,i?161:181,{a:by(values,i?.27:-.38,i?.37:.56),sx:by(values,-.35,1)})
            paint(cast,oval(x,i?161:181,32,6.8),'#7D642610')
            steps.push(foot)
            const base=i?
                'M261,118 Q259,93 280,77 Q305,46 324,59 C363,86 326,153 289,145 Q261,143 261,118Z':
                'M177,150 C176,121 194,88 222,102 Q246,112 261,153 C274,194 194,194 177,161Z'
            skin(foot,base,[cx-18,cy-45,cx+5,cy+23,'#EF351A','#AC1008','#7A0909','#D4230F','#791B0C'],red,.57)
            const inlet=i?'M278,84 Q307,46 320,64 Q326,78 278,84Z':'M190,115 C193,88 232,102 236,118 Q219,127 190,115Z'
            detail(foot,inlet,[cx-14,cy-51,cx,cy-28,'#7E2514','#D8874D'],cream,2.75)
            detail(foot,'M'+pt(cx-27,cy+5)+' Q'+pt(cx-16,cy-28)+' '+pt(cx+5,cy-25)+' Q'+pt(cx+31,cy-21)+' '+pt(cx+29,cy+10)+' Q'+pt(cx+4,cy+40)+' '+pt(cx-27,cy+16)+'Z',
                [cx,cy-23,cx,cy+20,'#E8461B','#D61A0F','#BA0D07','#890904'])
            for(let side=0;side<2;side++){
                const d=side?1:-1
                const ex=cx+d*13,ey=cy-3-(i?0:d*3.9)
                const ear=part('tiger'+i+side,cx+15*d,ey-12,{r:by(values,side?18:-15),sy:[1,.86,1,.88,1]},foot)
                const contour=[
                    ['M193,125 Q206,121 213,129 L197,151 Q189,135 193,125Z','M234,121 Q256,95 256,138Z'],
                    ['M263,102 Q255,65 282,84 L268,97Z','M304,87 Q332,65 321,105Z']
                ][i][side]
                skin(ear,contour,[ex-4,ey-35,ex,ey-12,'#F44028','#900D0A','#4D0505','#AB150A'],red,.66)
                detail(foot,oval(ex,ey,7.11,6.34),cream,sun,.82)
                detail(foot,oval(ex-d,ey,4.56),'#40150B')
                detail(foot,oval(ex+1,ey-2,1.31),cream)
                detail(foot,oval(cx+5.5*d,cy+5,6.37,4.22),cream)
                detail(foot,'M'+pt(cx+d*12,cy+4)+' Q'+pt(cx+d*17,cy+6)+' '+pt(cx+d*14,cy+16)+' Q'+pt(cx+d*10,cy+13)+' '+pt(cx+d*12,cy+4),cream)
                detail(foot,'M'+pt(cx+d*12,cy+1)+' Q'+pt(cx+d*18,cy-1)+' '+pt(cx+d*24,cy+2)+' M'+pt(cx+d*12,cy+5)+' Q'+pt(cx+d*19,cy+3)+' '+pt(cx+d*22,cy+9),null,cream,.91)
            }
            detail(foot,oval(cx,cy,4.73,3.19),cocoa)
            let bloom='',wool=''
            for(let k=0;k<8;k++){
                bloom+=oval(cx+4*Math.cos(k*pi/4),cy-23+4*Math.sin(k*pi/4),2.36)
                wool+='M'+pt(cx,cy+10)+' L'+pt(cx-6+k*1.71,cy+23-Math.abs(3.5-k))
            }
            detail(foot,bloom,rose,cream,.42)
            detail(foot,oval(cx,cy-23,2.73),sun)
            detail(foot,wool,null,'#FBA30B',1.9)
        }
        const drawstring=part('lace',325,67,{r:by(stride,4),sy:by(stride,-.12,1)},steps[1])
        line(drawstring,'M325,67 C368,130 291,123 338,154',red,2.77)
        line(drawstring,'M325,67 C368,130 291,123 338,154',scarlet,1.2)
        const tie=part('knot',178,177,{r:by(gait,.8),sy:by(gait,.38,1)})
        line(tie,'M192,111 Q159,142 179,177 Q161,162 164,178 Q166,184 177,178',red,2.22)
        line('root','M339,153 Q348,167 335,178',red,2.69)
        const bell=part('bell',178,179,{r:[0,23,-15,12,-17,7,0],x:[0,2,-3,3,-3,0]})
        skin(bell,oval(183,186,7.92),[180,178,186,193,'#FFAC06','#FFF3B4','#F2A20A','#9F4407'],cocoa,.53)
        detail(bell,'M175,188 Q181,182 189,183',null,cream,.73)
        detail(bell,oval(184,188,1.7),cocoa)
    },

    vhsatchel(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('小书包迈开两条腿一路飞奔，铅笔和文具袋在半空打个转，红领巾在风里舒展。','前脚一蹬','跨过小路','书页扬起',[.137,.386,.718])
        const sky='#9DD8FB',cream='#FFE9BD',brass='#EBAC39',brown='#90571F',leaf='#526615',red='#D02F18'
        patch('M166,200 L166,166 L187,144 L187,107 L201,23 L311,17 L357,31 L358,124 L303,155 L272,175 L218,207Z',sky)
        patch('M254,167 L281,157 Q300,154 302,192 Q301,203 288,200 L275,181 L263,177Z',[290,171,294,197,sky,'#A6CDD6','#C3CCAC','#EFE4C2'])
        patch('M167,195 L222,180 L224,215 Q204,221 191,209Z',[201,199,205,218,sky,'#A4CFDB','#FECE89'])
        const t=[0,.121,.241,.372,.478,.61,.728,.842,.937,1]
        const sync=a=>a.map((v,i)=>[t[i],v])
        const stride=[0,-.1,1,.69,.01,-.14,.89,.57,.22,0]
        const by=(k,b=0)=>sync(stride.map(v=>v*k+b))
        const run=part('bag',245,133,{y:sync([0,3,-9,-12,1,4,-7,-11,-3,0]),
            r:sync([0,1,-7,5,-4,1,-7,4,-3,0]),x:[0,2,-7,1,-3,0]})
        const sole=(g,back)=>{
            const x=back?287:200,y=back?189:193
            const shoe=back?'M276,166 Q291,157 297,181 Q305,197 293,199 Q285,198 283,181 L273,177Z':
                'M169,182 Q166,169 180,163 Q193,159 205,175 L218,191 Q224,218 207,216 Q165,201 169,182Z'
            skin(g,shoe,[x-9,y-19,x+7,y+17,'#FCFBEA','#FCD997','#D9A761'],brown,.75)
            if(!back){
                detail(g,'M169,185 Q172,167 188,175 L213,203 Q218,216 205,215 Q174,201 169,185Z',
                    [171,176,207,213,'#936334','#BF8957','#8C5B36'],cream,.82)
                for(let j=0;j<5;j++){
                    detail(g,'M'+pt(173+j*6,181+j*6)+' L'+pt(182+j*6,180+j*6)+' L'+pt(181+j*6,188+j*6),null,'#70431A',1.62)
                }
                detail(g,'M187,165 Q205,178 218,198',null,'#258B5A',1.63)
            }else detail(g,'M282,167 Q294,176 296,195',null,'#25784E',1.74)
        }
        const behind=part('rightLeg',259,157,{r:by(57),sy:by(.15,1)},run)
        skin(behind,'M259,166 Q266,175 280,180 L285,169 L274,160Z','#E8AC5E',brown,.51)
        sole(behind,true)
        const leg=part('leftLeg',222,152,{r:by(-48),x:by(4),sy:by(.18,1)},run)
        skin(leg,'M206,183 L211,158 Q218,151 231,160 L217,191Z',[213,174,222,183,'#FEE5AE','#DEAA65','#FFEBBF'],brown,.51)
        detail(leg,'M206,183 L213,165 L224,170 L218,191Z',cream)
        detail(leg,'M212,164 L224,170 M211,167 L223,173',null,'#EDBB7E',1.39)
        sole(leg,false)
        const green=[211,99,281,166,'#93B02E','#6D8919','#415B13','#243B14']
        const torso='M192,140 L218,84 Q223,71 242,79 L277,82 L292,99 Q303,149 298,151 L267,172 L228,167 L191,151Z'
        skin(run,torso,green,leaf,.98)
        detail(run,'M194,141 L200,119 L281,103 L267,166 L195,150Z',green,'#DAC26A',.7)
        detail(run,'M236,108 L226,157 M290,120 L282,163 M208,123 L265,135',null,'#314716',1.19)
        skin(run,'M256,82 Q272,52 283,76 L291,94 L284,99 Q275,62 266,82Z',leaf,'#ACB948',.63)
        const flap=part('flap',243,91,{sy:by(-.33,1),r:[0,-5,4,-7,4,0]},run)
        skin(flap,'M197,117 L209,87 L280,96 L271,126 Q268,136 254,134 L203,121Z',
            [214,92,264,143,'#9EB638','#81A11E','#738917','#334314'],leaf,.77)
        detail(flap,'M199,115 L212,89 M201,120 L260,131 Q268,132 269,124 L278,97',null,'#FEEA92',.75)
        for(const [x,y] of [[211,123],[250,130]]){
            skin(flap,'M'+pt(x-2,y-3)+' L'+pt(x+9,y-1)+' L'+pt(x+5,y+15)+' L'+pt(x-3,y+13)+'Z',brass,brown,.72)
            detail(flap,oval(x+2,y+3,3,1.5),cream,brown,.78)
        }
        paint(run,'M283,126 L290,120 L297,142 Q292,148 285,144Z',[285,129,300,139,'#52661D','#3B5413'])
        const carrot=part('carrot',286,124,{r:[0,17,-20,13,-27,4,0]},run)
        skin(carrot,'M283,120 L291,126 Q301,162 286,136Z','#FC8215',brown,.49)
        detail(carrot,'M288,128 L284,124 M289,129 L288,120',null,'#BED02A',1.56)
        const knot=part('knot',292,99,{r:[0,-6,4,-8,3,0]},run)
        const flows=['M292,98 Q310,78 318,85 Q337,89 353,72 Q330,116 292,98Z',
            'M294,98 Q319,107 318,119 Q338,93 355,111 Q346,103 326,125 Q303,126 294,98Z']
        flows.forEach((shape,i)=>{
            const free=part('ribbon'+i,294,98,{r:[0,11,-17,8,-6,9,0],sx:[1,.76,.87,.78,.88,1],delay:.043*i},knot)
            skin(free,shape,[317,84,325,124,'#F75126','#D62C1C','#9C1C11','#EA3F1B'],red,.53)
            detail(free,i?'M296,100 Q313,122 323,121':'M296,97 Q307,91 326,88',null,'#FB8750',.95)
        })
        paint(knot,oval(293,98,4.17),red,'#F6652C',.69)
        const pencil=part('pencil',237,57,{x:[0,5,-13,3,0],y:[0,-9,5,-6,0],r:[0,24,-17,14,-9,0]})
        skin(pencil,'M209,27 L226,37 L256,73 L248,81 L216,46Z',
            [226,53,241,42,'#D4830A','#FDD638','#EFC021','#FAE786'],brown,.43)
        detail(pencil,'M209,27 L226,37 L216,46Z','#FEDDA3')
        detail(pencil,'M209,27 L217,31 L214,34Z','#403C36')
        detail(pencil,'M241,73 L251,66 L256,73 L248,80Z','#FD9577')
        const caseGroup=part('pouch',278,42,{x:[0,2,-6,3,0],r:[0,29,-9,17,-6,0],y:[0,8,-13,8,0],delay:.031})
        skin(caseGroup,'M250,51 L250,38 Q257,29 295,21 Q306,21 304,40 L260,60Z',
            [268,29,277,49,'#608FB6','#6EA4D7','#4A85BA','#265381'],'#336497',.54)
        detail(caseGroup,'M251,51 Q251,40 256,37 L296,21',null,cream,1.45)
        const book=part('textbook',321,60,{r:[0,-22,14,-12,0],x:[0,7,-8,2,0],y:[0,-7,1,-4,0]})
        skin(book,'M279,74 L296,48 L321,59 L343,40 L333,60 L308,82Z','#CF3E19',red,.59)
        detail(book,'M296,48 Q315,46 322,57 Q329,34 341,39 L322,61Z',cream)
        const pages=part('pages',323,60,{r:[0,31,-11,22,-18,0],sx:[1,.81,1.12,1]},book)
        skin(pages,'M322,60 Q311,47 324,33 L322,48 Q327,36 337,35Z',cream,'#D9AA61',.53)
    },

    vhsnapchain(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('一挂纸炮从下往上接连蹦响，金边纸筒两两张开，火星把碎红纸送上半空。','纸筒一跳','金星爆开','红纸旋落',[.184,.436,.751])
        const paper='#3C012E',gold='#FBB638',lemon='#FFF1A8',red='#DB100A',wine='#700006'
        patch('M222,103 L232,60 L301,58 L321,88 L316,169 L313,201 L218,200Z',
            [266,59,264,207,'#340129','#41022F','#45022D'],-197,0)
        patch('M233,191 L286,188 L290,220 L274,229 L253,230 L230,224Z','#49022F',-171,0)
        const t=[0,.111,.187,.254,.322,.412,.478,.573,.673,.751,.839,.938,1]
        const key=a=>a.map((v,i)=>[t[i],v])
        const cord=part('cord',278,55,{r:key([0,1,-3,1,-6,1,-2,-4,3,-2,1,-1,0]),
            sy:key([1,1,.93,.99,.86,.94,.87,.93,.89,1,.95,.99,1])})
        line(cord,'M278,56 Q264,122 267,176',wine,3.7)
        line(cord,'M278,56 Q264,122 267,176','#D22A16',1.63)
        const burst=part('blast',264,195,{sx:key([1,.36,1.18,.34,1.19,1.21,.31,1.31,.87,1.14,.42,.77,1]),
            sy:key([1,.4,1.19,.28,1.05,.88,.24,1.3,.69,.94,.27,.78,1])},cord)
        for(const [j,r] of [[0,26],[1,19],[2,13]]){
            let star=''
            for(let k=0;k<22;k++){
                const a=k*pi/11,rr=r*(k%2?.42:1)
                star+=(k?' L':'M')+pt(262+Math.cos(a)*rr*1.14,205+Math.sin(a)*rr*.88)
            }
            paint(burst,star+'Z',[red,gold,lemon][j])
        }
        const tubes=[
            [270,69,242,84],[282,76,309,95],
            [266,94,238,108],[280,101,307,120],
            [261,118,231,134],[277,126,304,145],
            [259,141,230,159],[275,149,304,165],
            [259,165,233,182],[274,169,302,188],
            [269,171,264,197]
        ]
        tubes.forEach(([x,y,u,v],i)=>{
            const end=i===10,sign=i%2?-1:1
            const f=Math.floor(i/2)
            const angle=Math.atan2(v-y,u-x)
            const delta=(a,b)=>pt(x+Math.cos(angle)*a-Math.sin(angle)*b,y+Math.sin(angle)*a+Math.cos(angle)*b)
            const from=(a,b)=>pt(u+Math.cos(angle)*a-Math.sin(angle)*b,v+Math.sin(angle)*a+Math.cos(angle)*b)
            const r=end?11:8.7
            const joint=part('cracker'+i,x,y,{r:key([0,2,18,-5,8,16,-2,11,-3,6,-4,2,0].map(v=>v*sign*(end?.56:.78))),
                sx:[1,.92,.98,.94,1],delay:(5-f)*.027},cord)
            const y0=54+f*25
            line(cord,'M'+pt(277-1.8*f,y0)+' L'+pt(x,y),red,1.93)
            const ellipse=(p,w)=>'M'+p(0,-r)+' C'+p(-w,-r)+' '+p(-w,r)+' '+p(0,r)+' C'+p(w,r)+' '+p(w,-r)+' '+p(0,-r)+'Z'
            const tube='M'+delta(0,-r)+' L'+from(0,-r)+' C'+from(5,-r)+' '+from(5,r)+' '+from(0,r)+' L'+delta(0,r)+' Q'+delta(-5,0)+' '+delta(0,-r)
            skin(joint,tube,[x,y-r,x,y+r,'#EE6E6A','#CA130B','#AF0002','#69000A'],wine,.56)
            detail(joint,'M'+delta(0,-r)+' L'+delta(2,-r)+' Q'+delta(-1,0)+' '+delta(3,r)+' L'+delta(0,r)+' Q'+delta(-6,0)+' '+delta(0,-r),gold)
            detail(joint,ellipse(from,5.55),wine,gold,1.93)
            detail(joint,'M'+delta(4,-3)+' L'+from(-5,-3)+' L'+from(-5,3)+' L'+delta(10,1)+'Z',i%3?'#E22716':gold)
            detail(joint,'M'+delta(0,5)+' L'+from(-4,5),null,'#DA6768',.51)
        })
        const papers=[[-34,-9],[-23,-23],[26,-18],[24,1],[-32,14],[12,12],[-12,-14],[32,-28]]
        papers.forEach(([dx,dy],j)=>{
            const x=262+dx,y=201+dy
            const flight=part('confetti'+j,x,y,{x:[-dx*.82,0,dx*.47,dx*.86],y:[7,-33,-11,17],r:[-27,128,221,331],
                sx:[.4,1.44,.85,.14],a:[0,.92,1,0],delay:.025*j})
            paint(flight,'M'+pt(x-3,y-3)+' L'+pt(x+3,y+2)+' L'+pt(x+1,y+4)+' L'+pt(x-4,y-1)+'Z',j%3?red:gold)
        })
    },

    vhjujubesteam(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('热气从枣花馍里升起，两只面燕子一前一后抖开翅膀，朝着一串金麦穗对唱。','大燕领唱','小燕答腔','双翅展开',[.169,.371,.668])
        const dough='#FFF4D7',milk='#FFFBE7',yellow='#F5A90D',flour='#F2C485',warm='#BD7526'
        const sky=[264,23,262,93,'#FDDAA6','#FBD4A1','#F8CC94']
        patch('M184,103 Q185,51 208,41 Q241,38 264,42 Q300,7 341,20 Q357,32 354,73 L342,111 L312,107 L292,103 L249,88 L213,94Z',sky)
        const stalks=[
            [268,86,282,34,'M267,86 Q268,56 286,30 Q283,55 267,86Z'],
            [268,84,314,18,'M268,85 Q283,33 315,17 Q313,31 284,47Z'],
            [270,80,336,27,'M270,82 Q303,6 348,28 Q339,32 330,30 Q299,32 270,82Z'],
            [272,84,342,59,'M272,77 Q313,23 347,61 L351,69 C334,50 311,37 272,84Z']
        ]
        stalks.forEach(([x,y,tx,ty,path],i)=>{
            const grain=part('wheat'+i,x,y,{r:[0,-6,1,-7,2,-4,0],sx:[1,.95,1.02,1],delay:.031*i})
            skin(grain,path,[x,y,tx,ty,'#99710D','#E8A50B','#FFD444'],yellow,.44)
            const angle=Math.atan2(ty-y,tx-x)
            for(let j=0;j<5;j++){
                const f=.44+j*.11,cx=x+(tx-x)*f,cy=y+(ty-y)*f-Math.sin(f*pi)*(i>1?17:4),a=angle+(i>1?.8:0)*f
                const p='M'+pt(cx,cy)+' Q'+arc(cx,cy,8,a-.72)+' '+arc(cx,cy,10,a-.33)+' Q'+arc(cx,cy,7,a+.14)+' '+pt(cx,cy)
                detail(grain,p,[cx,cy,cx+3,cy-4,'#D78D10','#FFDB41'],warm,.34)
            }
        })
        const sequence=[0,.092,.169,.264,.369,.453,.554,.673,.765,.85,.937,1]
        const at=a=>a.map((v,i)=>[sequence[i],v])
        for(const [i,x,y,d] of [[0,237,90,-1],[1,291,102,1]]) {
            const beat=i?[0,.15,.56,-.24,1,.17,.57,.94,-.12,.52,.22,0]:[0,.37,1,.13,.49,-.21,.77,1,.06,.23,-.39,0]
            const curve=(scale,base=0)=>at(beat.map(v=>v*scale+base))
            const bird=part('dough'+i,x,y,{r:curve(-d*9),y:curve(-2.3),sy:curve(.06,1)})
            const tail=part('tail'+i,x,y,{r:curve(d*11)},bird)
            const wingPaths=i?
                ['M283,82 Q309,75 321,62 Q321,73 305,84Z','M289,89 C295,74 319,79 330,73 Q324,97 302,97 Q290,96 289,89Z']:
                ['M232,71 Q212,59 211,44 Q227,52 239,60Z','M235,76 C218,87 198,71 196,59 C212,68 237,57 240,70 Q243,73 235,76Z']
            const plumes=i?
                'M298,91 Q309,102 340,93 L317,103 L338,110 L294,106Z':
                'M226,76 Q219,89 187,87 Q193,91 211,91 L191,101 L236,90Z'
            skin(tail,plumes,[x,y-6,x,y+11,milk,flour,'#E7AB5C'],flour,.46)
            const drawWing=(j,wx,wy)=>{
                const wing=part('wing'+i+j,wx,wy,{r:curve(d*(j?-39:-15)),sy:curve(j?-.25:-.11,1),delay:j*.018},bird)
                skin(wing,wingPaths[j],[wx,wy-15,wx,wy+8,milk,dough,flour],flour,.52)
                let vane=''
                for(let k=0;k<5;k++){
                    vane+='M'+pt(wx+d*(5+3*k),wy+5-k*1.1)+' L'+pt(wx+d*(12+3.8*k),wy+5-k*2.2)
                }
                detail(wing,vane,null,'#DFA355',.84)
            }
            drawWing(0,x,y-17)
            const body=i?
                'M277,83 Q272,61 289,63 Q305,64 303,83 Q307,96 313,103 Q283,117 273,91Z':
                'M230,63 Q237,39 254,51 Q258,54 257,70 Q262,87 240,93 L215,92 Q224,78 230,63Z'
            skin(bird,body,[x-6,y-37,x+2,y+6,milk,dough,'#F8D8A2','#E7AA58'],flour,.49)
            drawWing(1,x,y-14)
            const ex=i?287:246,ey=i?72:57
            detail(bird,oval(ex,ey,2.18),'#6D1808','#571305',.32)
            detail(bird,oval(ex+.44,ey-.81,.77),milk)
            const bx=i?280:253,by=i?70:58
            const bill=part('open'+i,bx,by,{r:curve(29*d),delay:.022},bird)
            paint(bird,'M'+pt(bx,by-2)+' L'+pt(bx-d*7,by-4)+' L'+pt(bx,by+1)+'Z',yellow,warm,.36)
            paint(bill,'M'+pt(bx,by-1)+' L'+pt(bx-d*8,by+1)+' L'+pt(bx,by+3)+'Z','#E98A10',warm,.32)
        }
        skin('root','M206,121 C211,86 223,98 249,90 Q265,77 282,94 L306,110 L299,113 L273,107 L248,101 L223,119Z',
            [272,89,271,119,'#FCE3AE','#F7BC6C','#FFE8B2'],flour,.49)
        detail('root','M210,115 Q217,86 227,100 Q234,81 241,101 Q257,82 270,100 Q284,87 293,107 L268,111Z',dough)
        detail('root','M233,108 Q238,91 249,97 Q267,88 275,106 Q260,98 253,104Z',dough,flour,.38)
    },

    vhbridalpalanquin(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('花轿踩着两轻一重的步子起落，喜帘被风掀开一线，四角的金穗跟着前后荡。','花轿起步','帘子轻掀','金穗摆荡',[.164,.445,.751])
        const gold='#F8C150',shade='#920606',red='#CC130C',rose='#F87B8B',shine='#FFE7A0'
        const paper=[243,35,273,184,'#FFCED2','#FFD3D8','#FED7D2']
        patch('M193,144 L198,92 L209,58 L261,20 L293,21 L355,60 L358,178 L326,168 L326,201 L231,201 L230,164 L180,164 L180,153 L209,153Z',paper)
        const t=[0,.082,.164,.247,.322,.434,.534,.642,.751,.835,.923,1]
        const sync=v=>v.map((x,i)=>[t[i],x])
        const lift=[0,-4,-10,-2,-5,-13,-1,-7,-9,-3,-6,0]
        const chair=part('chair',279,157,{r:sync([0,-2,2,.5,-1.5,2.4,.5,-2,1.6,-2,.9,0]),
            x:[0,-4,-5,-1,-4,-2,0],y:sync(lift)})
        const shadow=part('shadow',278,207,{sx:sync(lift.map(v=>1+v*.018)),a:sync(lift.map(v=>1+v*.035))})
        paint(shadow,oval(278,207,49,3.8),'#488B3030')
        const peony=(group,x,y,r,light=true)=>{
            for(let j=0;j<2;j++){
                let petals=''
                const size=r*(j?.59:1)
                for(let i=0;i<9;i++){
                    const a=i*2*pi/9+j*.42
                    petals+='M'+pt(x,y)+' C'+arc(x,y,size*1.42,a-.53)+' '+arc(x,y,size*1.49,a+.47)+' '+pt(x,y)
                }
                detail(group,petals,[x,y-r,x,y+r,light?'#FFF4DE':'#DE2016',light?rose:'#AF0002',light?'#DE2432':'#670005'],
                    light?'#FCA18A':'#E03728',.35)
            }
            detail(group,oval(x,y,r*.26),light?gold:'#8E0C07',light?shine:'#F65519',.43)
        }
        skin(chair,'M185,154 L353,154 Q360,158 354,163 L185,163 Q178,159 185,154Z',
            [250,154,250,163,'#E84810','#C51A07','#781102'],gold,.62)
        for(const x of [186,352]){
            detail(chair,oval(x,158.5,3.52,4.1),gold,shade,.62)
            peony(chair,x===186?204:336,158.5,3.46)
        }
        const skirt='M232,78 L323,78 L323,200 L314,200 Q307,190 284,190 L258,190 Q241,192 240,200 L232,200Z'
        skin(chair,skirt,[234,148,319,148,'#BA1002','#F5200B','#9B0301','#EB2919','#971001'],gold,.68)
        detail(chair,'M246,79 L246,184 M311,80 L311,184 M231,187 L324,187 M233,183 L323,183',null,gold,1.28)
        for(const x of [240,316]){
            detail(chair,'M'+pt(x-2,97)+' Q'+pt(x+7,111)+' '+pt(x,136)+' L'+pt(x-3,179),null,gold,.97)
            for(let j=0;j<3;j++)peony(chair,x,104+j*27,4.74)
        }
        peony(chair,278,169,10.7)
        detail(chair,'M257,165 Q269,165 278,179 Q287,166 301,166 M300,173 L291,176 M253,170 L266,175',null,gold,.85)
        paint(chair,'M249,84 L307,84 L307,153 L249,153Z',
            [253,105,304,105,'#750201','#280103','#541008','#360103','#830802'],gold,.58)
        paint(chair,'M251,144 L307,144 L307,152 L251,152Z','#BE0C07',gold,.9)
        let flower=''
        for(let i=0;i<7;i++){
            const a=i*2*pi/7
            flower+='M279,132 C'+arc(279,132,9.5,a-.7)+' '+arc(279,132,10,a+.4)+' 279,132Z'
        }
        paint(chair,flower,'#79120E','#892313',.36)
        line(chair,'M267,140 Q278,134 287,139','#A43B0D',.69)
        for(let k=0;k<2;k++){
            const x=k?307:249,d=k?1:-1
            const joint=part('curtain'+k,x,89,{sx:[1,.86,.61,.72,.91,.79,1],r:[0,-d*2,d*5,-d*4,d,0]},chair)
            const path=k?'M279,84 L309,84 L309,135 L304,135 Q280,120 279,84Z':'M248,83 L278,84 Q274,122 253,131 L248,131Z'
            skin(joint,path,[x,87,x-19*d,86,'#E52C0B','#930302','#E72B1A','#960405'],shade,.71)
            peony(joint,k?298:260,107,5.5)
            detail(joint,'M'+pt(x,128)+' Q'+pt(x-18*d,113)+' '+pt(x-23*d,87),null,'#DD5613',.98)
            const lower=part('hem'+k,x,129,{r:[0,6,-16,11,-7,0],sy:[1,.91,1.04,1],delay:k*.056},joint)
            skin(lower,k?'M304,128 L312,162 L292,156 L301,128Z':'M250,129 L257,129 L265,156 L245,163Z',
                [x-9,144,x+9,143,'#850401','#E61B16','#A00000'],shade,.53)
            detail(lower,oval(x,130,4.96,2.94),red,gold,.72)
            detail(lower,'M'+pt(x-2,131)+' L'+pt(x-4,157),null,'#F36336',.89)
        }
        for(const [i,x,y,d] of [[0,213,74,-1],[1,225,78,-1],[2,330,78,1],[3,343,74,1]]){
            const hang=part('tassel'+i,x,y,{r:sync([0,13,5,-8,7,-8,12,-7,9,-11,4,0]),delay:i*.031},chair)
            const v=32
            line(hang,'M'+pt(x,y)+' L'+pt(x,y+v),gold,1)
            paint(hang,oval(x,y+v*.61,1.87),gold,'#B86E10',.5)
            const swing=part('fringe'+i,x,y+v,{r:[0,-3,7,-8,6,-4,0],delay:i*.012},hang)
            const tx=x+d*3
            const path='M'+pt(x-2,y+v)+' L'+pt(x+2,y+v)+' L'+pt(tx+5,y+v+29)+' Q'+pt(tx,y+v+32)+' '+pt(tx-5,y+v+29)+'Z'
            skin(swing,path,[x-4,y,x+4,y,'#C77821','#FFE888','#CB6F0C'],gold,.47)
            detail(swing,'M'+pt(x,y+v)+' L'+pt(tx,y+v+30),null,shine,.67)
        }
        const roof='M210,67 C226,74 236,53 256,50 L274,37 Q273,21 283,27 L285,39 C306,46 319,67 346,65 Q341,85 279,84 Q216,88 210,67Z'
        skin(chair,roof,[274,33,276,88,'#E63215','#B50B0A','#FF2812','#770001'],gold,.77)
        detail(chair,'M215,74 L345,74 M255,50 Q278,47 279,37 Q287,49 303,50 M221,77 Q229,86 237,77 Q246,86 254,77 L306,77 Q315,86 321,77 Q329,85 336,77',null,gold,1.52)
        detail(chair,oval(279,32,5.26),gold,shade,.77)
        peony(chair,260,61,8.43)
        peony(chair,296,56,6.54)
        const knot=part('flower',279,78,{r:[0,8,-8,9,3,0],sy:[1,.93,1.08,.9,1]},chair)
        skin(knot,oval(279,78,16.6),shade)
        peony(knot,279,78,16.51,false)
    },

    vhsplashyear(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('姑娘屈肘收碗，脚尖一点便把水扬成一弯银弧，几颗水珠越过鬓边的鸡蛋花。','屈身蓄水','双手扬水','水珠洒落',[.269,.472,.724])
        const sky='#7DCEC6',skinTone='#F6B887',ink='#3D2720',blouse='#FFEBCB',shadow='#A96744',silver='#E5DECC'
        const paper=[290,2,289,148,'#80D2C8','#7ECEC7','#7CCDC3']
        patch('M218,51 L222,24 L263,22 L268,1 L355,0 L355,70 L306,73 L291,85 L285,89 L237,95Z',paper,-191,0)
        patch('M198,127 L209,100 L247,92 L259,98 L239,151 L210,142Z',paper,-147,0)
        patch('M189,190 Q199,151 229,166 L225,178 L193,192Z',sky,-128,0)
        const t=[0,.087,.163,.269,.369,.472,.562,.64,.724,.84,.921,1]
        const wave=[0,.2,.69,1,.89,-.01,-.05,.26,.52,.63,.17,0]
        const by=(k,c=0)=>wave.map((v,i)=>[t[i],k*v+c])
        const leg=part('foot',219,168,{r:by(-13),y:by(2.25)})
        skin(leg,'M193,189 Q193,182 200,177 Q201,164 213,168 L221,161 L223,174 L212,175 L195,189Z',skinTone,shadow,.34)
        detail(leg,'M195,187 Q198,181 202,180 L205,170 M194,185 L198,182',null,'#ED8657',.64)
        skin('root','M211,168 L240,151 L234,178 L217,188Z',[213,166,232,177,'#176869','#00545D','#0B616A'])
        detail('root','M215,166 L226,158 Q229,169 237,172 L233,178 Q222,175 215,166Z','#993725','#E6B349',.74)
        detail('root','M214,167 Q221,178 232,180 M219,163 Q224,171 233,174 M222,160 Q226,168 235,171',null,'#F2BC72',.82)
        detail('root','M219,165 L222,164 L224,168 L228,168 L229,172 L233,171 L233,174',null,blouse,.76)
        const dancer=part('dancer',266,95,{r:by(7.5),x:by(-1.37),y:by(1.45)})
        const fabric='M246,60 Q254,56 270,55 L274,66 L277,88 L276,96 L257,93 Q255,81 246,78Z'
        skin(dancer,fabric,[251,81,275,61,'#D99863','#FFF2D7','#F9F7E9','#EED2A3'],blouse,.49)
        detail(dancer,'M257,87 Q266,86 277,85 L276,95 L257,93Z',skinTone)
        detail(dancer,'M247,60 Q279,69 271,86 L261,86 M268,73 L275,73 M269,82 L276,82',null,'#BFA787',.68)
        const head=part('head',257,57,{r:by(6),x:[0,.78,1.74,.81,0]},dancer)
        const portrait='M251,59 Q227,57 227,44 Q225,26 244,27 Q247,30 251,31 Q258,34 259,40 L261,42 L260,43 Q263,50 256,51 L260,59Z'
        skin(head,portrait,[246,30,242,56,'#392522','#E8A071','#FBD0AA'],ink,.33)
        detail(head,'M247,50 Q244,54 231,47 C222,40 230,22 244,30 Q256,30 255,35 Q248,31 245,40 Q242,48 247,50Z','#251F23')
        detail(head,'M242,45 Q236,39 246,43 Q250,35 254,34 Q260,38 259,41 L261,42 L260,44 Q264,52 254,51 L249,49Z',skinTone)
        detail(head,'M249,41 Q251,39 253,40 M255,39 Q257,37 258,38 M247,40 Q249,37 252,37 M255,36 L257,36',null,ink,.62)
        detail(head,'M255,45 L259,43 Q259,47 255,45Z','#F66D4B','#A72C14',.45)
        const earring=part('pendant',244,50,{r:[0,-14,15,-18,17,-5,0],delay:.027},head)
        line(earring,'M244,49 L244,57 M242,53 L241,58 M246,54 L246,57',silver,.69)
        paint(earring,oval(244,52.5,1.36),silver,ink,.33)
        for(const [x,y] of [[234,33],[229,39],[233,41]]){
            let petals=''
            for(let k=0;k<5;k++)petals+=oval(x+2*Math.cos(k*2*pi/5),y+2*Math.sin(k*2*pi/5),1.61)
            detail(head,petals,'#FFF8D6')
            detail(head,oval(x,y,1.13),'#FCA609')
        }
        const arms=part('arms',262,66,{r:by(14),sx:by(-.098,1),axis:-19},dancer)
        skin(arms,'M270,56 Q292,51 308,46 L313,49 L305,53 L272,65Z',
            [276,56,288,61,'#F8BE8D','#F4A467'],'#D28560',.43)
        const basin=part('basin',318,60,{r:by(-18.5)},arms)
        const bowl='M305,51 Q306,46 329,48 L335,54 Q330,72 309,63 Q304,60 305,51Z'
        skin(basin,bowl,[304,51,333,64,'#968375','#E6D8BD','#AAA198','#EFE0C4','#A6906E'],'#92795B',.58)
        detail(basin,'M305,51 Q316,44 335,54 Q316,57 305,51Z','#9BAFAD',silver,.53)
        detail(basin,'M307,54 Q313,62 317,56 Q324,65 330,56 M312,61 L328,63',null,'#797570',.58)
        skin(arms,'M256,75 Q256,69 262,67 L281,71 L305,61 Q311,58 323,63 Q320,70 306,65 L282,80Z',
            [275,65,273,79,'#FFD9B0','#F7BF8F','#E79566'],'#C18160',.41)
        detail(arms,'M308,62 L315,64 M311,63 L316,65',null,'#D39167',.57)
        skin(dancer,'M246,61 Q255,56 265,67 Q257,69 258,78 Q245,76 246,61Z',blouse,'#EACA98',.48)
        for(const i of [0,1]){
            const strip=part('sash'+i,256,96,{r:by(i?19:13),sy:[1,.85,1.13,.96,1],delay:i*.033})
            const flat=i?
                'M258,94 C254,114 239,119 235,144 L211,134 Q216,127 233,118Z':
                'M257,94 C242,112 225,90 204,123 Q221,113 246,106Z'
            skin(strip,flat,[225,104,245,114,'#FFB075','#F58354','#BB3616','#F4864D'],'#CD6245',.52)
            detail(strip,i?'M215,130 L235,140 M226,132 L253,99':'M211,113 L215,118 M204,121 L218,109',null,'#FFD59F',.85)
        }
        paint('root',oval(255,97,3.32),'#E05E2D','#FFA975',.73)
        const splash=part('arc',323,55,{a:[[0,1],[.102,.63],[.223,0],[.37,0],[.452,1],[.587,.94],[.76,0],[.86,0],[.985,1],[1,1]],
            r:[0,-12,3,-7,0],sy:[1,.74,.27,1,.93,.47,1],sx:[1,1.04,.55,1.13,.89,1]},basin)
        const water='M315,55 C341,25 328,10 272,31 C286,10 317,-1 332,9 C354,20 347,40 327,56Z'
        skin(splash,water,[309,7,337,53,'#90FFFAE2','#B0B4E5DE','#C1E4F6E3'],blouse,.59)
        detail(splash,'M276,23 C305,10 352,9 325,51 M324,49 C347,31 328,15 311,12 M291,20 Q329,7 339,20 M293,14 C334,-1 355,25 329,48',null,blouse,.86)
        let mist=''
        for(let j=0;j<21;j++)mist+=oval(273+3.31*j,9+Math.abs(j-12)*1.33+Math.sin(j*4.5)*7,.52+(j%4)*.17)
        paint(splash,mist,'#ADFFFAEB')
        for(let j=0;j<9;j++){
            const x=281+6.4*j,y=13+(j%3)*4
            const drop=part('drop'+j,x,y,{x:[1,3,-8-j,-22-j,-42-j],y:[1,4,26,44-j,68-j],
                a:[0,.83,.98,.28,0],delay:.032*j})
            paint(drop,oval(x,y,1+(j%3)*.1,1.32),'#75B7FFFA',blouse,.54)
        }
    },


    vhsurnai(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('唢呐昂起铜碗，两面小镲一收一放，结上的绸带慢一拍才卷回来。','喇叭昂首','小镲碰响','双绸荡开',[.184,.348,.701])
        const gold='#FAD488',light='#FFEFBA',brown='#783511',edge='#701311',red='#DB301B',white='#FFD898'
        const wall=[288,13,285,196,'#022928','#02302F','#053633','#093F3D']
        patch('M171,110 L183,54 L227,37 L254,39 Q260,45 246,72 L267,102 L343,209 L330,216 L305,190 L243,117 L236,108 L224,104 L182,111Z',wall,-165,0)
        patch('M237,19 L241,2 L269,5 L271,18 L293,9 L293,37 L275,58 L256,60 L260,32Z',wall,-170,0)
        patch('M289,37 Q306,27 319,34 Q349,25 345,57 L329,60 L326,76 L294,74Z',wall,-204,0)
        patch('M145,201 Q154,190 159,169 L192,145 L224,148 Q201,130 216,120 L246,106 L256,104 L263,70 L296,79 L297,99 L302,102 Q326,77 358,96 L355,154 L304,152 L313,134 Q346,131 344,115 L336,110 L294,129 L269,124 L263,151 L232,176 L205,173 L186,188 L185,206 L171,193Z',wall)
        const ticks=[0,.095,.184,.28,.348,.425,.523,.634,.701,.765,.884,1]
        const keys=v=>v.map((x,i)=>[ticks[i],x])
        const horn=part('horn',327,199,{r:keys([0,2,5.8,4.4,2,5.33,1.46,5.1,3,1.5,2.3,0]),y:[0,-3,.38,-2,0]})
        const cup='M178,94 C179,68 222,32 241,40 Q254,44 244,68 Q243,87 259,104 L247,115 Q226,97 204,104 Q182,114 178,102Z'
        skin(horn,cup,[214,70,241,101,'#FFF1A8','#DE882A','#713206','#FFC45D','#773002','#EDB450'],gold,.79)
        detail(horn,'M178,94 C182,65 221,33 241,40 C265,53 206,117 182,106 Q177,102 178,94Z',
            [199,55,236,91,'#703312','#D2872C','#FFEBA4','#853B0D','#431A03','#A15B0C'],light,.93)
        detail(horn,'M180,92 C187,65 222,36 241,41 M194,102 Q228,92 245,60 M233,106 Q245,101 250,91',null,gold,.72)
        detail(horn,'M192,80 Q201,68 211,62 L207,75 L199,81Z','#B9FFF5B8')
        const pipe='M249,111 L262,103 L317,179 L330,199 L325,201 L311,189Z'
        skin(horn,pipe,[262,141,279,128,'#360D06','#953D18','#441210','#190706','#9D4727','#37130C'],'#692C13',.58)
        detail(horn,'M258,108 L316,184',null,'#D4764F',.82)
        let holes=''
        for(const [x,y] of [[271,127],[278,136],[284,144],[291,152],[298,161],[305,170]]){
            holes+='M'+pt(x-2.2,y-2)+' Q'+pt(x+.6,y-5)+' '+pt(x+2.4,y+1)+' Q'+pt(x+2.2,y+5)+' '+pt(x-1.8,y+1.8)+'Z'
        }
        detail(horn,holes,'#1F0800',gold,.57)
        skin(horn,'M307,184 L316,177 L323,187 L314,193Z M325,201 L328,198 L339,208 L332,213Z',
            [320,181,311,191,'#8B4705',light,'#D59131','#873508'],gold,.56)
        detail(horn,'M309,184 L316,179 M316,191 L322,186 M327,200 L335,211',null,brown,.72)
        const silk=[251,108,249,125,'#A8170E','#FA4D2A','#7A090A','#C7280D','#7A0B0C']
        const left=part('leftBow',258,114,{r:[0,-12,7,-3,9,-9,0]},horn)
        skin(left,'M260,112 Q239,112 232,115 Q204,128 219,139 L227,146 Q241,152 260,112Z',silk,edge,.65)
        detail(left,'M259,113 C247,119 222,133 227,145 Q242,151 259,113Z','#800804',red,.65)
        detail(left,'M218,132 Q231,117 252,114 M221,139 L231,130',null,'#F55729',1.1)
        const right=part('rightBow',261,111,{r:[0,13,-4,9,-8,2,0]},horn)
        skin(right,'M259,110 C253,94 269,70 280,77 L291,79 C303,84 287,106 264,111Z',
            [263,91,284,102,'#961407','#E53526','#FF603C','#86100A','#BE1605'],edge,.56)
        detail(right,'M263,109 Q280,99 285,86 Q296,74 292,90 Q288,104 263,109Z','#750703',red,.69)
        detail(right,'M263,99 Q266,84 277,78 M271,92 L283,82',null,'#FA6035',1.17)
        const luff=part('luff',256,116,{r:[0,-6,5,-12,6,-13,0],sx:[1,.92,1,.96,1],delay:.03},horn)
        const tail=part('tip',229,161,{r:[0,4,1,-9,1,-12,0],axis:-17,sy:[1,.8,1.08,.85,1],delay:.108},luff)
        skin(tail,'M243,154 Q230,159 214,151 C187,141 159,166 163,187 Q162,197 149,197 Q170,193 173,190 Q179,188 183,201 C181,177 206,165 223,169 Q238,175 243,154Z',
            [189,145,196,190,'#750307','#C92D15','#FF5F39','#A3110A','#EC441C'],edge,.49)
        detail(tail,'M188,154 C184,164 188,180 182,195 Q181,176 165,189 Q165,168 188,154Z','#E33817')
        detail(tail,'M183,198 Q179,162 191,154 M167,177 L180,162 M207,154 Q227,157 237,155 M224,168 L237,164',null,'#FA7440',.84)
        skin(luff,'M255,114 C242,123 250,162 229,155 Q241,158 226,170 Q264,156 259,132 L257,118Z',
            [247,129,261,137,'#720706','#EB4020','#B8110F','#680507'],edge,.38)
        detail(luff,'M255,116 Q256,151 233,166 M244,156 L253,137',null,'#ED582D',.82)
        const sail=part('sail',263,110,{r:[0,-7,8,-9,12,-4,0],sx:keys([1,.94,.83,.86,.94,.86,.97,.87,.89,.94,.92,1]),delay:.011},horn)
        const loop=part('loop',305,114,{r:[0,-6,10,-13,7,-2,0],sx:[1,.96,.93,.95,1],delay:.092},sail)
        skin(loop,'M298,113 Q306,116 316,101 C331,81 365,91 351,123 C354,137 345,155 334,145 Q320,138 310,147 Q315,140 327,139 C347,128 355,109 332,109 Q316,111 306,118Z',
            [329,91,323,146,'#EB3519','#960A03','#720300','#AC1008','#EC4A24'],edge,.55)
        detail(loop,'M343,95 Q365,114 344,131 Q354,133 352,116 Q350,102 343,95Z','#8B0802')
        detail(loop,'M312,110 Q334,76 352,105 M319,141 Q339,151 346,141 M350,119 L346,109',null,'#FF582F',.85)
        skin(sail,'M261,110 Q280,89 303,112 L315,115 Q293,131 281,124Z',
            [288,102,286,126,'#FA4826','#CC1708','#6C0507','#CE210C'],edge,.5)
        detail(sail,'M266,109 Q285,103 301,114 L311,116 Q289,119 282,116Z','#800503')
        detail(sail,'M271,105 Q288,97 302,113 M282,123 Q296,126 303,121',null,'#ED5E30',.87)
        skin(horn,'M249,118 Q248,106 260,104 Q271,112 257,120Z',silk,edge,.64)
        detail(horn,'M253,109 Q261,112 261,118 M257,105 Q265,108 265,114 M250,114 L255,120',null,'#F66C43',1.14)

        // As the handles close, each cymbal turns nearly edge-on.
        const hit=[0,-.05,-.12,.54,1,.24,-.09,.37,.97,.21,-.06,0]
        for(const [i,x,y,side] of [[0,273.2,35.6,1],[1,310.4,54,-1]]){
            const approach=(d,c=0)=>keys(hit.map(v=>c+d*v))
            const cym=part('cymbal'+i,x,y,{x:approach(side*11.9),y:approach(side*9.1),
                r:approach(side*-27.45),axis:side*27,sx:approach(-.484,1)})
            const rim=i?'M300,35 C318,28 337,68 318,73 C302,79 282,42 300,35Z':
                'M261,55 C250,45 271,9 283,16 C298,26 272,64 261,55Z'
            const burnish=[x-16,y-12,x+14,y+6,'#482000','#B86D1E','#FFF1A0','#EEB955','#532303','#AD601C']
            skin(cym,rim,burnish,gold,.71)
            detail(cym,i?'M297,42 C307,30 334,63 317,71 Q301,71 297,42Z':'M263,52 C254,46 275,13 284,20 Q289,37 263,52Z',null,'#C98735',.69)
            detail(cym,oval(x-side*3,y,7.2,9.6),[x-10,y+6,x+1,y-8,'#914A09','#FBCD78',light,'#975211'],brown,.52)
            detail(cym,oval(x-side*8.41,y-5.2,2.64,2.99),'#571304',gold,.82)
            const handle=part('handle'+i,x-side*8,y-5,{r:i?[0,8,-8,5,-9,3,0]:[0,-12,13,-7,8,-4,0],delay:.04},cym)
            const tie=i?'M318,49 C346,16 359,62 326,50 L318,51 Q318,49 326,48 C353,56 342,22 320,50Z':
                'M265,32 C254,24 235,20 245,8 C256,-1 266,17 267,30 L265,28 C258,0 237,4 250,19 L264,29Z'
            skin(handle,tie,[x-8,y-20,x+7,y-9,'#800703','#F34317','#870405'],edge,.71)
            detail(handle,i?'M317,49 C343,18 354,56 329,50':'M264,31 C232,18 244,1 254,9',null,'#F15831',.86)
        }
        const flash=part('clash',292,43,{a:keys([0,0,0,.03,1,.26,0,0,1,.4,0,0]),
            sx:keys([.32,.35,.46,.32,1,1.4,1.6,.45,.93,1.5,1.6,1.4]),sy:keys([.27,.32,.37,.31,1,1.5,1.7,.49,.98,1.42,1.62,1.5])})
        let rays='',dust=''
        for(let i=0;i<19;i++){
            const angle=i*2*pi/19
            rays+='M'+arc(292,43,2+i%3,angle)+' L'+arc(292,43,8+(i*17)%19,angle)
            dust+=fleck(292+25*Math.cos(angle+.14),43+(i%3+22)*Math.sin(angle+.14),.43+(i%3)*.33)
        }
        line(flash,rays,white,.68)
        paint(flash,dust,light)
    },


    vhbrassballoon(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('拼布气球各自鼓起，绳结下的藤摇篮摆了一个来回，小兔的耳朵从花被里探出来。','丝球鼓起','藤床轻荡','小兔探头',[.164,.436,.728])
        const sky=[259,0,244,206,'#A39DE0','#BAA5E0','#CBA9DE','#D9ADDB','#EFB9D9']
        const gold='#F2B759',ice='#FFE9BB',sun='#EB8B40',wine='#922021',coral='#F2482B',red='#BE261B',tea='#9E5829'
        const wicker=[224,146,313,188,'#BE733C','#FFDF99','#D78A43','#F2BB61','#FFF4B4']
        patch('M196,68 Q197,31 226,35 Q228,0 269,2 Q309,-1 310,39 Q355,43 339,94 L313,103 L285,109 L275,116 L249,114 L222,98 Q200,95 198,68Z',sky,-174,0)
        patch('M208,141 L267,105 L333,138 L336,186 Q311,210 266,211 Q226,211 207,183Z',sky,-160,0)
        paint('root',oval(322,31,28),[302,19,338,53,'#FFEAAD','#FFD397','#FFE7B5'])
        skin('root','M308,10 Q334,-4 348,23 Q354,43 334,54 Q324,43 310,43Z',[311,16,329,49,'#FFF5CF','#FFD58F','#FFF1D1'])
        detail('root',oval(326,18,9.6,5.83)+oval(338,30,7,9.2),'#3CF7AF58')
        paint('root','M201,207 Q209,186 232,198 Q245,207 259,206 Q271,206 274,211 Q245,205 228,212 Q212,217 201,207Z',
            [212,193,219,214,'#2BFFEDBF','#FAFFE5CB','#36FFECDB'])
        function stitch(points,count,len=1.9){
            let marks=''
            for(let j=0;j<points.length-1;j++){
                const [x,y]=points[j],dx=points[j+1][0]-x,dy=points[j+1][1]-y,h=Math.hypot(dx,dy)
                const nx=-dy*len/h,ny=dx*len/h,m=Math.max(1,Math.round(h/count))
                for(let k=0;k<m;k++){
                    const cx=x+dx*k/m,cy=y+dy*k/m
                    marks+='M'+pt(cx+nx,cy+ny)+' L'+pt(cx-nx,cy-ny)
                }
            }
            return marks
        }
        function bloom(j,x,y,d,petal){
            let f='',inner=''
            for(let i=0;i<8;i++){
                const a=pi*i/4
                f+='M'+pt(x,y)+' Q'+arc(x,y,d*1.49,a-.31)+' '+arc(x,y,d,a)+' Q'+arc(x,y,d*1.31,a+.41)+' '+pt(x,y)+'Z'
                inner+=fleck(x+Math.cos(a)*d*.41,y+Math.sin(a)*d*.41,d*.19,d*.21)
            }
            detail(j,f,petal,'#9CD55C36',.28)
            detail(j,inner,ice)
            detail(j,oval(x,y,d*.23),gold)
        }
        const knot=part('cluster',270,107,{x:[0,-5,3,5,-3,0],y:[0,1.5,5,0,2,0],r:[0,2,-2.8,3,-1,0]})
        const cradle=part('cradle',270,107,{r:[0,-9,-4,11,5,-9,-3,6,0],delay:.018},knot)
        const cords='M270,109 Q223,129 217,145 M271,109 Q304,122 317,141 M238,126 Q228,134 230,146'
        skin(cradle,'M216,147 Q217,130 269,106 Q315,125 318,141 L314,142 Q304,125 270,111 Q229,126 231,146 L228,145 L230,135 L218,148Z',gold)
        detail(cradle,cords,null,tea,2.36)
        detail(cradle,cords,null,ice,1.13)
        detail(cradle,stitch([[217,144],[232,130],[270,109],[305,127],[316,140]],4.2,1.32),null,red,1.16)
        const bed=part('bed',271,146,{r:[0,4,-5,3,-4,4,0],delay:.07},cradle)
        const rails='M212,183 Q238,220 316,183 M233,195 Q256,221 327,183 M222,176 L220,193 M244,187 L244,201 M316,178 L319,190'
        detail(bed,rails,null,tea,5.64)
        detail(bed,rails,null,wicker,4.3)
        detail(bed,rails,null,ice,.84)
        skin(bed,'M211,182 Q216,181 220,188 L224,174 L228,178 L224,192 Q232,198 241,199 L239,183 L244,184 L246,199 L294,197 L315,184 Q247,222 211,186Z M230,195 Q233,193 237,197 Q265,216 316,190 L313,177 L318,178 L321,187 L327,180 Q333,181 327,187 Q269,229 230,198Z','#00FFFFFF')
        const bassinet='M216,150 Q213,141 231,144 L234,153 L282,144 Q292,122 316,136 L321,138 L319,177 Q307,189 243,190 L221,180Z'
        skin(bed,bassinet,wicker,tea,.6)
        detail(bed,'M232,153 L284,144 Q294,124 312,137 L318,153 Q260,175 238,164Z','#F6B369')
        detail(bed,'M236,155 L298,145 L313,151 L249,168 L238,163Z','#9D3923')
        detail(bed,'M241,154 L252,151 L256,161 L244,165Z M268,148 L280,146 L283,156 L270,161Z',coral)
        detail(bed,'M253,151 L268,148 L270,160 L256,163Z','#487577')
        let weave='M218,160 L240,166 L317,156 M220,180 L241,187 L316,182'
        for(let i=0;i<5;i++)weave+='M'+pt(220+i*3.2,159+i*.9)+' Q'+pt(219+i*3.2,138+i*1.4)+' '+pt(224+i*3.2,160+i*.87)+' L'+pt(227+i*3.2,182+i*.96)
        for(let i=0;i<7;i++)weave+='M'+pt(241+11*i,166-i*1.36)+' L'+pt(249+11*i,185-i*1.12)+' L'+pt(253+11*i,164-i*1.36)
        detail(bed,weave,null,tea,2.55)
        detail(bed,weave,null,ice,1.2)
        detail(bed,'M216,145 L221,181 M230,145 Q238,150 241,186 M317,138 L316,180 M235,154 L284,145 Q297,119 316,139',null,gold,4.49)
        detail(bed,oval(217,146,3.32)+oval(230,146,3.85)+oval(318,139,3.31),ice,sun,.64)
        // The ears lift off the original pillow. Reveal the woven arch underneath.
        paint(bed,'M282,149 Q292,121 311,141 L308,151 L288,151Z','#F4B87E')
        line(bed,'M285,144 Q296,122 313,138',wicker,3.23)
        line(bed,'M285,144 Q296,122 313,138 M290,138 L293,147 M298,133 L295,147 M299,133 L306,147 M305,134 L301,148',ice,.64)
        paint(bed,'M275,160 Q281,143 285,144 L305,146 Q321,152 297,159Z',[277,155,307,146,wine,coral,wine])
        paint(bed,'M261,162 Q277,157 287,159 L295,160 L265,166Z',[266,161,291,158,'#FFDFC9','#E7A975'])
        const rabbit=part('bunny',292,159,{r:[0,-9,6,-6,11,-5,0],y:[[0,0],[.254,-2],[.4,3],[.56,-1],[.728,-7.4],[.85,-4.4],[1,0]]},bed)
        const blush='#FFB199',fur='#FFF1D7'
        for(let i=0;i<2;i++){
            const ear=part('ear'+i,291+i*5,148,{r:i?[0,-14,8,-7,11,-18,0]:[0,11,-7,8,-11,9,0],delay:.055*i},rabbit)
            const shape=i?'M293,148 C302,132 321,132 298,149Z':'M288,148 C286,133 304,124 295,148Z'
            skin(ear,shape,fur,'#C77A57',.45)
            detail(ear,i?'M296,146 L305,139':'M291,145 L295,137',null,blush,2.49)
        }
        skin(rabbit,'M273,161 Q274,157 280,155 Q282,143 293,146 Q302,150 298,159 L289,164Z',
            [287,147,292,161,'#FFFAE8','#FFE5C7','#DB9066'],tea,.46)
        detail(rabbit,'M286,153 Q287,150 289,152 M292,153 Q294,151 295,153 M287,154 Q288,158 290,154 Q291,157 293,155',null,'#69392E',.58)
        detail(rabbit,oval(290,154,.95,.69),blush)
        line(rabbit,'M289,159 C281,153 281,161 289,159 C298,154 300,161 289,159 M289,159 L286,164 M289,159 L293,163',red,.93)
        const quilt=part('quilt',279,161,{r:[0,3.9,-3.4,4,-3,0],sy:[1,.94,1,.91,1],delay:.09},bed)
        skin(quilt,'M248,161 Q270,165 305,157 L316,188 Q284,200 252,196Z',
            [249,180,309,167,'#9E2119','#DE3D2A','#9D1710','#C62B16'],wine,.67)
        detail(quilt,'M286,161 L304,157 L308,171 L290,177Z',ice)
        detail(quilt,'M292,193 Q294,179 310,177 L314,188Z','#316369',gold,.57)
        detail(quilt,'M291,164 L303,169 M298,174 L296,162',null,tea,.63)
        detail(quilt,oval(293,165,1.05)+oval(297,164,1.06)+oval(300,168,1.02),coral)
        detail(quilt,stitch([[251,163],[255,194],[292,193],[286,162],[304,158],[309,171],[290,177]],4.15,1.4),null,gold,.88)
        detail(quilt,'M258,188 Q255,181 264,185 Q272,190 269,182 M299,189 Q299,183 305,185 L307,187',null,gold,1.27)
        bloom(quilt,272,178,9.16,blush)
        for(const [i,x,y,shade,dark] of [[0,231,68,'#518596','#244655'],[1,310,71,'#F3AD35','#AB4F16'],[2,270,42,'#D92320','#810E13']]){
            const ball=part('ball'+i,270,107,{r:[[0,-5,4,-9,5,0],[0,6,-8,3,-4,0],[0,5,-3,2,-3,0]][i],delay:.031*i},knot)
            const rope=['M270,108 Q251,112 242,97','M270,108 Q287,110 297,98','M270,108 L270,77'][i]
            line(ball,rope,tea,3.72)
            line(ball,rope,gold,2.81)
            line(ball,rope,ice,.91)
            line(ball,stitch([[[244,99],[252,105],[269,108]],[[295,100],[286,106],[270,108]],[[270,106],[270,80]]][i],3.79,1.39),red,1.03)
            const r=i===2?37.9:27.4
            const silk=part('silk'+i,x,y,{sx:[1,1.045,.97,1.02,1],sy:[1,.957,1.029,.97,1],r:[0,-5,5,-3,0],delay:i*.063},ball)
            skin(silk,oval(x,y,r,r*.98),[x-r,y-r,x+r,y+r,ice,shade,shade,dark],tea,.53)
            if(i===0){
                paint(silk,'M230,41 Q257,43 258,69 L257,74 Q227,60 230,41Z',[227,45,242,62,'#478892','#1F5965'])
                line(silk,'M235,42 Q247,49 255,60 M237,56 L249,53',gold,.72)
            }
            const cambric=[
                'M205,64 Q211,45 233,41 L235,50 Q211,53 205,64Z M210,83 Q226,77 235,94Z',
                'M287,54 Q305,34 329,51 L324,60Z M294,91 L298,76 L321,81 L309,96Z',
                'M271,5 Q286,23 282,51 Q280,66 267,75 Q299,80 307,46 Q312,11 271,5Z M236,51 Q253,48 257,75Z'
            ][i]
            detail(silk,cambric,i===2?'#376A73':red,gold,.71)
            if(i===2){
                detail(silk,'M282,26 L301,24 L306,51 L281,53Z',ice)
                detail(silk,'M286,49 L300,31 M293,41 L291,31 M297,35 L302,37',null,tea,1.07)
                detail(silk,oval(293,40,1.48)+oval(291,33,1.16)+oval(297,34,1.25)+oval(302,36,1.16),coral)
                detail(silk,'M254,48 Q257,37 265,42 Q273,39 276,48 Q266,44 261,50 Q256,54 254,48Z',gold,sun,.61)
                detail(silk,'M255,47 Q263,47 262,44 Q269,42 270,47 L275,47 M281,65 Q285,58 288,64 Q294,58 296,62 M285,68 Q293,63 296,66',null,ice,.76)
            }
            const stitches=[
                [[206,65],[221,53],[235,50],[245,84],[234,94],[221,83],[209,83]],
                [[285,55],[320,59],[329,51],[320,82],[298,76],[295,92]],
                [[270,5],[282,25],[282,51],[269,75],[255,72],[249,53],[236,50]]
            ][i]
            detail(silk,stitch(stitches,4.62),null,'#FFD582',1.12)
            bloom(silk,x-(i===2?13:6),y-(i===2?17:2),r*.3,i===2?'#FF9B82':ice)
            const neck=['M235,95 L246,91 L250,98 L238,101Z','M294,93 L304,97 L301,102 L289,98Z','M262,74 Q270,71 278,74 L280,82 L260,82Z'][i]
            skin(ball,neck,[x-7,y,x+8,y,dark,shade,dark],gold,.48)
        }
        const fringe=part('fringe',270,113,{r:[0,21,-16,17,-16,5,0],delay:.083},knot)
        skin(fringe,'M268,114 L272,114 L278,131 L264,135Z',[265,130,276,128,red,coral,wine,coral],red,.62)
        detail(fringe,'M267,134 L269,119 M271,119 L274,131',null,sun,.88)
        detail(fringe,oval(270,118,2.67,1.2),gold)
        skin(knot,'M269,101 C264,94 262,103 266,104 C255,105 260,113 266,109 C264,118 276,116 274,110 C284,111 280,101 274,104 C279,96 271,96 269,101Z',red,coral,.69)
        detail(knot,'M270,106 C255,98 259,117 270,106 C279,94 260,94 270,106 C285,99 284,116 270,106 C261,117 278,118 270,106Z',null,gold,.94)
        detail(knot,oval(270,107,2.42),gold,red,.73)
    },


    vhironblossom(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('打花人沉肩蓄力，双臂相继上扬，灿金的铁花在城檐上交叠成两重柳幕。','沉肩落杓','左臂击花','双瀑交辉',[.184,.332,.719])
        const light='#FFEEA9',gold='#FFC35A',orange='#F38217',fire='#DE3416',ink='#100D18'
        const night=[167,0,164,198,'#121B2A','#101C2D','#101F34','#112039','#152842','#1a2d4d','#294268']
        const linen=[273,137,299,156,'#100D18','#242134','#0D0C18','#262231']
        // Sample the quiet sky right down to the ridgeline. The ember haze
        // begins transparent at the left and follows the contour of the legs.
        const edge='L360,184 Q349,187 338,190 L325,193 Q314,183 306,171 L296,158 L279,158 L265,181 L257,193 Q233,186 203,199 Q169,190 158,157Z'
        patch('M155,0 L277,0 L277,162 L264,181 L257,193 Q233,186 203,199 Q173,193 156,185 Q147,95 155,0Z',night,-146,0)
        patch('M275,0 L360,0 L360,184 Q349,187 338,190 L325,193 Q314,183 306,171 L296,158 L275,159Z',night,-219,0)
        paint('root','M145,0 L360,0 '+edge,
            [178,153,308,195,'#00484d59','#2a74434c','#45553f45','#57623830','#6573392c'])
        // The two spent curtains linger after the paddles have swung away.
        for(let i=0;i<3;i++){
            const fall=part('fall'+i,269,113,{x:[0,-2,-5,-2,0],y:[0,14,31,-13,0,17,32,-16,0],
                a:[.95,.8,0,0,.93,.77,0,0,.95],delay:i*.118})
            let trails='',dust='',flares=''
            for(let j=0;j<35;j++){
                const x=184+((j*43+i*19)%177),y=52+((j*17+i*41)%99)
                const dx=(x-286)*.051,l=Math.min(13+((j*11)%26),x>260&&x<312?154-y:176-y)
                trails+='M'+pt(x,y)+' Q'+pt(x+dx*.7,y+l*.33)+' '+pt(x+dx,y+l)
                dust+='M'+pt(x-dx*.68,y-5)+' L'+pt(x-dx*.36,y-1)+' M'+pt(x+dx,y+l+2)+' L'+pt(x+dx,y+l+4)
                dust+='M'+pt(x+.21,y+l*.42)+' L'+pt(x+.75,y+l*.33)+' M'+pt(x+1.57,y+l*.54)+' L'+pt(x+.82,y+l*.64)
                if(j%4===2)flares+='M'+pt(x,y)+' L'+pt(x+dx*.72,y+l*.55)+' L'+pt(x-1.36,y+l*.43)+'Z'
            }
            line(fall,trails,[228,61,207,180,'#7DE87922','#98FF942F','#35F76F12'],.73)
            line(fall,dust,'#BEFFD166',.73)
            paint(fall,flares,'#AEF7AC31')
        }
        const times=[0,.091,.184,.254,.332,.422,.526,.636,.719,.786,.913,1]
        const curve=(v,k=1,c=0)=>v.map((x,i)=>[times[i],k*x+c])
        const lift=[0,-.36,-1,-.42,.87,.25,-.77,-.19,.69,.19,-.36,0]
        const strike=[0,-.18,-.59,-.82,-.36,.7,.13,-.7,.72,.41,-.15,0]
        const lean=[0,-1.2,-7.6,-6.5,6.4,-3,2.74,5.61,-2.61,1.45,3.6,0]
        skin('root','M270,166 L279,159 L295,159 L305,172 L309,182 L304,182 L290,170 L272,170Z',linen)
        detail('root','M275,165 L286,163 L292,161 L300,168 L289,170Z','#2E2D3C')
        detail('root','M269,167 L278,160 L273,169',null,'#EEAC49',.67)
        detail('root','M301,169 L307,178',null,'#DD8025',.73)
        const spine=part('back',286,160,{r:curve(lean),y:curve(lift,-2.64)})
        paint(spine,'M281,127 L291,127 L294,135 L277,137Z',ink)
        paint(spine,'M278,150 L296,150 L296,161 L278,161Z',linen)
        const shirt='M266,134 Q284,139 299,129 Q307,137 299,145 L300,156 Q292,160 279,159 Q275,154 277,148 Q265,145 266,134Z'
        skin(spine,shirt,linen,'#A45920',.61)
        detail(spine,'M271,136 L280,150 L282,145 L283,156 L290,149 L293,136 L299,143 L298,131 L279,139Z','#29293A')
        detail(spine,'M270,134 L282,137 L286,133 M278,144 L276,155 L279,157 M296,140 L299,145',null,'#EB973C',.82)
        for(const [i,x,y] of [[0,292,158],[1,294,160]]){
            const sash=part('sash'+i,x,y,{r:curve(i?lift:strike,i?17:-16),sy:[1,.86,1.19,.76,1],delay:.065*i})
            const cloth=i?'M293,158 Q320,169 326,183 L314,177 L317,180 Q291,167 293,158Z':
                'M293,158 Q305,165 318,157 Q324,157 329,160 L318,161 Q345,171 345,180 L329,171 C313,153 310,182 293,158Z'
            skin(sash,cloth,[311,158,311,180,'#FF511C','#A4160D','#F94415','#931110'])
            detail(sash,i?'M294,161 L320,176':'M295,159 Q306,165 320,158 L326,159',null,'#FF7833',.61)
        }
        skin('root','M279,157 Q289,153 298,156 L297,160 L279,161Z',[279,158,298,159,fire,'#7B0D0D','#CD2C0D'])
        detail('root','M279,159 Q294,154 298,158',null,'#F33B0F',.64)
        const head=part('hat',286,132,{r:curve(strike,11),y:curve(lift,-1.57)},spine)
        skin(head,'M281,133 L282,128 L290,126 L291,132Z',ink)
        skin(head,'M273,123 Q274,117 283,116 Q285,111 287,116 C311,121 288,138 275,128Z',
            [280,116,292,130,light,'#D77925','#411804','#CC741C'],gold,.68)
        detail(head,'M284,115 Q288,113 290,122 Q284,124 280,120Z',[281,115,286,122,gold,'#6A2A0B'],gold,.53)
        detail(head,'M276,124 Q285,132 297,124 M277,121 Q284,128 296,121 M281,119 L275,125 M288,120 L295,127 M283,123 L282,129',null,'#FEBC58',.71)

        const hot=[255,118,262,116,'#CA5013','#F2AA41','#FFF5BC']
        for(const [i,px,py,ex,ey,hx,hy,fx,fy,sign] of [
            [0,273,136,266,132,258,122,251,107,1],
            [1,298,135,307,127,311,114,311,99,-1]
        ]){
            const action=i?strike:lift
            const shoulder=part('arm'+i,px,py,{r:curve(action,sign*34)},spine)
            const sleeve=i?'M296,133 L304,125 Q311,121 310,133 Q309,138 298,142Z':
                'M275,135 Q261,121 266,141 L278,146Z'
            paint(shoulder,oval(px,py,4.31,3.62),linen)
            skin(shoulder,sleeve,[px-6,py-5,px,py+5,'#8B5122','#231F29','#11121D'],orange,.48)
            detail(shoulder,i?'M297,133 L304,126 Q309,124 310,129 M302,130 L306,132':'M276,136 Q263,124 266,139 M269,134 L271,143',null,gold,.91)
            const fore=part('elbow'+i,ex,ey,{r:curve(action,sign*22)},shoulder)
            paint(fore,oval(ex,ey,2.35,2.6),ink)
            skin(fore,i?'M305,126 Q310,119 309,114 Q312,109 314,113 L309,128Z':
                'M268,130 L260,122 Q258,117 255,121 Q259,129 265,135Z',
                i?[309,117,314,118,light,orange,'#7F2C12']:hot,orange,.64)
            detail(fore,i?'M306,124 L311,114':'M257,122 L265,130',null,light,.72)
            const hand=part('wrist'+i,hx,hy,{r:curve(action,-sign*19)},fore)
            const shovel=i?'M306,98 L315,98 L314,108 L312,109 L312,119 L310,119 L310,109 L307,108Z':
                'M246,108 L254,105 L259,115 L256,117 L260,125 L258,126 L254,117 L251,117Z'
            skin(hand,shovel,[fx-3,fy,fx+3,fy+10,'#8E3009','#A84C10','#E28B2D','#893206'],gold,.66)
            detail(hand,i?'M308,99 L310,107 M313,99 L313,106':'M248,109 L253,116 M253,106 L257,115',null,'#E69029',.64)
            skin(hand,oval(hx,hy,2.97,3.22),[hx,hy-3,hx,hy+3,light,orange,'#911E07'],gold,.42)
            detail(hand,'M'+pt(hx-2,hy-.25)+' L'+pt(hx+2,hy+.68),null,'#A7310B',.72)
            // Cancel the wrist angle, so the molten plume always falls vertically.
            const unroll=action.map((v,k)=>-sign*v*37-lean[k])
            const alpha=i?[1,.56,0,0,0,1,.43,0,.95,.78,.21,1]:[1,.43,0,0,1,.6,0,.06,1,.63,.14,1]
            const spread=i?[1,.72,.12,.16,.34,1,.82,.28,1,.87,.58,1]:[1,.72,.16,.19,1,.83,.27,.17,1,.84,.59,1]
            const fan=part('plume'+i,fx,fy,{a:curve(alpha),r:curve(unroll),sx:curve(spread),sy:curve(spread,.86,.14)},hand)
            const blaze=i?'M306,99 Q288,78 265,79 Q267,62 244,39 Q266,16 295,35 Q279,8 260,19 Q290,4 298,29 Q322,9 343,20 Q324,23 315,41 Q339,26 357,53 L347,47 Q355,56 358,74 Q339,52 328,78 L315,99Z':
                'M246,109 Q219,84 199,140 Q207,112 208,94 L201,103 L195,92 L188,94 L179,109 Q197,46 229,33 Q247,21 260,29 L253,36 Q270,33 277,49 L268,41 Q294,70 301,90 Q272,76 254,107Z'
            skin(fan,blaze,[fx,fy-72,fx,fy,'#05F77119','#0EF98420','#18FFC056','#2DFFFFE3'])
            let weave='',molten='',cores='',tips='',powder=''
            for(let j=0;j<35;j++){
                const k=j/34,heave=(j*7%13)*1.12
                const dx=(i?-94+145*k:-79+132*k),rise=(i?84:66)-heave-36*Math.abs(k-.52)
                const ax=fx+dx*.54,ay=fy-rise,tx=fx+dx,ty=Math.min(ay+27+((j*13)%51)+Math.abs(dx)*.32,tx>258&&tx<304?105:171)
                const src='M'+pt(fx+(j%5)-2,fy+.7)
                const stream=src+' Q'+pt(fx+dx*.15,ay)+' '+pt(ax,ay)+' Q'+pt(tx,ay+1)+' '+pt(tx,ty)
                weave+=stream
                if(j%3===1)molten+=stream
                if(j%2===0)cores+=src+' Q'+pt(fx+dx*.17,fy-rise*.68)+' '+pt(ax,ay)
                tips+='M'+pt(tx,ty-7)+' L'+pt(tx,ty)+' L'+pt(tx-1.33,ty-2)+'Z'
                powder+=fleck(ax,ay,.4+((j*5)%11)*.09)
            }
            line(fan,weave,[fx,fy-63,fx,fy,'#75FFA333','#D6FFB54D','#FFED8A'],.6)
            line(fan,molten,[fx,fy-71,fx,fy,'#97FF5E07','#FBFFAC31','#FFFFB0'],1.08)
            line(fan,cores,[fx,fy-56,fx,fy,'#24FFAA22','#FFFFFFFF'],.76)
            paint(fan,tips,'#F9FFB334')
            paint(fan,powder,'#FFFFC2')
            // Short, broken streaks trace the flight of individual iron droplets.
            for(let row=0;row<3;row++){
                let shower='',salt=''
                for(let j=0;j<51;j++){
                    const span=(i?-103:-78)+(j*37%140)
                    const height=(i?89:74)-(j*71%20)-24*Math.abs(j/50-.5)
                    const p=.09+.87*((row*17+j*41)%67)/66
                    const x=fx+span*p,y=fy-4*height*p*(1-p)+(j%7)+row*1.31
                    const lag=((j*27%16)+3)*.002
                    shower+='M'+pt(x,y)+' L'+pt(x+span*lag,y+height*(8*p-4)*lag)
                    if(j%2===0)salt+='M'+pt(x,y+3)+' L'+pt(x+.66,y+2)+' L'+pt(x+1.43,y+4)+'Z'
                }
                line(fan,shower,row===1?'#FCC353':'#BCF78916',.54+row*.12)
                paint(fan,salt,row===0?light:'#CDFFB844')
            }
            const glare=part('glare'+i,fx,fy,{a:[.58,.24,.83,.51,.97,.37,.58]},fan)
            paint(glare,'M'+pt(fx-4,fy+1)+' Q'+pt(fx,fy-16)+' '+pt(fx+4,fy)+'Z','#FFFEC9')
        }
        for(const [i,x,y] of [[0,255,232],[1,343,228]]){
            const gleam=part('river'+i,x,y,{sx:[.13,.57,1,.42,.92,.13],a:[0,.49,1,.16,.96,0]})
            let shine=''
            for(let k=0;k<8;k++)shine+=fleck(x-10+(k*17%21),y-6+k*1.15,1.83+(k%4)*.85,.33)
            paint(gleam,shine,light)
        }
    },
}

// Each vignette follows a Chinese solar term, in calendar order.
// Camera coordinates stay fixed. A link deeper in a branch may flutter
// independently while its parent follows the weight of fruit or the breeze.
const n = x => Math.round(x*100)/100
const pt = (x,y) => n(x)+','+n(y)
const fleck = (x,y,rx,ry=rx) =>
    'M'+pt(x-rx,y)+'Q'+pt(x,y-1.95*ry)+' '+pt(x+rx,y)+'Q'+pt(x,y+1.95*ry)+' '+pt(x-rx,y)+'Z'
const arc = (x,y,r,a)=>pt(x+Math.cos(a)*r,y+Math.sin(a)*r)
const pi = Math.PI

export default {
    thaw(s) {
        const {describe,part,skin,detail,patch,paint,line,oval}=s
        describe('迎春花颤了颤，冰尖的水珠越坠越长，落进山溪荡出几圈波纹。','凝珠','入水','涟漪',[.23,.5,.71])
        // The sprig swings from the bark. Its five lobes fan out independently.
        patch('M313.7,34.2 L317.5,34 L314.4,43 L316,55.5 L312,55.5 L311.5,52.3 L308,57 L316.1,70 L315,73.5 L309,72 L305,80 L298,79 L297,72 L288,74 L286,68 L292,63 L285.5,55.4 L293,54 L295,50 L302,54 L307.8,48 L307.6,46 L311.6,43Z',
            [300,36,300,79,'#66A8CF','#86BBDE'],-136,-28)
        part('twig',315.8,34.3,{r:[0,4,10,-2,-8,3,6,-1,0]})
        skin('twig','M317,33 C314,41 311.8,48 305,59 L303,59 Q310,48 314,33Z','#45361D')
        skin('twig','M302,58 Q304,54 309,50 L306,59Z M311.6,44 Q315.7,48 314.4,55 Q311.5,52 311.6,44Z M305,53 Q307,49 312.8,46 L309,54Z M308,48 Q309,44 312,44 L310,47Z',
            [304,54,314,49,'#FFC117','#BC8221','#97452B','#AF9529'])
        const petals=[
            ['M303.8,61 Q297,59 295,51.5 Q302,53 303.8,61Z',-7],
            ['M303,61 Q293,65 286.6,56.5 Q294,52.7 303,61Z',-6],
            ['M303.4,60 C301,67 296,74 288.5,71.6 Q288.5,64 303.4,60Z',-5],
            ['M303,60 Q312,74 302.8,78.7 Q295,75 303,60Z',5],
            ['M303.2,59 C309,61.8 314.5,65 314.5,71.7 Q307,71 303.2,59Z',9]
        ]
        petals.forEach(([d,r],i)=>{
            const id='petal'+i
            part(id,303.4,60.2,{r:[0,r,-r*.38,r*.58,0],sx:[1,1.04,.94,1],delay:.025*i},'twig')
            skin(id,d,[302,58,302,74,'#FFD558','#F4B715','#FFF28C'],'#C5900D',.3)
        })
        part('pollen',303.2,60.1,{r:[0,-12,9,-7,6,0],delay:.08},'twig')
        paint('pollen','M303,61 Q304,58 308,62Z','#F6CC2A')
        line('pollen','M303,60 Q302,63 297,65 M303,60 Q302,65 299,67 M303,60 Q299,63 296,63','#FFF1A3',.34)
        paint('pollen',fleck(297,65,.58)+fleck(299,67,.59)+fleck(296,63,.52),'#FFF4AB')
        // Glints follow the two differently cut edges of the ice.
        for (const [i,x,y,dx,dy] of [[0,272,83,-6.5,45],[1,258,97,3.8,46]]) {
            const id='facet'+i
            part(id,x,y,{x:[0,dx*.62,dx],y:[0,dy*.55,dy],a:[0,.9,.23,.92,0],sy:[1,2,.6,1],delay:.1*i})
            paint(id,'M'+pt(x,y-5)+' L'+pt(x+.52,y-.6)+' L'+pt(x+2.4,y)+' L'+pt(x+.6,y+.36)+' L'+pt(x,y+5)+' L'+pt(x-.45,y+.3)+' L'+pt(x-3,y)+' L'+pt(x-.47,y-.51)+'Z','#FDFFFF')
        }
        patch('M261.6,153.6 L265,153.6 Q265,157.3 269,162 C275,179 252,179 257.2,162 Q262,157 261.6,153.6Z',[260,154,260,174,'#9EC7E0','#A5CEE5'],-26,0)
        const water=[258,165,268,171,'#F6FCFF','#306A95','#8ECFF0','#E9FDFF']
        part('drop',263.3,153.4,{
            y:[[0,0],[.29,0],[.35,6],[.39,15],[.43,31],[.46,46],[.485,61],[.51,72],[.54,0],[1,0]],
            sx:[[0,1],[.2,1.09],[.34,.93],[.42,.9],[.474,1],[.5,1.42],[.54,.24],[.72,.5],[.92,1.03],[1,1]],
            sy:[[0,1],[.19,1.1],[.3,1.39],[.384,1.18],[.48,.83],[.5,.21],[.54,.1],[.79,.82],[.91,1.06],[1,1]],
            a:[[0,1],[.48,1],[.5,0],[.54,0],[.61,1],[1,1]]
        })
        skin('drop','M262,153.2 L264.9,153.2 C264,160 269.4,160 269,168 Q268.4,174.4 263.2,174.4 C257.8,174.1 256.3,168.8 258.6,164.1 C260,160.7 263,157.8 262,153.2Z',water,'#456F8B',.36)
        detail('drop','M259,167 Q260,163 262.8,159 Q268.5,164 267.1,167 L265,166 L263,167.5Z','#7E396797')
        detail('drop','M264,173 Q270,169 265.7,162 M258.5,168 Q258.5,173 263,173 M259.6,165 L261,162',null,'#FFFFFF',.75)
        detail('drop',oval(261.2,163.8,.76,1.14),'#FFFFFF')
        part('thread',263.3,153.8,{sy:[[0,1],[.25,1],[.35,4.8],[.384,7.9],[.404,.48],[1,1]],a:[[0,0],[.23,0],[.317,1],[.39,1],[.43,0],[1,0]]})
        paint('thread','M262.4,153 L264.3,153 L263.6,156 L263,156Z',[262,153,264.6,153,'#F4FCFD','#3877A1','#FFFFFF'])
        for (let i=0;i<3;i++) {
            const id='eddy'+i
            part(id,263,229.7,{sx:[[0,.1],[.476,.1],[.64,1.8],[.84,2.74],[1,3]],sy:[[0,.1],[.48,.1],[.74,2.14],[1,3]],a:[[0,0],[.47,0],[.51,1],[.72,.65],[.88,0],[1,0]],delay:i*.106})
            line(id,oval(263,229.7,10.6,2.05),i===1?'#C3F2FF':'#F3FDFF',.47)
        }
        for(let i=0;i<7;i++) {
            const id='splash'+i,dx=(i-3)*4.7,dy=-5-7*(i%2)-2*Math.sin(i)
            part(id,263,230,{x:[[0,0],[.477,0],[.61,dx*.42],[.75,dx]],y:[[0,0],[.477,0],[.583,dy],[.69,0],[1,0]],
                r:[0,0,0,0,dx,-dx,0],a:[[0,0],[.47,0],[.49,1],[.65,.91],[.691,0]],delay:i*.01})
            paint(id,oval(263,230,.52+i%2*.29,1.95-i%3*.51),[263,228,263,232,'#FFFFFF','#81C7E6'],'#FCFFFF',.29)
        }
    },

    ladybug(s) {
        const {describe,part,skin,detail,patch,paint,line,oval}=s
        describe('瓢虫的触角先探出来，红色鞘翅左右分开，藏在下面的薄翅抖了几下。','探风','开甲','振翅',[.16,.39,.61])
        const black='#352723',dark='#261D17',cream='#FBE4C1'
        // A little tuft at the end of each of the jointed feelers.
        for (const [i,x,y,tx,ty,path] of [
            [0,236,68,211,61,'M236,68 Q221,56 211,61'],
            [1,247,62,235,45,'M246.5,62 Q248.8,50.8 235,45']]) {
            const id='feeler'+i
            patch(i?'M243,61 L245,55 L231,44 L236,42 Q251,45 248.7,60Z':'M236,68 Q222,59 210,63 L209,58 Q224,54 237,66Z',cream,-67,0)
            part(id,x,y,{r:i?[0,15,-9,4,7,-12,-3,4,0]:[0,-11,7,-12,8,-8,4,-3,0],delay:i*.054})
            line(id,path,black,1.53)
            line(id,path,'#9B7151',.36)
            paint(id,oval(tx+2,ty-.1,2.58,1.38),[tx,ty-1.5,tx,ty+2,'#AE7650',black])
        }
        patch('M267,78 Q281,62 299,70 C334,78 349,126 321,155 L300,147Z',cream,-144,0)
        line('root','M325.8,158 L318.2,148',black,4.6)
        // The abdomen stays attached to the feet. It is revealed by the
        // lifting shells and receives the shadows of the thin flight wings.
        paint('root','M251,93 Q266,66 298,94 Q340,130 321,152 Q280,161 251,112Z',
            [281,137,305,95,'#372018','#261F1D','#5F443D','#312521'])
        line('root','M267,111 Q285,89 292,91 M278,120 Q291,101 306,101 M288,131 Q307,110 314,114 M294,142 Q305,127 324,128 M305,149 Q319,135 325,137','#A5977664',1.06)
        line('root','M272,112 Q289,92 299,98 M284,123 Q300,105 311,109 M296,135 Q312,117 319,121 M302,145 Q314,132 323,133','#4EA68161',1.5)
        part('nearCover',255,91,{r:[[0,0],[.14,0],[.38,16],[.59,14],[.7,16],[.86,0],[1,0]],
            axis:46,sx:[1,1,.95,.88,.89,.91,.88,1,1],sy:[1,1,.86,.72,.71,.76,.81,1,1]})
        part('farCover',270,78,{r:[[0,0],[.16,0],[.38,-36],[.56,-32],[.73,-36],[.89,0],[1,0]],
            axis:57,sx:[1,1,.92,.81,.81,.8,.8,1,1],sy:[1,1,.9,.81,.83,.74,.88,1,1]})
        const far='M267,78 Q279,66 293,70 C322,76 350,120 322.4,152.7 L318.3,153 Q323,101 267,78Z'
        const near='M245,96 C248,87 265,75 273,78.2 C300.2,83.5 326,128 318.5,152.2 C316,158 290,151 277,141.4 Q241,115 245,96Z'
        skin('farCover',far,[289,70,319,145,'#FF7449','#E02A0B','#A61E0D'],'#DA401F',.5)
        detail('farCover',oval(295,79.4,6.5,4.75)+oval(320,99.8,4.8,6)+oval(328,126.8,3.32,6.12),black)
        detail('farCover','M272,76 Q284,63 305,77 M309,80 Q337,105 332,131',null,'#9BFFDDA3',.85)
        // Unfold translucent hindwings in opposite planes. A long crease and
        // rigid branching ribs explain how they pack back under the elytra.
        for(let i=0;i<2;i++){
            const id='silk'+i
            const beat=t=>Math.sin((t-.32)*pi*16)*Math.min(1,Math.max(0,Math.min(t-.29,.8-t)*11))
            part(id,269,85,{axis:45,sx:t=>.61+.39*Math.max(0,Math.min(1,(t-.27)*8,(.8-t)*8)),
                r:t=>(i?11:-10)+beat(t)*(i?13:13.6),sy:t=>.82-.35*beat(t),
                a:[[0,0],[.28,0],[.38,.9],[.688,1],[.79,0],[1,0]]})
            paint(id,'M269,85 Q308,104 327,144 Q333,162 320,160 Q290,150 269,85Z',
                [316,130,295,145,'#D4F7F5D6','#9DFFDF9F','#89FFB346'],'#FFDEA3',.66)
            line(id,'M270,86 Q300,113 326,156 M270,86 L297,134 L319,159 M291,109 L302,126 L311,119 M309,132 L325,139 M305,140 L312,143 L310,136','#A57D603E',.52)
        }
        skin('nearCover',near,[262,84,289,156,'#F34021','#D2200D','#A11600','#801601'],'#A62A0C',.61)
        detail('nearCover',oval(266,96.5,6.57,6.64)+oval(293,113.2,7.03,6.7)+oval(292,138.5,6.6,6.2),dark)
        detail('nearCover','M246,101 Q253,78 272,79 M252,114 Q266,139 304,151',null,'#79F39067',.73)
        // Hairline loops on the desktop echo the felt, without a bitmap.
        for(const [id,x,y,w,h,tilt] of [['nearCover',280,113,46,21,.79],['farCover',309,101,40,11,.98]]) {
            let fibres=''
            for(let j=1;j<=105;j++){
                const a=j*2.39996,r=Math.sqrt(j/105),u=w*r*Math.cos(a),v=h*r*Math.sin(a)
                const px=x+u*Math.cos(tilt)-v*Math.sin(tilt),py=y+u*Math.sin(tilt)+v*Math.cos(tilt)
                fibres+='M'+pt(px,py)+'Q'+pt(px-2,py-2*Math.sin(j))+' '+pt(px-1,py+2*Math.cos(j))
            }
            detail(id,fibres,null,'#50FFD2A0',.23)
        }
    },

    swallow(s) {
        const {describe,part,skin,patch,detail,oval}=s
        describe('燕子收起两边的长翅掠过屋脊，抬头再振翅，尾叉顺着转弯的方向张开。','折翅','掠水','拔高',[.17,.46,.72])
        const paper='#CEDDC4',night='#242F3A',navy='#1A2D40'
        patch('M201,101 Q206,82 233,83 C240,47 295,22 334,9 Q308,40 299,55 L279,87 Q306,105 358,102 L357,110 L315,113 L354,139 L335,140 Q301,125 267,121 L264,134 Q273,170 289,194 C234,179 210,121 217,112Z',
            paper,-181,0)
        part('turn',248,100,{x:[0,-8,-11,-18,-27,-29,-20,-8,0],y:[0,3,13,23,26,16,2,-2,0],
            r:[0,-3,-9,-5,4,9,3,0],sx:[1,.97,.94,.96,1]})
        // Separate ulna and manus sections. The inner feathers overlap at the
        // wrist while the long primaries lag during the upstroke.
        const billow=[0,.32,1,.52,.16,.94,.33,.08,.87,.27,.03,.11,0]
        for(const side of [-1,1]){
            const up=side<0,id=up?'blue':'grey',tip=id+'Tip'
            const pivot=up?[252,95]:[237,109],wrist=up?[251,72]:[236,137]
            part(id,...pivot,{sy:billow.map(a=>1-.61*a),sx:billow.map(a=>1-.13*a),
                r:billow.map(v=>-side*17*v),delay:up?.012:0},'turn')
            part(tip,...wrist,{r:billow.map(a=>-side*(up?8:12)*a),sy:billow.map(a=>1-.2*a),delay:up?.053:.04},id)
            const d=up?
                'M241,75 Q244,66 264,52 Q294,28 329.3,13.7 Q325,18 310,24 L321,21 Q315,27 304,31 L311,30 L298,39 L303,38 Q297,45 286,49 L294,47 L281,56 L286,54 L277,62 L281,61 L272,69 L280,68 L274,74 L265,83 Q251,72 241,75Z':
                'M225,130 Q234,163 284.4,190.4 L275,181 L277,182 L268,171 L271,173 L262,160 L267,163 L260,150 L262,150 L257,142 L259,141 L256,135 L257,133 L254,128 Q239,121 225,130Z'
            const root=up?'M234,92 Q239,86 239.8,77 Q243,63 261,58 Q282,58 274,76 Q274,86 274,98 L247,97Z':
                'M231,106 Q217,120 229,139 Q239,143 259,137 L256,128 Q264,121 264,115Z'
            skin(tip,d,up?[254,67,285,78,'#252C37','#6F614D','#C2A581','#413832']:[229,132,259,118,'#323136','#746859','#C3AA8D'],night,.36)
            let feathers=''
            for(let k=0;k<9;k++) {
                const u=k/8
                feathers+=up?
                    'M'+pt(244+14*u,71+5*u)+' Q'+pt(266+5*u,46+25*u)+' '+pt(327-53*u,15+54*u):
                    'M'+pt(227+22*u,132-5*u)+' Q'+pt(234+19*u,163-24*u)+' '+pt(282-26*u,189-55*u)
            }
            detail(tip,feathers,null,'#ECCEA5',.57)
            skin(id,root,up?[248,81,272,86,'#182638','#36516C','#263141','#887257']:[234,112,245,140,'#283243','#544F4D','#716253'],'#394250',.34)
            let barbs=''
            for(let k=0;k<7;k++)barbs+=up?'M'+pt(245+k*.6,77+k*1.4)+' Q'+pt(254+k,70+1.8*k)+' '+pt(272,74+k*2.8):'M'+pt(228+k*.7,116+k*1.9)+' Q'+pt(235+k,123+k*1.7)+' '+pt(257,121+2.4*k)
            detail(id,barbs,null,up?'#93537792':'#85CEB793',.56)
        }
        for(const side of [-1,1]) {
            const id=side<0?'upperTail':'lowerTail'
            part(id,278,109,{r:[0,side*3,-side*5,side*4,-side*3,side*6,-side*2,0],delay:side<0?0:.07},'turn')
            skin(id,side<0?'M274,99 Q287,108 318,106 Q348,103 355,106 Q344,104 311,108 L300,110 L305,111 L296,113 L279,109Z':
                'M275,106 Q300,110 304,117 L299,117 Q319,129 349.6,137.7 C326,134 310,121 273,114Z',[284,106,289,119,navy,'#8E7354','#231F25'],night,.25)
            detail(id,side<0?'M284,105 L301,107 L298,109Z':'M278,111 L295,116 L289,117Z','#F5E8CB')
        }
        skin('turn','M205,98 L210.6,95.6 C214,86.2 228,87.3 236,88.7 C257,85.4 277,95 296,112 L288,112 L295,116 L278,115 Q242,122 220,104 L211,98Z',
            [234,88,234,116,navy,'#2D4259','#CCAF89','#F6E8C9'],'#303A40',.32)
        detail('turn','M210,97 Q214,93 220,98 L233,102 L232,109 Q220,105 210,97 M211,95 Q213,91 218,91 L214,95Z','#B74A28')
        detail('turn','M232,108 Q244,94 263,102 L287,115 Q253,121 232,108Z',[238,103,245,116,'#FFFAE9','#E1D0AF'])
        detail('turn','M238,99 Q256,91 290,112 L282,110 L286,114 L280,112 L280,113 L265,106Z',navy)
        detail('turn','M246,96 Q259,94 280,107 M244,98 Q255,95 273,107 M219,91 Q226,88.5 232,91',null,'#64889F',.63)
        detail('turn','M204.6,98.1 Q210,94.1 216.9,98Z','#312C28')
        detail('turn',oval(220.2,94,1.9,1.66),'#151C23','#B6AE90',.32)
        detail('turn',oval(219.6,93.3,.41),'#FFFFFF')
    },

    teatip(s) {
        const {describe,part,skin,patch,detail,paint,line,oval}=s
        describe('茶芽舒开两瓣，沉甸甸的雨珠沿叶脉滚落，卸了劲的老叶向上弹了弹。','舒叶','坠雨','回弹',[.2,.42,.56])
        const fog=[234,123,325,22,'#BFE1CA','#B4D9BE'], vein='#D6E85F', gold='#FFFAB2'
        // The dark spine of the central shoot stays in place above the node.
        patch('M280,83 Q272,50 291,6 Q302,53 288.5,82Z',fog)
        patch('M289,120 C290,66 321,44 355,46 L355,53 C337,64 348,83 309,103 Q297,115 291,131 L288.6,131Z',fog)
        patch('M284,143 L284,115 C268,46 209,67 196,108 L196,118 L207,119 C211,75 262,112 276,134 L280,149Z',
            [239,75,239,143,'#B7DAC1','#BEDFC8'])
        part('spear',284,81,{r:[0,-3,-7,3,5,-3,0]})
        part('slip',284,81,{r:[0,-7,-4,-11,-14,-8,0],sx:[1,1.32,1.16,1]},'spear')
        part('fold',284,81,{r:[0,6,8,3,5,0],sx:[1,1.57,1.5,1],delay:.08},'spear')
        skin('slip','M281.7,81 Q274,53 282.8,32 Q288,19 290.7,8.9 Q288,31 284,81Z',
            [278,46,287,47,'#EBFD98','#B5D422','#548409'],'#EDF5AD',.46)
        skin('fold','M283.1,82 Q283.1,46 290.5,9 Q300.7,55 288,80Z',
            [284,47,295,47,'#486700','#B6CA16','#FAFEAD'],'#BED852',.44)
        detail('slip','M279.2,49 L284.8,43 M279,54 L284,49 M280,63 L283.5,58',null,gold,.36)
        detail('fold','M288,32 L293,36 M287,42 L293.7,47 M286,53 L293,59',null,gold,.4)
        paint('spear','M281.5,77 L284,73 L288.4,77 L287.5,82 Q284,88 281.8,82Z',[282,81,287,81,'#759410','#547702','#7EA005'])
        part('blade',289,124,{r:[0,3,2,-4,-9,2,0],axis:-54,sy:[1,1.11,.92,1.02,1],delay:.051})
        skin('blade','M288.6,127.5 Q292.5,117 291.4,110.8 Q288.4,78 317,60 Q336.4,45.8 352.8,50.2 Q342,51 337.3,64 Q333.3,86.9 307,101 Q296.5,108.3 291.7,127Z',
            [309,81,324,96,'#94CC10','#447E0F','#8AD51C','#FDFB83'],'#B8E253',.42)
        detail('blade','M289,125 Q321,64 345,52',null,vein,1.26)
        detail('blade','M300,106 Q294,92 297,89 M304,99 Q301,80 303,78 M310,90 Q305,75 309,72 M315,83 Q313,66 316,64 M321,75 L325,60 M308,93 Q316,96 325,85 M317,79 Q326,81 334,73 M321,72 Q328,73 339,64',null,vein,.47)
        paint('root','M286,129 Q289,126 292,120 L291,127 L288,132Z',[286,127,291,127,'#537911','#B59141','#B8BD35'])
        part('bladeDrop',329,62,{x:[0,-4,-13,-22,-22,0,0],y:[0,4,14,29,35,0,0],a:[0,.87,1,.9,0,0,0]},'blade')
        paint('bladeDrop',oval(329,62,2.18,2.5),[329,59.6,329,64,'#E2C8EBDA','#664C8A40','#DEF6FFF5'],'#9CFBFFEE',.45)
        paint('bladeDrop',fleck(328.35,61,.49),'#FFFFFF')
        part('broad',284,143,{r:[[0,0],[.17,5],[.34,-7],[.381,-7.1],[.49,11],[.613,-4],[.714,4],[.89,-1.75],[1,0]]})
        skin('broad','M280.5,144.5 C274,119 216,76 204,105.5 L199.6,106.6 C209.4,79.3 236,67 258,81 Q289,106 282.2,134 L286,146Z',
            [247,75,239,115,'#BFD652','#91C609','#719700','#3B770A'],'#D7EE8A',.48)
        detail('broad','M201,105 Q215,78 248,79 Q271,85 282,115 C266,74 208,86 201,105Z',[225,79,226,95,'#B4CF31','#67A646','#A4D666'])
        detail('broad','M203,102 C225,73 287,93 282,132 M202,105 Q221,71 255,85',null,'#EFFB90',1)
        detail('broad','M213,96 C231,85 282,118 283,142',null,'#9DBE4E',1.38)
        detail('broad','M228,95 Q225,89 222,89 M235,98 Q232,91 226,90 M244,101 Q244,91 238,89 M251,104 Q251,94 246,89 M258,109 Q257,97 253,91 M266,116 Q266,105 261,96 M273,122 Q280,112 269,101 M279,132 Q279,124 282,120',null,vein,.48)
        for(const [x,y,r] of [[222,81,3.2],[235,76.5,3.75],[232,86,4.2],[251,77,2.1],[259,81,1.52]]) {
            detail('broad',oval(x,y,r,r*.79),[x,y-r,x,y+r,'#BB56876B','#95EDFDDA','#937AC228','#E3FAFFFF'],'#F1FFD3',.3)
            detail('broad',fleck(x-r*.23,y-r*.5,r*.35,r*.15),'#FFFFFF')
        }
        // Gravity takes over when the bead leaves the tip. Its path is then in
        // world coordinates so the blade can spring back without towing it.
        part('drip',202,105,{
            x:[[0,0],[.17,3.6],[.34,-4.2],[.4,-4.4],[.65,-5.2],[.705,0],[.73,2.7],[.89,-1.14],[1,0]],
            y:[[0,0],[.17,-7],[.34,8.9],[.38,9.4],[.44,31],[.51,83],[.58,147],[.64,0],[.71,-5.8],[.89,2.5],[1,0]],
            sx:[1,.8,1.09,.81,1,.55,.19,.4,.81,1],sy:[1,1,1.15,1.58,1.22,.85,.13,.28,.7,1],
            a:[[0,1],[.57,1],[.58,0],[.67,0],[.74,1],[1,1]]})
        skin('drip','M200,106 L204,104 Q210,115 202,117 C196,116 197.7,110 200,106Z',
            [202,104,202,117,'#94C420','#D0E4DE','#84B7AC','#FAFFFF'],'#7BADA3',.46)
        detail('drip','M201,115.5 Q204,117 205.5,111 M199.5,110 L200.5,108',null,'#FBFFFF',.94)
    },

    crab(s) {
        const {describe,part,skin,patch,paint,detail,oval}=s
        describe('荷叶下的小螃蟹偏过两只眼睛，左钳右钳轮流合拢，末了双钳一起打拍子。','左钳','右钳','合拍',[.212,.445,.727])
        const pond='#022D2C',line='#903B13',lip='#FFB543'
        patch('M188,74 C208,75 232,67 246,75 L246,90 L229,115 L240,146 L239,150 L231,147 L221,141 L205,134 L192,115Z',pond,-135,0)
        patch('M293,81 Q319,74 334,77 L340,95 L342,124 L333,138 L304,147 L298,152 L295,149 L304,129 L320,122 L299,108Z',pond,-172,0)
        patch('M245,103 L262,104 L261,117 L247,120Z M278,103 L293,102 L292,120 L278,117Z',pond,-121,0)
        const upper=[
            'M222.2,95 L225,89 L224,88 L226.2,86.5 L226,85 L228.7,84 L229,82.5 L231,81 Q232,78 236,75.2 C224,69 190,94 198.6,114.9 C201.8,124 221,115 227,102Z',
            'M320.3,100.7 Q320.5,96 318,94 L318.7,92 L317.1,91 L316,88 L314.6,87.8 L314,85 Q312,81 306.7,78 Q327,75.5 337,99.6 Q345,119 332.2,127.3 Q315.7,126 311,107Z']
        const lower=[
            'M219.6,95.3 L224,95 L226.5,92.6 L228,93 L229.3,91.4 L233,91.5 L235.3,89.8 Q238,90 243.6,84.9 Q243,91 226.2,103.1 Q220.3,102.8 219.6,95.3Z',
            'M320.9,102 L318,101 L316.8,99 L313.4,99 L312,97 L309,97 L308.5,95 L306,95 Q300,91 297.3,87.1 Q296,91 311.4,107.1 Q318,109 320.9,102Z']
        for(let i=0;i<2;i++){
            const left=i===0,side=left?1:-1,key=left?'left':'right',leg=key+'Arm',claw=key+'Claw',finger=key+'Dactyl',eye=key+'Eye'
            const [x,y]=left?[210,120]:[326,126], [cx,cy]=left?[221,97]:[318.5,104]
            const amber=[x-14*side,y-11,x+10*side,y+1,'#FC7521','#C63A12','#FFA02C','#FFE079']
            part(leg,left?241:295,150,{r:[0,-7,-5,2,-4,-2,-6,0].map(a=>a*side),delay:i*.07})
            part(claw,x,y,{r:(left?[0,-13,20,8,-10,7,-9,19,-7,0]:[0,-3,8,-6,-21,9,-2,-16,7,0])},leg)
            part(finger,cx,cy,{r:(left?[[0,0],[.14,8],[.205,-28],[.26,-27],[.35,7],[.46,1],[.675,9],[.728,-28],[.808,-25],[1,0]]:
                [[0,0],[.24,-4],[.38,-10],[.443,28],[.52,27],[.59,-6],[.675,-9],[.728,28],[.808,26],[1,0]])},claw)
            skin(leg,left?'M243,149 Q235,143 231,130 Q226,118 219,119 L208,127 Q213,133 225,139 L240,152Z':
                'M294,149 Q310,125 317.8,124 L325,135 Q320,140 297,153Z',
                [x,135,x+4*side,141,'#E75812','#FFA92F','#FAD571'],line,.5)
            skin(leg,left?'M200,120 Q209,113 215,116.5 Q220,120 215,128 Q208,134 200,120Z':
                'M316.5,129 Q318,122 326,121.8 Q341,126 328.9,133.5 Q317,140 316.5,129Z',[x,y-4,x,y+11,'#B14A15','#FEDF89','#F18028'],line,.58)
            skin(claw,upper[i],amber,lip,.51)
            skin(finger,lower[i],[cx,cy,cx+side*18,cy-7,'#FFB74F','#FFE693','#FBC044'],line,.47)
            detail(claw,left?'M209,85 Q210,96 220,95 M215,117 Q221,113 224,108':'M329,88 Q330,101 321,102 M316,118 L324,125',null,line,.67)
            let spots=''
            for(let j=0;j<44;j++){
                const a=j*2.4,r=10.5*Math.sqrt(j/45)
                spots+=fleck(x+side*(1+r*Math.cos(a)),y-14+r*Math.sin(a),.22+.48*Math.sin(j)**2)
            }
            detail(claw,spots,'#DCFDC24F')
            detail(finger,left?'M224,97 Q231,96 238,90':'M316,102 Q308,100 301,92',null,'#FFF6AD',.66)
            detail(leg,left?'M224,138 L232,135 M229,142 L236,141 M234,146 L239,144':
                'M305,145 L301,142 M307,135 L316,143',null,'#A37124',.6)
            const ex=left?252.4:285.9,ey=left?111.6:112.7
            part(eye,left?256:281,121,{r:[0,-20,-12,25,9,0,-11,0],sy:[1,1.11,1,.93,1.06,1],delay:i*.03})
            paint(eye,left?'M254,121 L251,115 L256,114 L258,120Z':'M279,121 L282,114 L287,115 L283,122Z',amber,line,.38)
            skin(eye,oval(ex,ey,4.16,5.62),[ex,ey-4,ex,ey+5,'#351D0E','#1E1809','#462F13'],lip,.56)
            detail(eye,oval(ex-1,ey-3,1.02),'#FFF2C8')
        }
    },

    cicada(s) {
        const {describe,part,skin,patch,detail,paint,line,oval}=s
        describe('金蝉收腹，薄翅从背上缓慢分开，翅脉闪出虹彩，鸣声一落又叠拢。','鸣起','分翅','收声',[.16,.44,.79])
        const brass='#C08B3A', gilt='#FFE2A0',ground='#122B13'
        // Cover the folded wings, leaving the tree trunk and the six feet.
        patch('M266.7,76.9 C224,111 181,159 186,215 Q192,222 211.5,202.5 Q209,242 243,218 Q289,180 307,90 L306,80 L285,96 L263,103Z',ground,-130,0)
        const buzz=t=>Math.sin(16*pi*t)*Math.sin(pi*t)**2
        part('concert',282,101,{r:t=>1.25*buzz(t),axis:27,sx:t=>1-.041*buzz(t),sy:t=>1+.044*buzz(t)})
        // The abdomen seen through both translucent wings is redrawn once.
        const abdomen='M262,96 L282,94 L305,81 C305,118 277,170 259.3,183 L258.4,178 Q244,150 262,96Z'
        paint('concert',abdomen,[252,123,290,138,'#785222','#1E4020','#809949','#DABE61','#524922','#172A12','#59381A'],brass,.82)
        let lamellae='',edges='',specks=''
        for(let i=0;i<8;i++){
            const y=109+i*8.65, x=259-(i<4?i*1.78:7-.68*(i-4)), w=38-1.96*i-.22*i*i
            lamellae+='M'+pt(x,y)+'Q'+pt(x+w*.47,y-4.8)+' '+pt(x+w,y+7)
            edges+='M'+pt(x,y-1)+'Q'+pt(x+w*.47,y-5.65)+' '+pt(x+w,y+6)
            for(let j=1;j<=9;j++) specks+=fleck(x+w*.12+w*.068*j,y-2+2.7*Math.sin(j+i),.19+.21*Math.sin(j*2.71)**2)
        }
        line('concert',lamellae,'#5C3812',1.3)
        line('concert',edges,gilt,.6)
        paint('concert',specks,'#C5FEE495')
        let enamel=''
        for(let j=0;j<161;j++){
            const x=268+11*Math.cos(2.4*j)*Math.sqrt(j/161), y=136+30*Math.sin(2.4*j)*Math.sqrt(j/161)
            enamel+=fleck(x-.18*(y-136),y,.19+.33*Math.sin(j*2.1)**2,.21+.51*Math.sin(j*2)**2)
        }
        paint('concert',enamel,'#AAFFFCB3')
        paint('concert','M260,131 L276,103 L278,107 L270,120 L263,138 L257,154Z M261,158 L265,147 L276,146 L266,153Z','#8881BFCD')
        // A separate fan for each side, with secondary cross-veins stamped
        // between the ribs. Transmitted light colours the exposed abdomen.
        for(const up of [true,false]){
            const id=up?'hind':'fore',px=up?268:306,py=up?78:80
            const fold=t=>Math.sin(pi*t)**2*(.92+.07*Math.sin(pi*13*t))
            part(id,px,py,{r:t=>(up?18:-27)*fold(t)+(up?-1:1)*buzz(t),axis:up?24:30,
                sy:t=>1-.162*fold(t),sx:t=>1+.074*buzz(t),delay:up?.039:0})
            const outer=up?'M268,78 C240,108 201.2,139 192.2,195.3 Q188,220.2 204.5,207.8 Q250,181 268,78Z':
                'M306,80 Q221,145 216.2,212.8 Q214.4,233 236.6,217 Q291,181 308,82Z'
            const enamel=up?[209,153,239,170,'#9D9E9267','#D7636354','#8E484837','#AC716048']:
                [240,135,287,165,'#96EFDEC5','#605CABCD','#59718A73','#5CE5AB9A','#67404132']
            paint(id,outer,enamel,brass,1.02)
            if(up)skin(id,'M268,78 Q196,147 192,197 Q189,217 202,209 L218,196 Q231,156 255,132Z',enamel)
            else skin(id,'M256,172 Q217,208 217.6,222.6 C230,230 264,191 274,177 Q258,186 256,172Z',
                [220,218,257,173,'#8C7565','#677066','#383D34'])
            const network=up?'M268,78 Q212,144 194,211 M268,80 L215,146 L203,208 M266,81 Q229,151 219,198 M198,174 L212,153 Q218,157 226,143 L237,140 M192,197 Q196,201 200,194 L201,199 L208,193 Q212,197 220,187 M230,118 L229,132 L241,123':
                'M306,80 Q238,144 218.7,222 M306,80 Q258,162 222,223 M306,80 C279,157 255,189 226,222 M306,80 Q301,133 239,213 M217,213 Q219,215 226,209 L227,212 L237,209 L236,213 L241,211 L247,210 M222,187 L227,189 L245,169 L248,171 L254,165 L257,171 L269,166 L271,170 L281,164 M229,169 L234,166 L251,149 L257,151 L265,143 L276,140 L281,129 L296,113 M245,137 L247,141 L274,127 L287,108 L298,97'
            line(id,network,'#704615',.84)
            line(id,network,gilt,.37)
            line(id,outer,'#FBCE79',.37)
            part(id+'Flash',px,py,{a:[0,.9,.2,.99,.3,.83,.22,.73,0]},id)
            paint(id+'Flash',up?'M218,135 L255,94 L234,124 L203,165Z M204,172 L201,192 L197,199Z':
                'M240,141 L283,102 L275,117 L229,163Z M221,196 L252,168 L246,177 L219,204Z',
                [230,140,259,157,'#D1FFFCE6','#52B8F6FF','#98FED2CF','#12F7EDCA'])
            skin(id,oval(px,py,up?2.2:3.1),[px-2,py-2,px+2,py+2,gilt,'#392B15','#947942'],brass,.49)
            detail(id,oval(px-.93,py-1,.65),'#FAE4A2')
        }
        for(const [i,x,y,dx] of [[0,307,46,-8],[1,315,48,15]]){
            const id='sensor'+i
            patch(i?'M314,47 L323,39 L333,37 L328,42 L316,49Z':'M306,46 L298,33 L305,35 L309,46Z',ground,-145,0)
            part(id,x,y,{r:[0,-12,8,-5,9,0,-8,0],delay:i*.056})
            line(id,'M'+pt(x,y)+' Q'+pt(x+dx*.3,y-7)+' '+pt(x+dx,y-11+i*2),[x,y,x+dx,y-10,gilt,brass],.41)
        }
    },

    dewweb(s) {
        const {describe,part,skin,detail,paint,patch,line,oval}=s
        describe('一颗银露滑过蛛丝，小圆蛛放线垂下，八条细腿交替牵丝爬回网边。','放线','摆荡','攀回',[.19,.45,.76])
        patch('M272,74 L276,74 L277,121 L299,126 L302,190 L273,194 L247,188 L246,138 L271,119Z','#091236',-123,0)
        const metal='#CAA369',light='#FFE7C3'
        const pay=[[0,0],[.1,-7],[.245,23],[.326,20],[.48,27],[.56,14],[.6,15],[.69,-5],[.73,-4],[.81,-23],[.877,-22],[1,0]]
        part('swing',274.6,73,{r:[0,9,15,8,-11,-17,-3,8,4,0]})
        part('lifeline',274.6,73,{sy:pay.map(([u,v])=>[u,1+v/63.5])},'swing')
        line('lifeline','M274.6,73 Q274.05,95 274.2,136.6','#D4C7CAE3',.28)
        let beads='',gleam=''
        for(let k=0;k<18;k++) {
            const x=274.28+.24*Math.sin(k*4.4),y=77+3.23*k+.6*Math.sin(k*1.4),r=.28+.32*Math.sin(k)**2
            beads+=fleck(x,y,r)
            gleam+=fleck(x-.15,y-.14,.42*r)
        }
        paint('lifeline',beads,'#ABDEDCF9')
        paint('lifeline',gleam,'#FFFCE9')
        part('spider',274,136.3,{y:pay,r:[0,-5,11,-4,-6,8,-8,5,-4,0]},'swing')
        const legs=[
            [267,153,261.4,144,261.9,137,266.6,126.8,-15,12],
            [269,156,263.5,155,259.4,154.6,250.9,166.8,14,24],
            [269,158,266,160.3,261.7,163,260,182.4,-16,-21],
            [270.8,160,268.1,163.7,265.3,168.4,269.5,190.4,12,23]]
        // Four pairs with proximal and distal segments. Alternating the phase
        // of opposite legs keeps their tips from crossing at full extension.
        for(let i=0;i<legs.length;i++)for(const side of [1,-1]){
            const [u,v,k,l,m,b,xx,yy,knee,foot]=legs[i],x=p=>274.2+(p-274.2)*side
            const key='leg'+i+(side>0?'L':'R'),bend=key+'Bend',t0=i*.027+(side<0?.06:0)
            const step=t=>Math.sin(t*pi*9)*Math.sin(t*pi)**.8
            part(key,x(u),v,{r:t=>side*knee*.74*step(t),delay:t0},'spider')
            part(bend,x(m),b,{r:t=>side*foot*.55*step(t),delay:t0+.027},key)
            const tint=[x(m),b,x(xx),yy,'#F6DCBA','#714634','#DDA664','#CDA976']
            line(key,'M'+pt(x(u),v)+' Q'+pt(x(k),l)+' '+pt(x(m),b),[x(u),v,x(m),b,'#EDD8AF','#89603A','#C18B53'],1.31)
            const outer=i===0?[260.9,132]:i===1?[251.4,157.4]:i===2?[255,172]:[262.35,182]
            const px=x(outer[0]),py=outer[1],radius=i===1?.55:.84
            paint(bend,'M'+pt(x(m)-radius,b)+' Q'+pt(px-1.1,py)+' '+pt(x(xx),yy)+' Q'+pt(px+1.53,py)+' '+pt(x(m)+radius,b)+'Z',tint,metal,.19)
            paint(bend,oval(x(m),b,radius+.29),[x(m)-1,b,x(m)+1,b,light,'#624025'])
            let hairs=''
            for(let j=1;j<12;j++){
                const t=j/13,a=1-t,cx=a*a*x(m)+2*a*t*px+t*t*x(xx),cy=a*a*b+2*a*t*py+t*t*yy
                hairs+='M'+pt(cx,cy)+' L'+pt(cx+(j%2?1.32:-1.53),cy+Math.sin(j*8.8))
            }
            line(bend,hairs,'#92FFF6F2',.13)
        }
        const body=[265,143,282,150,'#FFF5BD','#EDA71D','#A25F15','#5C3512']
        skin('spider','M269.1,157 C269.3,150 279,151 279,157 L277,164 Q274,168 271,164Z',body,metal,.43)
        skin('spider','M274,136 C281.4,136 287.8,154.3 274.2,155.5 C260,154 267,137.3 274,136Z',body,light,.43)
        detail('spider','M274,137 L275,139 L274,140 L273,139Z M274,140 L275,142 L274,144 L273,142Z M274,144 L275,147 L274,149 L273,147Z M274,149 L275,151 L274,154 L273,151Z M271,140 L272,144 L269,142Z M269,145 L271,147 L268,148Z M269,149 L272,151 L272,153Z M277,140 L276,144 L279,142Z M279,145 L277,147 L280,148Z M279,149 L276,151 L276,153Z',light)
        detail('spider',oval(273.1,162.8,.7)+oval(275.7,162.8,.7),'#472D24')
        line('spider','M271,163 L272,166 L271,167 M277,163 L276,166 L277,167',metal,.48)
        part('crystal',274.4,75,{x:[28,7,.4,0,0,0],y:[-21,-9,0,18,42,63],a:[0,.84,1,.8,.69,0]},'lifeline')
        paint('crystal',oval(274.4,75,1.24,1.4),[274,74,275,76,'#B0D8F2','#2E4459','#FCF0CA'],'#FDFBF1',.25)
    },

    harvest(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('稻穗沉沉点头，小鼠把米粒送到嘴边，嚼着嚼着，圆耳朵也跟着抖起来。','举到嘴边','咬一口','听风',[.22,.48,.74])
        const gold='#BE7627',rim='#E69A54',sienna='#934018',sky='#FDD1A1'
        patch('M299,43 Q281,5 245,49 L234,49 Q221,66 216,82 L201,87 L193,69 L200,46 L217,19 L246,0 L273,0 Q302,6 303.5,44Z',sky,-122,0)
        part('panicle',300,42,{r:[0,-6,-3,1,-4,-2,1,0],sy:[1,.93,.99,.9,1]})
        part('ear',230,27,{r:[0,.3,-9,7,-6,4,-7,0],delay:.043},'panicle')
        skin('panicle','M297.7,43 Q288,17 280,24 L263,36 L256,31 L244,43 L231,49 L223,22 L228,11 L263,0 L292,4 Q304,16 302,44Z','#00FDD1A1')
        skin('ear','M223,15 L236,17 L245,21 L242,46 L231,49 L210,84 L195,86 L197,52 L208,34Z','#00FDD1A1')
        detail('panicle','M300,42 C294,10 271,2 232,17 M298,36 C291,18 270,7 247,21 M297,35 Q287,10 263,27 M299,36 L301,45 M272,15 L262,21 M275,14 L261,5 M259,11 L239,35 M256,13 L247,34 M295,29 Q291,11 281,8',null,'#975619',1.47)
        detail('ear','M252,12 C222,23 210,51 205,79 M242,14 Q220,30 204,48 M240,20 Q227,42 223,52 M216,46 L202,64 M223,31 L217,57 M238,21 L231,45 M221,40 L210,69 M230,19 L219,27',null,gold,.9)
        const grains=[
            [260,6,7,1.2],[245,10,6,-1],[234,13,7,-2],[261,18,5,-6],[250,18,9,-7],[261,23,6,-5],[268,26,6,-5],[281,9,-4,-2],[289,16,-2,-4],
            [247,32,2,-7],[241,38,3,-7],[235,34,6,-7],[231,43,2,-7],[224,24,7,-6],[232,24,6,-8],[220,24,7,-4],[223,35,4,-8],[217,39,4,-8],
            [207,40,6,-6],[217,53,1,-8],[225,48,3,-7],[208,51,4,-7],[202,64,4,-7],[210,66,2,-8],[205,76,1,-7]]
        let veins=['','']
        grains.forEach(([x,y,dx,dy],i)=>{
            const tier=i<11?0:1,id=tier?'ear':'panicle',a=pt(x-dx,y-dy),b=pt(x+dx,y+dy),d=Math.hypot(dx,dy)
            const t=pt(x+dy*5.25/d,y-dx*5.25/d),u=pt(x-dy*4.6/d,y+dx*4.6/d)
            detail(id,'M'+a+' Q'+t+' '+b+' Q'+u+' '+a+'Z',[x+dy/3,y-dx/3,x-dy/3,y+dx/3,'#F5B14B','#FFE7A1','#E99224'],gold,.36)
            veins[tier]+='M'+a+' Q'+pt(x+dy/d,y-dx/d)+' '+b
        })
        detail('ear',veins[1],null,'#D7B57028',.24)
        detail('panicle',veins[0],null,'#D7B57028',.24)

        // Move the seed and both sets of fingers as a unit; the far thumb
        // closes a little earlier, keeping the grain between the two paws.
        patch('M236,85 L249,86 L250,94 L250,100 L237,99Z',sky,-84,0)
        patch('M249,85.7 Q256,87 259,94 Q268,100 261,101 L251,99 L247,92Z',[249,96,260,99,'#F7D9A8','#E9B07B','#E6A469'],13,16)
        const bites=[0,1,-.37,1,.1,.93,-.42,1,-.6,.67,0]
        part('meal',260.3,96.7,{r:bites.map(v=>v*10.5),x:bites.map(v=>-1.4*v),y:bites.map(v=>-.79*v)})
        part('grain',247.8,93,{r:bites.map(v=>-v*13),delay:.03},'meal')
        skin('meal','M249,93 Q242,85 241,91 Q237.7,98 249,99Z',[241,89,248,97,'#FFEBCA','#DA7550','#B05D30'],sienna,.27)
        skin('grain','M244.5,90 Q245,84 250,85 Q253,92 246,96.4Z',[244,90,251,92,'#E9941A','#FFE370','#B75C17'],gold,.4)
        skin('meal','M248,95 C246,92 251,89 253,90 Q260,96 266,95 Q266,99 262,100 Q253,99 248,95Z',[252,90,253,100,'#FCE2C3','#F29469','#BF6E47'])
        detail('meal','M241,92 Q242,91 244,94 M242,94 Q243,94 244.5,96 M249,92 Q251,91 253,93 M248,94 Q251,93 253,95 M248,96 Q250,95 253,97',null,sienna,.42)
        part('lid',259.3,73,{sy:[[0,1],[.155,1],[.18,.07],[.196,.11],[.22,1],[.63,1],[.656,.06],[.69,.07],[.73,1],[1,1]]})
        patch(oval(259.3,72.95,4.45,4.25),'#BF803F',9.92,-.5)
        detail('root','M255,73 L263,69 M255,75 L264,71 M257,76 L263,73 M258,76 L263,75',null,'#F1B674',.54)
        skin('lid',oval(259.25,72.95,3.94,3.64),[259,69,259,76,'#190F07','#452416','#5E381E'],sienna,.55)
        detail('lid',oval(258.2,71.8,.73),'#FFFADB')
        patch('M276,58 C287,52 297,57 294,69 L295,73 L277,70Z',sky,-147,66)
        part('pinna',282,71,{r:[0,-15,3,5,1,-12,6,0],sy:[1,.76,1,.87,1,1.13,1]})
        patch('M275.5,57.8 L282,62 L293.4,74 L288,77 L274,70Z',[275,58,290,74,'#D78237','#9B5A24'],-5,15)
        let tufts=''
        for(let j=0;j<23;j++){
            const x=277+j*.62,y=61+j*.55+1.3*Math.sin(j*4.7)
            tufts+='M'+pt(x-1,y+.8)+' L'+pt(x+2.6,y-1.12)+' L'+pt(x,y+1.66)+'Z'
        }
        detail('root',tufts,'#BCF1AA66')
        skin('pinna','M276,69 C277,55 289,53 292.4,60 Q296.2,69 283,74 L275,74Z',
            [288,57,281,71,'#F8CF8F','#E69860','#DE805A','#B4491B'],'#BC743E',.52)
        detail('pinna','M279,67 Q284,57 290,60 M281,71 Q286,64 290,66',null,'#F1B282',1.03)
        part('whiskers',242,79,{r:bites.map(v=>9*v)})
        line('whiskers','M242,78 Q235,70 223,70 M241,79 Q225,76 220,82 M241,80 Q228,81 223,88 M242,77 Q238,67 230,63','#93794720',.26)
    },

    persimmon(s) {
        const {describe,part,skin,patch,paint,line,detail,oval}=s
        describe('绣眼鸟啄了两下熟柿子，尾羽翘起，柿蒂上的白霜簌簌落下。','仰头','啄柿','抖羽',[.21,.34,.72])
        const paper='#E5D7CB',chalk='#F5ECE0',wood='#30201C',breast='#EFE1CB'
        patch('M229,111 Q231,101 229,97 Q223,70 247,53 L270,40 L310,40 L321,45 L345,43 L350,55 L340,77 L327,101 L310,105 L296,111 L277,114 Q259,105 246,101 L241,101 L233,111Z',paper,-183,0)
        patch('M317,47 L337,10 L358,10 L358,20 L336,55Z',paper,-165,0)
        line('root','M320,44 Q325,48 332,60 M318,104 L308,95 M289,110 L293,108',wood,2.8)
        const nod=[[0,0],[.165,8],[.237,11],[.335,-4.8],[.388,-2],[.449,4],[.516,-5],[.55,-3],[.673,10],[.76,7],[.93,3],[1,0]]
        part('whiteEye',299,108,{r:nod,x:[0,-1,-2,0,-2,0,-1,0],y:[0,0,2.1,-.4,1.4,0,0]})
        part('tail',324.1,54,{r:[0,-12,-27,-22,-5,-12,-27,-21,-15,-10,0],sy:[1,.92,.94,.89,1],delay:.012},'whiteEye')
        skin('tail','M317,52 L338,19 Q340,16 344,16 Q351,10 350,16 Q357,14 356,19 L335,54Z',
            [327,45,343,17,'#9C8927','#48301A','#3A281A'],wood,.34)
        detail('tail','M322,48 L343,17 M325,49 L349,15 M328,49 L352,16 M332,50 L355,18',null,chalk,.41)
        const outline='M234,99 C225,87 231,63 254,55 Q293,37 320,47 L348,52 Q345,57 339,59 L334,75 L326,94 C317,117 282,116 265,108 Q243,96 234,102Z'
        skin('whiteEye',outline,[264,52,287,115,'#81701A','#A49726','#EFD071','#E4C9A0','#A67C53'],wood,.32)
        detail('whiteEye','M250,57 Q293,37 315,47 Q306,67 289,73 Q281,83 270,97 L259,105 Q244,98 234,101 Q222,76 250,57Z',
            [238,63,275,100,'#A7962D','#56480A','#977D0E','#D1A537'])
        detail('whiteEye','M276,80 Q320,67 337,61 C327,105 310,113 282,113 L264,106Z',[303,72,309,109,'#96764E','#F4E1CF','#DDC7AC','#996D3B'])
        detail('whiteEye','M280,80 Q301,79 311,47 L349,52 C327,68 307,86 280,80Z',[320,50,330,72,'#5A4637','#3A2619','#5A4134'],wood,.34)
        let engraved=''
        for(let j=0;j<9;j++){
            engraved+='M'+pt(287+j*.5,77-j*2.61)+' Q'+pt(306+j*1.8,84-j*3.57)+' '+pt(343-j*4,53-j*.56)
            engraved+='M'+pt(275+j*.5,87+j*2.26)+' Q'+pt(302,92+j*2.5)+' '+pt(333-j*2.48,68+j*3.61)
        }
        detail('whiteEye',engraved,null,'#D9F6EBDA',.46)
        let feathers=''
        for(let j=0;j<112;j++){
            const a=j*2.399,r=Math.sqrt(j/112),x=262+26*Math.cos(a)*r,y=79+19*Math.sin(a)*r-.29*(x-262)
            feathers+='M'+pt(x-2,y+1.75)+' Q'+pt(x-1.5,y)+' '+pt(x+4.9,y-1.7)
        }
        detail('whiteEye',feathers,null,'#C6EEE1AD',.39)
        part('eyelid',246.6,87.8,{sy:[[0,1],[.28,1],[.316,.07],[.38,.1],[.42,1],[.47,1],[.51,.08],[.55,.1],[.59,1],[1,1]]},'whiteEye')
        paint('whiteEye',oval(246.5,87.6,5.1,4.66),chalk)
        line('whiteEye','M243,89 Q245,87.4 250,86',wood,.74)
        skin('eyelid',oval(246.6,87.8,3.48,3.32),wood,'#4A3328',.41)
        detail('eyelid',oval(245.77,86.93,.76),chalk)
        part('mandible',244,94,{r:[[0,0],[.2,0],[.314,-12],[.359,0],[.46,-10],[.52,0],[.71,-7],[.771,0],[1,0]]},'whiteEye')
        paint('mandible','M245,94 Q235,107 231.6,112 Q234,99 245,94Z',wood)
        skin('whiteEye','M246,92 Q235,95 231,112.5 Q236,104 246,92Z',wood)
        line('whiteEye','M242,96 L234,105','#C5AC98',.46)
        // Powder dislodged by the beak passes in front of the ripe fruit.
        for(let i=0;i<7;i++){
            const id='frost'+i,x=227+2.35*i,u=i%2?.316:.51
            part(id,x,112,{x:[[0,0],[u,0],[u+.27,4*i-16]],y:[[0,0],[u,0],[u+.034,-5],[u+.14,7],[u+.34,52]],
                a:[[0,0],[u,0],[u+.014,1],[u+.24,.83],[u+.34,0]],delay:.006*i})
            paint(id,fleck(x,112,.81)+fleck(x-1,114,.46)+fleck(x+.78,110,.31),chalk)
        }
    },

    stoat(s) {
        const {describe,part,skin,patch,paint,detail,line,oval}=s
        describe('白鼬拢起前爪扑进松雪，腰背一弓，后腿蹬开，黑尾巴又在空中划了个弯。','探爪','落雪','跃起',[.145,.32,.715])
        const ash='#846D79',fir='#20314A',pearl='#FFFAF4'
        patch('M169,129 L184,102 L239,102 Q260,77 284,78 C300,23 363,42 344,87 L316,77 L306,90 Q331,100 340,132 L303,133 L274,122 Q243,159 201,164 L181,157Z',
            [206,64,315,133,'#A1D2FC','#9DCDFB'])
        // The shoulder lands first. As the feet collect under the chest, the
        // loin pivots and uncurls; the rear paws are the last to leave the snow.
        part('leap',249,119,{x:[0,-7,-13,-12,-7,-3,0,0,-3,0],
            y:[[0,0],[.13,13],[.24,37],[.31,44],[.37,49],[.435,55],[.525,39],[.63,-4],[.747,-28],[.84,-24],[1,0]],
            r:[0,-4,-6,-2,7,12,7,3,-1,0]})
        part('shoulder',250,119,{r:[0,-4,-3,-1,20,18,12,7,2,0],sx:[1,.94,.84,.96,1]},'leap')
        part('hip',248,121,{r:[0,-5,-2,13,17,-6,-11,-5,0],sx:[1,.97,.76,.8,.92,1,1.02,1]},'leap')
        const paw=(id,p,trace,parent,rx,ry,turns,fold,back=false)=>{
            part(id,...p,{r:turns,sy:fold,delay:back?.03:0},parent)
            skin(id,trace,[p[0],p[1],rx,ry,'#C1CAE4','#D8DCEF','#FFF5EC','#AD8293'],null)
            const a=back?-1:1
            detail(id,'M'+pt(rx+3*a,ry-1)+' Q'+pt(rx+a,ry-3)+' '+pt(rx,ry+1)+' M'+pt(rx+6*a,ry-2)+' Q'+pt(rx+4*a,ry-4)+' '+pt(rx+3*a,ry),null,ash,.4)
            detail(id,fleck(rx,ry,.76,.42)+fleck(rx+2*a,ry-.7,.52),ash)
        }
        paw('farHind',[298,109],'M290,114 L303,104 Q320,115 322.8,129 Q320,133 311,126Z',
            'hip',321,130,[0,-4,9,23,45,16,6,-7,-12,0],[1,.87,1.24,.93,1],true)
        paw('farFront',[223,125],'M222,122 L230,131 Q218,145 200,150 Q193,156 188.7,152 Q187.8,148 194,146 L211,136Z',
            'shoulder',189.5,152,[0,-4,-21,-52,-64,-19,3,13,6,0],[1,.95,.8,1])
        part('tail',293.6,88,{r:[0,-11,5,-17,-28,-36,2,12,-6,0],sy:[1,.91,1.13,.87,1]},'hip')
        part('tip',316,60,{r:[0,-20,-14,4,26,43,-11,-29,4,0],delay:.061},'tail')
        skin('tail','M286,87 C300,77 291,59 315,53.2 L322,65 C299,71 316,91 290,93Z',
            [294,70,308,80,pearl,'#C9CBE3','#96AAD6'])
        skin('tip','M310,55 Q333,42 341,65 L343,63 L341,70 L342,73 Q329,65 316,66 L311,63Z',
            [314,55,336,61,'#C3CBD9','#39456A','#17182C','#384667'])
        let tuft=''
        for(let i=0;i<16;i++)tuft+='M'+pt(313+.2*i,52+i*.89)+' Q'+pt(334,47+i*.69)+' '+pt(339+4*Math.sin(i),61+i*.81)
        detail('tip',tuft,null,'#76596282',.54)
        skin('hip','M238,113 Q259,81 285,85 Q306,87 313,106 Q315,123 275,117 Q258,124 248,133Z',
            [270,84,276,121,pearl,'#F6EBEB','#BECDE9','#9FB4DD','#FBEBE3'])
        paw('nearHind',[302,105],'M293,96 C311,105 320,100 334.7,125 L334,130 Q330,131 325,126 L313,115 Q288,121 293,96Z',
            'hip',333,129,[0,3,-2,25,67,7,-1,-14,-2,0],[1,1,.91,1.24,1.05,1],true)
        skin('shoulder','M218,111 C245,109 246,106 257,96 Q271,99 266,119 Q253,143 221,141 L214,124Z',
            [229,107,237,141,pearl,'#D1D6ED','#B0BBDB','#A2B3DB','#FCF0EC'])
        paw('nearFront',[235,129],'M235,117 Q224,137 206,149 Q199,151 202,156 Q206,162 216,153 Q260,130 235,117Z',
            'shoulder',203.5,156,[0,-3,-20,-48,-65,-30,5,7,3,0],[1,.97,.9,1])
        part('chin',224.5,122,{r:[0,-6,-17,-4,11,4,-8,1,0]},'shoulder')
        skin('chin','M194,135 L194,127 Q194,120 198,114 Q198,108 204,110 Q217,103 232,110 Q238,118 234,124 Q228,133 211,134 Q196,142 194,135Z',
            [203,109,224,135,'#FFFDF7','#EEE6E6','#BCCAE8','#B6ABC6','#FFEEE0'])
        detail('chin','M194.3,134 C207,140 208,127 224,130 C213,129 211,138 195,138Z',pearl)
        detail('chin','M208,118 Q209,108 217,112 L220,119 Q214,115 208,118Z',[209,113,218,117,'#C8C8DD','#C4766E','#DFACA8'])
        detail('chin',oval(203.9,128,2.45,2.29)+oval(195,127.3,.58,1.2)+oval(196.2,136.5,1.7,1),fir)
        detail('chin',oval(204.4,127.3,.82),'#F9FFFF')
        detail('chin','M196,136 L200,136 L203,135',null,ash,.47)
        line('chin','M197,135 Q189,130 181,134 M197,135 Q188,129 181,130 M198,136 Q191,134 185,140 M200,136 Q210,134 219,138 M201,136 L217,133','#E6FFFFFF',.24)
        // Soft guard hairs, grouped by the bone they travel with.
        for (const [id,x,y,dx,dy,w,h] of [
            ['hip',258,98,26,-8,7,-3],['nearFront',218,142,19,-12,-4,5],
            ['nearHind',300,104,20,9,-5,-3],['chin',217,110,14,5,2,-3],
            ['shoulder',222,118,30,-10,6,-3],['tail',293,85,17,-22,4,-2]
        ]){
            let strands=''
            for(let j=0;j<48;j++){
                const u=j/48,a=x+dx*u+Math.sin(j),b=y+dy*u+3*Math.cos(j*13)
                strands+='M'+pt(a,b)+' Q'+pt(a+w*.43,b+h*.3)+' '+pt(a+w,b+h)
            }
            detail(id,strands,null,'#9DF9F7F5',.37)
        }
        // The bursts come from two distinct ground contacts.
        for (let j=0;j<6;j++){
            let flakes=''
            const id='powder'+j,x=j<4?216+j*4:267+j*2,y=j<4?217:202,r=8+j*2
            for(let k=1;k<=20;k++)flakes+=fleck(x+r*Math.cos(2.4*k)*Math.sqrt(k/20),y+r*.65*Math.sin(2.4*k),.33+(k%5)*.27)
            part(id,x,y,{x:[[0,0],[.24,0],[.56,(j-1.65)*13]],y:[[0,0],[.24,0],[.352,-15-j*3],[.537,0]],
                a:[[0,0],[.245,0],[.308,.95],[.4,.79],[.536,0]],sx:[1,.45,1.28,1.53],delay:j*.045})
            paint(id,flakes,[x,y-12,x,y+14,'#FFFFFF','#DFE9FB'])
        }
    },
}

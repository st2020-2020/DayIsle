// Original stills are in the matching atlas folder. Local joint pivots and
// hand-drawn surfaces use the shared 360 by 240 picture coordinates.
const n = x => Math.round(x*100)/100
const pt = (x,y) => n(x)+','+n(y)
const pi = Math.PI
const arc = (x,y,r,a)=>pt(x+Math.cos(a)*r,y+Math.sin(a)*r)
const fleck = (x,y,rx,ry=rx) =>
    'M'+pt(x-rx,y)+' Q'+pt(x,y-1.95*ry)+' '+pt(x+rx,y)+' Q'+pt(x,y+1.95*ry)+' '+pt(x-rx,y)+'Z'

export default {

    wmhairpin(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('簪头的蝶翼一拢一舒，金链顺势荡开，两颗水滴在不同的时刻折出虹光。','蝶翼合拢','流苏轻荡','流光归位',[.271,.482,.778])
        const gold='#FFBF57',edge='#CE7623',ivory='#FFF3CC'
        const velvet=[271,12,271,191,'#390517','#40061A','#44071D','#480A21']
        patch('M195,7 L354,7 L329,72 L328,108 L301,109 L281,89 L269,92 L268,188 L256,187 L256,152 L246,151 L244,108 L218,107 L204,62Z',velvet)
        patch('M270,80 L278,65 L345,190 L340,192Z',[299,80,340,192,'#41071D','#42071E','#45081F','#47091F','#480A21','#4E1026'])
        const pin=part('needle',274,59,{r:[0,-2.51,4,-3.44,1.62,-.75,0],y:[0,-1.36,1.12,-.9,1,0]})
        const rod='M273,69 Q277,67 284,81 L342,189.48 Q322,158 276,78Z'
        skin(pin,rod,[278,78,283,75,'#A4510D','#F3A134','#FFE393','#BF640E'],edge,.53)
        detail(pin,'M280,79 L339,184',null,ivory,.81)
        const pearl=[270,56,278,56,'#A05440','#EDA57D','#FFF1CC','#CC7147']
        line(pin,'M271,69 Q268,91 261.92,89 Q259,98 251.86,96.5 M274,75 Q264,95 251.86,96.5',gold,.45)
        for(let j=0;j<2;j++){
            const x=j?261.89:251.84,b=j?89.73:97.42
            const links=j?[b,111.25,146.8,166.42]:[b,125.59,132.7]
            let up=pin
            const petals=(u,v)=>{
                let flowers=''
                for(let k=0;k<5;k++)flowers+=oval(u+Math.cos(.4*pi*k)*1.62,v+Math.sin(.4*pi*k)*1.61,1.09)
                return flowers
            }
            for(let k=1;k<links.length;k++){
                const y=links[k-1],end=links[k]
                const hinge=part('chain'+j+k,x,y,{r:[0,15.8,-17,12,-4,2,0].map(v=>v*(j?.82:1)/(k*k)),delay:.037*k+j*.032},up)
                skin(hinge,'M'+pt(x-.78,y)+' L'+pt(x+.78,y)+' L'+pt(x+.78,end)+' L'+pt(x-.78,end)+'Z','#CC7E26')
                let rings=''
                for(let py=y+1;py<end;py+=1.95)rings+=oval(x,py,.55,1.03)
                detail(hinge,rings,null,ivory,.34)
                if(k<links.length-1){
                    skin(hinge,oval(x,end,2.3),gold)
                    detail(hinge,petals(x,end),gold,edge,.35)
                    detail(hinge,oval(x,end,.93),ivory)
                }
                up=hinge
            }
            const y=links.at(-1),h=j?18.32:14.21,w=j?5.6:4.22
            const drop=part('drop'+j,x,y,{r:[0,12,-8,8,-3,0],sx:[1,.72,.96,.56,1,.82,1],delay:j*.071+.09},up)
            const gem='M'+pt(x,y)+' C'+pt(x+w*.72,y+7)+' '+pt(x+w*1.4,y+h-4)+' '+pt(x,y+h)+
                ' C'+pt(x-w*1.47,y+h-4)+' '+pt(x-w*.76,y+7)+' '+pt(x,y)+'Z'
            skin(drop,gem,[x-3,y+2,x+3,y+h,'#FFB34E','#5573A0','#6F81AE','#EECDB9','#FFFDBA'],gold,.71)
            detail(drop,'M'+pt(x,y+1)+' L'+pt(x-2,y+h*.61)+' L'+pt(x,y+h)+' L'+pt(x+2.3,y+h*.6)+'Z','#BFFEEEF3')
            const shine=part('glint'+j,x,y+h*.8,{a:[0,.77,.04,.21,.94,0],delay:.23*j},drop)
            const v=y+h*.8
            paint(shine,'M'+pt(x-6,v)+' L'+pt(x-1,v-.68)+' L'+pt(x,v-7)+' L'+pt(x+.72,v-.78)+' L'+pt(x+6,v)+' L'+pt(x+.86,v+.65)+' L'+pt(x,v+8)+' L'+pt(x-1,v+.68)+'Z',ivory)
        }
        const mirror=(str,j)=>j?str.replace(/([0-9.]+),/g,(_,x)=>n(548-x)+','):str
        for(let j=0;j<2;j++){
            const sign=j?1:-1,x=274+sign*4
            const hind=part('hind'+j,x,61,{r:[0,6,9,-3,8,3,0].map(u=>u*sign),
                sx:[1,.87,.3,.99,.7,.43,.9,1],sy:[1,.98,.82,1.04,.84,.97,1],delay:.024+j*.019},pin)
            const fore=part('fore'+j,x,57,{r:[0,3.3,-6.42,2.95,-5.5,1,0].map(u=>u*sign),
                sx:[1,.8,.19,.99,.73,.27,1.01,1],sy:[1,1.02,.78,.99,.91,.82,1.01,1],delay:j*.018},pin)
            const lower='M270,59 Q230,59 222.56,73 C222,81 216,84 225,88 Q226,100 230.51,104 Q233,98 239,98 L246.35,95 Q257,96 263,79 Q267,69 270,59Z'
            const upper='M269,52 C254,25 250,30 235,20 C213,8 201,13 200.39,18.3 C214,23 199,33 212.5,42 Q214,56 220.5,59 C234,73 243,59 270,60Z'
            skin(hind,mirror(lower,j),[x,64,x+sign*39,102,'#644996','#9452A4','#EE9499','#FFE5A2'],gold,.78)
            detail(hind,mirror('M268,62 Q242,64 239,77 Q255,74 268,62Z M265,62 Q224,62 223,78 Q238,72 265,62Z',j),'#2B5389',gold,.57)
            detail(hind,mirror('M269,61 C250,68 252,89 230,103 Q228,88 240,79 M266,62 Q247,92 258,86 M267,61 Q240,72 221,84 M269,63 Q261,72 246,95',j),null,ivory,.62)
            skin(fore,mirror(upper,j),[x,56,x+sign*52,15,'#9C71C1','#414E86','#65B7C5','#32528E','#122961'],gold,.82)
            detail(fore,mirror('M269,57 C245,55 213,27 223,20 C234,12 258,34 269,57Z',j),[x,53,x+sign*31,17,'#515994','#8BC3C2','#A3DFCF','#49A0AA'],gold,.53)
            detail(fore,mirror('M268,59 C246,49 229,47 230,57 Q232,67 251,60Z',j),'#CB83C2',gold,.58)
            detail(fore,mirror('M267,55 Q224,13 217,23 Q215,31 226,33 Q242,42 267,55 M244,38 Q229,24 216,31 Q207,43 222,39 Q239,40 266,56 M230,17 Q252,29 258,50 M266,58 Q241,51 231,58',j),null,gold,.54)
            for(const [k,[a,b]] of [[224,46],[236,89],[240,55]].entries()){
                const u=j?548-a:a,v=k?3:4.34,g=k===1?hind:fore
                let blossom=''
                for(let m=0;m<5;m++)blossom+=oval(u+Math.cos(m*.4*pi)*v*.8,b+Math.sin(m*.4*pi)*v*.8,v*.53)
                detail(g,blossom,'#FFE6CD',gold,.37)
                detail(g,oval(u,b,1.55),'#D47224')
            }
            const feel=part('antenna'+j,x,44,{r:[0,8,-16,11,-5,3,0].map(v=>sign*v),delay:j*.051},pin)
            line(feel,mirror('M272,42 C270,29 260,16 251,21 Q249,23 253,23',j),gold,.68)
            paint(feel,oval(j?294:254,20.69,1.43),ivory,edge,.48)
        }
        const spine='M270,46 Q266,40 272,40 L274,42 Q282,38 278,46 Q283,58 278,64 Q278,76 274,83.2 Q270,80 269,62 Q267,54 270,46Z'
        skin(pin,spine,pearl,gold,.58)
        for(const [x,y,r] of [[271,43,2.88],[277,43,2.88],[274,55,5.72],[274,69,4.36],[274,77,2.67]]){
            detail(pin,oval(x,y,r,y===55?7.71:r),[x-r,y,x+r,y,'#D38054','#FFF4DE','#D9926A'],gold,.69)
            detail(pin,oval(x-r*.31,y-r*.33,r*.34),'#FFF7D5')
        }
    },


    wmkaleidoscope(s) {
        const {describe,part,skin,paint,detail,line,oval}=s
        describe('三圈彩玻璃以各自的速度转动，螺钿花瓣依次合向红宝石，折射的彩光扫过远山。','外圈启动','花瓣合拢','玻璃重合',[.216,.501,.756])
        const x=268.64,y=92.35,P=(r,a)=>arc(x,y,r,a)
        const edge='#EFB53F',dark='#B36217',ivory='#FFF4BF'
        const facets=part('facets',x,y,{r:[0,14,39,62,87,99,45,0]})
        skin(facets,oval(x,y,69.17),[x-60,y-29,x+63,y+31,'#17472D','#32814D','#08412C','#007654'],edge,.49)
        let sun='',reflections='',lead='',glows=''
        for(let j=0;j<17;j++){
            const a=j*2*pi/17-pi/2
            sun+='M'+P(69.2,a)+' L'+P(56.42,a-.17)+' L'+P(56.42,a+.17)+'Z'
            lead+='M'+P(69.2,a)+' L'+P(56.42,a-.17)+' M'+P(69.2,a)+' L'+P(56.42,a+.17)
            reflections+='M'+P(60,a+.18)+' L'+P(65,a+.09)+' L'+P(66,a+.2)+'Z M'+P(67,a)+' L'+P(59,a-.08)+' L'+P(60,a+.04)+'Z'
            glows+='M'+P(60,a+.08)+' L'+P(60,a-.061)+' L'+P(58.5,a)+'Z'
        }
        detail(facets,sun,[200,92,337,72,'#F6A713','#FFF09B','#FFD951','#DF880A'])
        detail(facets,lead,null,dark,.95)
        detail(facets,reflections,'#62FFFFBD')
        detail(facets,glows,'#E4FFFDB8')
        const flecks=part('shimmer',x,y,{a:[0,.25,.85,.05,.46,.03,.65,0]},facets)
        paint(flecks,reflections,'#76FFF6CC')
        const gems=part('petalGlass',x,y,{r:[0,-9,-44,-68,-87,-63,-15,0]})
        skin(gems,oval(x,y,57.97),[230,47,317,116,'#BE799C','#D89BBA','#676AA2','#B87DA5'],edge,1.51)
        const tiles=['','']
        let bevel='',veins='',mirror=''
        for(let j=0;j<16;j++){
            const a=j*pi/8
            tiles[j%2]+='M'+P(56.17,a)+' L'+P(36,a-.274)+' L'+P(32,a)+' L'+P(36,a+.274)+'Z'
            bevel+='M'+P(56,a)+' L'+P(37,a-.27)+' L'+P(43,a)+'Z'
            mirror+='M'+P(39,a-.147)+' L'+P(38,a+.218)+' L'+P(44,a+.073)+'Z'
            veins+='M'+P(56.2,a)+' L'+P(32.3,a-.31)+' M'+P(56.2,a)+' L'+P(32.3,a+.31)
        }
        detail(gems,tiles[0],[234,53,302,130,'#087A9E','#11A6C2','#2BCEDC','#117595'])
        detail(gems,tiles[1],[230,61,299,139,'#B7365F','#FF82A4','#E1688D','#F79CB1'])
        detail(gems,bevel,'#6EFCF7FF')
        detail(gems,mirror,'#99FEF8FA')
        detail(gems,veins,null,edge,.91)
        const rays=part('refract',x,y,{a:[0,.76,0,.26,.82,.13,.68,0]},gems)
        paint(rays,mirror,'#94DBF7FF')
        const iris=part('iris',x,y,{r:[0,9,57,49,11,5,0]})
        paint(iris,oval(x,y,35.42),[245,66,297,120,'#7E0F3E','#E6364F','#A70744','#E14B5F'],edge,1.63)
        let shadow='',relief=''
        for(let j=0;j<16;j++){
            const a=j*pi/8
            relief+='M'+P(18,a-.23)+' L'+P(33,a)+' L'+P(27,a+.17)+'Z'
            shadow+='M'+P(27,a+.17)+' L'+P(33,a)+' L'+P(33,a+.29)+'Z'
        }
        paint(iris,shadow,'#8F710A2A')
        paint(iris,relief,'#6BFF898F')
        line(iris,relief,'#61FFD07F',.51)
        for(let j=0;j<8;j++){
            const a=j*pi*.25
            const leaf=part('pearl'+j,x+11*Math.cos(a),y+11*Math.sin(a),{
                axis:a*180/pi,r:[0,2,8,18,13,2,0],sx:[1,.91,.776,.37,.86,.99,1],sy:[1,1,.85,.68,.9,1,1],delay:j*.019},iris)
            const form='M'+P(9,a)+' Q'+P(25,a-.679)+' '+P(34.44,a)+' Q'+P(25,a+.679)+' '+P(9,a)+'Z'
            skin(leaf,form,[x,y,x+31*Math.cos(a),y+31*Math.sin(a),'#EAB58D','#ECD8AF','#FFFAE4','#D0C0D7','#FFF6D4'],dark,.87)
            detail(leaf,'M'+P(11,a)+' L'+P(23,a-.23)+' L'+P(33,a)+' L'+P(24,a+.11)+'Z','#B5D3EDF0')
            detail(leaf,'M'+P(16,a)+' L'+P(31,a)+' L'+P(23,a+.19)+'Z',ivory)
        }
        const ruby=part('ruby',x,y,{r:[0,21,44,57,22,0],sx:[1,1.01,.95,1.32,1,.98,1],sy:[1,1.01,.95,1.32,1,.98,1]})
        skin(ruby,oval(x,y,12.56),[257,79,282,101,'#EF4D71','#B80136','#8F003F','#DD062A'],edge,1.35)
        detail(ruby,'M258,94 L262,85 L270,87 L266,99Z M271,81 L278,89 L274,93 L267,85Z','#66FFD9F1')
        detail(ruby,oval(274,85,2.44,1.54),ivory)
        const spectrum=part('spectrum',268,164,{r:[0,16,1,-13,11,0],sx:[1,1.04,.82,1.22,.88,1],a:[0,.74,.54,.87,.13,.92,0]})
        for(let k=0;k<7;k++){
            const c=['F15F6B','FF9B3D','FFCC4A','CBED86','81FFFE','6682FF','CD85FF'][k]
            const u=266+(k-3)*15
            paint(spectrum,'M269,163 L'+pt(u-15,192)+' L'+pt(u+16,192)+'Z',[268,164,268,192,'#B4'+c,'#00'+c])
        }
        line(spectrum,'M252,165 Q268,163 287,165',ivory,1.29)
    },


    wmopalizard(s) {
        const {describe,part,skin,paint,detail,oval,patch,line}=s
        describe('欧泊色的小变色龙转眼瞄准飞虫，弹舌捉了个空。虫子绕过头顶，尾巴悄悄卷紧。','转眼追踪','舌尖弹出','飞虫逃走',[.222,.443,.629])
        const sun='#E7F485',gold='#C67935',brown='#633617'
        patch('M174,94 L191,92 L193,108 L173,111Z',sun,-39,0)
        patch('M192,106 Q207,85 218,82 Q239,62 252,66 L245,113 Q240,132 192,106Z',[217,72,208,114,'#E6F489','#E6F289','#E3F384'],-104,0)
        patch('M298,146 L330,145 L342,149 L353.6,161.8 L349,175 C340,194 313,196 298,180Z',
            [304,149,306,190,'#D5E87A','#D4E97A','#CDE674'])
        skin('root','M317,141 Q334,144 339.3,146 L339.6,156.54 Q325,144 316,146.2Z',
            [331,144,327,151,'#91564A','#743F29','#612F1D'])
        detail('root','M316,142.17 L339,149.47',null,'#D07D53',1.22)
        const scales=[306,180,324,146,'#8CAF2D','#F9A381','#8BD43F','#EAD775','#5B9824']
        const tail=part('coil',350,155.56,{r:[0,-4,-11.2,2,-7,-5,0],sx:[1,.86,.923,.761,.86,.94,1],sy:[1,.932,.82,.86,.774,.98,1]})
        skin(tail,'M338,151 C354.4,179 307,185 312,164 Q310,156 320,154 C310,166 321,172 334,167 Q345,161 332,149 C314,137 288,159 305,180 C319,197 353.76,187 355,149Z',
            scales,'#806A27',.5)
        skin(tail,'M341,151 C351,182 308,187 311,162 C313,149 333,151 330,164 C329,171 320,168 324,163 Q337,171 335,155 Q349,173 319,178 Q303,173 308,155 Q321,142 338,151Z',scales)
        const center=part('spiral',323,162,{r:[0,13,37,21,-8,5,0]},tail)
        skin(center,oval(323,161.83,11.7,10.79),[311,154,337,172,'#FDF294','#ADBF3B','#648C30'])
        detail(tail,'M346.73,151 C351.4,175 313,194 305,169 C297,147 335,140 334,161',null,'#C5DB5F',5.13)
        detail(center,'M322,163 Q325,162 322,161 C319,160 319,166 324,166 C330,166 331,155 323,155 C311,155 309,174 329,171',null,brown,.71)
        let dots=''
        for(let k=0;k<42;k++){
            const r=2+k*.31,a=.34*k
            dots+=fleck(322.5+Math.cos(a)*r,162+Math.sin(a)*r,.63)
        }
        detail(center,dots,'#FFF6BA')
        paint('root','M228,107 Q232,89 252,80 Q257,105 247,115 Q234,116 228,107Z',
            [235,86,244,116,'#A3C434','#9ABA2A','#8EB14F','#C9B745'])
        let collar=''
        for(let k=0;k<41;k++)collar+=fleck(235+(k*11)%14,91+(k*7)%20,.84)
        paint('root',collar,'#6BD8FFF1')
        skin('root','M242,114 Q243,89 250,79 Q257,81 264,89 L258,115 Q245,116 242,114Z','#13A1AF43')
        const flush=part('colour',290,95,{a:[0,.3,.72,.1,.78,0]})
        paint(flush,'M248,82 Q290,51 328,86 L345,121 L323,111 Q309,95 299,115 Q270,104 251,97Z',
            [249,103,337,89,'#506ACD81','#99F2BE7E','#AA63DCC4','#AA89B8D5','#66FDE5A7'])
        const insect=part('midge',185,102,{
            x:[[0,0],[.158,-8.1],[.271,2.6],[.377,-7],[.416,-8],[.517,15],[.653,51],[.834,-1],[1,0]],
            y:[[0,0],[.16,4],[.266,-7],[.377,6],[.411,-14],[.548,-32],[.635,-46],[.831,-19],[1,0]],
            r:[0,19,-31,20,-25,2,18,41,0]})
        for(const i of [0,1]){
            const wing=part('wing'+i,185.79,102,{r:[0,-15,22,-31,5,-23,25,-29,19,-16,0],sy:[1,.36,1,.24,1,.42,1,.28,1,.3,1],delay:i*.033},insect)
            skin(wing,i?'M186,101 Q181,91 181,97 Q181,99 186,101Z':'M186,102 Q175,94 178,100Z','#D9FFFFF4','#F37B31',.34)
        }
        skin(insect,'M180,105 Q183,99 188,101 Q190,103 180,105Z','#D9260D',gold,.43)
        detail(insect,oval(186.7,101.5,.79),brown)
        const head=part('skull',242.93,106.73,{
            x:[[0,0],[.19,1],[.361,2],[.438,-6],[.526,2],[.739,-1],[1,0]],y:[0,1.81,.54,-1.21,-4,-1,0],
            r:[[0,0],[.171,-5],[.273,6],[.38,-4.4],[.447,-5],[.619,21],[.787,8],[1,0]]})
        const lining='M197,103 Q216,96 234,106 Q227,117 198,107Z'
        paint(head,lining,'#813B2D')
        const tongue=part('tongue',220,105,{sx:[[0,.06],[.353,.06],[.391,.54],[.435,1],[.452,1],[.514,.08]],sy:[1,.7,1,.72,1],
            a:[[0,0],[.344,0],[.361,1],[.487,1],[.509,0]]},head)
        paint(tongue,'M220,104 L179,101 Q174,101 175,104 Q178,107 181,104 L220,107Z',
            [199,101,199,107,'#C4342D','#FF9B85','#E04056'])
        const jaw=part('chin',232,107,{r:[[0,0],[.329,0],[.405,-15],[.468,-11],[.533,0],[.668,-3],[.754,0]]},head)
        skin(jaw,'M197.38,104 Q225,105 233,107 Q242,110 247,114 Q224,123 197.38,104Z',
            [223,104,219,117,'#C9D454','#CDAD3B','#E0B751'],gold,.44)
        const face='M197,104 C209,86 222,86 223,83 Q245,62 250,69 Q246,96 242,103 Q239,110 230,108 Q218,104 197,104Z'
        skin(head,face,[219,85,236,108,'#FBC886','#96D4C4','#83B52C','#B9E86B','#E7BA6E'],gold,.59)
        detail(head,'M202,100 Q209,91 224,86 Q246,65 248,69 C241,93 229,77 202,100Z',
            [226,85,236,89,'#DAF996','#76C9B9','#FAD093'],gold,.52)
        detail(head,oval(205.38,99,1.35,.8),'#783A18')
        detail(head,'M201,104 Q220,104 237,108.2',null,gold,.52)
        paint(head,oval(221.9,95.2,9.4,8.5),[213,95,231,98,'#FFE648','#7AA32A','#64782D'],brown,.75)
        detail(head,oval(221.7,95,6.97),null,'#E8D23F',1.14)
        const iris=part('eye',221.61,95.24,{r:[0,-44,26,-27,52,64,31,0],x:[0,0,-1,-.22,.55,1.73,0,0]},head)
        skin(iris,oval(221.61,95.24,7.7,7.3),'#00EAD842')
        detail(iris,oval(218.92,94,3.6),'#EAD842',brown,.61)
        detail(iris,oval(218.82,94,1.94),'#211B16')
        detail(iris,oval(218,93.43,.61),'#FFF5DF')
    },


    wmrotary(s) {
        const {describe,part,patch,skin,paint,detail,oval,line}=s
        describe('糖果色听筒轻颤着离开支架，螺旋线拉长，黄铜拨盘两次转动又弹回指挡。','来电轻颤','提起听筒','拨盘回弹',[.118,.341,.619])
        const mint=[201,69,351,135,'#BFDBBD','#BDD8BD','#B6D3B9']
        const blush=[271,59,270,117,'#F59592','#F58086','#D4505C','#F5787D','#BE5653']
        const opal=[243,90,256,90,'#A88C69','#F8EBCB','#E4DBCE','#B99E81']
        const brass=[269,108,277,179,'#BA7425','#F8D584','#CE8D44','#D78F39','#74441B']
        const ivory='#FFF9E9',edge='#785029'
        patch('M189,93 C199,46 314,49 345,75 Q359,89 353,120 L321,118 L304,100 L246,96 L228,120 L202,120 L191,107Z',mint)
        patch('M187,93 L202,98 L206,153 L203,163 L187,163 L184,154Z','#BED8BD')
        paint('root','M225.1,120 Q235,104 244,103 L244,84 Q249,79 254,83 L256,96 L294,96 L298,83 L307,82 L309,105 Q325,110 325,120 Q285,94 225.1,120Z',
            [229,109,326,109,'#917650','#FEF5E9','#E6D6C0','#F8EED9','#A98C69'])
        skin('root','M224,122 L231,113 Q242,110 243,103 L246,88 L253,88 L256,95 L294,95 L298,91 L308,93 L309,103 L319,113 L326,122 L315,121 Q274,98 234,122Z','#25DBBD98')
        const poses=[
            [0,0,0],[.054,-1,.55],[.081,-.59,-2],[.105,-2,1.8],[.132,-.26,-1.45],[.162,-1,.63],
            [.263,-5.3,-42],[.331,-8.63,-44.7],[.451,6,-38],[.571,3.53,-41],[.714,-3,-42],[.797,2.47,-35],
            [.898,1.76,-1.37],[.924,-.62,-3],[.95,.29,0],[1,0,0]
        ]
        const mx=274.6,my=87.08,anchor=[190.55,168.35],plug=[195.61,97.12]
        const cordTargets=poses.map(([t,r,y])=>{
            const a=r*pi/180,c=Math.cos(a),d=Math.sin(a)
            const dx=mx+c*(plug[0]-mx)-d*(plug[1]-my)-anchor[0]
            const dy=my+y+d*(plug[0]-mx)+c*(plug[1]-my)-anchor[1]
            return [t,Math.atan2(dy,dx)*180/pi,Math.hypot(dx,dy)]
        })
        const cord=part('coil',...anchor,{axis:cordTargets[0][1],r:cordTargets.map(([t,a])=>[t,a-cordTargets[0][1]]),
            sx:cordTargets.map(([t,,len])=>[t,len/cordTargets[0][2]])})
        skin(cord,'M195,96 Q182,106 190,119 C181,123 193,131 189,139 C193,150 190,158 186,165 L195,172 Q206,151 205,132 Q205,117 195.75,115 Q190,109 198,101Z',
            [185,121,204,121,'#219790','#45B8B1','#187773'])
        detail(cord,'M195,97 Q184,107 192,117 C203,137 198,151 191,169',null,'#157672',4.72)
        let twists=''
        for(let i=0;i<7;i++){
            const x=193+5*Math.sin(i*.53),y=121.35+i*7.52
            twists+='M'+pt(x-4,y-2.03)+' Q'+pt(x-8,y+1.6)+' '+pt(x+3,y+1.47)+' Q'+pt(x+8,y+2.44)+' '+pt(x+2,y+3.41)
        }
        detail(cord,twists,null,'#146B65',5.15)
        detail(cord,twists,null,'#51A9A2',3.76)
        detail(cord,twists,null,'#ABCFC4',.87)
        skin('root','M182,172 L187,164 L198,169 L192,177 L185,176Z','#23827B')
        detail('root','M186,168 Q193,167 193,173',null,'#70B3A8',1.63)
        const phone=part('handset',mx,my,{r:poses.map(([t,u])=>[t,u]),y:poses.map(([t,,v])=>[t,v])})
        const handset='M194,95 L201,88 C211,56 301,52 335,70 Q357,82 352,106 Q349,118 345,118 L313,110 Q308,105 311,93 Q311,85 246,89 L241,92 Q247,112 213,117 Q199,121 199,103 L194,102Z'
        paint(phone,handset,blush,'#C24E52',.68)
        skin(phone,'M194,95 L201,88 C211,56 301,52 335,70 Q357,82 352,106 Q349,118 345,118 L313,110 Q308,105 311,93 L306.8,81 L298,79 L295.6,88 L255.68,88.66 L251,79 L246,79 L241,92 Q247,112 213,117 Q199,121 199,103 L194,102Z','#19551121')
        detail(phone,'M202,103 L241,94 M311,94 L352,106 M251,79 Q276,75 306,79',null,'#B14647',.77)
        detail(phone,'M236,71 C272,59 317,67 333,77 M209,91 L213,84 M337,83 L341,92',null,'#FBCACC',1.73)
        detail(phone,oval(213,95,1.1,3.54),ivory)
        detail(phone,oval(293,66.11,6,.76),ivory)
        for(let j=0;j<2;j++){
            const x=j?303:249.7
            const prong='M'+pt(x-6,103)+' L'+pt(x-5,85)+' C'+pt(x-5.13,78)+' '+pt(x+5.8,79)+' '+pt(x+5.26,85)+' L'+pt(x+6.31,103)+'Z'
            const gradient=[x-6,93,x+6,93,...opal.slice(4)]
            skin('root',prong,gradient,'#A5805C',.48)
            detail('root','M'+pt(x-3,88)+' Q'+pt(x,77)+' '+pt(x+3,86),null,ivory,.92)
        }
        const wheel=part('dial',275.24,141.97,{r:[[0,0],[.276,0],[.391,168],[.429,168],[.534,0],[.655,231],[.682,231],[.812,0]]})
        skin(wheel,oval(275.24,141.97,36.28,35.65),brass,edge,.93)
        const recess=[249,117,302,160,'#446752','#A4AD80','#F3D69C','#778665']
        let holes='',shine=''
        for(let k=0;k<10;k++){
            const a=(k*31.8+60)*pi/180,x=275.24+27.31*Math.cos(a),y=141.97+26.56*Math.sin(a)
            holes+=oval(x,y,6.06)
            shine+='M'+pt(x-4.77,y+3)+' Q'+pt(x,y+8)+' '+pt(x+4.69,y+3)
        }
        detail(wheel,holes,recess,'#77370B',.93)
        detail(wheel,shine,null,'#FFE9AA',.98)
        paint(wheel,'M293,150.4 L307.61,157 Q305.7,164.2 298.1,168.9 L292,154Z',[296,151,301,169,'#DDA24C','#B17C37','#B17B2E'])
        skin('root',oval(275.24,141.27,18.63),[266,124,287,159,'#FFF6E3','#EFDBC0'],edge,.75)
        skin('root','M294,152 C296,148 300,157 309,159 L310,163 L305,170 Q295,164 294,152Z',brass,edge,.59)
        const love=part('hello',274,141,{sx:[1,.81,.73,1,.68,1,.8,1],sy:[1,.81,.73,1,.68,1,.8,1],
            a:[[0,0],[.259,0],[.351,.71],[.53,.97],[.753,.8],[.876,0]]})
        paint(love,'M275,151 C262,141 263,130 271,133 Q274,134 275,137 C284,124 293,142 275,151Z',blush)
        line(love,'M268,137 Q270,134 272,137',ivory,.94)
    },


    wmglockenspiel(s) {
        const {describe,part,patch,skin,paint,line,oval,detail}=s
        describe('两根毛球槌交替落下，八个琴键逐个弹动，彩光顺着木琴走完一圈。','敲响第一键','两槌交替','余光荡开',[.147,.46,.784])
        const base=271.76,cream='#FFF4BB',stroke='#D98032'
        const times=[.112,.195,.278,.361,.444,.527,.61,.693]
        const rows=[46.86,63.96,81.25,98.71,116.42,134.76,153.43,172.48]
        for(let j=0;j<8;j++){
            const y=rows[j],t=times[j],w=[27.41,33.24,37.58,41.91,47.11,52.27,57.32,62.88][j]
            const colour=['#EB7F91','#FA8661','#FCB412','#B2BB45','#57B4AF','#78A2E8','#AA8DDC','#C18DD6'][j]
            const bar=part('bar'+j,base,y,{y:[[0,0],[t-.025,0],[t,1.48],[t+.031,-.51],[t+.059,.26],[t+.094,0]],
                sy:[[0,1],[t-.03,1],[t,.81],[t+.029,1.069],[t+.08,1]]})
            const key='M'+pt(base-w+6,y-7.34)+' L'+pt(base+w-6,y-7.34)+' Q'+pt(base+w,y-7.34)+' '+pt(base+w,y)+
                ' Q'+pt(base+w,y+7.34)+' '+pt(base+w-6,y+7.34)+' L'+pt(base-w+6,y+7.34)+
                ' Q'+pt(base-w,y+7.34)+' '+pt(base-w,y)+' Q'+pt(base-w,y-7.34)+' '+pt(base-w+6,y-7.34)+'Z'
            skin(bar,key,[base-w*.7,y-7,base+w*.77,y+6,colour,'#FADBAC',colour,'#FEE4D5',colour],cream,.56)
            for(const k of [-1,1]){
                const x=base+k*(18.74+j*3.64)
                detail(bar,oval(x,y,2.7),[x-1,y-2,x+2,y+3,'#FFDB8B','#D88B36','#854115'],stroke,.42)
                detail(bar,oval(x-.82,y-.92,.78),cream)
            }
            const spark=part('ring'+j,base,y,{a:[[0,0],[t-.01,0],[t+.018,1],[t+.089,.43],[t+.194,0]],
                sx:[[0,.36],[t,.36],[t+.105,1.18],[t+.19,1.27]],sy:[[0,.69],[t,.8],[t+.12,1.27],[t+.17,1.4]]},bar)
            paint(spark,key,[base-w,y,base+w,y,'#00FFEC91','#F5FFF5C2','#18FDF2FF'],'#F8FFF6CA',.81)
        }
        patch('M185,159 L195,37 L234.79,40 L206.02,174 L185,171Z',
            '#FBBDBF',-76,0)
        patch('M310,42 L322,43 L360,82 L360,190 Q344,187 337,166 L329.3,134Z',
            [321,132,355,126,'#B56258','#C57277','#DE898B','#EA999F'])
        for(let j=0;j<2;j++){
            const x=j?328.74:215.52,y=j?67.73:57.25
            const handle=j?'M328.74,67.73 L350.5,164.74':'M215.52,57.25 L193.62,156.16'
            const points=[[0,0,0,0,1]]
            for(let k=0;k<4;k++){
                const a=j+2*k,t=times[a]
                const X=j?286-k*2.18:258+k*.51,Y=rows[a]
                const angle=j?-13-k*5.67:16.7+k*8.5
                points.push([t-.041,X-x+(j?4:-4),Y-y-8,angle*.88,1.034],
                    [t,X-x,Y-y,angle,.972],
                    [t+.053,X-x+(j?1:-4),Y-y-8,angle-3,1])
            }
            points.push([.824,j?-8:2,16,j?.75:6,1.02],[.916,0,-1.33,j?2:-2,1],[1,0,0,0,1])
            if(j) for(let k=1;k<points.length-1;k++)points[k][4]*=k>7 && k<14 ? .812 : .95
            const channel=i=>points.map(row=>[row[0],row[i]])
            const mallet=part('mallet'+j,x,y,{x:channel(1),y:channel(2),r:channel(3),sx:channel(4),sy:channel(4)})
            const shadow=part('shadow'+j,x,y,{
                x:points.map(([t],k)=>[t,!t||t===1?0:(k===1||k%3===0)?5.4:2.22]),
                y:points.map(([t],k)=>[t,!t||t===1?0:k%3===2?2.2:7.02]),a:[0,.87,.72,1,.61,.91,0]},mallet)
            line(shadow,handle,'#2792402E',6.05)
            paint(shadow,oval(x,y,10.67),'#26954535','#146D3233',2.25)
            line(mallet,handle,'#CB772E',4.32)
            line(mallet,handle,'#F5B44B',3.34)
            line(mallet,handle,'#FFE4A0',1.09)
            const puff=part('puff'+j,x,y,{
                sx:points.map(([t],k)=>[t,!t||t===1?1:k%3===2?1.08:.98]),
                sy:points.map(([t],k)=>[t,!t||t===1?1:k%3===2?.86:1.07])},mallet)
            skin(puff,oval(x,y,10.12),[x-4,y-10,x+4,y+10,'#FFF8E8','#FFDEA2','#F8B7B8','#E5A181','#B57846'])
            let fluff=''
            for(let k=0;k<42;k++){
                const r=1.01+(k*7.94)%8
                fluff+=fleck(x+Math.cos(k*2.39)*r,y+Math.sin(k*2.39)*r,1.31,.83)
            }
            detail(puff,fluff,[x-6,y,x+8,y,'#9BFFF7C6','#ACFBD8DA','#7195E2E4'])
        }
    },


    wminkwing(s) {
        const {describe,part,patch,skin,paint,detail,line,oval}=s
        describe('四片琉璃翅前后错拍，蜻蜓掠过荷尖，在墨色水面轻点两下，倒影也随涟漪散开。','掠过荷尖','蜻蜓点水','再度振翅',[.175,.365,.63])
        const paper=[306,86,230,106,'#E5D8C8','#E5D9C9','#E4D8C8','#E7DBCB','#EADDCF','#ECE0CF']
        patch('M211,89 Q223,81 239,81 C250,51 276,6 293,12 Q300,16 292,42 Q338,2 315,55 L308,73 Q350,55 352,63 Q348,73 287,89 Q321,126 303,128 Q271,126 243,101 Q241,124 219,126Z',paper)
        patch('M239,157 L263,157 L263,178 L249,174Z M260,157 L281,157 L281,170 L264,170Z M218,138 Q228,135 242,142 Q283,134 277,141 L296,145 Q290,148 260,151 Q305,185 257,166 Q271,185 246,171 L235,154 Q212,156 218,145 L225,143Z',
            [218,139,273,172,'#EADCCF','#E9DCCB','#E8DAC9'])
        const swim={x:[0,-13,-26,-18,-6,-17,-22,-5,0],y:[0,-3,1,11,-5,2,10,0,0],
            r:[0,1.21,-1.6,-9,4,2,-7,-2,0]}
        const up=[0,29,-1,38,3,34,1,37,1,34,0]
        const shift=[1,.47,.94,.31,1,.42,.93,.34,.98,.52,1]
        const shadow=part('shadow',241,149,{x:swim.x,y:swim.y.map(a=>-a*.31),
            r:swim.r.map(a=>a*-.35),a:[1,.59,.69,.91,.49,.8,.94,.69,1]})
        paint(shadow,oval(225,148,5.8,3.5)+'M228,149 Q228,143 233,144 Q250,149 291,143 Q259,150 245,151 Q228,154 228,149Z','#6057504E')
        line(shadow,'M222,146 L231,144 L226,138 M232,148 L233,143 L229,138 M238,149 L238,142 L233,139','#646B6059',.93)
        for(const j of [0,1,2]){
            const plume=part('reflection'+j,240,149,{r:up.map(a=>a*(j===0?.34:-.41)),sy:shift,delay:.029*j},shadow)
            paint(plume,[
                'M241,149 Q283,130 284,139 Q270,146 241,149Z','M240,149 Q266,176 255,175 Q246,169 240,149Z',
                'M240,149 C260,169 277,171 271,165 Q257,154 240,149Z'
            ][j],'#43615B59')
        }
        const body=part('thorax',241,91,swim)
        const brass='#B47830',sun='#FFE8A8'
        for(const j of [0,1]){
            const rings=part('ink'+j,211,138,{sx:[.23,.71,1.024,1.12],sy:[.33,.93,1.72,2.4],
                a:[0,.91,.52,0],delay:.271+.327*j})
            line(rings,'M191,136 C175,142 196,145 223,144 C257,142 250,135 216,134','#7970675E',1.31)
            line(rings,'M195,134 Q200,133 211,134 M226,138 Q242,140 211,142','#96494240',.46)
        }
        const tail=part('abdomen',247.5,89,{r:[0,-1.5,4.72,13,-3,7.46,11,-3,0]},body)
        const tip=part('tip',300,78,{r:[0,-9,3,8,-14,-4,9,-8,0],delay:.033},tail)
        const jade=[311,71,314,80,'#A4E7DC','#2F8982','#346A6E','#115454']
        skin(tip,'M297,79.2 C311,74 335,62.6 350,62.3 C340,67.6 319,76.6 298,84Z',jade,brass,.49)
        skin(tail,'M245,86 Q266,91 301,77.3 L303,82 Q269,95 245,90Z',
            [266,82,267,92,'#B9ECE5','#59A4A0','#1A5C56'],brass,.44)
        detail(tail,'M250,87.3 Q276,90 302,78 M265,87.7 L265,91 M276,86 L277,90 M288,82 L290,86 M297,79 L298,83',null,sun,.58)
        detail(tip,'M304,77 L306,81 M317,71.5 L319,76 M328,67 L330,71 M340,64 L341,67',null,sun,.66)
        const legs=[
            [231,96,227,108,220,119],[232,97,233,109,224,120],[234,96,239,110,224,124]
        ]
        for(const [j,[x,y,u,v,m,n]] of legs.entries()){
            const femur=part('femur'+j,x,y,{r:[0,-17,-6,4,-19,-8,3,-13,0].map(a=>a*(j===2?-1:1)),delay:j*.023},body)
            const foot=part('foot'+j,u,v,{r:[0,25,-8,12,-16,17,-11,0],delay:j*.036},femur)
            line(femur,'M'+pt(x,y)+' L'+pt(u,v),brass,1.04)
            line(foot,'M'+pt(u,v)+' Q'+pt(m,n-3)+' '+pt(m,n),brass,.51)
        }
        skin(body,'M228,91 Q235,76 245,84 Q258,92 238,98 Q229,98 228,91Z',
            [233,83,239,99,'#FFF7CA','#A6C9CF','#73A4AB','#846048'],brass,.66)
        detail(body,'M231,88 Q243,85 236,97 M247,90 Q242,91 241,97',null,'#AF824A',.5)
        const head=part('eyes',228.84,92.2,{r:[0,9,-11,-6,8,-9,0]},body)
        skin(head,'M216,94 C216,87 227,80 229,92 Q225,104 216,94Z',
            [217,88,226,99,'#F6C776','#8BB7BA','#FBADBB','#76918F'],brass,.48)
        detail(head,oval(223,92,2.4,4.64),[221,88,225,95,'#FFECB8','#94ACEC','#2D8987'])
        detail(head,oval(222.6,90.23,.91),'#FFFBEC')
        const wings=[
            [241,84,291,15,1,'M240,85 Q248,59 264,45 Q280,9 292,14 C302,26 268,79 240,85Z'],
            [245,87,320,29,1,'M245,86 Q300,29 320,28 Q326,29 318,45 C304,74 268,88 245,86Z'],
            [247,88,305,124,-1,'M246,87 C288,88 304,111 306,122 C307,133 263,119 246,87Z']
        ]
        const back=part('lowerFar',242,88,{r:up.map(a=>-a*.65),sy:shift,a:[0,.57,.61,.23,.65,.54,.42,0]},body)
        paint(back,'M242,88 Q257,120 287,125 Q299,127 288,117 Q270,96 242,88Z',[245,88,290,119,'#83CFF1F1','#AFF9EBF3','#C4C9DADD','#BBFBF3DD'],'#BF9459',.55)
        for(const [j,[x,y,u,v,d,form]] of wings.entries()){
            const wing=part('wing'+j,x,y,{r:up.map(r=>r*d*(j===0?.9:.63)),sy:shift,delay:[0,.029,.058][j]},body)
            skin(wing,form,[x,y,u,v,'#EBD4A6','#DBE8DC','#F6F4E5','#D9D8EB','#FFDCA7'],brass,.51)
            let mesh=''
            const length=Math.hypot(u-x,v-y),a=Math.atan2(v-y,u-x),b=Math.abs(v-y)/length
            for(let k=1;k<=9;k++){
                const t=.05+.085*k,cx=x+(u-x)*t,cy=y+(v-y)*t
                const w=(j===1?8.5:7)*Math.sin(t*pi)
                mesh+='M'+pt(cx,cy)+' L'+pt(cx+w*b,cy+w*Math.cos(a)*d)
            }
            detail(wing,mesh,null,'#A4AD8244',.46)
            detail(wing,'M'+pt(x,y)+' L'+pt(u,v),null,brass,.47)
            const glow=part('opal'+j,x,y,{a:[0,.32,.71,.29,.67,.08,.72,.63,.24,0],delay:j*.081},wing)
            paint(glow,form,[x,y,u,v,'#23BEB9DD','#6AD0FDFF','#B0FFF5FC','#2AF9A865'])
        }
    },

    wmphaseblade(s) {
        const {describe,part,skin,paint,patch,line,detail,oval}=s
        describe('磁环一前一后升起，剑格的两列银羽张开，水晶剑跃出剑座又收翅归鞘。','磁环预热','羽翼展平','剑尖归位',[.184,.437,.871])
        const steel=[271,19,284,19,'#5E455C','#FFEBC7','#967A77','#E1D9D7','#C9A5A4','#583D51','#FFE9D3']
        const opal=[274,56,282,64,'#FDF4C9','#7BF4F8','#D9ADE3','#FFC9A5']
        const metal='#F5C999'
        const hilt='M267,70 Q272,61 259,61 L259,54 Q270,57 273,49 L274.8,22 C270,18 267,15 272,11 Q273,7 278,5 Q284,6 284,13 Q288,15 281,22 L282.5,49 Q285,57 296,54 L296,61 Q284,60 288,71 L278,88Z'
        const blade='M269,70 Q273,73 278.1,83 Q284,69 287.2,70 C282,75 286,129 278.23,198.8 C271.5,137 274.2,77 269,70Z'
        patch('M264,69 Q224,82 229,72 Q248,49 265,51 Q275,53 272,42 L273,22 Q264,6 278,2 Q291,5 282.4,23 L284,46 Q284,53 292,52 Q316,54 324,73 Q324,77 299,71 L287,66 L289,77 L267,77Z',
            [278,4,278,74,'#171332','#1A163A','#1D193B','#1D193D'])
        for(const [i,y,rx,ry] of [[0,142,36.3,4.3],[1,162,25.4,2.78]]){
            const bg=i?'#30264E':'#272046'
            patch(oval(277.2,y,rx+4,ry+3.3),
                i?[247,162,307,162,bg,'#32274E','#362951','#402D52','#30264D','#2B234A','#2C234A']:
                [237,142,317,142,bg,'#292048','#2F254C','#382B52','#32284D','#251F44','#221D41'])
        }
        patch('M269,74 L287,74 L281,184 L279,198.3 L277,198.3 L275,184Z',
            [278,74,278,198,'#272245','#30294D','#322951','#35284D','#362950','#423354','#915A75'])
        paint('root',oval(278,185,6.59,13.21),
            [270,180,286,180,'#00FFA17A','#1AF5B975','#36F7D2AD','#1AF6B673','#00FFBA79'])
        const halo=part('heart',278,198,{a:[0,.67,.98,.32,.58,.25,.31,1,.15,0],sx:[1,1.9,1.21,2.13,1]})
        paint(halo,oval(278,198.5,9.15,1.8),[269,198,287,198,'#0CFFF77A','#FAF9FBC6','#2CEFC691'])
        const hover=[1,.99,.886,.835,.86,.905,.862,.984,1]
        const lift=part('lift',278,59,{x:[0,0,-1,1,3,-1,-3,0,0],y:[0,.75,-4,-7.1,-5.3,-1.8,-5,-.4,0],
            r:[0,.35,-1.21,3.1,1.6,-2.26,-1.4,.27,0],sx:[1,1,1.034,.985,1,1.02,.96,1,1],sy:hover})
        const rings=[]
        for(const [i,y,rx,ry] of [[0,142,36.3,4.3],[1,162,25.4,2.78]]){
            const x=277.2,d=i?-1:1
            const ring=part('orbit'+i,x,y,{x:[0,-.7,-1.6,1.15,.62,0],r:[0,-5,13,-1,-19,0,6,0].map(v=>v*d),
                y:i?[0,.4,-8,-21,-26,-14,-18,1,0]:[0,-7,-24,-35,-43,-31,-34,-2,0],
                sx:[1,.92,1.14,1.17,1.21,1.12,.94,1],sy:[1,2.23,1.5,2.91,.82,2.14,1],delay:i*.048})
            const spectrum=[x-rx,y,x+rx,y,'#F0BEA3','#9EFAFF','#B68297','#F5CEA0','#C794CF','#91F6FF','#FFBA84']
            const half=s=>'M'+pt(x-rx,y)+' C'+pt(x-rx,y+s*ry*1.34)+' '+pt(x+rx,y+s*ry*1.34)+' '+pt(x+rx,y)
            line(ring,half(-1),spectrum,.81)
            const comet=part('flux'+i,x,y,{x:t=>-rx*Math.cos(6*pi*t)*d,
                y:t=>ry*Math.sin(6*pi*t)*d,a:[0,.56,1,.79,.91,0]},ring)
            rings.push({ring,half,spectrum,x,y,comet})
        }
        const current=part('pulse',278,153,{a:[0,.72,.91,.38,.64,.29,.55,.8,0]},lift)
        line(current,blade,[278,81,278,189,'#1199FCFF','#6C9FE7FF','#54EFAFFF','#6DFCAFFF','#2EFFFFBD'],5)
        skin(lift,blade,[273,81,284,82,'#FDF2F2','#71D8F8','#C4ADF9','#FFB9BE','#FFF5B8'],metal,.4)
        detail(lift,'M273,87 L282,102 L277,133 L273,120Z M277,136 L281,154 L278,185Z',
            [272,106,279,153,'#AC65FBF7','#95DA78F8','#BCFCAD77','#B7FCE7B3'])
        detail(lift,'M283,78 L277.6,198 L278,95Z M273,99 L282,123 L282,132Z',
            [281,93,280,181,'#7CFDEEB5','#C7F3EEFA','#AFFD9895','#D8FFF4C0'])
        // The thin original ring intersects a facet. Repaint just this seam,
        // so only the animated hoops cross in front of the blade.
        paint(lift,'M273.5,137.12 L282.9,137.12 L282.9,138.79 L273.5,138.79Z',[273.5,138,283,138,'#B8C1FF','#FCDACB','#D1B2E1'])
        const ray=part('flash',278,174,{y:[0,-25,-87,-43,-24,-78,-40,0],a:[0,.61,.98,0,0,.99,.44,0]},lift)
        paint(ray,'M278,159 L279.4,172 L282.3,174 L279.5,175 L278,188 L276.9,175 L273.3,174 L276.9,173Z','#FFFFF6')
        line(ray,'M267,175 L289,173',[267,175,289,173,'#06FDF2AE','#E8FFFFBD','#06FDF2AE'],.72)
        skin(lift,oval(278,5,1.32)+hilt,steel,metal,.42)
        detail(lift,oval(278,12.1,5.2),[274,6,281,18,'#FAF0C0','#BEEDDC','#8296E4','#F2B4A7','#B0AFDF'],metal,.56)
        detail(lift,'M271.3,12 Q275,15 278,21 Q281,15 284.7,12 M275,23 Q282,29 274,46 M281,23 Q273,28 282,46 M274,22 L282,22 M273.5,47 L282.5,47',
            null,'#673F53',.93)
        detail(lift,'M278,26 Q274.3,34 278,39.5 Q282.5,32 278,26Z M278,55 Q285,57 278,65 Q271,57 278,55Z',
            opal,'#653E50',.57)
        detail(lift,'M260,57 Q276,57 278,49 Q280,57 296,57 Q279,59 278,77 Q275,59 260,57Z M269,70 Q273,70 278,82 Q283,70 287,70',
            null,'#735568',.94)
        detail(lift,'M261,56 Q271,56 275,51 M281,51 Q285,56 295,56 M262,59 Q276,61 278,74 Q280,60 294,59',
            null,'#FFF2CD',.62)
        const core=part('awakening',278,59,{a:[0,.57,1,.33,.4,.86,.46,0]},lift)
        paint(core,oval(278,59,2.6,3.38)+oval(278,11,3.2),'#BFE7FDF9')
        for(const d of [-1,1]){
            const x=278+d*17.7,y=55.89
            const joint=part('quill'+(d+1),x,y,{r:[0,7,-47,-31,-56,-19,-42,6,0].map(a=>a*d)},lift)
            const ends=[[3.9,12,1.6,11.1],[11.1,13.4,3,10.3],[17.44,14.1,5,10],[25.9,15.32,10.1,10.6],[21.39,8.93,6.7,3]]
            for(const [j,[u,v,p,q]] of ends.entries()){
                const feather=part('flight'+(d+1)+j,x,y,{r:[0,2.5,11.74,6,12,2.7,13,-2,0].map(a=>a*(2-j)*d),
                    sx:[1,1.36,1.12,1.52,1],sy:[1,1.12,.93,1.16,1],delay:j*.017},joint)
                const f=(a,b)=>pt(x+a*d,y+b)
                const form='M'+f(.1,-1.12)+' Q'+f(u*.66,v*.36-1.56)+' '+f(u,v)+' Q'+f(p,q+1.48)+' '+f(-1,1.5)+'Z'
                skin(feather,form,[x,y,x+u*d,y+v,'#653F4B','#ADE1F1','#CEA9BF','#8DA0DD','#FCD4C6'],metal,.47)
                detail(feather,'M'+f(0,.4)+' Q'+f(u*.5,v*.42)+' '+f(u,v),null,'#FFFFD9',.45)
            }
            skin(lift,oval(x,y,3.68),steel,metal,.45)
            detail(lift,oval(x,y,2.11),[x-2,y-2,x+2,y+2,'#F9EEE4','#90BBD9','#EDADA1'],'#413246',.69)
        }
        for(const {ring,half,spectrum,x,y,comet} of rings){
            line(ring,half(1),spectrum,.86)
            paint(comet,oval(x,y,2.7,.83),'#AA96FBFF')
            paint(comet,oval(x,y,1,.54),'#FFFFEF')
        }
    },

    wmstaregg(s) {
        const {describe,part,skin,paint,patch,detail,oval,line}=s
        describe('一道金线先从星壳上亮起。刚醒的小鸟顶开半边蛋壳，扑扑翅膀，又困得缩回窝里。','星壳松动','探头张望','扑动小翅膀',[.169,.379,.614])
        const gold='#DA9B47',milk='#FFF4C7'
        const zig=' L236.5,132 L244.2,124.7 L253.7,133 L270.5,123.6 L287.8,134.3 L305.9,123.7 L320.3,133.4 L330.1,124.5 L338,132 L340.8,127'
        const border='M234,127'+zig
        const crown=border+' C333.5,89.7 309.4,59 288.3,59.3 C266.8,59.8 239.1,90.6 234,127Z'
        const rim=border+' C343.8,147 337.9,164 326,177 L325.1,177.3 L324.5,175.8 L321.3,179.4 L317.4,180.1 L319.1,181.5 Q297,189 286,188.5 Q268,183.9 248.4,181.8 Q230.4,155.4 234,127Z'
        const star=(group,x,y,r)=>{
            let frame='',faces=''
            for(let i=0;i<10;i++){
                const p=k=>arc(x,y,k%2?r*.45:r,-pi*.54+k*pi/5)
                frame+=(i?' L':'M')+p(i)
                if(i%2===0)faces+='M'+p(i)+' L'+pt(x,y)+' L'+p(i+1)+'Z'
            }
            detail(group,frame+'Z',[x-r,y-r,x+r,y+r,'#FFE79B','#FFF6BC','#B87527'],gold,.41)
            detail(group,faces,'#ABB86E19')
        }
        patch('M230.2,130 C237,88 265,57.53 288.3,58 C311.8,58 339,91 344,130 L339,136 Q286,144 235,136Z',
            [282,58,282,128,'#1A2969','#1B2A6B','#1B2A6E','#1E2D73'])
        const cap=part('cap',287,124,{x:[0,1,-1.7,0,-1.95,.95,1.33,.41,-1.27,0,0],
            y:[[0,0],[.069,-2],[.098,0],[.173,-9.58],[.27,-47],[.319,-41],[.43,-46],[.57,-53],[.65,-49],[.73,-46],[.85,-6.6],[.917,0],[.951,-2.21],[1,0]],
            r:[0,-1.2,.56,-4.2,-2,4.38,3.69,-2.6,-1.3,1.6,-.43,0]})
        const hatching=part('hatching',287,135,{a:[[0,0],[.127,0],[.193,1],[.82,1],[.891,0],[1,0]]})
        paint(hatching,oval(287,130,52,9),[287,119,287,139,'#ECD3BF','#A86D71','#663E63'],gold,.8)
        const shellShade=part('lining',287,130,{a:[0,0,.85,1,1,1,1,1,.84,0,0]},cap)
        paint(shellShade,border+' Q326,146 288,143 Q238,143 234,127Z',
            [256,129,321,144,'#775584','#D4A3A7','#9B688B','#85547B'],gold,.52)
        const chick=part('chick',287,135,{x:[0,0,0,-2.67,-1,1.7,1.2,-1.6,-1.29,0,0],
            y:[0,0,1,-.3,.4,0,-4,0,2.5,0,0],
            sy:[[0,1],[.105,.115],[.184,.225],[.262,1.03],[.304,.884],[.435,.99],[.55,1.02],[.652,.972],[.731,.966],[.858,.141],[.9,.121],[1,1]],
            r:[0,0,-2,-5,2.8,4.11,0,-1,-2,0,0]},hatching)
        const down=[281,87,302,136,'#FFFFEB','#FFF6BA','#FFDC8A','#F2AE68','#DE7E5C']
        const feather='#FCC96C'
        for(const d of [-1,1]){
            const x=287+23*d,y=121
            const sweep=part('wing'+(d+1),x,y,{r:[0,-10,-7,34,13,36,-11,-53,-4,-61,4,-38,9,27,14,12,0].map(z=>z*d),
                sx:[1,.42,.71,1,1.13,1,1.11,.75,.51,1],delay:d===1?.027:0},chick)
            const f=(u,v)=>pt(x+u*d,y+v)
            const tips=part('primary'+(d+1),x+8*d,y-2,{r:[0,7.8,3,-4,11,-7,14,-9,17,-11,8,-5,3,0].map(z=>z*d)},sweep)
            paint(tips,'M'+f(2,-7)+' C'+f(13,-13)+' '+f(31,-6)+' '+f(35,1)+
                ' Q'+f(37,6)+' '+f(29,4)+' Q'+f(32,11)+' '+f(24,8)+' Q'+f(25,14)+' '+f(17,11)+
                ' Q'+f(12,16)+' '+f(2,9)+' Q'+f(-5,3)+' '+f(2,-7)+'Z',
                [x,y-11,x,y+12,'#FFFDE8','#FFE5A0','#FFBF67'],feather,.68)
            line(tips,'M'+f(10,-4)+' Q'+f(18,-5)+' '+f(29,4)+' M'+f(6,2)+' Q'+f(16,1)+' '+f(24,8),
                '#AFF5B75A',.88)
            paint(sweep,oval(x,y,11.6,11.6),[x,y-9,x,y+10,'#FFF1B5','#FFD47B','#FCBF58'])
        }
        paint(chick,oval(287,130,24.6,19.4),[286,114,286,146,'#ED8A61','#FFF2CB','#FFE798'])
        const head=part('face',287,117,{x:[0,0,-1,-2.4,2,4,-.9,-1.9,1.3,0],r:[0,-3,1,-6,-4.8,2.4,1.9,-3,2,0]},chick)
        paint(head,'M257,111 Q253,112 257,107 C260,74 309,69 317,105 Q322,109 317,110 Q321,115 314,117 C304,137 267,131 260,117 Q252,115 257,111Z',down,'#F0AE65',.72)
        const crest=part('crest',286,87,{r:[0,-24,8,3,-33,19,-5,-17,16,9,0],sy:[1,.77,.91,1.05,.84,1]},head)
        paint(crest,'M280,86 Q272,73 285,80 Q290,69 292,83 Q296,78 298,85 Q289,92 280,86Z',
            [284,76,287,88,'#FEB56F','#FFE4A6','#FFFBE0'])
        const glance=part('glance',287,108,{x:[0,0,-.7,-3.47,-3.47,3.08,3.08,-1.2,0,0],y:[0,-.7,1.35,-1.54,0]},head)
        for(const d of [-1,1]){
            const x=287+13*d,y=106
            const eye=part('eye'+(d+1),x,y,{sy:[[0,1],[.171,.07],[.25,.89],[.364,1],[.39,.057],[.414,1],[.625,.95],[.68,.063],[.72,.063],[.749,.88],[.797,.061],[.83,.065],[1,1]]},glance)
            paint(eye,oval(x,y,4.06,5.44),[x,y-5,x,y+5,'#372543','#452337','#9D5440'],'#673136',.75)
            paint(eye,oval(x-1.15,y-1.64,1.61)+oval(x+1.8,y+2,.68),'#FFFDE8')
            paint(glance,oval(x+4*d,114,5.6,2.92),'#A9F38E78')
        }
        const beak=part('beak',287,112,{sy:[1,.68,1,1.61,.58,1.66,.53,1.8,.64,.91,1]},glance)
        paint(beak,'M281,111 Q287,120 293,111Z','#B5523F','#D4743E',.85)
        paint(glance,'M280.8,111 Q287,103 293.2,111 Q287,115 280.8,111Z',
            [287,107,287,113,'#FFDC73','#F58A38','#D55535'],'#C88032',.55)
        paint(glance,fleck(285,109.8,1.61,.73),'#FFEBA0')
        skin(cap,crown,[247,94,336,125,'#F7CCBD','#DCAACC','#ABA5CB','#C7B3D1','#82BFCB','#817693'],'#DCB7A6',.66)
        detail(cap,'M250,101 Q258,74 284,62 Q260,80 250,101Z M306,115 Q309,94 303,73 Q322,93 306,115Z',
            [251,71,302,121,'#B7FFF7CA','#86FFEFE1','#193FD9FF','#9C92FCFC'])
        detail(cap,'M244,124 L244,117 L247,112 M253,131 L251,120 M270,123 L275,113 L275,108 M275,113 L282,108 M287,133 L286,127 L281,121 M305,124 L311,109 L309,103 M310,112 L316,106 M320,133 L320,126 L325,121 M330,125 L332,116',
            null,'#CF9A61',.46)
        star(cap,258,96,4.56)
        star(cap,299,74,5.62)
        star(cap,321.5,95,4.44)
        line(cap,border,'#F7CB77',1.04)
        skin('root',rim,[242,123,331,151,'#AC849A','#E7B5BC','#EBC8CD','#BACDE1','#7FD6C5','#6A7796'])
        detail('root',rim,[283,130,283,186,'#00B8938C','#1F836FA0','#0C756CA1','#A478586A'])
        detail('root','M249,151 Q270,136 285,133 Q265,149 249,151Z M268,167 Q291,156 303,134 Q293,158 268,167Z M287,182 Q307,165 321,149 Q307,173 287,182Z',
            [250,148,314,161,'#71F6E9AF','#A4FFEDCD','#CFCCFCF9','#96BCFAEC'])
        star('root',246.1,158.62,4.17)
        star('root',272.32,174.97,4.85)
        star('root',319.64,162.63,4.67)
        detail('root','M253,133 L250,144 M287,134 L283,142 L283,149 M283,142 L291,147 M320,134 L319,138 L315,142',null,'#E2AB66',.46)
        const seam=part('seam',287,128,{a:[0,.99,.6,.29,.64,.18,.67,.61,.28,.94,0]})
        line(seam,border,'#87FFCC74',3.9)
        line('root',border,[247,129,335,129,gold,milk,gold,milk,gold],1.51)
        line(seam,border,milk,.9)
    },

    wmabacus(s) {
        const {describe,part,skin,paint,patch,detail,oval,line}=s
        describe('清盘后从个位起拨到九千九百九十九，逐档进位，最后一粒白玉落在万位，穗子还在轻晃。','拨珠清盘','四档皆九','进位满万',[.232,.49,.786])
        const rods=[216.35,234.78,253.16,271.67,290.07,308.26,326.54]
        const mineral=[
            ['#758749','#DCE8A8','#9DA962','#58733D'],['#499180','#C9EDDB','#8FCDB0','#427E75'],
            ['#CBA465','#FFFFE8','#EAD6AC','#C4A06E'],['#BB6919','#FEE3A1','#ECA83C','#A15915'],
            ['#648342','#DFE6A4','#A4B463','#50632C'],['#53A188','#E1F6E7','#88C8B5','#598877'],
            ['#C9823B','#FDEDC1','#F5D787','#BF712E']
        ]
        // The first contact resets both beads above the beam. On the last
        // four rods a second contact releases one five and four singles.
        const travel=(t,d)=>[[0,0],[t,0],[t+.048,-d],[t+.065,-d+.53],[t+.087,-d],[.836,-d],[.88,0],[1,0]]
        const count=(i,t,base,up)=>{
            const next=.539+.044*(6-i)
            return [...travel(.027+.006*i,-up).slice(0,5),[t,up],[t+.044,base],[t+.057,base+.08*(up-base)],[t+.07,base],
                [next,base],[next+.039,up],[next+.059,up+.052*(base-up)],[next+.07,up],[.836,up],[.88,0],[1,0]]
        }
        const blurred=[208,70,335,82,'#806745','#AB9060','#C8A375','#CDB083','#B99363','#966D46']
        patch('M207,71 L335.8,71 L335.8,90 L207,90Z',blurred)
        patch('M244.2,102.33 L335.9,102.33 L335.9,142.63 L263,142.63 L263,112.79 L244.2,112.79Z',
            [243,105,335,138,'#BDA071','#C6A16E','#DCAA70','#AD8652','#967351'])
        for(const [i,x] of rods.entries()){
            let wire='M'+pt(x,71)+' L'+pt(x,89.4)
            if(i>=2)wire+=' M'+pt(x,102.7)+' L'+pt(x,i===2?112.2:142.5)
            line('root',wire,[x-1.32,70,x+1.32,70,'#613110','#F1B457','#FFF1BF','#C68937','#68370E'],2.57)
        }
        const bead=(x,y)=>{
            const p=(u,v)=>pt(x+u,y+v)
            return 'M'+p(-8.23,.18)+' Q'+p(-8.23,-4.87)+' '+p(0,-4.87)+
                ' Q'+p(8.23,-4.87)+' '+p(8.23,.18)+' Q'+p(8.23,4.79)+' '+p(0,4.79)+' Q'+p(-8.23,4.79)+' '+p(-8.23,.18)+'Z'
        }
        function jade(i,group,ys){
            const x=rods[i],form=ys.map(y=>bead(x,y)).join('')
            const z=ys[0],base=mineral[i]
            const colors=ys.flatMap(()=>[base[0],base[1],base[2],base[3]]).concat(base[0])
            paint(group,ys.map(y=>bead(x-.52,y+.62)).join(''),'#37492412')
            skin(group,form,[x,z-5,x,ys.at(-1)+4.83,...colors],'#806B4B2E',.26)
            detail(group,ys.map(y=>oval(x-.15,y-2.08,3.94,.84)+oval(x-5.4,y-.83,.72)).join(''),'#CAFFFFF3')
            detail(group,ys.map(y=>'M'+pt(x-4,y+3.16)+' Q'+pt(x+.2,y+4.85)+' '+pt(x+4.8,y+2.69)).join(''),null,'#A9FFE2A6',.49)
        }
        for(const [i,x] of rods.entries()){
            const first=.027+.006*i,t=.239+.052*(6-i)
            const reset=part('reset'+i,x,76.51,{y:travel(first,5.25)})
            if(i<3)jade(i,reset,[76.52,85.64])
            else {
                jade(i,reset,[76.52])
                const fives=part('five'+i,x,85.64,{y:count(i,t,0,-5.25)})
                jade(i,fives,[85.64])
                const units=part('unit'+i,x,107.92,{y:count(i,t+.023,-8.35,0)})
                jade(i,units,[107.92,117.46,127.04,136.86])
            }
        }
        const one=part('tenThousand',253.16,107.92,{y:travel(.716,8.35)})
        jade(2,one,[107.92])
        const shine=part('shine',253.16,107.92,{a:[[0,0],[.701,0],[.768,1],[.788,.78],[.901,0],[1,0]],
            r:[0,-22,-8,0],sx:[1,.6,2,1]},one)
        paint(shine,'M249.8,104.8 L251,95 L252.08,104.67 L260,105.4 L252.06,106.17 L251,114.2 L249.98,106.24 L243,105.48Z','#FFFFDA')
        patch('M326.3,149.8 L336.7,149.8 Q343,154 341,171.6 L320,173.4 Q320,157 326.3,149.8Z',
            [334,149,334,173,'#AD845D','#E8CFAC','#F0D9BA','#F4DFC3'],-35,0)
        patch('M324,170 L343,170 L339,207 Q310,212 298,191 L320,181Z',
            [313,194,334,176,'#F5DFC3','#F5DFC2','#F2DCBF'],-153,-7)
        const cord=part('cord',333.33,149.41,{r:[0,11,-12,14.8,-11.4,12.8,-15.2,14.85,-7.85,4.19,0]})
        const silk=[328,160,339,160,'#8A2113','#F26036','#7F1009','#CD4325','#781009']
        line(cord,'M333.2,149 Q331.5,157 333.12,159 M333.5,149 Q334.79,153 333.12,159',silk,1.22)
        const knot=part('knot',333.12,158.62,{r:[0,8.21,-4.77,6.4,-3.34,8.26,-6.47,7.53,-6.28,2.74,0],delay:.056},cord)
        let loops=''
        for(const [j,r] of [5.31,3.47,3.47,5.31,3.47,3.47].entries()){
            const a=j*pi/3,p=(l,t)=>arc(333.2,159.9,l,a+t)
            loops+='M333.2,159.9 Q'+p(r*.91,-.51)+' '+p(r,-.13)+' Q'+p(r*1.14,0)+' '+p(r,.18)+' Q'+p(r*.84,.57)+' 333.2,159.9'
        }
        line(knot,loops,'#700F08',1.41)
        line(knot,loops,silk,.87)
        paint(knot,oval(333.2,159.9,1.7),[332,158,335,161,'#FFD796','#D5441C','#790605'])
        skin(knot,oval(333.18,167.13,2.93),[331,164,335,170,'#88714E','#FFFFCB','#F3EACD','#AB793B'],'#CF9B55',.41)
        const tail=part('tail',333.17,169.54,{r:[0,-6.55,-29,17.43,-29.36,13.43,-25.17,17.48,-9.44,5.87,0],delay:.091},knot)
        const threads=[
            ['M331,172 Q328,186 307.8,197 L317.3,203 Q333,185 333,173Z',309,197,320,190],
            ['M332,172 Q331,185 316,202 L324,204 Q335,191 334.4,173Z',314.8,200.5,329,190],
            ['M333.8,172 Q335,186 322,204 Q339,194 335,173Z',321.1,204,334.4,193]
        ]
        for(const [i,[path,x,y,u,v]] of threads.entries()){
            const strand=part('silk'+i,333,173,{r:[0,7,-5,11,-4,8,-5,7,-2,0],delay:.023+i*.045},tail)
            skin(strand,path,[x,y,333,174,'#C74319','#7C130B','#CE472A','#821F0D','#BC3218'])
            let lines=''
            for(let j=0;j<7;j++){
                lines+='M'+pt(331+i*1.27+j*.25,173)+' Q'+pt(u+j*.56,v+j*.33)+' '+pt(x+j*1.11,y+.78+Math.sin(j*4+i)*1.77)
            }
            line(strand,lines,i===1?'#CB621C0D':'#CFB03A20',.44)
            detail(strand,'M'+pt(332+i,173)+' Q'+pt(u,v+1.75)+' '+pt(x+2,y),null,'#F8764A',.59)
        }
        skin(tail,'M331,169.16 L335.1,169.63 L334.88,173.88 L330.7,173.56Z',
            [331,171,335,171,'#B37130','#FFE9A9','#B97333','#8D4812'], '#8D4318',.51)
    },

    wmstarcassette(s) {
        const {describe,part,skin,paint,patch,detail,oval,line}=s
        describe('两颗星轮牵着磁带一起转，左卷渐细，右卷变满。窗里的小光谱跳过一段旋律，倒带时又安静下来。','星轮启动','带卷转移','回卷最初',[.144,.488,.759])
        const x0=232.09,x1=300.55,y=117.56
        const cream='#FFF5D1',edge='#FFB87D'
        const played=t=>{
            const q=Math.min(1,Math.max(0,t<.6?t/.581:(1-t)/.4))
            return .5-.5*Math.cos(q*pi)
        }
        const reelRadius=19.9,transfer=73.52
        const radius=(t,d)=>Math.sqrt(reelRadius**2+transfer*played(t)*d)
        const copper=[232,105,301,105,'#2D1623','#A7664D','#512A30','#B0684E','#321C29']
        patch('M242,103.47 L294,103.47 L294,105.75 L242,105.75Z',[242,104,294,104,'#5D3642','#40223D','#3D2038','#5F3940'])
        const winds=[]
        for(const d of [-1,1]){
            const x=d<0?x0:x1
            patch(oval(x,y,21.13),[x-20,y,x+20,y,'#563737','#7C4545','#4E2832','#67363F'])
            line('root',oval(x,y,21.54),[x,y-22,x,y+22,'#F3BB96','#A36A65','#E8997C'],.49)
            const length=t=>radius(t,d)/reelRadius
            const roll=part(d<0?'source':'takeup',x,y,{sx:length,sy:length})
            paint(roll,oval(x,y,reelRadius),[x,y-20,x+3,y+20,'#572E32','#35202A','#7D4133','#331D23','#5B3032'],'#DB7F73',.46)
            let coils=''
            for(let k=0;k<15;k++)coils+=oval(x,y,10+.67*k)
            line(roll,coils,[x-19,y-14,x+21,y+10,'#9772573F','#83915743','#82A76556','#8FCE856A','#AD8A523B'],.29)
            // Equal tape length passes both hubs. Winding rate is inversely
            // proportional to the current radius, while the rigid stars keep
            // their original size. The rewind follows the same path faster.
            const reel=part(d<0?'leftStar':'rightStar',x,y,
                {r:t=>d*(radius(t,d)-reelRadius)*293.5})
            winds.push({x,d,reel})
        }
        const guide=part('tape',266.32,104.42,{r:t=>-(radius(t,1)-radius(t,-1))*.833})
        line(guide,'M238,104.42 L294,104.42',copper,1.56)
        line(guide,'M239,104.94 L294,104.94','#83F9AB85',.4)
        for(const j of [0,1]){
            const travel=part('packet'+j,242,104.41,{x:[0,9,25,44,30,13,0],a:[0,.84,1,.55,.81,.74,0],delay:j*.086},guide)
            paint(travel,fleck(242,104.45,4.18,.75),j?'#FFA38A':'#FFFACB')
        }
        // A narrow spectrum is reflected in the transparent centre window.
        // Each bar is rooted on the same baseline as the tape guide below.
        for(let j=0;j<9;j++){
            const x=256.65+j*2.35
            const band=part('spectrum'+j,x,126.11,{a:[[0,0],[.082,0],[.182,.67],[.377,.84],[.5,.94],[.642,.33],[.772,.77],[.853,.32],[.96,0],[1,0]],
                sy:t=>.17+.86*Math.sin(pi*(j+1)/10)*(.58+.42*Math.sin(2*pi*(t*(5.4+.15*j)-j*.12)))})
            const tint=['#FFC894','#FFA179','#ED9CB1','#CAE3FA','#FFF0B2','#F9AAB6','#A1F6EF','#F7C6F5','#FFB78D'][j]
            line(band,'M'+pt(x,125.8)+' L'+pt(x,109.8),[x,110,x,126,tint,'#87FEBC74','#3FA94654'],1.37)
        }
        for(const [j,{x,d,reel}] of winds.entries()){
            let star='',points='',rays=''
            const p=k=>arc(x,y,k%2===0?(k%4===0?17.29:15.74):7.74,k*pi/8)
            for(let i=0;i<16;i++){
                star+=(i?' L':'M')+p(i)
                if(!(i%2)){
                    points+='M'+p(i)+' L'+p(i+1)+' L'+pt(x,y)+'Z'
                    rays+='M'+p(i)+' L'+arc(x,y,4.9,i*pi/8)
                }
            }
            const amber=[x-12,y-10,x+16,y+16,'#FFFABD','#F59968','#F8C887','#E97D74','#FFF9AC']
            for(const [r,a] of [[16.15,'#1DF28D53'],[12.91,'#29F7A050'],[10.72,'#48F3AC62']]){
                paint(reel,oval(x,y,r),a)
            }
            skin(reel,star+'Z',amber,cream,.54)
            detail(reel,points,[x-9,y-9,x+9,y+9,'#8AF87836','#B3FFF3A3','#ABC66F72','#AAFDA980'])
            detail(reel,rays,null,'#FFF6B3',.55)
            detail(reel,oval(x,y,7.48)+oval(x,y,5.66),null,cream,.59)
            detail(reel,oval(x,y,4.56),[x-3,y-4,x+2,y+5,'#FFFAC2','#F8AF83','#BB687D','#FFBF95','#FDDC91'],edge,.73)
            detail(reel,oval(x-1.26,y-2.57,1.1,.63),'#FFFFD1')
            const gleam=part('gleam'+j,x,y-16.34,{a:[0,.95,.34,.96,.45,.85,.29,.62,0],delay:j*.059},reel)
            paint(gleam,'M'+pt(x,y-12)+' L'+pt(x-.73,y-15.8)+' L'+pt(x-4,y-16.46)+' L'+pt(x-.78,y-16.95)+' L'+pt(x,y-22.31)+
                ' L'+pt(x+.71,y-17)+' L'+pt(x+4,y-16.46)+' L'+pt(x+.66,y-15.9)+'Z',cream)
            paint(gleam,oval(x,y-16.4,4.19,4.18),'#13FFDA71')
            const facet=part('flares'+j,266,117,{a:[0,.65,.42,.78,.04,.44,.9,0],x:[0,-21,10,0].map(z=>z*d),delay:j*.15})
            const f=d<0?232:291,g=d<0?85:141.31
            paint(facet,'M'+pt(f-16,g)+' L'+pt(f-3,g-4.71)+' L'+pt(f+15,g-4.71)+' L'+pt(f+4,g)+'Z',
                [f-13,g-3,f+13,g-3,'#11FFA7BF','#85A0F4FF','#83E5FFFB','#7CFFB684','#14FFA5BF'])
            line(facet,'M'+pt(f-18,g)+' L'+pt(f+13,g),[f-18,g,f+13,g,'#00FCA159',cream,'#00FCA159'],.87)
        }
    },
}

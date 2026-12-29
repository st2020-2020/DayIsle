// Articulated props and small gestures in the "Together" collection.
// All coordinates are measured on the stationary artwork in a 360 × 240 space.
const n = x => Math.round(x * 100) / 100
const pt = (x,y) => n(x) + ',' + n(y)

// Two arcs suffice for sub-pixel glints and the grouped strokes of petals.
// Keeping these contours compact also keeps vector path strings small.
function fleck(x,y,r,h=r) {
    return 'M'+pt(x-r,y)+' Q'+pt(x,y-h*1.91)+' '+pt(x+r,y)+' Q'+pt(x,y+h*1.91)+' '+pt(x-r,y)+'Z'
}

export default {
    swing(s) {
        const {describe,part,paint,patch,skin,detail,line,oval}=s
        describe('树枝上的秋千一前一后轻荡。两只麻雀轮流歪头，扑动小翅膀，眨眨眼。','荡开','相望','扑翅',[.16,.46,.76])
        const pink=[241,80,246,162,'#FDC1B2','#FEC7B5','#FCC8B6','#FDC8B6']
        const rose=[294,52,290,133,'#FBB2A8','#FDBAB1','#FEC1B5','#FEC1B5']
        patch('M215,145 Q226,137 234,119 Q245,114 255,119 L266,136 L271,147 L270,161 L216,163Z',pink)
        patch('M273,117 Q276,108 280,99 Q287,87 301,93 Q312,97 321,119 Q325,124 318,132 L272,132Z',rose)
        // Two separate pivots per seat. Counter-rotation keeps the wood level,
        // while each of the ropes continues to meet its own knot in the tree.
        function swing(key,x,y,cx,cy,angles,ropes,plank,grain,sky) {
            part(key,x,y,{r:angles})
            for(const [i,[x1,y1,x2,y2,erase]] of ropes.entries()) {
                line('root',erase,sky,3.12)
                const id=key+i
                part(id,x1,y1,{r:angles})
                line(id,'M'+pt(x1,y1)+' L'+pt(x2,y2),'#B2753C',1.68)
                let twist=''
                for(let j=0;j<21;j++) {
                    const u=(j+.34)/21,a=x1+(x2-x1)*u,b=y1+(y2-y1)*u
                    twist+='M'+pt(a-.68,b-.71)+' Q'+pt(a-.84,b+.04)+' '+pt(a+.28,b+.83)
                }
                line(id,twist,'#F9D594',.69)
            }
            const seat=key+'Seat'
            part(seat,cx,cy,{r:angles.map(t=>n(-.92*t))},key)
            skin(seat,plank,[cx,cy-3,cx,cy+5,'#FFCE8B','#DB9457','#9A5632','#6F3E2D'],'#A7663C',.39)
            detail(seat,grain,null,'#EFB06D',.73)
            let ties='',loops=''
            for(const [,,px,py] of ropes) {
                const t=(dx,dy)=>pt(px+dx,py+dy)
                ties+='M'+t(-1,-3)+' Q'+t(-2,3)+' '+t(1,9)+' M'+t(-1,-3)+' Q'+t(2,4)+' '+t(2,9)
                loops+=oval(px,py-3.4,2.45,1.76)+oval(px,py-1,1.76,1.1)+oval(px+1.4,py+9,1.8,1.42)
            }
            paint(seat,loops,[cx,cy-7,cx,cy+7,'#EFC58B','#95572D','#B16736'],'#B97941',.37)
            line(seat,ties,'#D19058',1.03)
            detail(seat,ties,null,'#FFE7B4',.38)
        }
        swing('far',293,43,297,124,[0,7,4,-6,-7,4,3,0],
            [[281,47,277.5,119,'M281,47 C279,76 276,95 277.5,119'],[309,38,315,118,'M308.6,38 C309,63 311,93 315.4,118']],
            'M274,122 L318,120 Q322,120 321,126 L319,127 L275,129 Q272,127 274,122Z',
            'M275,125 L319,123 M282,127 L310,125 M294,123 L306,122',rose)
        swing('near',243,69,244,154,[0,9,1,-9,-3,6,1.5,0],
            [[230,72,223,149,'M230,72 C229,99 227,119 223,149'],[254.7,68,263,146.8,'M254.7,68 C257,103 261,124 264.8,147']],
            'M218,152 Q229,150 242,150 L265,147 Q269,148 269,154 L219,159 Q217,156 218,152Z',
            'M219,154 L266,150 M221,157 L246,154 M245,153 L265,151',pink)

        const feathers=(a,b,c,d)=>[a,b,c,d,'#E4A05E','#B26136','#834632','#623A30']
        const breast=(a,b,c,d)=>[a,b,c,d,'#FFF4D9','#F6D8AC','#D0A276','#A26848']
        skin('farSeat','M286,101 Q299,89 309,108 L314,116 L307,118 Q285,128 285,104Z',breast(288,110,306,115))
        detail('farSeat','M287,106 Q288,115 299,120 M287,106 Q289,115 294,116 M289,103 L287,108',
            null,'#FFEDD1',.63)
        line('farSeat','M293,120 L290,120 L289,121 M295,120 L292,121 L291,122 M301,120 Q298,120 297,122 M301,120 L299,122',
            '#85503F',.61)
        part('answer',297,103,{r:[0,-9,3,-16,5,-5,0],y:[0,.29,-.63,.62,0]},'farSeat')
        skin('answer','M283,101 C284,91 297,88 301,100 L298,105 L290,107 L286,106Z',
            [295,93,294,105,'#C16B38','#9A4B2C','#F2CA9B','#FFE2BB'])
        detail('answer','M283,101 C285,90 296,92 300,99 Q294,97 283,101Z','#B56037')
        detail('answer','M290,102 L294,100 L293,102 L291,103Z M285,101 L287,105 L285,104Z','#784330')
        paint('answer','M284,100 L281,103 L286,102Z','#744836','#63351D',.31)
        line('answer','M282,102 L284,101','#D69C6D',.38)
        part('reply',285,102,{r:[0,-1,-22,0,-12,0],delay:.2},'answer')
        paint('reply','M281,103 L285,102 L285,104Z','#B77935','#693524',.3)
        part('farEye',287.8,99.75,{sy:[[0,1],[.296,1],[.318,.15],[.34,1],[.78,1],[.8,.09],[.84,1],[1,1]]},'answer')
        paint('farEye',oval(287.8,99.75,1.3),'#352028','#AE7652',.3)
        paint('farEye',oval(287.42,99.36,.42),'#FFFADD')
        part('farWing',298,104,{r:[0,6,-4,9,-25,-12,-22,0],delay:.065},'farSeat')
        skin('farWing','M295,102 C299,97 306,102 313,113 L310,113 L314,116 Q298,115 295,102Z',
            feathers(302,100,304,114),'#99572D',.3)
        detail('farWing','M298,106 Q303,109 311,112 M302,109 L310,114 M300,103 L305,106',
            null,'#F7D6A8',.67)
        detail('farWing','M297,105 Q301,111 311,114 M299,104 L306,109 M304,104 L310,110',
            null,'#764732',.62)

        skin('nearSeat','M229,145 Q230,133 237,127 L252,126 C260,141 250,154 234,148 L226,150Z',breast(253,133,232,147))
        detail('nearSeat','M253,132 Q256,142 248,146 M251,131 Q254,140 250,143 M247,139 L249,137',
            null,'#FFE7C4',.71)
        line('nearSeat','M239,149 Q243,148 244,151 M241,149 L246,151 M246,148 Q250,147 250,149 M247,148 L252,149',
            '#80503B',.56)
        part('listen',243,130,{r:[0,7,-6,15,10,-4,0],y:[0,.81,-1,.22,.91,0]},'nearSeat')
        skin('listen','M235,130 Q236,117 248,119 Q253,120 253,129 L250,133 L238,132Z',
            [242,118,245,131,'#E5A05B','#A4502C','#D19360','#FFE3B9'])
        detail('listen','M235,130 Q237,117 247,119 L251,122 Q245,123 243,128Z','#BB5B2F')
        detail('listen','M244,127 Q246,125 249,127 L247,129 L244,128Z M251,122 L253,123 L252,127Z','#6E432E')
        paint('listen','M250,121 L254.4,120 L251,124Z','#714331','#572A16',.37)
        line('listen','M250.8,121.3 L253.2,120.6','#D6A16B',.36)
        part('nearEye',247.7,123,{sy:[[0,1],[.185,1],[.209,.15],[.229,1],[.606,1],[.632,.11],[.668,1],[1,1]]},'listen')
        paint('nearEye',oval(247.7,123,1.33),'#352125','#A7653A',.26)
        paint('nearEye',oval(248.08,122.61,.39),'#FFFFFF')
        part('nearWing',241,133,{r:[0,-8,19,5,26,-5,0],delay:.03},'nearSeat')
        skin('nearWing','M227,146 C232,140 230,130 243,130 C248,139 235,145 227,146Z',
            feathers(237,131,240,142),'#7D4930',.31)
        detail('nearWing','M231,142 Q236,138 240,135 M231,144 L241,138 M234,136 L239,132',
            null,'#F9CB9B',.64)
        detail('nearWing','M230,144 Q237,140 241,136 M232,140 L237,136 M236,143 L243,137',
            null,'#774933',.73)
    },

    rings(s) {
        const {describe,part,paint,patch,line,skin,detail,oval}=s
        describe('金戒沿右侧的着地点滚起，轻碰另一枚戒指后又弹了一下，细细的金光绕过两道戒缘。','立起','轻碰','停稳',[.29,.53,.79])
        const gold=[252,118,312,150,'#E9C485','#FFF1CF','#E9C588','#BE8F4D','#AF7733','#DDAD66','#AD772E']
        const metal=[252,118,312,145,'#844509','#BC7830','#D68F35','#A66118','#975109','#EDC888','#A05B10']
        const silk=[275,110,287,156,'#DFCEBB','#DFCEBD','#D7C3B1','#CBAF96','#BC9D7F']
        patch('M249.9,125 Q253,112 260,111 C279,113 319,132 318,143 Q317,152 311,156 C300,158 252,135 249.9,125Z',silk)
        line('root','M268,121 C283,116 297,115 309,112','#3B8B6C39',2.18)
        line('root','M270,120 Q294,115 309,113','#4897773A',1.05)
        // The stationary ring continues behind the raised band. Rebuild its
        // back wall and the upper lip before adding the moving contact shadow.
        paint('root','M248,126 Q273,126 279,138 L278,149 C272,141 257,138 248,126Z',
            [248,129,279,139,'#B3762D','#B77222','#95531A','#C88D41'])
        paint('root','M268,144 Q278,142 279,139 L279,150 Q273,147 268,144Z',
            [268,145,279,145,'#CF8F39','#B47323','#AE7021','#9D6723'])
        line('root','M248,126 C270,126 288,139 269,143','#DEAA62',.78)
        part('westLight',233,155,{x:[0,10,19,5,-2,0],a:[0,.4,.71,.16,.03,0]})
        paint('westLight','M222,149 Q228,149.3 233,149.1 L231,162.4 L223,161.6Z',
            [222,151,233,151,'#00FFF6C9','#B9FFF5B8','#0EFFF1BE'])
        line('westLight','M216,147 Q227,150 237,149','#FFFCDB',.34)
        part('shade',294,149,{sx:[1,.59,.62,.94,.79,1],x:[0,4,3,1,2,0],a:[.89,.43,.28,1,.6,1]})
        paint('shade','M275,144 Q302,152 315,153 C307,159 285,154 275,144Z',
            [294,148,291,157,'#9C764624','#6E5C371C','#086A3B14'])
        // Its lower-right edge is the fixed fulcrum. The second rebound is
        // smaller and shorter, and the cut facets keep their orientation.
        part('band',310,155,{r:[[0,0],[.09,.6],[.31,15.1],[.51,0],[.63,5.3],[.76,0],[.83,1.62],[1,0]]})
        const top='M255,114 C259,104 323,135 317,143 Q306,148 274,132 Q251,121 255,114Z'
        skin('band',top,metal,'#D09A50',.47)
        detail('band','M259,115 Q267,113 290,124 Q264,114 258,118Z M301,131 Q312,135 315,140Z','#F8D18E')
        const wall='M250,126 L255,114 C256,121 305,145 317,142 Q316,150 311,155 C300,157 253,135 250,126Z'
        skin('band',wall,gold,'#BA8B51',.32)
        let brush=''
        for(let i=0;i<14;i++) {
            const u=i/13
            const p=(a,b,c,d)=>pt(a+u*(c-a),b+u*(d-b))
            brush+='M'+p(255.8,117.6,251.2,126.3)+' C'+p(258,123,256,134)+' '+p(300,143,299,156)+' '+p(316,142.6,311,154)
        }
        detail('band',brush,null,'#60FFEDD4',.26)
        detail('band','M257,115 Q262,120 275,125 C273,128 269,134 271,137 L251,126Z',
            [255,124,271,132,'#50FBD18E','#D0FFF6D4','#20FCE3B4'])
        line('band','M256,116 C260,124 308,145 316,142','#B0FFEDB0',.46)
        line('band','M267,138 Q297,154 309,154.9','#845926',.33)
        part('satin',274,132,{x:[0,8,14,18,11,4,0],y:[0,4.1,7.2,8.6,5.56,1.9,0],a:[0,.54,.89,.67,.25,.12,0]},'band')
        paint('satin','M267,125 Q275,129 281,132 L276,143 Q269,139 262,135Z',
            [263,131,277,138,'#0EFDE4B4','#F5FFE8C0','#05FFEFB7'])
        line('satin','M268,125 L282,132','#FFFEE6',.65)
        // The small blossom is in the foreground at the highest angle.
        part('sprig',288,96,{r:[0,0,-7,6,-3,0],delay:.17})
        skin('sprig','M259,100 Q261,89 273,92 L275,98 Q278,106 271,108 Q259,110 259,100Z',
            [263,93,270,106,'#F9F0DD','#D3B996','#FCF1E0'])
        line('sprig','M288,96 Q277,97 269,100','#AF8D57',.5)
        detail('sprig',oval(265,98,2.36)+oval(264.3,102,2.84)+oval(272,103,2.47)+oval(272,96,2.17)+oval(267,94,2.63),
            '#FBEDD5')
        detail('sprig',oval(267.5,100.3,1.45),'#D4A768')
    },

    bikes(s) {
        const {describe,part,patch,paint,skin,detail,line,oval}=s
        describe('一阵风吹偏车把，前叉带着车轮转向，篮里的小雏菊跟着点头。银杏叶打着旋落到车边。','偏转','摇花','叶落',[.21,.47,.78])
        patch('M175,124 L177,104 Q193,88 226,97 L232,102 Q248,109 236,111 L229,109 L218,113 L211,128 L202,132 L189,132 L184,126Z',
            [192,107,192,134,'#FCE2B7','#FBE0B5','#DFC497','#D1AF93'])
        patch('M209,124 L215,130 L208,141 L192,143 L190,123Z',[205,121,194,141,'#F7D9AD','#DEB989','#CBA881'])
        const t=(a,r,h)=>pt(196+r*Math.cos(a)-3.1*Math.sin(a),169.8+h*Math.sin(a))
        function wheel(r,h,dir=1) {
            let d='M'+t(0,r,h)
            for(let j=1;j<48;j++)d+=' L'+t(dir*j*Math.PI/24,r,h)
            return d+'Z'
        }
        patch('M171,173 C171,153 184,137 200,137 C214,135 224,151 221,170 C219,186 206,203 190,201 C177,200 171,189 171,173Z',[176,145,211,197,'#D3B598','#CDA98C','#BD987E','#D2AE89'])
        patch('M210,140 Q229,149 220,179 L212,185Z',[222,148,213,184,'#DBB794','#E8C69D','#CAB08F'])
        paint('root','M174,181 L199,159 L181,184 L177,190 L193,173 L186,193 L180,191Z',
            [179,173,195,190,'#10FFF2BF','#BFF4D396','#03FFF4C3'])
        paint('root','M173,196 Q177,191 181,195 Q186,189 193,194 Q199,189 206,193 L216,197Z',
            [176,193,214,194,'#8C933D','#918234','#D2A539','#847631'])
        line('root','M178,195 L184,196 L195,194 L202,195 L214,192 M194,199 L200,197 L208,198','#F5CB48',1.07)
        paint('root','M176,199 Q193,197 211,200 Q198,205 176,199Z','#693B2C25')

        // A kickstand supports the frame. The steering column yaws, changing
        // the projected wheel ellipse about the ground contact rather than
        // rolling a parked bicycle down the street.
        part('fork',196,199,{sx:[1,.87,1.09,.94,1.04,1],x:[0,1.4,-.8,.5,-.1,0]})
        let spokes=''
        for(let i=0;i<32;i++) {
            const a=i*Math.PI/16
            spokes+='M'+t(a+(i%2?.22:-.22),1.7,2)+' L'+t(a+.014,19.44,26.52)
        }
        line('fork',spokes,'#95714D37',.31)
        const outer=wheel(22.85,30.48)
        paint('fork',outer+wheel(18.6,25.96,-1),[175,150,219,182,'#84593A','#443733','#65503D','#433C31'],'#553E30',.42)
        line('fork',wheel(22.14,29.6),'#745440',.47)
        paint('fork',wheel(20.19,28),null,'#EFB968',2.19)
        paint('fork',wheel(19.58,27.35),null,'#FFF8CC',1.09)
        paint('fork',wheel(18.32,25.54),null,'#977C59',.34)
        const sage=[192,139,217,143,'#6A845C','#C3D397','#637E56','#2F483C']
        skin('fork','M191,138 Q216,130 220,157 Q223,166 219,178 L217,179 Q225,131 192,140Z',sage,'#394F43',.5)
        detail('fork','M192,137 Q216,131 219,157 L220,170',null,'#E4E199',.58)
        skin('fork','M209,133 C206,145 201,164 193,168 L194,169 Q204,162 211,135Z',sage,'#3F5348',.43)
        skin('fork','M210,133 C207,150 204,160 196,169 L199,170 Q210,157 212,134Z',sage,'#3F5348',.55)
        detail('fork','M198,169 Q208,154 210,138',null,'#D1DC9B',.71)
        paint('fork',oval(196.5,169.45,1.51,1.97)+oval(193.5,168.58,1.21,1.7),
            [194,168,197,171,'#644934','#FFF8CB','#654331'],'#7F5438',.38)
        line('fork','M196.8,169.6 L219,168','#674733',.73)
        line('fork','M196.8,169.3 L219,167.8','#DBBC88',.34)
        skin('fork','M198,141 L206,142 L207,146 L199,147Z',
            [203,141,203,147,'#825339','#FFE7BD','#876646'],'#72533D',.38)
        detail('fork',oval(199,144,1.92,3.6),'#E9D7AB','#75533F',.49)
        line('fork','M202,141 L202,131','#8A704E',.72)
        line('root','M212,122 L210,136','#485C45',3.93)
        line('root','M212,122 L210,136','#7A9C75',2.45)
        line('root','M211.8,122 L209.8,136','#BACBA2',.67)
        part('handle',212,122,{sx:[1,.87,1.072,.96,1.02,1],r:[0,5,-3,2,-1,0]})
        skin('handle','M210,108 Q214,109 220,105 L229,103 L240,106 L240,109 L225,106 L224,108 L214,111Z',
            [217,104,218,110,'#603C27','#E9DAC3','#756354','#FBDCB0'],'#684C34',.48)
        skin('handle',oval(226.4,101.41,3.64,1.72),[226,99,226,104,'#F9F7E7','#9D877B','#533C31'],'#886549',.41)
        detail('handle','M230,104 L239,106 L239,109 L229,106Z','#B86428','#855135',.54)
        line('handle','M226,106 Q233,109 235,112 M217,109 Q219,118 214,123','#8A684D',.55)
        skin('handle','M189,115 L215,116 L210,133 L190,131Z',
            [189,124,214,125,'#6B3924','#A66638','#D09249','#F8C570','#804622'],'#704127',.53)
        let weave=''
        for(let i=0;i<8;i++) {
            weave+='M'+pt(190,117+1.87*i)+' L'+pt(214-i*.5,119+1.86*i)
            weave+='M'+pt(190+i*3,116+i*.19)+' L'+pt(190.5+i*2.66,131+i*.25)
        }
        detail('handle',weave,null,'#7F482C',.52)
        detail('handle','M190,117 Q202,116 214,119 M190,129 L210,131 M190,130 L210,132',null,'#F1B362',.54)
        line('handle','M192,119 Q187,114 181,118 L179,121 M211,113 Q219,109 219,118','#657630',.59)
        part('basket',202,116,{r:[0,6,-8,5,-3,0],delay:.064},'handle')
        skin('basket','M181,117 Q184,106 191,103 Q197,95 213,100 Q221,107 215,117 Q211,114 194,117 L188,114Z',
            [201,98,205,116,'#B7A94E','#C4B858','#868138','#4D5526'])
        let daisies='',centers=''
        for(const [x,y,r] of [[190,111,2.89],[194,105,2.5],[199,109,3.8],[203,103,2.6],[206,108,3.5],[213,110,3.24],[193,112,1.67],[202,114,2.1]]) {
            for(let i=0;i<8;i++) {
                const a=i*Math.PI/4
                daisies+=fleck(n(x+r*.59*Math.cos(a)),n(y+r*.55*Math.sin(a)),n(.36*r),n(.34*r))
            }
            centers+=oval(x,y,n(.33*r))
        }
        detail('basket',daisies,'#FFFEF1')
        paint('basket',oval(182,118,.59,2.1)+oval(180,118,.91,.56)+oval(218,114,.64,1.42),'#888533')
        detail('basket',centers,'#F1AC20')
        part('spray',201,108,{r:[0,9,-13,8,-4,0],delay:.112},'basket')
        line('spray','M199,109 L201,95 M201,104 L194,97 M202,104 L209,98 M211,109 Q221,106 222,118','#819244',.47)
        paint('spray',oval(200.9,95,2.4,1.2)+oval(193.6,96.9,1.8,.83)+oval(209.5,98.1,1.7,.96)+oval(222,116,1.64,.83),
            '#FFFDDC','#C19840',.29)
        paint('spray',oval(200.9,95,.56)+oval(193.6,97,.48)+oval(209.5,98,.69)+oval(222,116,.49),'#EFAD17')

        // Two asymmetric, folded ginkgo fans. The second one catches a gust
        // and follows a wider path past the other bicycle's red front fork.
        for(const [key,x,y,dx,dy,spin,delay] of [
            ['fan',262,93,[0,3,12,17,9,0],[0,3,8,11,7,0],[0,-28,45,-25,18,0],.038],
            ['flutter',278,76,[0,9,11,-2,-16,-21],[0,10,29,62,90,115],[0,70,19,136,211,287],.021]
        ]) {
            const fall=key==='flutter'
            patch(oval(x,y,fall?5.25:5.9,5.48),fall?'#CAAE8F':'#FDE5B8')
            part(key,x,y,{x:dx,y:dy,r:spin,sy:[1,.48,.83,.34,1],a:fall?[1,1,1,1,.9,0]:1,delay})
            const p=(a,b)=>pt(x+a,y+b)
            paint(key,'M'+p(1,-2)+' Q'+p(-1,-.1)+' '+p(-4,-.4)+' Q'+p(-3,4)+' '+p(.1,3.5)+' L'+p(.3,2)+' L'+p(.9,3.6)+' Q'+p(4,4)+' '+p(3,1)+'Z',
                [x,y-2,x,y+4,'#E49513','#F3B914','#FDDD51'],'#B68622',.23)
            line(key,'M'+p(2,-3.6)+' L'+p(.7,-1)+' L'+p(-1.5,2.7)+' M'+p(.7,-1)+' L'+p(2,2.8),'#BD8D27',.36)
        }
    },

    umbrellas(s) {
        const {describe,part,paint,patch,skin,detail,line,oval}=s
        describe('红伞轻轻偏向两人中间，雨珠随伞骨旋转，从伞尖滑落，在脚边漾开几圈涟漪。','迎雨','旋伞','落水',[.18,.43,.72])
        const border=[[212,104],[218,79],[233,61],[252,54],[271,54],[293,63],[307,81],
            [312,105],[305,126],[287,143],[261,148],[236,142],[218,126]]
        const hub=[263.4,89.9]
        const road=[219,75,310,121,'#1E242A','#23252E','#1C222A','#1F252C','#342F32']
        patch('M210,105 L217,78 L233,60 L252,53 L272,53 L294,62 L308,80 L313,105 L306,129 L288,144 L260,150 L235,145 L217,128Z',road)
        paint('root','M237,129 L258,139 L258,151 L246,153 L240,144Z','#111620')
        paint('root','M261,127 L287,128 L287,147 L269,149 L261,145Z',
            [268,142,287,143,'#2C2323','#4A4038','#736459'])
        paint('root','M279,137 L283,143 L282,146 L279,147Z','#526C6155')
        let reflections=''
        for(let j=0;j<56;j++) {
            const t=j*1.42,x=262+48.5*Math.cos(t),y=100+45*Math.sin(t)
            reflections+=fleck(n(x),n(y),n(.21+.45*(1+Math.sin(j*3.656))),n(.17+(j%3)*.08))
        }
        paint('root',reflections,[217,90,309,113,'#51DEE7FA','#1DFFC4AB','#3AF1875D','#AFFFD8BB'])
        // Every gore is a curved rib-to-rib panel. Wind shifts alternating
        // folds from shadow to light as the couple tilt the canopy.
        part('turn',262,100,{r:[0,-10,8,32,18,6,-3,0],x:[0,1,3.2,-1.8,-1,0],y:[0,2,-1,-2,1,0]})
        const palette=[
            ['#B03B39','#762530','#C1403C'],['#B12D2B','#FF8A76','#CA403C'],
            ['#BA3839','#F76B58','#BE443C'],['#BD3D39','#FF8B71','#D34E45'],
            ['#C5433F','#FF8E78','#D44A46'],['#E75243','#FF9277','#E05948'],
            ['#A12F2A','#9E2125','#E54E40'],['#992725','#8B221F','#6C1519'],
            ['#A22E29','#BA342A','#811D1D'],['#922224','#B8332D','#731B1A'],
            ['#8D2421','#AD2F2C','#7C1B1C'],['#922D2B','#B2352D','#742220'],
            ['#9F2E2B','#BC3F39','#8C231F']
        ]
        let ribs='',silver='',beads='',dark='',tips='',endCaps=''
        for(let i=0;i<border.length;i++) {
            const [x,y]=border[i],[u,v]=border[(i+1)%border.length]
            const mx=(x+u)/2,my=(y+v)/2
            const path='M'+pt(...hub)+' L'+pt(x,y)+' Q'+pt(mx*.95+13.1,my*.95+4.96)+' '+pt(u,v)+'Z'
            skin('turn',path,[...hub,n(mx),n(my),...palette[i]],palette[i][0],.2)
            ribs+='M'+pt(...hub)+' L'+pt(x,y)
            silver+='M'+pt(hub[0]+1,hub[1]+.1)+' L'+pt(x+.39,y)
            endCaps+=oval(x,y,.6,.63)
            if(i%3===1) {
                tips+='M'+pt(...hub)+' Q'+pt(x*.64+95,y*.67+30)+' '+pt(x,y)+' L'+pt(mx,my)+'Z'
            }
            for(let j=0;j<14;j++) {
                const r=.25+.046*j,t=(Math.sin(i*34+j*9.16)+1)*.45
                const cx=n((x*(1-t)+u*t)*r+hub[0]*(1-r))
                const cy=n((y*(1-t)+v*t)*r+hub[1]*(1-r))
                if(j%3===0)dark+=fleck(cx,cy,.55,.46)
                beads+=fleck(cx,n(cy-.21),j%3?.15:.32,j%3?.14:.23)
            }
        }
        detail('turn',ribs,null,'#862320',.49)
        detail('turn',silver,null,'#56FFB094',.34)
        detail('turn',dark,'#66562825')
        paint('turn',beads,'#8DFFFADC')
        paint('turn',endCaps,'#F4BB9A')
        part('light',263,90,{a:[0,.19,.54,.17,0]},'turn')
        paint('light',tips,[235,60,281,142,'#B6FFEDC8','#76FFBA83','#21996561'])
        paint('turn',oval(263.4,90,2.09),[261,89,265,92,'#764335','#362D28','#131418'])
        paint('turn',oval(263.8,88.62,.71),'#ECDBC6')
        // Drops wind up on the spinning tips, then move independently on the pavement.
        for(const [key,x,y,dx,dy,delay] of [
            ['west',214,113,1,19,.09],['right',313,110,3,27,.225],['south',304,128,4,26,.414],
            ['rim',244,142,-7,20,.54],['last',280,145,1,29,.676]
        ]) {
            part(key,x,y,{x:[0,dx*.3,dx,dx],y:[[0,0],[.22,2],[.4,dy],[1,dy]],
                sy:[1,2,.57,1],a:[[0,0],[.08,1],[.39,1],[.43,0],[1,0]],delay})
            paint(key,'M'+pt(x,y)+' Q'+pt(x-1.66,y+2.8)+' '+pt(x,y+3.12)+' Q'+pt(x+1.68,y+2.8)+' '+pt(x,y)+'Z',
                [x-1,y,x+1,y+1,'#61E7E9EE','#84EED2BE','#F9FFF8E5'])
            const ripple=key+'Pool'
            part(ripple,x+dx,y+dy,{sx:[.17,.68,1,1.26],sy:[.21,.84,1.04,1.2],a:[0,.71,.37,0],delay:delay+.39*(1-delay)})
            line(ripple,oval(x+dx,y+dy,8.2,3.22)+oval(x+dx,y+dy,.83*8.2,2.69),
                [x+dx-7,y+dy,x+dx+7,y+dy,'#FEE6D6','#85747C','#FFE1CD'],.37)
        }
    },

    homekey(s) {
        const {describe,part,paint,line,skin,detail,oval,patch}=s
        describe('一对铜钥匙碰了碰，小木门向外打开。屋里亮着暖灯，门口的小猫翘起尾巴。','转锁','开门','探头',[.15,.43,.68])
        const doorway='M233.2,167.4 L233.2,133.6 C233,113.4 260,113.5 259.9,133.7 L259.9,168.36Z'
        paint('root',doorway,[247,118,247,168,'#732F11','#CB5416','#FFBA35','#FFDF7E','#FFF5C4'],'#87461C',.73)
        paint('root','M234,136 Q242,113 258,127 Q250,110 235,128Z','#43A74215')
        paint('root','M256,123 Q259,128 259.9,134 L259.9,168.3 L257.8,166Z',
            [257,139,260,139,'#7DA24419','#A25721','#7A310D'])
        part('beam',257,168,{sx:[.29,.34,.91,1.09,1,.8,.39],a:[0,0,.68,.79,.73,.12,0]})
        paint('beam','M235,167 L259,168 L248,171 L218,170Z M219,180 L245,180 L213,196 L136,190Z',
            [237,168,232,193,'#CCFFF6AB','#BAFFEBA9','#97FFA944','#00F28E1D'])
        paint('beam','M218,170 L248,171 L246,179.8 L218,178Z',
            [229,170,229,180,'#F3F4D38F','#53FFD573','#75FFBA4B'])
        part('glow',287,132,{a:[0,.13,.65,.35,.7,0]})
        paint('glow','M279,120 L286,120 L286,129 L279,129Z M289,120 L296,120 L296,129 L289,129Z M279,132 L286,132 L286,141 L279,141Z M289,132 L296,132 L296,141 L289,141Z','#FFFACA')
        line('glow','M276,119 L276,143 L297,143','#FFF5A3',.48)

        // Soft paw shadow and a backlit cat waiting just inside the threshold.
        part('cat',249,167,{x:[[0,-9],[.24,-9],[.51,1.68],[.64,1.68],[.86,-6],[1,-8]],
            sy:[.62,.68,.89,1,.9,.75,.62],a:[[0,0],[.26,0],[.46,.95],[.72,1],[.88,0],[1,0]]})
        paint('cat',oval(249,167,5.63,.65),'#702D1A09')
        part('tail',251,165,{r:[0,-11,4,-8,2,0],delay:.28},'cat')
        line('tail','M251,165 Q256,165 255,157 Q255,155 253,155','#8D421B',1.08)
        paint('cat','M247,160 Q244,161 245,166 L244,167 L247,167 L247,164 L248,165 L248,167 L252,167 Q255,164 250,160Z',
            [246,160,252,167,'#6E3210','#903B14','#6D230D'])
        part('ears',247,161,{r:[0,0,11,-12,2,0],delay:.255},'cat')
        paint('ears','M244,160 L243.7,156 L245.7,157.5 L248,157 L249.4,155.4 L250,159.5 Q248,163 244,160Z',
            [245,156,245,161,'#C97021','#693417','#643020'])
        paint('ears',oval(245.5,159,.36)+oval(248.1,158.8,.32),'#FFE5A5')
        line('ears','M244,160 L242,159.6 M244,160 L242,160.6 M249,160 L251,159.2 M249,160 L251,160.6','#C38340',.18)

        // Two faces use the same hinge but maintain their own thickness.
        const open=[1,1,.61,.29,.235,.31,.69,.995,1]
        part('door',233.2,144,{sx:open,sy:[1,1,1.02,1.05,1.08,1.06,1.02,1,1],delay:.1})
        part('edge',259.8,144,{a:[0,0,.83,1,1,.88,.4,0,0]},'door')
        paint('edge','M256,168 L256,122 Q267,125 265,138 L265,168Z',
            [256,143,265,143,'#813C17','#522913','#AE6736'])
        paint('door',doorway,[233,139,260,139,'#7B3D22','#9B4D28','#B46639','#8E461D'],'#7D330E',.44)
        paint('door','M237,128 L237,167 M242,121 Q241,146 243,167 M250,121 Q249,141 250,166 M256,128 L257,167',
            null,'#64833814',.51)
        paint('door','M235,144 L235,164 M247,127 Q246,147 247,155 M251,122 L251,134 M245,152 L245,163',
            null,'#43ECB178',.53)
        let grain=''
        for(let j=0;j<18;j++) {
            const x=234.2+j*1.42,y=121+((x-247)*.26)**2
            grain+='M'+pt(x,y)+' Q'+pt(x+Math.cos(j*1.21),146)+' '+pt(x,167)
        }
        line('door',grain,'#2B4A1D08',.28)
        part('knob',255,147,{sx:open.map(v=>n(Math.min(3.2,1/v))),r:[0,29,-9,12,-3,0]},'door')
        paint('knob',oval(254.8,147.2,2.43,2.68),[253,145,257,150,'#FFA73F','#A5610D','#382004'],'#64310D',.37)
        paint('knob',oval(254.2,146.9,1.99),[253,145,255,149,'#FFE994','#B9721B','#70410C'])
        paint('knob',oval(253.7,146.4,.62,.43),'#FFF6CB')

        patch('M242,190 L260,180 L265,183 L272,186 L276,187 L272,193 L274,194 L274,196 L264,198 L262,195 L265,190 L253,197 L241,194Z',
            [255,181,258,196,'#A46034','#A66C49','#A16643','#DEA177','#EFA67A'])
        part('keys',266,178,{r:[0,9,-7,2,-1,0],delay:.015})
        paint('keys','M244,194 L246,190 L263,183 L263,186 L251,195Z','#832F1708')
        const copper=[252,183,256,190,'#7D450D','#F9CA6D','#FCEB9E','#A26018','#663B10']
        skin('keys','M243,189 L261,180 Q266,179 265,184 L254,189 L257,191 L255,193 L253,193 L251,194 L246,193 Q242,193 243,189Z',
            copper,'#673409',.36)
        detail('keys','M245,189 L262,181 M250,191 L254,193 M260,180 L263,184',null,'#FFDE98',.58)
        detail('keys',oval(244.8,191,1.64,2.1),'#88521C','#613815',.42)
        part('small',276,183,{r:[0,-13,4,-6,2,0],delay:.072})
        skin('small','M265,195 L272,185 Q271,183 275,183 L278,186 L272,192 L274,193 L272,196 L268,195 L267,196Z',
            [269,190,274,193,'#583005','#F7D181','#BE7937','#71310A'],'#653603',.26)
        detail('small','M266,194 L274,185 M269,193 L272,194',null,'#FFF2B1',.43)
    },

    cap(s) {
        const {describe,part,paint,line,skin,detail,patch,oval}=s
        describe('学士帽翻过一道弧线，金穗先垂下又被风托高，草地上毕业卷轴的红绸也扬了起来。','上抛','翻面','穗扬',[.22,.44,.76])
        const sky=[205,94,338,41,'#C0E3F7','#BFE3F7','#BFE2F7']
        patch('M186,120 L240,63 L270,61 L299,37 L305,8 L352,7 L354,59 L308,66 L306,77 L292,91 Q312,118 287,130 L242,150 L230,149 L221,120Z',
            sky,-160,0)
        part('flight',253,84,{x:[0,-2,-5,-5,-7,0],y:[0,4,-16,-26,-21,4,0],r:[0,3,12,2,-8,-3,0],
            sy:[1,1.04,.96,.86,1.05,1.03,1],axis:-12})
        skin('flight','M226,110 L282,88 Q295,97 297,112 C296,122 238,150 235,145 Q227,128 226,110Z',
            [244,109,268,135,'#142047','#1C3060','#33457D','#5369A1'],'#1D2950',.49)
        detail('flight','M230,118 L236,141 Q233,135 246,125 L243,128 L238,124 L240,142 L234,144Z',
            '#6986BA')
        detail('flight','M231,116 L235,135 M286,95 Q292,101 293,106 L283,104',null,'#8792B7',.57)
        part('shade',254,124,{sy:[1,1.02,1.13,.84,.97,1]},'flight')
        skin('shade','M236,145 C228,134 290,102 296,112 C304,120 239,149 236,145Z',
            [262,117,271,131,'#0D152D','#1D274A','#2E3B5E'],'#44578A',.42)
        detail('shade','M239,142 Q251,133 291,119 M281,127 L288,120',null,'#495C86',.4)
        const board='M193,117 Q225,83 251,67 Q277,72 302,70 L302,73 Q283,91 243,118Z'
        skin('flight',board,[231,78,253,112,'#3A4D87','#142656','#29417E','#5D71A6'],'#374976',.38)
        detail('flight','M194,115 Q228,111 243,116 Q259,95 302,72 L281,93 L246,115 L243,118 L194,118Z','#122246')
        detail('flight','M195,115 L214,110 L234,111 L242,114 L214,113Z M261,70 L279,74 L271,75Z','#7895BA')
        detail('flight','M196,114 Q231,81 251,68 M197,114 L235,88 M215,109 L250,92 M236,113 L267,89 L245,111',null,'#6F89AA',.53)
        paint('flight','M251,83 Q262,77 272,69.4 L280,70.3 L273,78 L257,86Z',
            [256,85,277,72,'#283969','#2C3C72','#253B70'])
        line('flight','M260,81 L276,73 M269,79 L279,74','#82627599',.39)
        // The two lengths of cord trail the button before the tassel flares.
        const gold=[304,48,315,53,'#AF5A06','#F4B82E','#FFF399','#CF7A07','#854700']
        function braid(key,p,q) {
            line(key,p,'#B6740E',2.53)
            line(key,p,'#FBBB32',1.52)
            line(key,q,'#FFF6A6',.74)
        }
        part('cord',253,84,{r:[0,4,12,28,33,6,0],delay:.018},'flight')
        braid('cord','M253,84 Q268,77 277,69','M257,81 L261,79 M266,77 L269,75 M273,72 L276,70')
        part('braid',277,69,{sx:[1,.98,.97,.98,.91,1],r:[0,4,13,17,11,4,0],delay:.026},'cord')
        braid('braid','M277,69 C283,59 291,51 305,51','M278,67 L281,63 M285,58 L289,55 M293,54 L296,53 M300,52 L304,52')
        part('silk',305,52,{r:[0,-12,8,43,29,-27,0],delay:.056},'braid')
        skin('silk','M305,50 C328,46 328,29 314,24 Q320,22 323,26 Q320,17 312,20 Q318,15 325,22 Q322,15 315,16 C325,10 334,22 334,27 L338,17 Q339,23 340,24 L339,14 Q347,20 344,37 L348,30 Q350,44 330,54 Q315,60 305,55Z',
            [311,48,333,13,'#C97B13','#F9BA18','#E8860A','#FCE57C'],'#CF7D14',.24)
        detail('silk','M306,51 C327,48 337,26 317,16 M309,51 Q335,44 332,23 M312,54 Q343,48 341,18 M330,52 Q344,43 348,35',
            null,'#FFF4A1',.77)
        detail('silk','M310,50 Q333,39 322,20 M307,53 Q338,49 340,23 M309,54 Q330,58 345,36',
            null,'#B16405',.74)
        part('flares',307,51,{r:[0,-9,11,19,-18,8,0],delay:.077},'silk')
        line('flares','M309,51 C329,48 337,29 321,18 M313,55 C336,56 349,38 343,21 M317,55 Q325,59 340,52','#EDB530',.66)
        line('flares','M308,51 Q337,44 333,19 M325,55 Q346,45 348,28','#FDE288',.49)
        skin('braid',oval(305,52,5.03,4.62),gold,'#D28812',.36)
        detail('braid','M301,50 Q304,46 308,50 M304,54 L306,54',null,'#FFFBB0',.69)
        skin('flight','M248,87 Q249,80 256,81 Q261,84 253,88 Q249,90 248,87Z',[248,83,255,88,'#FFFCC6','#FDD048','#B5680A'],'#6D430A',.34)
        detail('flight','M250,84 L254,82',null,'#FFF5BB',.89)
        part('bow',287,178,{r:[0,-5,-21,13,-8,0],delay:.085})
        skin('bow','M288,179 Q285,169 298,160 Q318,168 288,179Z',
            [291,162,303,172,'#B32B1B','#F85532','#C93418','#891909'])
        detail('bow','M289,179 Q307,160 307,165 Q303,175 289,179Z','#821E11')
        part('ribbon',288,178,{r:[0,4,-23,6,-11,0],delay:.16})
        skin('ribbon','M288,178 C303,178 306,191 324,199 L312,198 L310,208 Q301,184 288,178Z',
            [294,185,311,198,'#8E2012','#D9321D','#EB4E30'])
        detail('ribbon','M290,179 Q302,183 310,200 M309,191 L320,198',null,'#F77E55',.71)
        skin('root',oval(287,177.7,4.26,3.63),[286,174,288,181,'#F67647','#B33525','#89170E'])
    },

    booties(s) {
        const {describe,part,paint,patch,skin,detail,oval}=s
        describe('两只针织小鞋轮流踮起脚尖，绒线蝴蝶结跟着弹动，星星摇铃里的木珠咕噜滚到一起。','左脚','右脚','碰珠',[.2,.45,.74])
        patch('M178,119 C172,91 179,80 205,78 C239,77 230,104 233,109 Q247,114 250,154 C245,174 219,176 207,171 C184,155 177,134 178,119Z',
            [181,136,243,155,'#F4E5D9','#E7D0BD','#CEAF8F','#BD9872'])
        patch('M230,100 C224,63 231,51 256,50 C282,46 284,61 282,79 Q299,81 290,96 C312,125 296,143 255,138 Q236,126 230,100Z',
            [236,62,290,134,'#F4E9DD','#E9DDCD','#D6BFA8','#B19174'])
        // Each pair of V stitches follows the local centreline of the toe.
        // Individual strands are grouped by colour to keep the vector small.
        function boot(key,x,y,shape,cuff,toe,delay,steps,roll) {
            const c=(a,b)=>pt(x+a,y+b)
            const purple=[x-27,y+12,x+29,y+7,'#F6DDF1','#D6ABD0','#A97799','#956677','#C08AB1']
            const wool=[x-10,y+44,x+19,y+61,'#FFF2C7','#F9D58D','#E7BB66','#D69F52']
            const shadow=key+'Shade'
            part(shadow,x+16,y+54,{sy:[1,.68,1,.75,1],a:[.7,.36,.83,.49,.7],delay})
            paint(shadow,oval(x+16,y+58,31,10),[x+7,y+48,x+15,y+66,'#0E724525','#8F956445','#10755644'])
            part(key,x+22,y+60,{r:roll,y:steps,sy:[1,.98,1.035,1,1.02,1],delay})
            skin(key,shape,purple)
            detail(key,toe,wool)
            let silk='',highlights=''
            for(let row=0;row<8;row++) {
                const amount=[10,12,12,12,11,10,8,4][row]
                for(let j=0;j<amount;j++) {
                    const f=j-(amount-1)/2
                    const u=4.16*f+4.6+row*1.87,v=15+row*5.58-.62*f-.115*f*f
                    silk+='M'+c(u-1.92,v)+' Q'+c(u-.29,v+1.28)+' '+c(u+.95,v+5.05)+' Q'+c(u+1.14,v+2.38)+' '+c(u+1.65,v-.44)
                    highlights+='M'+c(u-1.52,v+.38)+' Q'+c(u+.28,v+2.11)+' '+c(u+.83,v+3.81)
                }
            }
            detail(key,silk,null,'#69622F25',.85)
            detail(key,highlights,null,'#95FFF3E9',1.08)
            detail(key,cuff,[x-23,y-2,x+21,y+11,'#F7E9F5','#C498B7','#9B7093','#7D4F6B'])
            detail(key,oval(x,y-6.3,17.55,9.13),[x-7,y-16,x,y+.7,'#B88AA8','#6E425F','#45263D'])
            let rib=''
            for(let j=0;j<11;j++) {
                const a=(Math.PI*j)/10,u=Math.cos(a),v=Math.sin(a)
                rib+='M'+c(17.5*u,-6+9*v)+' Q'+c(22*u,-4+10*v)+' '+c(22.5*u,1+11*v)
            }
            detail(key,rib,null,'#CB9DBE',3.64)
            detail(key,rib,null,'#F6CDE6',1.08)
            part(key+'Bow',x+8,y+15,{r:[0,-3,5,-2,4,0],sx:[1,1.032,.98,1.01,1],delay:.026},key)
            skin(key+'Bow',key==='left'?
                'M192,126 Q194,116 212,120 C231,99 248,118 225,123 L244,132 L241,136 L216,124 L212,126 L205,151 L199,151 L209,127 C190,139 191,126 192,126Z':
                'M247,96 Q249,87 269,89 C288,73 297,89 280,93 L296,101 L293,105 L269,95 L265,118 L260,118 L264,95 C246,113 247,96 247,96Z','#06FEDA82')
            const bow='M'+c(8,15)+' C'+c(-18,8)+' '+c(-18,33)+' '+c(8,15)+' C'+c(31,-6)+' '+c(38,20)+' '+c(8,15)+
                ' Q'+c(12,13)+' '+c(34,23)+' M'+c(8,15)+' Q'+c(3,22)+' '+c(2,37)
            detail(key+'Bow',bow,null,'#BD8E4D',5.27)
            detail(key+'Bow',bow,null,[x-15,y+14,x+27,y+23,'#FFEAC4','#FFDB88','#E0A64D','#FFDF89'],4.36)
            detail(key+'Bow',bow,null,'#B6FFFAC8',.69)
            detail(key+'Bow',oval(x+8,y+15,3.05,3.76),[x+5,y+12,x+12,y+18,'#CB8E42','#FFE39E','#F0C273'])
        }
        boot('right',257,79,
            'M234,84 C221,61 241,52 252,51 C271,49 285,59 280,80 C292,78 291,90 286,92 Q298,99 299,118 C301,137 276,143 260,137 Q248,133 243,119 Q226,106 234,84Z',
            'M233,80 Q225,55 252,52 Q282,49 280,76 Q276,90 241,90Z',
            'M243,115 Q271,121 298,107 Q306,134 276,139 Q250,143 243,115Z',
            .16,[0,0,-4,-.5,-1.46,0],[0,1,-6,1,-2,0])
        boot('left',204,109,
            'M180,113 C174,92 191,80 206,80 Q233,78 229,111 C239,108 243,120 234,122 Q257,143 247,161 C239,179 197,177 186,150 Q178,137 180,113Z',
            'M180,111 C173,83 196,79 209,80 Q231,81 229,108 C224,120 189,126 180,111Z',
            'M185,149 Q228,154 248,135 Q259,164 231,171 Q204,180 185,149Z',
            0,[0,-3.8,0,-2.44,1,0],[0,5,-1,3,-1,0])
        // Beads travel within the wooden star. The lip occludes their edges.
        patch('M288,148 Q304,147 317,155 L316,167 Q311,178 297,168 L286,167Z',
            [298,151,303,171,'#B99A7E','#8A593B','#B38D70'])
        function bead(key,x,y,dx,dy,delay,gradient) {
            part(key,x,y,{x:dx,y:dy,r:dx.map(t=>n(t*8)),delay})
            paint(key,oval(x+.1,y+3.2,6.8,5.1),'#69391B0D')
            skin(key,oval(x,y,6.6,7.12),gradient)
            detail(key,'M'+pt(x-5,y-2)+' Q'+pt(x-.2,y-9)+' '+pt(x+4,y-4),null,'#95FFF4DC',.91)
        }
        bead('pearl',298,157.5,[0,-1,2,-2,1,0],[0,2,-3.5,1.8,-2,0],.11,[298,151,297,165,'#FFFFE9','#D29E75','#945426'])
        bead('wood',309.6,162.4,[0,1.8,2.4,-1.2,.5,0],[0,-2,-2.3,2,.8,0],.17,[308,155,311,169,'#FFEFCD','#DBB185','#9E5829'])
        skin('root','M288,151 Q292,157 286,167 L298,168 Q307,175 310,175 L313,166 Q316,161 320,161 L313,177 L290,171 L284,168Z',
            [301,164,299,175,'#C18554','#D79F70','#FFE8CA'])
    },

    candles(s) {
        const {describe,part,paint,line,oval,patch}=s
        describe('一口气吹过五支彩烛，火苗从左到右伏低，又一盏盏挺起来，照亮奶油上的糖珠。','摇曳','俯身','复燃',[.14,.46,.74])
        const flames=[
            ['rose',236.8,113.55,17.4,2.83,'#F34A78',0,48,['#A03C39','#B85039','#BD5339','#973938']],
            ['jade',254.1,78.75,20.9,3.08,'#5BE3D2',.037,57,['#993537','#C0563B','#C75B3C','#A03B3A']],
            ['violet',275.16,46.6,23.1,3.57,'#E35CDF',.081,62,['#6E1D2C','#A33F34','#B34B38','#973934']],
            ['amber',295.7,87.8,19.58,3.02,'#F8B039',.126,52,['#9B3938','#BD5338','#C0573A','#9D3A3C']],
            ['blue',311.6,116.5,15.71,2.71,'#537AE0',.164,50,['#A03838','#BC513A','#B95035','#9C3937']]
        ]
        for(const [index,[id,x,y,h,w,tint,delay,bend,base]] of flames.entries()) {
            const p=(dx,t)=>pt(x+w*dx,y-h*t)
            const scale=.94+.04*Math.sin(index*1.9)
            const teardrop='M'+p(0,0)+' C'+p(-1.85,.1)+' '+p(-.64,.96)+' '+p(0,1)+
                ' C'+p(.65,.96)+' '+p(1.86,.07)+' '+p(0,0)+'Z'
            patch(oval(x,n(y-h*.53),n(w*1.54),n(h*.59)),
                [x,n(y-h*1.12),x,n(y+h*.06),...base,'#721A36'])
            line('root','M'+p(-.12,-.08)+' L'+p(.08,.18),'#451723',1.03)
            paint('root',oval(x,y+.3,.72,.77),'#FFC54E')
            part(id,x,y,{
                r:[[0,0],[.1,-4-index],[.21,8],[.265,-7],[.392,bend],[.47,bend-8],[.54,6],[.64,-13],[.77,9],[.92,-3],[1,0]],
                sy:[[0,1],[.124,1.1*scale],[.24,.87],[.334,1],[.416,.34],[.468,.39],[.61,1.2*scale],[.71,.95],[.83,1.04],[1,1]],
                sx:[1,.87,1.03,.78,.65,.83,1.15,1],delay
            })
            paint(id,oval(x,y-h*.49,w*1.72,h*.49),
                [x-w*1.8,y,x+w*1.8,y,'#00FF9413','#5CFF7735','#C9FFCC58','#4DF7942C','#00FFAA00'])
            paint(id,teardrop,[x,n(y-h),x,y,'#FFD442','#FFEE95','#FFFCDA','#FFCD55','#CA5820'],'#FC892D',.32)
            paint(id,'M'+p(-.7,.29)+' Q'+p(-.91,.51)+' '+p(0,.96)+' Q'+p(.82,.61)+' '+p(.76,.28)+' Q'+p(0,.55)+' '+p(-.7,.29)+'Z',
                [x,n(y-h*.46),x,n(y-h),'#FFFFFD','#FFFDE5','#FFE860'])
            paint(id,'M'+p(-.32,.024)+' Q'+p(-.56,.2)+' '+p(0,.33)+' Q'+p(.65,.16)+' '+p(.25,0)+'Z',
                [x,y,x,n(y-h*.32),'#7F3D1655','#67AD3009','#07FAA23C'])
            line(id,'M'+p(-.1,-.093)+' L'+p(.05,.19),'#52221D',.81)
            paint(id,oval(x+.05,n(y-h*.18),.42,.48),'#FCAC30')

            // Thin wax follows the spiral groove, delayed relative to the flame.
            const wax=id+'Wax',side=index%2===0?-1:1
            part(wax,x,y+4,{sy:[1,.91,1.22,1.7,2.61,2.93,3],a:[0,.44,.72,.74,.95,.61,0],delay:delay+.083})
            const q=(u,v)=>pt(x+u*side,y+v)
            paint(wax,'M'+q(.5,4.6)+' Q'+q(5,3.2)+' '+q(4,7)+' L'+q(3.6,11)+
                ' Q'+q(3.5,13)+' '+q(2.6,12)+' L'+q(2.8,8)+' Q'+q(3.6,5)+' '+q(.5,4.6)+'Z',
                [x,y+5,n(x+side*4),y+6,'#FFE8A7',tint,'#FFF0D8'])
            line(wax,'M'+q(3.18,10.4)+' L'+q(3.15,11.2),'#FFFCF4',.34)
        }
        part('reflection',276,185,{a:[[0,0],[.21,.31],[.53,.04],[.66,.77],[.83,.2],[1,0]]})
        paint('reflection',oval(239,185,1.6,1.09)+oval(297,195,1.43,1.22)+oval(299,173,1.72,.89)+
            oval(270,205,1.51,1.23)+oval(247,201,1.07,.8)+oval(218,196,1.05,.64),'#FFF5CB')
        line('reflection','M286,188 L293,187 L297,181 L298,187 L306,188 M246,168 L253,166 L255,162',
            '#FFE7B8',.97)
    },

    hearts(s) {
        const {describe,part,paint,patch,line,skin,detail,oval}=s
        describe('两颗琉璃心像心跳一样一前一后地靠近，丝带松开又绷紧，折射的光跟着滑过桌面。','相向','轻触','回荡',[.23,.46,.77])
        patch('M168,74 Q172,26 226,33 L264,25 L277,72 L233,130 L207,125 L174,93Z',
            [177,82,274,67,'#F9CECF','#F6C9C9','#F4C6C6'])
        patch('M227,96 L250,100 L254,133 L277,134 L286,151 L244,151 L228,131Z',
            [229,120,277,144,'#F5C8C7','#F6C7C6'])
        patch('M254,107 Q273,71 306,86 L338,94 L351,139 L288,170 L271,162Z',
            [263,119,339,112,'#F5C7C6','#F3C4C1','#F1C0BE'])
        patch('M305,142 Q315,184 360,190 L360,203 Q302,194 304,152Z',
            [308,151,354,203,'#F6C6C2','#F9C5C1','#F7B9B7','#F3B1B0'])
        part('caustic',248,186,{x:[0,11,5,-3,0],sx:[1,1.17,.89,1.13,1],a:[0,.7,.65,.44,0]})
        paint('caustic','M166,186 Q206,193 236,177 Q218,183 198,180 Q207,188 166,186Z M231,172 Q259,184 279,174 Q268,181 296,183 Q278,185 263,176Z M270,202 Q292,190 332,194 Q307,195 302,200 Q293,193 270,202Z',
            [183,179,319,195,'#00FFFDA9','#DAFFF7CC','#74FFEEC6','#00FFCFC5'])
        paint('caustic',oval(215,187,25,4)+oval(282,184,31,5),
            [241,179,243,190,'#08CD0514','#2BB41C34','#00AB1C39'])

        // Pin the cord to the ruby's knot. On the pink heart both attachment
        // points follow the rotation and breathing scale of the glass.
        const ruby={x:[0,-1,5,10,7,4,1,3,0],y:[0,-5,1,5,4,0,-4,-2,0],
            r:[0,4,3,4,2,0,-2,2,0],sx:[1,1.012,.98,1.042,.968,1.015,.985,1.007,1],
            sy:[1,1.045,.99,1.054,.985,1.02,1.003,1.02,1]}
        const pink={x:[0,3,1,-4,-9,-5,0,-1,0],y:[0,3,2,-3,-10,-4,1,3,0],
            r:[0,6,0,-8,-12,-4,2,5,0],sx:[1,.977,1.035,.98,1.047,.993,1.026,1,1],
            sy:[1,.997,1.046,.985,1.057,.986,1.032,1,1]}
        part('ruby',238.6,114,ruby)
        part('pink',310,156,pink)
        function bridge(id,start,end,from,to) {
            const [a,b]=start,angle=(x,y)=>Math.atan2(y,x)*180/Math.PI
            const vx=end[0]-a,vy=end[1]-b,axis=angle(vx,vy)
            const frames=from.map(([x,y],j)=>{
                const u=vx+to[j][0]-x,v=vy+to[j][1]-y
                return [n(angle(u,v)-axis),Math.hypot(u,v)/Math.hypot(vx,vy)]
            })
            part(id,a,b,{axis,x:from.map(t=>t[0]),y:from.map(t=>t[1]),
                r:frames.map(t=>t[0]),sx:frames.map(t=>t[1]),sy:frames.map(t=>1+.35*(1-t[1]))})
        }
        const offsets=h=>h.x.map((x,i)=>[x,h.y[i]])
        const stop=pink.x.map((x,i)=>{
            const a=pink.r[i]*Math.PI/180,u=-33*pink.sx[i],v=-15*pink.sy[i]
            return [n(x+33+u*Math.cos(a)-v*Math.sin(a)),n(pink.y[i]+15+u*Math.sin(a)+v*Math.cos(a))]
        })
        bridge('silk',[238.6,114],[277,141],offsets(ruby),stop)
        bridge('end',[310,156],[362,197],offsets(pink),pink.x.map(()=>[0,0]))
        paint('end','M308,154 L312,153 C309,179 340,191 364,192 L364,202 Q311,193 308,155Z',
            [313,165,350,193,'#5A0006','#CA0816','#870004','#CF080B','#780006'])
        line('end','M312,170 Q326,189 361,195','#E72526',.68)

        const red='M225,124 C210,111 183,96 182,70 C181,48 205,34 222,49 Q228,54 233,49 C249,26 274,45 268,71 Q265,91 229,124Z'
        skin('ruby',red,[190,54,251,107,'#FA994F','#C4150D','#6E0508','#BB0A01','#EE4205','#A90C06'],'#952020',.51)
        detail('ruby','M221,50 C204,42 196,56 211,69 Q231,67 236,52 Q228,61 221,50Z M198,100 C187,79 211,74 235,53 Q196,90 204,105Z',
            [196,61,230,77,'#7A0607','#DA250B','#F2A42F'])
        detail('ruby','M187,62 C194,36 215,41 224,53 C198,39 191,59 197,72 Q188,66 187,62Z M227,123 C218,96 235,67 258,84 Q236,75 227,123Z',
            [211,45,221,90,'#A9FFFEF1','#81FF7F10','#ABFF9E3D'])
        detail('ruby','M198,96 Q190,88 220,68 C253,17 269,62 264,73 M201,71 Q191,55 205,45 M207,103 Q205,89 217,80 C252,39 264,63 264,73',
            null,'#FFC47E',.69)
        detail('ruby','M227,122 Q228,85 261,85 Q247,102 227,122Z',
            [235,93,245,111,'#F9B776','#CB330F','#661306','#FFB649'])
        part('fire',217,81,{x:[0,3,7,-3,0],r:[0,3,-5,-1,0],a:[.47,.99,.43,.97,.47]},'ruby')
        paint('fire','M214,102 C210,80 242,64 254,63 C230,70 216,84 214,102Z M190,73 C188,59 191,54 199,49 Q191,55 190,73Z',
            [192,56,256,76,'#FBFFFCCE','#D6FFAA32','#8AFF904B'])
        line('fire','M227,114 C231,96 246,88 253,90','#FEB77B',.47)
        skin('pink','M282,162 Q263,126 268,107 C271,88 293,78 305,104 C337,90 355,133 315,149 L290,165 Q285,168 282,162Z',
            [277,97,318,147,'#F4BCB7','#EF586D','#FFE2DF','#F67A84','#ED435A'],'#F29C9E',.61)
        detail('pink','M278,155 C263,117 288,105 306,109 Q330,110 331,117 Q310,107 296,124 Q277,133 282,156Z',
            [277,123,300,136,'#A4CA113B','#89FFFDFA','#A9F55F57'])
        detail('pink','M281,162 C286,124 319,137 334,115 Q329,135 301,145Z',
            [286,131,309,148,'#F8CD7D','#EC635B','#F6A648','#FFF0CE'])
        detail('pink','M274,131 Q257,98 287,92 M274,116 C282,100 292,97 304,108 Q323,96 330,109 M291,159 Q311,153 329,137',
            null,'#FFF0EF',.78)
        let gems=''
        for(let j=0;j<29;j++) {
            const t=j/28
            gems+=fleck(n(281+50*t),n(152-29*t+1.8*Math.sin(11*j)),n(.44+.28*Math.sin(7*j)))
        }
        paint('pink',gems,'#AAFFF19F')
        part('shine',307,119,{x:[0,-2,-3,3,0],y:[0,2,1,-3,0],a:[.39,.41,1,.6,.39]},'pink')
        paint('shine','M274,121 C274,105 291,94 301,104 Q288,99 274,121Z M313,105 Q334,100 335,125 Q333,114 313,105Z M287,158 Q295,150 304,150 Q290,161 287,158Z','#B8FFFAEE')

        // Wrap the ribbon over the near side of each heart.
        paint('silk','M237,113 C234,137 251,154 278,142 L277,139 C251,150 240,134 240,112Z',
            [238,116,279,142,'#510006','#CF1716','#A50809','#600004'])
        paint('ruby','M196,102 C207,96 248,103 241,115 L238,118 Q243,105 199,108 Q195,105 196,102Z',
            [197,107,239,110,'#800408','#B8000A','#740007','#B80C0A'])
        paint('pink','M276,139 C291,128 338,147 310,158 Q327,147 296,140 Q284,137 276,143Z',
            [277,136,315,156,'#830300','#B00014','#610004','#C90B10'])
    },

    suitcases(s) {
        const {describe,part,paint,patch,line,skin,detail,oval}=s
        describe('海风掀起草帽，长缎带一前一后扬起。帽檐轻轻落回行李箱时，花丛还在晃。','抬檐','展带','落帽',[.18,.42,.76])
        const sky=[190,108,342,129,'#CAEBFC','#C7E8FB','#C8E7FC']
        patch('M186,111 Q179,79 239,78 Q254,53 281,56 Q315,58 314,107 L344,126 L344,138 L319,144 L319,174 L310,174 L298,153 L287,151 L286,119 L235,107 L196,120Z',sky)
        patch('M188,93 L215,81 L250,82 Q262,70 271,74 L280,104 L250,109 L197,119Z',sky)
        // The lifted brim exposes the second suitcase's stitched lid and
        // shaded side. Its brass edge fittings stay still under both tails.
        paint('root','M200,114 Q201,109 213,109 L293,107 Q309,107 310,115 L310,152 L275,152 L275,125 L200,123Z',
            [209,120,303,126,'#788D7F','#4C665F','#3B5751','#304842'])
        paint('root','M287,114 Q307,108 310,115 L310,152 L287,152Z',
            [287,135,310,134,'#1C3132','#294344','#485C53'])
        paint('root','M201,113 Q205,107 219,107 L297,106 L307,112 Q274,115 201,113Z',
            [250,108,251,114,'#574637','#766344','#526152'])
        line('root','M201,125 L296,125 L309,123','#1F2D29',.95)
        skin('root','M198,119 L199,111 L210,110 L207,118 L199,122Z',
            [199,111,209,120,'#FFF0AE','#D79335','#744610'])
        const brass=[279,140,287,151,'#FFE294','#BC802C','#885311','#7C4D1A']
        paint('root','M278,152 Q278,144 285,141 Q291,142 290,151Z',brass,'#4E3316',.39)
        paint('root',oval(283,146,1.19),'#C59139','#553315',.44)
        paint('root','M286,151 L310,152 L309,171 L287,168Z',
            [286,152,306,171,'#7D4726','#925234','#75401E'])
        line('root','M288,170 L307,170','#633416',.73)
        let stitches=''
        for(let j=0;j<19;j++) {
            stitches+='M'+pt(205+5.5*j,122.7)+' L'+pt(207.8+5.5*j,122.6)
            if(j<5) stitches+='M'+pt(290+j*3.8,168)+' L'+pt(291.8+j*3.8,168)
        }
        line('root',stitches,'#D8BB87',.42)
        part('shadow',251,110,{a:[1,.51,.19,.45,.99,1],sx:[1,1.13,1.22,1.15,1],y:[0,2,4,2,0]})
        paint('shadow','M211,111 C228,103 292,101 308,111 L307,119 Q240,108 211,111Z',
            [269,104,269,118,'#CE231104','#693A1A0B','#00AC7F69'])
        part('hat',218,109,{x:[0,.2,-2,-3,-1,0],y:[0,-2,-12,-9,.3,-1,0],r:[0,-1,-10,-12,-3,.29,0]})
        paint('hat','M199,117 C180,111 186,79 221,87 C243,84 321,112 339,130 C324,143 292,132 254,111 Q221,104 199,117Z',
            [191,103,264,122,'#F1C074','#B46524','#663711','#8C5523','#B87938'])
        const brim='M198,117 C171,94 206,78 237,87 Q258,91 307,107 C333,122 354,132 325,133 C300,132 258,115 228,101 C207,90 192,96 198,117Z'
        skin('hat',brim,[218,86,297,131,'#FFEDC2','#C68D47','#F3CB87','#EAC187'],'#D4A069',.36)
        detail('hat','M195,103 Q198,81 223,89 C247,96 319,127 337,128 M194,100 Q202,80 228,90 Q287,111 324,124',
            null,'#AC6A30',.69)
        detail('hat','M191,94 Q202,79 225,86 M248,107 Q308,134 336,131',null,'#FFF4CF',.87)
        skin('hat','M239,87 C240,78 247,77 251,71 C266,50 309,65 308,96 L306,110 Q277,106 239,87Z',
            [252,66,305,91,'#FFF0C0','#EEB763','#BE803B','#AA6227'])
        let plaits='',shine=''
        for(let i=0;i<6;i++) {
            const y=64+i*4,x=267-i*2.5
            plaits+='M'+pt(x,y)+' Q'+pt(286,y-4)+' '+pt(299+i*1.45,y+13)
            shine+='M'+pt(x,y+.91)+' Q'+pt(286,y-3)+' '+pt(299+i*1.45,y+14)
        }
        detail('hat',plaits,null,'#94501A',1.03)
        detail('hat',shine,null,'#EDCA92',1.26)
        skin('hat','M239,87 Q245,69 272,83 Q284,89 293,99 Q273,98 239,87Z',
            [273,81,268,97,'#FFFDF2','#F1DFCE','#CBA987'],'#AE835B',.32)
        detail('hat','M242,86 Q263,89 286,97 M248,78 Q270,74 289,96',null,'#9A8D78',.49)

        part('loose',291,106,{r:[0,-10,-34,-9,-21,3,0],delay:.05},'hat')
        const later='M289,103 C320,117 312,153 317,172 C298,158 301,133 289,103Z'
        skin('loose',later,[299,124,313,124,'#997454','#C5A184','#F5E1CA','#CEB196'],'#B59575',.42)
        detail('loose','M296,110 Q313,122 314,165 M304,144 Q307,152 313,163',null,'#798D92',.58)
        part('front',289,106,{r:[0,5,-13,-21,2,-6,0],delay:.112},'hat')
        const front='M286,101 Q296,96 301,117 C308,143 299,152 295,165 Q280,135 289,121Z'
        skin('front',front,[288,126,303,123,'#DDCCAE','#FFF4E7','#E4CDBC','#C3A381'],'#D0B7A0',.38)
        detail('front','M290,107 C298,127 278,123 295,161 M298,113 Q307,133 295,162',null,'#86929B',.48)
        skin('hat','M286,104 C283,90 292,88 300,95 Q305,95 309,96 L311,109 L296,106 L291,110 L281,106Z',
            [286,95,300,104,'#FFF5DC','#D7C1AA','#A68563','#EFD9BC'],'#B4957C',.3)
        detail('hat','M289,97 Q294,102 290,107 M296,94 L299,104 M299,101 L306,98',null,'#A2815C',.49)
        part('daisy',307,207,{r:[0,-5,-17,-12,3,-5,0],delay:.12})
        skin('daisy','M305,203 L305,191 Q300,187 303,183 Q304,178 309,183 Q316,190 308,192 L309,203Z',
            [305,182,308,193,'#FFF9DE','#FFFEF6','#8B9A51'])
        detail('daisy',oval(307,185,1.87),'#E9AC42')
    },
}

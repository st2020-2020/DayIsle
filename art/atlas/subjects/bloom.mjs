// The stems, corollas and filaments in this collection use local pivots.
// Colour ranges are chosen from the leaf or paper under each particular joint.
const n = x => Math.round(x * 100) / 100
const pt = (x,y) => n(x) + ',' + n(y)

// Two arcs suffice for sub-pixel glints and the grouped strokes of petals.
// Keeping these contours compact also keeps vector path strings small.
function fleck(x,y,r,h=r) {
    return 'M'+pt(x-r,y)+' Q'+pt(x,y-h*1.91)+' '+pt(x+r,y)+' Q'+pt(x,y+h*1.91)+' '+pt(x-r,y)+'Z'
}

// The network inside the transparent insect wing is etched as a single path.
// Bands grow closer together where they meet the narrow root and tip.
function lace() {
    const along = (t, v) => {
        const x = 228 + 63*t, axis = 98 + 33*t
        const width = 6.1 * Math.pow(Math.sin(Math.PI*t),.71) * (1.18-.5*t)
        return pt(x, axis + width*(v+.2*t-.12))
    }
    let d=''
    for (let band=0;band<=5;band++) {
        const v = -1+band*.38
        for (let j=0;j<22;j++) {
            const t = (j+(band%2)*.4)/22
            d += (j?' L':' M') + along(t,v)
            if (band<5 && j>1 && j<21) {
                d += ' L' + along(t+((band%2)?-.018:.018),v+.38)+' M'+along(t,v)
            }
        }
    }
    return d.trim()
}

// Raised dark freckles follow each orchid vein. Each row is a separate
// quadratic spine, so the stippling and the folds turn as one surface.
function veins(s,id,cx,cy,ends,depth) {
    let ribs='',marks=''
    ends.forEach(([x,y],j)=>{
        const dx=x-cx,dy=y-cy,k=(j-(ends.length-1)/2)*1.2
        ribs+='M'+pt(cx,cy)+' Q'+pt(cx+dx*.48+k,cy+dy*.46)+' '+pt(x,y)
        for(let i=0;i<4;i++){
            const f=.19+i*.185+.042*Math.sin(i*3.8+j*2.8)
            const px=cx+dx*f+2*k*f*(1-f),py=cy+dy*f
            const w=(1.27-.47*f)*depth
            marks+='M'+pt(px-w,py)+' Q'+pt(px-w*.6,py-1.52*w)+' '+pt(px+w,py-.67*w)+
                ' Q'+pt(px+.61*w,py+1.78*w)+' '+pt(px-w,py)+'Z'
        }
    })
    s.detail(id,ribs,null,'#A17A2233',.52)
    s.detail(id,marks,'#AA6E0C23')
}

// Each pappus has a central hub, a curved beak and an independently
// pivoted achene. Fine hairs share a stroke; the dew carries a tiny horizon.
function pappus(s,{key,x,y,tx,ty,r,dx,dy,roll,delay=0,pearls=[],fade}) {
    const {part,paint,line,oval} = s
    const a=Math.atan2(y-ty,x-tx), d=Math.hypot(tx-x,ty-y)
    part(key,x,y,{x:dx,y:dy,r:roll,a:fade,delay})
    const at=(k,j=0)=>pt(x-(x-tx)*k+Math.sin(a)*j,y-(y-ty)*k-Math.cos(a)*j)
    const base=key+'Base'
    part(base,x,y,{r:[0,8,-9,6,-5,0],delay:.05},key)
    line(base,'M'+at(0)+' Q'+at(.37,.05*r)+' '+at(.81),[x,y,tx,ty,'#F6E7C9','#C69A6A','#956435'],.22+.01*r)
    const w=Math.max(.61,d*.041)
    paint(base,'M'+at(.67)+' Q'+at(.81,w*1.5)+' '+at(1)+' Q'+at(.84,-w*1.68)+' '+at(.67)+'Z',
        [x,y,tx,ty,'#E8CA8A','#976634','#4B2A14'],'#B5B47545',.23)
    line(base,'M'+at(.72)+' L'+at(.91,.45*w),'#DDB276',.21)
    let silk='',hair=''
    const fan=(an,length)=>pt(x+length*Math.cos(an),y+length*Math.sin(an))
    for (let i=0;i<36;i++) {
        const theta=a+1.36*(i-17.5)/17.5+.034*Math.cos(7.6*i)
        const len=r*(.71+.29*Math.cos(i*9.16)**2)
        const path='M'+pt(x,y)+' Q'+fan(theta-.24*Math.sin(i/11-1.57),len*.53)+' '+fan(theta,len)
        if(i%4===0) silk+=path
        else hair+=path
    }
    line(key,hair,[x,y,x+r*Math.cos(a),y+r*Math.sin(a),'#D5FBFFFF','#70D9E0EF','#27E4F5EF'],.28)
    line(key,silk,[x,y,x+r*Math.cos(a),y+r*Math.sin(a),'#FFFFFFFE','#9EDDE6F3','#7BCDE3F9'],.39)
    paint(key,oval(x,y,r*.044),'#FFE2AF')
    let dew='',light=''
    for(const [angle,length,size] of pearls) {
        const px=x+Math.cos(a+angle)*length*r,py=y+Math.sin(a+angle)*length*r
        if (size<1) dew+=fleck(px,py,size)
        else paint(key,oval(px,py,size),[px,py-size,px,py+size,'#171F2D','#255782','#6AABC9','#CCE8F8'],'#D0FAF4E4',.32)
        light+=fleck(px-size*.32,py-size*.38,.32*size)
    }
    for(let j=0;j<14;j++){
        const t=a+1.3*Math.sin(j*2.5),z=r*(.33+.59*Math.sin(j*4.8)**2)
        dew+=fleck(x+z*Math.cos(t),y+z*Math.sin(t),.23+.13*Math.cos(j*2.4))
    }
    if (dew) paint(key,dew,'#C6BCDBEC')
    if (light) paint(key,light,'#FFFFF9')
}

export default {
    cyanotype(s) {
        const {describe, part, skin, paint, line, detail, patch} = s
        describe('透明的薄翅张开又轻合，枝梢上的扇叶依次随风转身。','迎风','展翅','回拢',[.17,.39,.72])
        const veil = [230,96,285,125,'#072661','#164A8B','#ADCFEE']
        const pale = [244,23,260,40,'#89B2DE','#D7E8F6','#EDF4F8']
        const top = 'M263.6,46 C261,36 253,34 247,33 Q244,31 246,28 Q245,23 250,23 Q253,21 255,22 Q258,19 260,23 C262,27 256,31 263.6,46Z'
        const next = 'M263.4,45 Q257,24 267,22 Q267,19 270,21 Q273,18 274.6,21 Q276,20 276,24 Q278,24 277,27 Q279,29 273,31 Q263,35 263.4,45Z'
        const crownShadow = 'M243,29 Q245,22 253,21 Q260,18 262,22 Q278,16 277,29 Q274,33 269,35 Q264,37 264,46 L263,46 Q261,37 256,36 Q241,35 243,29Z'
        patch(crownShadow, [245,19,264,38,'#002267','#003179','#003E8C','#053E85'])
        part('rachis',263.7,45.8,{r:[0,-6,8,-3,3,0]})
        part('fork',263,43,{axis:-124,sx:[1,.96,.98,.81,1,1],r:[0,-8,5,-5,1,0],delay:.06},'rachis')
        part('cup',263.5,43,{axis:-68,sx:[1,.95,1,.86,.98,1],r:[0,1,12,-7,7,0],delay:.1},'rachis')
        skin('fork',top,pale,'#D2F1FF',.28)
        detail('fork','M263,43 Q255,29 247,26 M260,37 Q252,30 245,29 M261,37 Q258,29 251,23 M260,33 L257,23 M259,32 L254,26',null,'#CEF2FD',.35)
        skin('cup',next,[261,20,273,36,'#9FC0E5','#A5CFF1','#F5FBFF'],'#9CCEEC',.3)
        detail('cup','M263,43 Q263,28 274,22 M263,39 Q267,31 276,27 M262,38 Q261,29 267,23 M263,33 L267,27 M266,34 L272,27',null,'#D9F8FF',.3)
        line('rachis','M263.6,46 Q263.2,42 261,38 M263.6,46 Q263.1,40 265,36','#CFEDFC',.45)

        patch('M324.8,135 L327.5,130 Q328,127 333,123 Q330,122 338,119 L341,109 Q347,107 350,111 Q352,114 349,117 L346,118 Q346,121 337,121 L332,126 Q338,122 342,124 Q346,129 342,133 L338,131 Q331,125 327,133 L324.8,135Z',[338,107,342,131,'#013C83','#022E74','#012267'])
        patch('M335,123 Q335,119 331,115 Q330,110 334,110 Q340,109 340,116Z',[336,110,336,122,'#053B7C','#003174'])
        part('branch',324,136,{r:[0,5,-6,7,-1,0],delay:.08})
        part('bud',335,121,{r:[0,6,-7,11,-4,0],delay:.12},'branch')
        line('branch','M324,136 Q328,127 335,121 Q340,116 345,113','#BCDDFB',.48)
        skin('branch','M335,121 Q341,116 342,112 Q344,108 346,110 Q350,108 350,113 Q351,117 345,116 Q349,121 342,120 Q339,119 335,121Z M330,128 Q338,121 341,125 Q344,125 342,127 Q345,129 341,132 Q334,126 330,128Z',[343,109,335,132,'#A0C3E5','#A8D0EF','#78A3D0'])
        detail('branch','M335,121 L349,112 M337,119 Q342,116 348,116 M330,127 Q335,125 343,129',null,'#D4EEFE',.32)
        skin('bud','M335,122 Q336,119 332,115 Q330,113 333,111 Q334,110 335,111 Q339,109 339,114 Q340,116 335,122Z',[332,111,335,121,'#A7D1F5','#739DCF','#BEDFFF'])
        detail('bud','M335,121 Q335,115 334,112 M336,118 L338,114',null,'#D0EDFB',.32)

        // A concealed second vane and the visible one have different hinges.
        const mesh = lace()
        const wing = 'M292,131 C277,105 239,90 230,95 Q222,98 234,105 C256,122 263,123 281,127 Q288,129 292,131Z'
        patch('M292,132 Q287,129 273,126 Q253,123 230,105 Q221,98 230,94 C242,90 277,106 292,132Z',[229,96,275,124,'#001A5B','#012267','#022A6B','#072B68'])
        part('innerWing',292,131,{axis:207,r:[0,-2,-11,4,-5,0],sy:[1,.86,.75,1,.9,1],a:[0,.34,.84,.24,.4,0]})
        paint('innerWing',wing,[230,94,282,126,'#2676B1DE','#6072AEDB','#E1C7EAFF'],'#A7D5F0',.35)
        line('innerWing',mesh,'#7CB6D3F6',.21)
        line('innerWing','M291,130 Q259,109 230,98 M291,131 Q270,120 243,111','#99D8F2FF',.36)
        part('membrane',292,131,{r:[[0,0],[.16,-3.2],[.39,18],[.55,5],[.69,13],[.89,-1.8],[1,0]],axis:208,sy:[1,.86,.62,.92,.75,.97,1]})
        skin('membrane',wing,veil,'#B9DFFF',.58)
        detail('membrane',mesh,null,'#A7CEE9FF',.21)
        detail('membrane','M229,97 C246,94 269,110 290,130 M229,99 C248,101 272,119 289,129 M233,104 Q265,119 290,130',null,'#CFEEFA',.39)
        part('satin',292,131,{a:[0,.28,.91,.16,.65,0]},'membrane')
        line('satin','M228,97 Q238,91 259,102 Q275,109 285,122','#E4EAFBFF',.66)
        paint('satin','M239,98 Q249,98 262,109 Q248,102 239,98Z','#82E6FDFF')
        line('root','M286,128 Q293,130 299,138','#BCD9F0',.64)
    },

    sunflower(s) {
        const {describe,part,skin,paint,detail,line,patch,oval} = s
        describe('蜜蜂蹬离花盘，在花瓣上空盘旋，小向日葵跟着点了一下头。','起飞','悬停','落脚',[.23,.48,.84])

        // The smaller sun turns on its curved pedicel. Back petals overlap a
        // moving whorl of green bracts. Keep the lower leaf on the old stem.
        const sun = 'M303,62 C304,43 319,50 310,42 Q307,41 304,45 Q305,37 315,40 Q309,32 300,36 Q301,28 316,30 Q314,23 310,19 Q317,18 323,24 L322,17 Q331,19 330,28 L335,20 Q340,26 336,35 L344,30 Q345,36 340,41 Q349,40 349,45 L339,49 Q349,50 348,55 L338,56 Q345,63 343,68 L333,63 Q339,71 335,71 Q330,68 327,61 L323,68 L322,59 Q316,61 312,64 Q312,58 315,53 Q308,49 306,63Z'
        const sky = [310,15,337,69,'#A1D4F8','#9FD6FA','#A5D8FB']
        patch('M302,62 Q302,53 306,48 Q295,40 300,31 Q302,25 313,25 Q305,16 313,17 L320,18 Q322,11 335,20 Q341,24 338,32 Q351,24 343,39 Q355,45 346,49 Q356,56 341,59 C347,66 344,72 338,68 Q337,76 328,67 L318,70 L310,66 Q313,43 306,63Z',sky)
        part('neck',304,61,{r:[[0,0],[.21,2],[.39,12.5],[.61,-4.2],[.82,4],[1,0]]})
        part('outerRay',321,44,{r:[0,-2,5,-3,2,0],axis:-8,sy:[1,.97,.94,1,1,1],delay:.05},'neck')
        skin('outerRay',sun,[312,22,337,61,'#FCE950','#FFCC08','#F8AD00','#E68405'],'#F2AC13',.36)
        detail('outerRay','M322,43 Q323,27 312,20 Q321,24 326,38 M326,43 Q332,28 323,19 Q333,24 329,38 M337,34 L329,42 Q342,37 344,31 Q341,42 328,44 M328,45 Q344,41 349,45 L331,47 M332,48 L347,55 L329,52 M328,52 L342,66 L329,57 L335,70 L324,57',[312,20,340,63,'#D89005','#FBBA00','#C86C08'])
        detail('outerRay','M301,34 Q309,27 319,37 M312,20 Q320,21 323,34 M324,18 Q331,25 326,39 M336,21 Q336,28 331,37 M341,34 Q333,41 329,41 M336,44 L347,43 M332,50 L345,54 M329,55 L342,66',null,'#FFF27A',.71)
        skin('neck','M303,62 Q304,51 311,47 L308,40 L312,43 L310,36 L315,39 L319,34 L320,39 L322,33 L322,42 L329,38 L326,44 L334,45 L328,49 L334,52 L327,54 L330,60 L323,57 L324,66 L319,58 L312,65 L316,54 Q307,48 306,62Z',[310,43,323,55,'#E4D567','#768746','#344933','#94A754'],'#5D742F',.38)
        detail('neck','M304,62 Q305,48 322,46 M319,46 L316,39 M320,46 L326,42 M319,50 L328,51 M320,52 L323,59 M319,52 L315,58',null,'#D9CE70',.54)
        line('root','M303,67 L304.2,60','#98A653',1.3)

        // Brush in the exposed yellow petal, including its two curling ribs.
        patch('M211,71 Q214,66 221,68 Q231,66 232,72 L229,78 L223,85 Q219,88 218,82 L215,75Z',[218,68,226,84,'#FBD532','#FFCA00','#F3A513','#F8B114'])
        patch('M213,72 L218,71 L216,74 L212,74Z','#FFCA05')
        paint('root','M198,64 Q208,60 221,72 L216,71 Q206,63 198,64Z','#FFEB74')
        paint('root','M215,76 Q221,78 223,82 Q220,79 211,77Z','#FCED65')
        line('root','M222,83 Q221,81 214,80','#F2880B',.43)

        const lift=[[0,0],[.1,1],[.3,-30],[.46,-39],[.6,-32],[.76,-13],[.9,1],[1,0]]
        const ride=[[0,0],[.08,1],[.29,-6],[.47,-19],[.62,-23],[.79,-8],[.91,0],[1,0]]
        part('bee',225,72,{x:ride,y:lift,r:[0,12,30,17,-8,-18,0]})
        part('abdomen',222,74,{r:[0,3,-15,-8,15,4,0],delay:.025},'bee')
        part('legs',222,75,{r:[0,8,34,22,-9,-15,0],delay:.05},'abdomen')
        part('head',227,72,{r:[0,-8,-21,19,8,-6,0]},'bee')
        const pulse=t=>Math.sin(Math.PI*t)**.65
        part('farWing',225,71,{axis:196,sy:t=>1-.72*pulse(t)*Math.sin(7*Math.PI*t)**2,
            r:t=>pulse(t)*(23+47*Math.sin(14*Math.PI*t))},'bee')
        part('nearWing',224,72,{axis:177,sy:t=>1-.73*pulse(t)*Math.cos(7*Math.PI*t)**2,
            r:t=>pulse(t)*(13+36*Math.sin(14*Math.PI*t-.24))},'bee')
        const filament='#512513'
        const membrane=[213,69,225,72,'#ECFFFFFE','#ACFFF7CF','#9F976A4B']
        paint('farWing','M225,71 Q218,65 215,68 Q212,72 225,71Z',membrane,'#C69342',.32)
        line('farWing','M216,69 L224,71','#F6DBBA',.43)
        line('legs','M221,76 Q217,81 218,85 M222,76 L224,81 L227,83 M224,75 L227,79 L230,77',filament,.82)
        paint('legs',oval(218,81,1.06,1.82),'#DF8F0D')
        skin('abdomen','M224,74 Q220,71 218,75 Q215,80 219,81 Q223,81 224,74Z',[217,75,222,78,'#FFF3A1','#FFB708','#633517','#281D13'])
        detail('abdomen','M217,76 Q219,78 222,79 L220,80 Q217,79 217,76Z M219,74 Q220,76 223,77 L224,76 Q221,74 219,74Z','#422815')
        detail('abdomen','M216.8,78 L217.8,80 L220,81 L217.4,81Z','#FFECC5')
        skin('bee',oval(225,72.5,3.3,3.16),[224,69,226,75,'#9D673C','#45341F','#261A13'])
        detail('bee','M225,69 Q223,73 226,76 L228,74 Q225,72 227,69Z','#FAA908')
        skin('head',oval(228.7,71.8,1.97,2.38),[228,69,230,74,'#62391D','#1F1720'])
        paint('head',oval(229.2,71,.39),'#FFF7CB')
        line('head','M229,70 Q230,68 232,69 M229.5,72 Q230,75 231.5,76',filament,.34)
        paint('nearWing','M224,72 C211,67 210,77 218,74Z',membrane,'#E6BA6D',.36)
        line('nearWing','M214,73 Q217,71 224,72 M219,72 L217,74','#FFFFF4',.42)
        for (let i=0;i<3;i++) {
            const g='pollen'+i
            part(g,220,75,{x:[0,-1,-3-i*2,-6-i*3,0],y:[0,-3-i,4,14+i*2,0],a:[0,.95,.72,0,0],delay:.09+i*.033})
            paint(g,oval(220+i,75,.73-i*.08),'#F5DE52','#B46B0F',.21)
        }
    },

    peony(s) {
        const {describe,part,skin,paint,line,detail,patch,oval}=s
        describe('牡丹一层一层舒展，露出金蕊，最外层的一瓣乘风飘落。','拢瓣','吐蕊','落英',[.16,.49,.78])
        // Keep the existing wash visible behind the foreground petals. Where
        // petals separate the new filaments extend into the original gold.
        part('heart',256,98,{r:[0,-3,4,-1,0],sy:[1,.98,1.08,1,1]})
        paint('heart','M238,86 Q246,83 252,86 L268,74 Q279,68 282,77 L263,98 L249,98Z',
            [256,78,257,95,'#159A1D35','#D7871127','#A58A0B25'])
        let filaments='', tips='', glints=''
        for (let i=0;i<27;i++) {
            const a=(210+((i*17)%124))*Math.PI/180, r=12+11*Math.sin(i*3.76)**2
            const x=256+r*Math.cos(a), y=96+r*Math.sin(a)
            filaments+='M'+pt(256+Math.sin(i*3)*2,98)+' Q'+pt((256+x)/2+Math.sin(i*7)*3,y+2)+' '+pt(x,y)
            tips+=oval(x,y,.58+.22*Math.sin(i),.87+.31*Math.cos(i))
            if(i%2===0) glints+=fleck(x-.1,y-.5,.26,.4)
        }
        line('heart',filaments,[251,76,256,96,'#C2CB7D46','#F7F7AF64','#AE974524'],.4)
        paint('heart',tips,[235,77,275,85,'#CF894B','#E1A35A','#D68153'])
        paint('heart',glints,'#FFE392')
        const lobe='M256,110 Q249,115 240,111 Q232,108 230,102 Q223,94 224,89 Q224,84 230,87 Q236,82 244,86 Q252,88 256,101Z'
        const tilt='M261,104 Q254,99 259,87 Q259,77 264,76 Q269,75 270,72 Q271,66 278,66 Q283,59 287,68 Q292,72 289,81 L281,100Z'
        const rose=[241,87,243,111,'#D3556F','#C23C57','#8A0C2A']
        part('leftFold',249,107,{r:[0,16,-5,-24,-19,-7,0],axis:-135,sx:[1,1.03,.93,.85,.97,1]})
        skin('leftFold',lobe,rose)
        detail('leftFold','M227,88 Q233,90 238,86 Q236,92 248,96 Q236,95 227,88Z','#56F38A96')
        detail('leftFold','M231,94 Q236,99 245,99 Q240,100 235,103 Q236,101 231,94Z','#4E9E1C35')
        part('highFold',270,104,{r:[0,-21,-9,23,16,4,0],axis:-68,sx:[1,.99,.96,.83,.95,1],delay:.03})
        skin('highFold',tilt,[263,75,279,93,'#F09AA3','#DB5D6F','#A31A34'])
        detail('highFold','M261,84 Q266,85 274,71 Q273,78 283,65 Q290,78 273,88 Q273,82 261,93Z','#39FFA2AF')
        detail('highFold','M264,96 Q269,85 283,76 Q269,88 278,97Z','#52AF1B35')
        const centre='M241,109 Q231,103 236,98 Q238,97 240,97 Q240,92 246,92 Q254,85 262,93 Q268,91 272,99 L270,115 Q252,119 241,109Z'
        part('cup',255,113,{r:[0,3,-6,-9,1,0],sy:[1,1.24,.78,.67,.95,1],delay:.028})
        skin('cup',centre,[247,91,256,114,'#E06D80','#C73B55','#8D0D28'])
        detail('cup','M237,99 Q244,98 245,96 Q251,90 260,94 Q252,94 246,102 Q239,106 237,99Z','#43FF94A3')
        const rim='M228,121 Q237,117 241,118 Q244,116 242,112 Q243,109 247,109 Q251,104 256,105 Q264,106 267,109 Q272,106 274,103 Q272,96 278,94 Q279,91 278,89 Q279,85 281,82 Q281,77 289,75 Q296,73 294,84 Q296,93 287,98 Q281,101 280,106 Q277,112 271,111 Q269,119 260,122 Q251,126 244,126 Q235,126 228,121Z'
        part('lip',263,119,{x:[0,-1,3,5,2,0],y:[0,-3,1,3,1,0],r:[0,-8,10,14,3,0],axis:-56,sx:[1,1,.93,.85,.92,1],delay:.045})
        skin('lip',rim,[264,93,275,114,'#B72847','#CB435B','#7E0C26'])
        detail('lip','M237,122 Q247,121 248,112 Q250,119 266,112 Q257,126 237,122Z','#64830A2C')
        detail('lip','M249,109 Q253,104 261,106 Q267,111 272,108 Q277,106 276,101 L279,96 Q275,116 261,110 Q254,106 249,109Z','#85F78D99')
        part('curl',232,114,{axis:202,r:[0,10,-11,-31,-18,-4,0],delay:.04})
        const curl='M239,116 Q225,120 218,111 Q209,110 208,105 Q204,100 211,96 Q212,102 218,103 Q223,102 224,106 Q228,111 234,109 Q237,112 239,116Z'
        skin('curl',curl,[210,97,232,115,'#EB8291','#CA475D','#971735'])
        detail('curl','M208,101 Q211,106 216,105 Q221,106 223,110 Q219,107 213,108Z','#5CFFABB0')

        // The small flower responds later. Its calyx remains attached to the twig.
        patch('M322,116 Q323,104 338,102 Q349,100 346,114 Q344,121 332,123 Q327,121 322,116Z',[324,108,347,120,'#F5C8C3','#F5CAC7','#F1C7BD'])
        part('bud',327,121,{r:[0,3,-6,9,-3,0],delay:.09})
        part('sepal',330,120,{r:[0,-4,-24,4,0],delay:.22},'bud')
        const sepals='M325,123 Q325,113 334,106 Q339,100 345,103 Q345,113 340,118 Q337,123 325,123Z'
        skin('bud',sepals,[340,102,330,123,'#AA1F3A','#C74663','#955342'])
        detail('bud','M329,116 Q331,107 336,106 Q342,101 344,104 Q334,105 329,116Z','#E66C81')
        skin('sepal','M325,121 Q322,108 335,104 Q340,102 344,104 Q340,109 334,112 Q330,120 325,121Z',[326,112,340,104,'#DC7A78','#E06879','#B63852'])
        paint('bud','M323,123 Q324,119 321,115 Q325,116 327,119 Q328,112 335,112 L332,119 Q336,118 339,116 Q336,126 328,122Z',
            [325,114,331,123,'#86AA9165','#C989694F','#BB927157'])
        part('drift',284,97,{x:[0,6,22,12,25,39,33,0],y:[0,-2,7,17,35,56,69,0],
            r:[0,37,85,150,205,259,306,0],axis:22,sy:[1,.75,.25,.94,.34,.75,.15,1],
            a:[0,.8,.92,.81,.8,.62,0,0],delay:.37})
        paint('drift','M277,98 C281,90 290,89 290,94 Q295,97 289,99 Q284,102 277,98Z',[279,94,291,99,'#A62148','#DF6473','#F3AAAF'])
        line('drift','M278,98 Q282,95 289,94','#8FF2ABBB',.32)
    },

    lilybell(s) {
        const {describe,part,skin,detail,paint,patch,oval,line}=s
        describe('铃兰依次轻摆，花口的露珠被拉长，坠下后又凝起一粒新露。','摇铃','垂露','坠落',[.22,.455,.664])
        const porcelain=(x,y)=>[x-8,y,x+4,y+19,'#FEFDF8','#EFECDE','#C8C3A8','#E5DCBF','#FFFAEE']
        const lower='M210,117 Q211,119 211,111 C211,106 217,100 224,100 Q238,100 237,112 Q236,119 238,117 C240,121 232,122 228,118 Q224,124 217,118 Q213,121 208,118 Q207,115 210,117Z'
        const right='M274,87 Q276,89 276,84 Q278,73 291,73 Q303,73 301,90 Q303,97 299,95 Q295,95 290,91 Q285,95 280,89 Q272,92 274,87Z'
        const pearl='M234,99 Q238,101 235,95 Q228,83 239,76 Q244,72 251,75 Q260,76 261,88 C262,94 265,89 265,91 Q266,96 258,92 Q252,97 249,90 Q246,98 240,97 Q238,103 234,100Z'
        patch('M206,118 Q208,116 210,113 Q210,99 225,99 Q239,99 238,113 Q242,124 231,121 Q225,124 217,120 Q209,122 206,118Z',[206,105,240,114,'#DCDFBF','#B8CA8D','#ABC07C'])
        patch('M271,89 L275,83 C277,68 296,69 301,77 Q304,81 302,90 Q304,98 299,96 Q295,96 290,93 Q285,96 280,91 Q274,93 271,89Z',[274,78,301,86,'#809A49','#758E3F','#64802B'])
        patch('M233,101 Q231,99 233,95 Q226,78 241,73 Q250,66 260,76 L264,87 Q270,92 265,97 Q268,112 261,117 Q248,121 242,110 L242,103 Q235,105 233,101Z',[232,84,267,94,'#B9CA90','#ABC182','#8BA458','#7A9747'])
        paint('root',oval(257,114,7.5,7.3),[252,107,261,118,'#0AF9FCBD','#0BF6F9C6','#01F1FFD0'])
        skin('root','M297,96 Q298,92 300,90 L305,89 L307,98 L302,103Z',[298,92,305,99,'#E6E4D6','#C6BEA7'])

        // Pendulums with separate periods; a travelling impulse excites each
        // successive bell. The caps below are tucked into their real stems.
        const bell=(id,x,y,path,ribs,r,delay)=>{
            part(id,x,y,{r,delay})
            skin(id,path,porcelain(x,y),'#FFFDF1',.42)
            detail(id,ribs,null,'#A8FFFEF5',.56)
            detail(id,'M'+pt(x-3,y+1)+' Q'+pt(x-1,y-2)+' '+pt(x+2,y+1)+' Q'+pt(x,y+3)+' '+pt(x-3,y+1)+'Z',
                [x-3,y,x+2,y,'#86A146','#C8D026','#898816'])
            detail(id,oval(x-5,y+4,.7,1.52)+oval(x-3,y+2,.52),'#D8FFFFFF')
        }
        bell('west',225,100,lower,'M225,101 Q218,103 217,118 M226,101 Q231,104 228,118 M217,103 Q210,109 211,116 M225,101 Q233,101 235,108',[0,-14,10,-5,2,0],.13)
        bell('east',290.6,73,right,'M290,74 Q280,78 280,89 M291,74 Q288,82 290,91 M292,75 Q299,79 300,92',[0,9,-12,5,-3,0],.035)

        // Follow the corolla precisely up to release. The flight then leaves
        // the joint and follows a gravity curve; a new bead forms at the lip.
        const pearlPath='M246,95 Q253,93 261,94 C267,102 262,111.6 254,111.6 C246,111.6 241.5,102 246,95Z'
        const glow=[245,100,262,106,'#D3E197','#719330','#3B6E13','#A3BD43','#FFFDDD']
        function bead(id){
            skin(id,pearlPath,glow,'#EFFFE6',.45)
            detail(id,'M246,96 L254,96 Q249,104 250,110 Q243,106 246,96Z','#6A396817')
            detail(id,'M245,104 Q250,110 261,103 Q258,111 252,111Z',[251,104,251,112,'#7E9C3C','#FFFEED'])
            detail(id,'M246,96 Q247,91 258,95 L256,97 L254,96 L250,103 L250,97Z','#A3E9F3D8')
            detail(id,oval(248,99,1.2,2.4)+oval(259,102,.5,2)+oval(252,103,.75)+oval(256,99,.64),'#CAFFFFFF')
            detail(id,'M249,107 Q252,103 254,98 L253,103 L257,101 L255,108 L251,109Z','#A9CCE087')
            detail(id,'M248,106 Q250,111 255,110 M260,98 Q262,104 258,108',null,'#E7FFFFFF',.6)
            paint(id,oval(257,109,1.06,.73),'#FFFFF1')
        }
        const swing=[[0,0],[.09,-4],[.22,15],[.35,-6],[.445,-10],[.51,8],[.68,-5],[.81,2],[1,0]]
        part('petal',244,74,{r:swing})
        part('drop',254,94,{x:[[0,0],[.09,1.36],[.22,-5.52],[.35,2.02],[.445,3.31],[.60,4.7],[.79,6.5],[1,6.9]],
            y:[[0,0],[.09,-.74],[.22,1.9],[.35,-1.14],[.445,-2],[.482,.12],[.54,9],[.60,26],[.67,56],[.74,98],[.82,156],[1,166]],
            r:[[0,0],[.09,1],[.22,18],[.39,3],[.48,-12],[.7,28],[1,42]],
            sx:[1,.99,.97,.87,1,1.04,1],sy:[1,.99,1.05,1.42,1.13,.98,1],
            a:[[0,1],[.7,1],[.81,0],[1,0]]})
        bead('drop')
        part('meniscus',254,94,{a:[[0,0],[.446,0],[.512,1],[.795,1],[1,0]],sy:[1,1,1.44,.8,1]},'drop')
        paint('meniscus','M245.6,95.6 Q248,91 253.5,91 Q259,91 261.6,95.2 Q254,93.4 245.6,95.6Z',[246,93,261,94,'#BCDB83','#9EBA58','#486915'],'#DDE49D',.32)
        line('meniscus','M247,94 Q251,90 256,92','#FFFFF4',.5)
        part('newBead',254,94,{sx:[.03,.15,.4,.82,1.04,1],sy:[.03,.07,.35,.93,1.08,1],a:[0,.35,.75,1,1,1],delay:.535},'petal')
        bead('newBead')
        part('shine',257,109,{a:[[0,0],[.25,.26],[.418,1],[.49,.19],[.65,0],[1,0]],r:[0,16,-22,20,0]},'drop')
        paint('shine','M257,102 Q257,109 263,109 Q257,109 257,116 Q257,109 251,109 Q257,109 257,102Z','#FEFFF9')
        skin('petal',pearl,porcelain(244,74),'#F4FCE4',.49)
        detail('petal','M244,75 Q234,85 240,97 M245,75 Q250,78 249,90 M247,75 Q257,77 259,91 M234,84 Q233,88 236,94',null,'#CDFFFFFB',.54)
        detail('petal',oval(241,76,.64)+oval(254,77,.92,.53)+oval(247,74,.64)+oval(237,80,.88,1.42),'#FBFFFC')
        line('root','M239,69 Q243,70 244.5,75 M223,96 L225,101 M292,70 L290,74','#BCD048',1.1)
    },

    lavender(s) {
        const {describe,part,skin,paint,detail,line,patch,oval} = s
        describe('风压过近处的薰衣草，成行的花穗弯下，远处丝柏慢一拍才晃动。','风起','花浪','回摆',[.19,.42,.67])
        const rose='#E9CBE1', paper='#E9C1B4', ink='#67306E', purple='#723976', dark='#572960'
        // A circle of hand-printed sienna, kept well above the roof line.
        patch(oval(286.3,99.35,6.2),rose,-15,0)
        part('sun',286.3,99.35,{x:[0,-4,-19,-24,-11,-3,0],y:[0,2,8,10,2,-1,0]})
        skin('sun',oval(286.3,99.35,5.34),[285,94,287,105,'#C3713D','#CD6B36','#C76432'])
        detail('sun','M282,98 L283,97 M284,101 L285,101 M288,96 L288.6,96 M289,101 L289.6,100',null,'#57FAD1A4',.45)

        const high='M324.6,74 C322,78 319,97 319,107 L319,119 L324.8,125 L322.8,125 L323,131 C334,132 331,94 324.6,74Z'
        const low='M335.9,91 C331,107 329,128 334.7,132 L334.7,135 L337,135 L337,132 C343,128 340,102 335.9,91Z'
        patch('M324,70 Q317,83 318,119 L325,125 L323.6,126 L323.6,132 L330,130 L334,87Z',rose,-11,-18)
        patch('M336,86 Q331,98 330.8,123 Q330,134 334.5,134 L338,134 Q345,126 341,98Z',rose,13,-9)
        part('poplar',325,129,{r:[0,4,-5,3,-1,0],delay:.19})
        part('cypress',335.7,134,{r:[0,6,-4,1.6,0],delay:.22})
        skin('poplar',high,[319,95,329,99,'#68613E','#524D34','#3F412C'])
        skin('cypress',low,[332,96,339,96,'#5C5538','#45442C'])
        detail('poplar','M321,95 L323,98 L322.3,96Z M325,77 L325,84 L324,81Z M320,110 L321,115 L322,116Z M327,100 L329,94 L329,96Z M324,92 L326,88 L325,92Z M328,115 L330,111 L328,113Z M322,87 L323,91 L322,90Z M324,102 L325,106 L324,105Z',rose)
        detail('cypress','M335,96 L336,102 L335,101Z M334,108 L335,114 L334,112Z M337,109 L339,105 L338,108Z M333,118 L335,121 L334,121Z M337,122 L339,116 L337,120Z',rose)
        line('root','M319,119 L325,125 L323,125.2 L323,132','#F4C699',.65)

        // Draw the broad broken edge of a bank of flowers. Each bank hinges
        // near the ground rather than sliding the hill beneath the farmhouse.
        for (let i=0;i<3;i++) {
            const id='furrow'+i, start=213+36*i, height=165+i*2
            part(id,start+11,height+5,{r:[0,8,-12,7,-4,0],delay:.16-.05*i})
            let tips='',dashes=''
            for (let j=0;j<16;j++){
                const x=start+j*2.3, y=155+.0017*(x-243)**2+1.2*Math.sin(j*8)
                tips+='M'+pt(x-4,y+7)+' Q'+pt(x-1,y-1)+' '+pt(x+2,y)+' L'+pt(x-2,y+5)+'Z'
                dashes+='M'+pt(x-3,y+8)+' L'+pt(x,y+3)
            }
            paint(id,tips,[start,height,start+34,height,purple,'#945194',purple])
            line(id,dashes,'#A6E6A4BD',.42)
        }

        const swath='M270,228 L282,214 L288,220 L301,206 L303,211 L315,200 L322,205 L334,198 L338,207 L354,199 L357,203 L343,222 L323,238 L272,239 L267,237 L272.5,235 L268,234 L272,232Z'
        patch(swath,[271,232,347,196,'#E6B7B4',paper,'#ECC4BD'])
        // Leave a second broken ink impression between the stems as they part.
        let cover='M269,236 L262,239 L273,232 L272,234Z M266,240 L274,236 L270,239Z'
        for (let i=0;i<36;i++) {
            const x=278+1.71*i, y=226+Math.sin(i*3.5)*4.8
            const tx=x+(x-303)*.31+3*Math.sin(i*2.6)
            cover+='M'+pt(x-1.75,241)+' Q'+pt(tx,y+4)+' '+pt(tx,y)+' Q'+pt(tx+3,y+5)+' '+pt(x+1.6,241)+'Z'
        }
        for(let i=0;i<11;i++) {
            const x=315+i*2.23, y=233-i*1.3+Math.sin(i*2.5)*1.7
            cover+='M'+pt(x-4,y+8)+' L'+pt(x+5,y-5)+' L'+pt(x+3,y)+' L'+pt(x+8,y-3)+' L'+pt(x-1,y+8)+'Z'
        }
        paint('root',cover,[275,227,315,240,'#914A89','#753677','#6A2867'])
        let stubble=''
        for(let i=0;i<28;i++){
            const x=277+i*2.91, y=215-.218*(x-285)+Math.sin(i*2.5)*2.3
            stubble+='M'+pt(x,y+1)+' Q'+pt(x+2,y-4)+' '+pt(x+7,y-8)+' L'+pt(x+2,y-1)+'Z'
        }
        paint('root',stubble,[285,210,345,195,'#994F8F','#793C84','#71387F'])
        const stems=[
            [[287,240,272,224],[294,240,279,220],[292,240,286,222]],
            [[298,240,283,214],[300,240,292,212],[301,240,298,214]],
            [[303,240,303,207],[304,240,309,212],[307,240,315,202]],
            [[312,240,321,208],[316,240,328,212],[318,240,333,201],[322,240,337,212],[323,240,342,204],[326,240,354,201]]
        ]
        stems.forEach((bundle,i)=>{
            const id='sprig'+i
            part(id,bundle[0][0],240,{r:[0,12+1.6*i,-11-i,8,-3,0],delay:(3-i)*.056})
            let stalk='',silhouette='',blossoms='',rays=''
            for(const [x,y,tx,ty] of bundle) {
                const along = (k,d=0)=>pt(x+(tx-x)*k+d,y+(ty-y)*k)
                stalk+='M'+pt(x,y+2)+' L'+along(.94)
                silhouette+='M'+pt(x-.9,y+2)+' L'+along(.56,-2.1)+' L'+along(.41,0)+' L'+along(.53,2.1)+' L'+pt(x+.92,y+2)+'Z'
                for(let j=0;j<4;j++) {
                    const k=1-j*.082
                    for(const side of (j?[1,-1]:[1])) {
                        const d=j?2.15:1.1
                        blossoms+='M'+along(k-.12)+' Q'+along(k,-1.3*side)+' '+along(k+.037,d*side)+' Q'+along(k-.025,side*(d+.97))+' '+along(k-.12)+'Z'
                    }
                }
                rays+='M'+along(.7,-.6)+' L'+along(.78,-1)
            }
            line(id,stalk,dark,.82)
            paint(id,silhouette,[276,211,311,241,ink,dark])
            paint(id,blossoms,[300,205,308,234,purple,ink,dark])
            line(id,rays,'#C87DA6',.42)
        })
    },

    orchid(s) {
        const {describe,part,skin,detail,line,patch,oval}=s
        describe('两朵兜兰先后转向微光，斑点侧瓣展开，深红唇瓣缓缓点头。','初醒','展瓣','低语',[.22,.49,.74])
        const dark=[207,129,299,146,'#110104','#150005','#180007']
        const silk=[250,77,288,90,'#AC6966','#782533','#B56C62','#642626']
        const red=[291,89,316,94,'#853029','#AF4053','#BA4F55','#E69B96']
        const chalk='#D69272'
        patch('M246,95 L249,71 L290,57 L300,74 L282,89 L258,88 L254,95Z',[247,68,291,88,'#160006','#130004'])
        patch('M268,61 Q267,37 291,30 L309,20 L323,29 Q343,48 318,63 L307,70 L282,67Z',[270,30,321,65,'#130004','#190006','#1B0108'])
        patch('M279,83 L297,61 Q316,59 322,73 L336,74 Q348,85 348,117 L338,118 L322,104 L319,115 L300,116 L288,107 L280,97Z',[282,72,346,104,'#150005','#1C0107','#23020B'])
        line('root','M275,108 Q276,86 301,64',[276,105,283,107,'#1F2712','#666728','#413819'],2.51)
        line('root','M276,107 Q282,85 295,74','#857342',.36)
        part('spire',283.5,89,{r:[0,3.3,-6.9,-2,4.2,0],x:[0,1,-2,1,.4,0]})
        part('dorsal',299.6,66.6,{r:[0,-4,5,-7,3,0],axis:-82,sy:[1,.88,1.06,1,.93,1],delay:.034},'spire')
        part('left',298,67.4,{axis:155,r:[0,-13,16,8,-4,0],sy:[1,.79,1.07,.94,.86,1],delay:.048},'spire')
        part('right',300,67.6,{axis:43,r:[0,12,-22,-8,7,0],sy:[1,.78,1.09,.89,.97,1],delay:.074},'spire')
        part('slipper',302,81,{r:[0,-5,4,9,-3,0],sy:[1,.94,1.05,.92,.97,1],delay:.07},'spire')
        // Ribbed sepal, outer wings, column and lip are successively nearer.
        const blade='M299,66 C254,56 286,34 302,30 Q307,29 308,24 C313,30 323,29 328,41 Q333,53 317,58 Q305,65 299,66Z'
        skin('dorsal',blade,[277,55,326,39,'#A26A55','#AB5958','#A54954','#DDA087','#FFE6BA'],chalk,.31)
        veins(s,'dorsal',299.3,66,[[277,45],[286,40],[294,37],[301,34],[308,27],[314,34],[322,39],[327,47]],.98)
        detail('dorsal','M308,25 Q310,39 299,64 Q304,46 308,25Z','#7F7F1E2B')
        detail('dorsal','M310,27 Q327,34 328,43 M277,51 Q280,58 288,59',null,'#FFE4B6',.61)
        const back='M289,71 Q296,65 305,69 C328,82 313,112 300,110 Q277,102 281,81Z'
        skin('spire',back,[282,90,315,88,'#392118','#98512E','#CC9052','#83341D'])
        const sleeve='M299,67 Q283,61 279,64 Q275,66 270,68 Q264,67 262,71 Q252,73 252.5,81 Q253,87 249,94 Q257,85 267,85 Q277,88 282,81 Q289,70 299,67Z'
        skin('left',sleeve,silk,'#BE8874',.32)
        veins(s,'left',299,67,[[265,69],[257,75],[252,81],[252,89],[266,84],[277,83]],1.18)
        detail('left','M251,91 Q258,81 271,84 Q281,86 290,71',null,'#E1AF8C',.56)
        const right='M299,66 Q316,62 320,72 Q325,77 330,76 Q333,76 332,81 Q343,84 343,99 Q348,108 342,116 Q344,108 338,107 Q331,107 328,101 Q318,99 315,91 Q309,73 299,68Z'
        skin('right',right,[305,83,323,68,'#FFC17C','#A25039','#813033','#C26C5F','#F8C994'],'#F5AC89',.4)
        veins(s,'right',301,67,[[318,72],[329,78],[339,90],[343,101],[343,110],[326,99]],1.13)
        detail('right','M316,89 Q333,104 339,105 M307,65 Q316,66 319,71 M330,77 Q333,81 337,85',null,'#FFE6A6',.55)
        skin('spire','M290,82 Q297,76 298,66 Q306,68 308,79 L307,91 L295,88Z',[295,75,307,83,'#88632E','#F2C171','#C98319'])
        detail('spire','M295,81 Q291,72 301,71 Q311,73 307,81 Q303,74 301,78 Q300,74 295,81Z',[292,75,307,77,'#82592A','#CC9942','#FFE791'])
        detail('spire',oval(301,72,1.69,3)+oval(302,77,.69),chalk)
        const pouch='M291,80 Q295,80 296,85 Q301,87 307,87 Q313,80 316,84 C326,107 303,125 292,104 Q286,94 291,80Z'
        skin('slipper',pouch,red,'#A85551',.35)
        detail('slipper','M291,80 Q301,93 313,85 Q318,95 309,111 Q315,92 304,89 Q296,88 291,80Z','#83F4AAA7')
        detail('slipper','M292,81 Q296,88 306,87 Q315,79 316,86 M318,90 Q319,98 314,105',null,'#FBD29F',.53)
        detail('slipper','M300,87 Q297,94 304,111 Q300,109 298,105 Q291,91 300,87Z','#667E152F')

        // The lower flower faces the opposite way and settles more slowly.
        patch('M195,166 L195,142 L206,136 L217,127 L217,100 L235,92 L261,95 L268,112 L264,122 L269,129 L281,133 L296,148 L299,161 L267,153 L263,151 L254,162 L240,167 L227,165 L224,155 L215,155Z',dark)
        line('root','M251,125 Q263,121 275,127',[255,122,255,126,'#482F21','#272416'],1.55)
        part('companion',255,125,{r:[0,-3,6,-7.4,2,0],x:[0,1,-2.8,1,0,0],delay:.14})
        part('smallTop',246,125,{r:[0,-6,8,-2,0],sx:[1,.91,1,.89,1],delay:.23},'companion')
        part('smallLeft',245,125,{r:[0,7,-11,4,0],axis:148,sy:[1,.92,1.05,.86,1],delay:.17},'companion')
        const smallTop='M245,126 C219,117 210,111 235.5,93 Q237,96 241,95 C270,95 275,124 245,126Z'
        skin('smallTop',smallTop,[223,104,262,107,'#AC726B','#944748','#DB9385','#D6A888'])
        veins(s,'smallTop',245,125,[[220,109],[226,104],[236,95],[244,99],[254,103],[264,108]],.9)
        const smallRight='M246,125 Q261,122 268,131 Q269,134 276,134 Q286,136 288,147 L295,152 L296,158 Q289,155 282,154 L272,149 Q265,149 259,143 Q258,154 248,162 C237,170 226,157 230,143Z'
        skin('companion',smallRight,[237,140,277,116,'#7D3641','#C17E58','#A95748','#DB8678'])
        veins(s,'companion',246,125,[[280,137],[289,149],[294,155],[272,148]],.79)
        const smallLeft='M245,125 Q235,123 229,126 Q221,127 220,135 Q218,140 210,139 Q208,144 204,145 Q196,148 199,155 L199,163 Q204,151 216,154 Q227,155 234,145 Q235,132 245,125Z'
        skin('smallLeft',smallLeft,[205,133,221,150,'#55222C','#883D47','#75483F'])
        veins(s,'smallLeft',245,125,[[220,132],[201,152],[210,153],[223,151]],.91)
        skin('companion','M239,142 L239,131 L246,125 L251,142 L251,148Z',[239,134,251,137,'#593513','#BB7634','#FFC173'])
        skin('companion','M231,138 Q234,135 238,141 Q242,143 250,139 Q254,134 255,142 C259,163 225,178 230,143Z',[229,151,255,150,'#501529','#842440','#BD525C','#E3A38F'])
        detail('companion','M231,138 Q243,147 253,137 M253,141 Q254,151 249,157',null,'#DA8987',.62)
    },

    dandelion(s) {
        const {patch,describe,part,paint,line}=s
        describe('一阵风拨开绒球，带着露滴的种子侧身兜风，新飞絮从花托上升起。','蓄风','离枝','漂远',[.16,.48,.72])
        patch('M230,34 Q240,32 243,24 Q255,0 274,13 Q293,24 261,38 Q267,49 277,60 L276,62 Q266,54 259,38 Q232,66 230,34Z',[245,14,267,53,'#092E2F','#0E3334','#163939','#1A3D3C'])
        patch('M207,62 Q218,45 234,52 L247,69 L245,79 L227,73 L215,92 Q208,92 211,86 L223,70Z',[208,63,246,66,'#07363A','#10383A','#193E40'])
        patch('M216,102 L238,90 Q252,87 250,103 L243,110 L256,123 L253,124 L238,112 L226,119 L217,116Z',[218,113,249,98,'#103836','#173D3B','#1F403B'])
        patch('M189,140 L212,114 L223,122 L217,139 L234,154 L231,157 L212,142 L193,155Z',[198,130,222,155,'#0B3336','#10383A','#103A39'])
        patch('M287,31 L304,18 Q316,17 311,32 L305,34 L312,44 L308,46 L301,36 L289,39Z',[290,24,311,40,'#173735','#2A3B35','#3A4034'])
        // The fine backlit filaments still on the head bow first.
        part('breath',280,101,{r:[0,-6,-2,4,-1,0],sx:[1,.96,1.05,.96,1],a:[0,.84,.76,.58,0]})
        let spokes='',dust=''
        for(let i=0;i<22;i++) {
            const a=(i*8.2-92)*Math.PI/180
            const f=(r,t=0)=>pt(279+r*Math.cos(a+t),102+r*Math.sin(a+t))
            const r=44+6*Math.sin(i*3.7)
            spokes+='M'+f(15)+' Q'+f(28,.02)+' '+f(r)
            for(let j=-1;j<=1;j++) {
                const x=279+(r+10)*Math.cos(a+j*.08),y=102+(r+10)*Math.sin(a+j*.08)
                spokes+='M'+f(r)+' L'+pt(x,y)
                dust+=fleck(x,y,.34+.21*Math.sin(i))
            }
        }
        line('breath',spokes,'#97FFD99D',.28)
        paint('breath',dust,'#E9FFF9CF')
        pappus(s,{key:'remote',x:301.6,y:33.3,tx:310,ty:44.4,r:12,
            dx:[0,4,-6,-17,-10,0],dy:[0,1,-3,-8,-3,0],roll:[0,-9,18,5,-3,0],delay:.12})
        pappus(s,{key:'distant',x:240,y:107.6,tx:254,ty:122,r:19,
            dx:[0,1,-14,-21,-10,0],dy:[0,3,0,-9,-3,0],roll:[0,-6,18,-5,8,0],delay:.1,
            pearls:[[1.1,.65,.72],[-.3,.57,.73],[.3,.45,.46]]})
        pappus(s,{key:'lower',x:212.6,y:139.4,tx:232,ty:154.5,r:20,
            dx:[0,3,-5,-8,-4,0],dy:[0,2,9,16,6,0],roll:[0,10,-18,7,-3,0],delay:.18,
            pearls:[[-.96,.77,.9],[-1.08,.59,.63],[.7,.62,.55],[-.33,.51,.52],[.12,.56,.61]]})
        pappus(s,{key:'free',x:226,y:69,tx:212.2,ty:89.5,r:17,
            dx:[0,3,-7,-18,-9,0],dy:[0,1,5,-7,-4,0],roll:[0,8,-20,-15,12,0],delay:.085,
            pearls:[[-.92,.7,.58],[.13,.63,.61],[.37,.43,.82],[.91,.57,.56]]})
        pappus(s,{key:'crown',x:259.6,y:36.4,tx:275,ty:60.6,r:28,
            dx:[0,4,-13,-20,-8,0],dy:[0,6,-3,2,5,0],roll:[0,-8,17,24,-1,0],
            pearls:[[-1.2,.46,.65],[-1.13,.61,.47],[-.93,.56,2.32],[-.91,.79,1.04],[-.83,.36,.9],[-.36,.4,1.63],[.14,.52,.66],[.39,.35,.43],[.75,.28,.78],[.92,.6,.58]]})
        pappus(s,{key:'arrival',x:276,y:82,tx:280,ty:99,r:16,
            dx:[[0,0],[.24,-7],[.48,-14],[.78,-32],[1,-47]],dy:[0,-5,-13,-31,-46],roll:[0,9,-16,-1,-18],delay:.12,
            fade:[[0,0],[.19,1],[.79,.94],[1,0]],pearls:[[.27,.6,.65],[.83,.69,.45]]})
    },

    marigold(s) {
        const {patch,describe,part,paint,skin,detail,line}=s
        describe('纸菊的褶边一瓣接一瓣地翻开，两侧的小花苞也挣开了萼片。','拢纸','旋开','绽蕾',[.16,.47,.71])

        // The right bud is a separate fold, with a softly lit side inside the cup.
        patch('M301,144 Q309,139 317,136 Q319,129 331,127 Q338,127 337,133 Q335,144 319,142 Q311,142 305,146Z',
            [315,127,325,146,'#A75226','#B66535','#D27D43'])
        part('east',302,145,{r:[0,-3,10,-9,3,0],delay:.12})
        const bud='M301,144 Q308,140 317,137 Q321,128 330,128 C341,128 335,141 323,141 Q318,142 317,140 Q311,141 302,146Z'
        skin('east',bud,[312,142,333,130,'#133832','#36532E','#EC5108','#FFAB10'],'#713A17',.25)
        detail('east','M317,139 Q316,135 326,130 L322,134 L328,133 L323,138 L329,136 Q322,143 317,139Z',
            [318,134,322,140,'#5C9E78','#194133','#0D241B'])
        detail('east','M324,135 Q332,133 334,130 M326,137 L334,132',null,'#983711',.56)
        part('tongue',319,138,{r:[0,0,-6,-28,-13,0],sx:[1,1,1.05,1.26,1.19,1],delay:.13},'east')
        paint('tongue','M320,137 Q326,131 331,129 Q335,129 332,131 Q324,133 320,137Z',
            [320,137,331,128,'#893011','#F36B09','#FFC423'])
        line('tongue','M325,134 L332,129','#FCA91B',.55)

        patch('M244,49 Q246,56 244,62 L245,75 L240,72 L238,65 Q231,64 230,49 Q234,37 244,46Z',
            [235,44,245,72,'#FDBD86','#FBB980','#F6AF77','#CE7948'])
        part('spire',244,77,{r:[0,3,-7,5,-3,0],delay:.05})
        line('spire','M244,76 Q242,68 240,61','#223926',2.25)
        line('spire','M244,75 L241,62','#425B35',.58)
        const budTop='M234,57 C228,48 233,39 240,45 Q246,51 241,59Z'
        skin('spire',budTop,[232,44,241,58,'#FFBF19','#EB4C0C','#702B0D'])
        detail('spire','M237,44 Q240,46 241,54 M235,45 Q233,47 235,54',null,'#B22004',.52)
        for(const k of [-1,1]) {
            const vein=k===-1?'M238,57 Q230,50 235,44 C233,48 237,52 238,57Z':'M239,57 Q243,48 237,44 Q243,44 243,52Z'
            const key=k===-1?'first':'next'
            part(key,238,57,{r:[0,-k*3,4*k,39*k,15*k,0],sy:[1,1,1.15,1.22,1.02,1],delay:k===1?.08:.02},'spire')
            skin(key,vein,[234,45,241,57,'#FFB311','#EE4806','#8D2606'],'#DA5807',.34)
            line(key,k===-1?'M234,46 Q233,49 237,55':'M239,45 Q242,48 240,54','#FEB323',.36)
        }
        skin('spire','M231,52 L236,56 L237,51 L241,55 L242,50 Q247,61 240,64 Q233,64 231,52Z',
            [232,54,244,58,'#5F885F','#173F30','#213D25','#0F2517'])
        detail('spire','M232,53 Q236,54 240,63 M237,52 L240,63 M241,54 L241,62',null,'#152517',.5)

        // A single concertina fold has a jagged rim. Six different hinge axes
        // keep the light raking across the radial pleats as they turn outward.
        function fan(key,x,y,start,end,r,tilt,delay,light,dark,parent) {
            const a=(start+end)/2, length=(end-start)
            const f=(u,v)=> {
                const t=(start+u*length)*Math.PI/180
                return [x+r*v*Math.cos(t),y+r*v*Math.sin(t)]
            }
            const at=(u,v)=>pt(...f(u,v))
            const [px,py]=f(.5,.08)
            part(key,n(px),n(py),{axis:a,sx:[1,.88,1.09,1.22,1.06,1],r:[0,tilt*-.32,tilt*.48,tilt,2,0],
                sy:[1,.95,1.08,1.1,1.05,1],delay},parent)
            let shape='M'+pt(x,y)+' Q'+at(.075,.67)+' '+at(0,.88), highlights='',gathers=''
            for(let j=0;j<12;j++) {
                const u=j/12,v=(j+1)/12, height=.9+.06*Math.sin(3*j+1.4)+.09*Math.sin(Math.PI*v)
                shape+=' Q'+at((u+v)/2,height+.034)+' '+at(v,height)
                if(j%2) {
                    highlights+='M'+at(u,.09)+' L'+at(u,height*.93)+' Q'+at(v,height*1.02)+' '+at(v,height*.69)+'Z'
                    gathers+='M'+at(v,.23)+' Q'+at(v-.03,.58)+' '+at(v,height*.9)
                }
            }
            shape+=' Q'+at(1,.62)+' '+pt(x,y)+'Z'
            skin(key,shape,[x,y,...f(.5,1).map(n),'#7B1708',dark,light],'#E67919',.32)
            detail(key,highlights,'#37FFCF74')
            detail(key,gathers,null,'#709F3106',.38)
            paint(key,'M'+at(0,.1)+' Q'+at(-.01,.47)+' '+at(.045,.82)+' Q'+at(.053,.58)+' '+at(.14,.12)+'Z','#36A02407')
        }
        fan('rust',250,131,7,93,28,8,.04,'#FA804B','#E33A10')
        fan('amber',250,131,90,166,31,-10,0,'#FFB10D','#F85B0B')
        fan('cadmium',250,131,160,233,28,9,.085,'#FF9209','#EE4108')
        fan('vermillion',250,131,231,305,30,-6,.12,'#FFAD0F','#EB4906')
        fan('tangerine',250,131,295,369,33,11,.03,'#F58249','#E73607')
        part('whorl',251,131,{r:[0,-8,7,21,8,0],sx:[1,.91,1.05,1.1,1.06,1],sy:[1,.85,1.08,1.14,1.06,1],delay:.08})
        fan('heartFold',251,131,16,159,17,-8,.085,'#FFAC13','#FD6809','whorl')
        fan('shell',251,131,153,254,18,11,.125,'#FF6631','#E13A0D','whorl')
        fan('crown',251,131,244,378,19,-14,.12,'#FD930B','#E33905','whorl')
        skin('whorl','M251,131 Q240,129 245,124 L242,120 Q249,119 250,125 L249,118 Q256,120 255,125 L260,122 Q263,130 256,131 L257,136 L254,137Z',
            [250,119,252,135,'#FD8408','#AE1D08','#FE5203'])
        detail('whorl','M249,128 L244,121 Q251,125 252,132 Q252,124 259,124 Q257,128 256,129 L253,131Z','#FF7D1A')
    },

    anemone(s) {
        const {describe,part,patch,skin,detail,line,oval}=s
        describe('两朵蓝花轮流卷起前瓣，乳白的花丝向外舒展，低处的花苞随之摇摆。','卷边','开扇','回颤',[.23,.54,.78])
        const paper=[306,45,334,161,'#FCF2E2','#FDF2E3','#FBF2E2']
        patch('M296,51 L321,41 Q364,48 356,104 Q350,136 296,135 L286,110Z',paper)
        patch('M264,50 Q282,42 301,51 L324,51 L351,100 L290,105 L270,70Z',paper)
        patch('M249,58 Q263,44 277,46 L271,71 L247,74Z',[258,50,275,43,'#FFB4A0','#FFD3BD','#FFEBD6'])
        patch('M287,119 L291,110 L317,126 L306,136 Q291,132 287,119Z',paper)
        patch('M286,164 Q305,132 322,138 L336,143 L336,167 L316,163 L315,146 Q310,144 286,166Z',paper)
        part('arch',283,169,{r:[0,-3,4,1,-1,0],delay:.21})
        const stalk='M283,169 C298,144 322,132 324,148'
        line('arch',stalk,'#EB9593',1.35)
        line('arch','M282,169 C298,143 321,133 324,149','#8183CC',1.08)
        part('bud',324,147,{r:[0,-16,13,-10,4,0],delay:.13},'arch')
        skin('bud','M324,146 C333,145 335,157 328,164 C318,161 314,150 324,146Z',
            [318,155,331,153,'#6861CE','#9A81D2','#F6A4A0'],'#EB9694',.6)
        detail('bud','M324,147 Q322,155 328,162 M324,147 Q329,154 328,162',null,'#A55472C8',.42)

        // Offset inks along the outer edge reproduce the red and mint
        // registration marks of the original two-colour print.
        function leaf(key,x,y,path,gradient,fold,veins) {
            part(key,x,y,fold)
            skin(key,path,gradient,'#A6EF6B7B',1.15)
            detail(key,veins,null,'#4AF9E4E0',.44)
        }
        leaf('tall',288,96,'M290,95 Q279,83 269,81 L248,74 Q243,65 253,55 Q260,49 265,49 Q271,45 281,48 Q296,48 301,62 Q303,78 290,95Z',
            [292,90,278,45,'#26228F','#4034C3','#5D5AD1','#908AD8'],
            {r:[0,-6,9,2,-2,0],sy:[1,.94,1.1,1.02,.97,1]},
            'M290,94 Q276,66 258,53 M289,90 Q282,66 279,47 M290,85 Q292,60 287,49 M291,90 L296,58')
        leaf('lowWing',290,99,'M290,98 L319,89 C343,81 350,84 350,97 C354,116 342,116 337,123 Q324,133 316,130 Q302,132 290,116Z',
            [292,100,345,116,'#201A77','#35278E','#5143CD','#A2A1DE'],
            {r:[0,-8,3,6,0],axis:11,sx:[1,.91,1.02,1,.99,1]},
            'M294,100 Q320,106 346,90 M295,104 Q320,101 348,110 M299,106 Q323,112 336,124')
        leaf('highWing',290,94,'M287,94 C286,65 304,65 314,56 C326,47 345,58 344,73 Q343,81 333,86 C319,97 305,100 287,94Z',
            [291,93,339,80,'#25248C','#3F32C1','#6966D4','#A2A2DE'],
            {r:[0,-10,6,10,-2,0],axis:-32,sx:[1,.91,1,1.04,.98,1],delay:.06},
            'M292,94 Q301,73 319,57 M299,89 Q326,65 334,61 M299,91 Q323,77 341,70 M302,93 Q321,91 340,79')
        leaf('west',287,98,'M287,98 C274,106 269,115 254,108 C245,100 245,82 231,87 Q229,74 240,71 C260,61 267,68 273,76Z',
            [286,90,239,75,'#241F88','#4330BA','#7069DA','#746CD9'],
            {r:[0,4,-2,-3,2,0],sx:[1,1.02,1.04,.985,1],delay:.07},
            'M281,97 Q266,73 249,71 M278,98 Q261,76 241,74 M274,100 Q259,77 240,79')
        part('filaments',290,96,{sx:[1,.94,1.11,1.08,.98,1],sy:[1,.93,1.15,1.03,.97,1],r:[0,-4,4,-1,2,0],delay:.11})
        skin('filaments','M269,94 Q266,82 286,78 C310,79 320,97 304,109 L288,112 L270,103Z',
            [280,80,296,113,'#3A30A7','#211B78','#4232BF'])
        let dots='',threads=''
        for(let i=0;i<33;i++) {
            const a=2*Math.PI*i/33, l=1+.12*Math.sin(i*5)
            const x=290+17.7*Math.cos(a)*l,y=95+13.8*Math.sin(a)*l
            dots+=fleck(n(x),n(y),.93,.98)
            threads+='M'+pt(290+9*Math.cos(a),95+7*Math.sin(a))+' L'+pt(x,y)
        }
        detail('filaments',threads,null,'#FAEEDB',.37)
        detail('filaments',dots,'#FAEEDB')
        detail('filaments',oval(290,95,10.8,8.1),[291,85,290,101,'#433854','#24202E','#1C1929'])
        detail('filaments',oval(284,93,.45)+oval(283,95,.3)+oval(286,93,.52)+oval(288,91,.55),'#AE85AC')
        leaf('frill',286,105,'M231,87 C242,76 249,94 261,99 Q267,103 275,101 C289,100 299,109 300,118 Q302,129 314,129 Q300,135 289,119 Q284,115 279,118 C265,121 261,111 256,111 C240,106 250,80 231,87Z',
            [256,101,265,115,'#ABA9E4','#9282D9','#5F45C7','#4236BE'],
            {r:[0,7,-4,-5,2,0],y:[0,-4,1,0,0],sy:[1,1.1,1,.94,1],delay:.035},
            'M248,91 Q250,109 272,102 M269,106 Q285,102 293,109 M283,107 L281,115 M288,110 L295,125')
        leaf('ribbon',216,143,'M184,175 C179,153 203,154 213,146 Q228,136 236,132 Q239,122 245,119 C238,126 244,135 231,140 C206,145 211,161 197,164Z',
            [196,149,201,164,'#463BB0','#7C73D3','#B3A1D8'],
            {r:[0,-3,-9,7,1,0],sy:[1,1.05,.87,1.13,1.01,1],y:[0,2,0,-4,0],delay:.14},
            'M188,164 Q192,157 205,155 M199,159 L207,153 M222,143 L238,132')
    },

    cactus(s) {
        const {describe,part,patch,skin,detail,line,paint,oval}=s
        describe('白蛾在花心上方振翅悬停，伸出细长的喙轻触柱头，采蜜后斜斜飞起。','探花','啜蜜','扬翅',[.23,.5,.76])

        // Flex two of the long, narrow sepals at the weight-bearing base.
        patch('M214,131 L238,123 L226,149 L219,160 L212,160Z',[217,130,224,160,'#2D163D','#29143B','#2D163E'])
        patch('M220,138 Q234,122 247,122 L242,129 L236,142 L222,149 L219,160Z',
            [222,147,245,124,'#2C143B','#32173C','#3A1D40'])
        paint('root','M250,120 Q230,125 236,140 Q233,128 250,120Z',[238,123,236,139,'#E98A87','#A62C48','#7B2448'])
        part('plume',266,119,{r:[0,-2,3,-3.7,1.2,0],delay:.15})
        const curve='M217,159 C211,138 231,123 261,118 Q245,124 241,127 C228,132 214,147 217,159Z'
        paint('plume',curve,[227,152,238,121,'#812448','#BB4161','#D29696','#FCE3C2'])
        skin('plume','M217,156 C212,138 232,121 262,117 Q245,123 241,127 C230,131 217,142 217,156Z',[227,152,238,121,'#812448','#BB4161','#D29696','#FCE3C2'])
        detail('plume','M217,155 Q219,133 250,121',null,'#F69AA2',.48)
        line('plume','M262,117 Q250,122 245,122','#B6FFD6B6',.45)
        patch('M294,105 Q309,91 327,95 Q342,100 341,118 Q329,101 308,102 L291,111Z',
            [297,112,341,102,'#361A43','#30143D','#250F36'])
        paint('root','M281,117 C287,105 309,104 308,124 C311,110 297,95 281,117Z',[295,105,308,120,'#EEB49B','#C4526C','#7A2453'])
        part('curl',282,118,{r:[0,4,-2,-7,2,0],delay:.12})
        skin('curl','M284,115 C298,93 323,84 338,113 C323,94 300,98 284,115Z',
            [291,101,333,108,'#FBE6C6','#EBAAA8','#B94967','#8C2454'])
        detail('curl','M294,105 Q314,89 332,107',null,'#F7939A',.5)
        part('cup',281,117,{r:[0,1,-3,1,-2,0],sx:[1,1.02,.93,1.07,.98,1],delay:.08})
        skin('cup','M279,118 Q263,115 256,111 Q251,107 260,104 Q273,100 284,91 Q294,89 298,81 C295,95 283,101 279,118Z',
            [269,100,283,111,'#F9EFF2','#D4C5D2','#ECC297','#F0A86D'])
        detail('cup','M258,107 Q271,113 278,115 M278,115 Q284,94 294,89',null,'#A6FFF3D7',.46)

        // The style yields under the proboscis. The fine anthers react later.
        part('style',264,96,{r:[0,-2,1,-5,4,0],sx:[1,.94,1.11,1.03,.96,1],y:[0,-1,1,-1,0]})
        skin('style','M264,97 Q260,87 258,79 Q257,77 253,76 Q258,76 256,72 Q259,73 259,76 Q260,72 262,72 L261,76 L265,74 Q256,77 266,96Z',
            [254,80,261,81,'#EFDCDB','#E2B894','#F8E6D5'])
        detail('style','M265,96 L260,80 Q258,77 253,74 M260,81 Q260,74 264,73 M260,80 L260,72 M260,78 L257,72 M260,79 L252,77',
            null,'#FFF8D2',.6)
        part('pollen',264,109,{sy:[1,1.05,.9,1.04,.97,1],sx:[1,.98,1,1.12,1.02,1],delay:.18})
        let tips='',stems=''
        for(let i=0;i<18;i++) {
            const x=247+i*2.11,y=90+5*Math.sin(i*.27)-.42*i+1.9*Math.cos(i*4.92)
            stems+='M'+pt(264+(x-264)*.47,107-1.4*Math.cos(i))+' Q'+pt(x,100)+' '+pt(x,y)
            tips+=fleck(n(x),n(y),.73,.89)
        }
        line('pollen',stems,'#9FEB9F7A',.32)
        paint('pollen',tips,[257,82,264,94,'#CBE25184','#DEFF96AC','#B3CD4768'])
        patch('M225,34 Q229,31 239,39 L242,36 Q249,45 257,41 L257,45 L249,50 L251,54 Q238,59 231,58 L234,52 Q227,49 225,34Z',
            [234,33,246,57,'#220D32','#281136','#2F173B','#391D40'])

        part('flight',246,49,{
            x:[[0,0],[.12,-9],[.29,6],[.46,12],[.57,12],[.76,28],[.88,17],[1,0]],
            y:[[0,0],[.12,-4],[.29,5],[.46,16],[.57,15],[.76,-10],[.86,-15],[1,0]],
            r:[[0,0],[.12,-8],[.29,17],[.49,12],[.58,6],[.74,-22],[.9,-7],[1,0]]
        })
        const silk=[228,37,242,48,'#E2CCCA','#B296AA','#E5C1C2','#8D6684']
        const feather='M243,48 C239,44 230,33 226,35 C227,43 231,48 243,48Z'
        const beat=t=>Math.sin(Math.PI*14*t)
        part('farWing',242,48,{r:t=>27*beat(t)-5*Math.sin(Math.PI*10*t),axis:38,sy:t=>1-.54*beat(t)**2},'flight')
        paint('farWing',feather,[228,39,241,47,'#CFB5D5E5','#D39880A2','#DDE2BEC3'],'#FFE6C5',.24)
        part('fan',242,48,{r:t=>23*beat(t)-7*Math.sin(Math.PI*8*t),axis:8,sy:t=>1-.43*beat(t)**2},'flight')
        skin('fan','M242,48 Q228,42 229,46 Q231,54 242,48Z',
            [231,45,233,52,'#AB869D','#EEBEA5','#F6C99E'],'#FBE0C2',.26)
        detail('fan','M231,46 L241,48 M232,49 L240,48 M235,50 L240,48',null,'#946C86',.27)
        part('wings',242,48,{r:t=>36*beat(t)+8*(1-Math.cos(Math.PI*14*t)),axis:38,
            sx:t=>1-.25*beat(t)**2,sy:t=>1-.55*beat(t)**2},'flight')
        skin('wings',feather,silk,'#F5DAC5',.28)
        detail('wings','M227,36 Q235,42 241,47 M229,42 L240,47 M231,44 L239,47',null,'#F6D7BD',.36)
        part('tail',242,49,{r:[0,8,-6,-11,7,-2,0],delay:.025},'flight')
        skin('tail','M243,47 Q234,52 233,57 Q238,58 245,50Z',
            [237,51,241,56,'#826686','#BF95A0','#FBD5A0'],'#F6C990',.35)
        detail('tail','M235,54 L237,56 M237,52 L239,55 M239,51 L241,54',null,'#A76A60',.35)
        skin('flight','M241,50 Q242,46 246,46 Q250,47 247,50 L243,53Z',
            [244,46,245,52,'#F5DADB','#C0A6BA','#F5CAA2'],'#F6D5BE',.25)
        detail('flight',oval(245.85,48,.61),'#342339')
        detail('flight',oval(245.71,47.74,.2),'#FFF1D6')
        line('flight','M245,47 Q246,45 243,41 L243,38 M246,47 C249,43 251,46 255,43 M245,51 L244,53 L243,55 M244,51 L242,54',
            '#E8B0A0',.28)
        part('nectar',247,50,{sy:[1,.83,1.02,1.84,1.91,1.05,.86,1],r:[0,13,7,-5,7,15,5,0]},'flight')
        line('nectar','M247,50 Q250,52 250,54','#ECB998',.3)
    },
}

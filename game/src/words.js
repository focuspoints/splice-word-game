// SPLICE word list, written for this game: everyday English words of 3 to 9 letters, chosen so
// that common word endings (RE, ER, ON, AT, IN, ST, LE, ...) also open new words. One string per
// starting letter keeps the file short and easy to scan; dictionary.js splits and indexes it.
export const WORD_TEXT = {
  a: `able about above absent accent accept access acorn acre acrobat act action actor adapt add adore adult advice
    after again age agent agree ahead aid aim air aisle alarm album alert alien align alive alley allow alloy almond
    alone alpine alter amber ample anchor angel anger angle ankle answer ant antler anvil apart ape apple april apron
    arc arch area arena argue arise arm armor army aroma arrow art artist ash aside ask aspen atlas atom attic audio
    aunt autumn avid avoid awake award aware awe axe axis`,
  b: `bacon badge bag bait bake baker balance ball ballad ballet band banjo bank banner bar barber bare bark barn
    barrel base basin basket bat batch bath batter bay beach bead beam bean bear beard beast beat beaver bed bee beet
    begin bell belt bench berry best bet bias bike bin bird birth bison bit bite blade blank blast blaze blend bless
    blink bliss block bloom blue blush board boast boat body boil bold bolt bond bone bonus book boot border bore born
    boss bottle bounce bow bowl box brain brake branch brand brave bread break breeze brick bride bridge brief bright
    brim bring brisk broad broom brother brush bubble bucket bud budget bug build bulb bull bunch bundle burn burst
    bus bush butter button buy buzz`,
  c: `cabin cable cactus cage cake calm camel camera camp can canal candle candy cane canoe canvas canyon cap cape
    car caramel card care cargo carpet carrot carry cart carve case cash cast castle cat catch cattle cause cave
    cedar cell cellar cent center chain chair chalk champ change chant chapel charm chart chase cheer cheese cherry
    chess chest chick chief child chill chime chin chip choir chord chorus cider circle citrus city civic claim clam
    clap clash class claw clay clean clear clever cliff climb cloak clock close cloth cloud clove clown club clue coach
    coast coat cobra cocoa code coil coin cold collar colt comet comic comma coral cord core corn corner cost cosy
    cotton couch count court cousin cove cover cow crab craft crane crash crate crater crawl crayon cream create creek
    crest crew cricket crisp crop cross crow crowd crown crumb crust cry crystal cub cube cup curb cure curl current
    curve cushion cut cycle`,
  d: `dagger dairy daisy dam dance danger dare dark dart dash data date dawn day deal dear debate decay deck decor
    deep deer delay delta demand den dense dent depth desert design desk detail dew dial diamond diary dice diet dig
    dime diner dinner dip direct dirt dish dive divide doctor dog doll dolphin dome donkey door dot double dough dove
    down dozen draft dragon drain drama draw dream dress drift drill drink drip drive drop drum dry duck due dune dusk
    dust duty`,
  e: `eager eagle ear early earn earth ease east easy eat echo edge eel effort egg eight elbow elder elect elegant
    element elf elk ember emerald empty enamel end endure enemy energy engine enjoy enter entry envy epic equal era
    erase errand error escape essay estate eternal ether even event ever evil exact exam excel exit exotic expert
    extra eye`,
  f: `fable fabric face fact factor fade fair fairy faith falcon fall fame family fan fancy far farm fast fate
    father fault favor feast feather fee feed feel fence fern ferry festival fever few fiber field fig figure file
    fill film filter final find fine finger finish fire firm fish fist fit five fix flag flame flash flask flat
    flavor fleet flight flint float flock flood floor flour flow flower flute fly foam focus fog fold folk food fool
    foot forest forge fork form fort fossil fox frame free fresh friend frog front frost fruit fuel full fun fur
    furnace future`,
  g: `gadget gain gala galaxy gale gallery game gap garage garden garlic gas gate gather gear gem gene gentle
    gesture ghost giant gift ginger giraffe girl give glad glass glide glove glow glue goal goat gold golf gong good
    goose gorilla gown grace grain grand grant grape graph grass grave gravel gravity great green greet grid grill grin
    grip ground group grove grow growl guard guess guest guide guitar gulf gum gust`,
  h: `habit hail hair half hall halo halt hammer hand handle harbor hard harp harvest hat hatch haven hawk hay
    hazel head heal heap hear heart heat heaven hedge heel height helmet help hen herb herd hero heron hill hint hip
    history hit hive hobby hold hole holiday hollow home honest honey hood hook hope horizon horn horse host hotel
    hour house hover hub hug hum human humor hunt hurdle hut`,
  i: `ice icon idea idle igloo image impact inch income index ink inlet inn inner insect inside interest invent
    iris iron island item ivory ivy`,
  j: `jacket jade jam jar jaw jazz jeans jelly jest jet jewel job jog join joke journal journey joy judge jug
    juice jump jungle junior jury just`,
  k: `kale keen keep kennel kettle key kick kid kind king kiss kit kitchen kite kitten knee knife knit knob knot
    know`,
  l: `label lace ladder lady lake lamb lamp land lane lantern lap large laser latch late later laugh lava lawn
    layer lead leaf league lean learn least leather lemon lend lens lesson letter level lever liar library lid life
    lift light lily limb lime limit line linen lion lip liquid list listen litter live liver lizard load loaf loan
    lobster local lock lodge loft log logic long loop lord lotus loud love loyal luck lumber lunar lunch lung`,
  m: `machine magic magnet maid mail main major maker mammal man mango manor maple marble march margin marine mark
    market marsh mask mast master match mate meadow meal mean meat medal media melody melon melt member memory mentor
    menu merit mesh metal meteor method middle mild mile milk mill mind mineral minor mint minute mirror mist mitten
    mix model moment monkey month moon moose moral morning moss moth motion motor mound mount mouse mouth move mud mug
    mule muscle museum music mustard`,
  n: `nail name nap napkin narrow nation native nature navy near neat neck need needle nerve nest net never new
    news next nice night noble node noise noodle noon normal north nose note notice novel number nurse nut nutmeg`,
  o: `oak oar oasis oat ocean octave odd offer office often oil old olive omen one onion only open opera optic
    option oracle orange orbit orchard orchid order organ origin other otter ounce outer oval oven over owl own owner
    oxygen oyster`,
  p: `pace pack paddle page pail paint pair palace palm pan panda panel panic paper parade parcel pardon park parrot
    part party pass past pasta paste patch path patio pause paw peace peach peak pear pearl pebble pedal pen pencil
    penguin people pepper perch person pet petal phone photo piano pick picnic piece pier pig pigeon pile pillow pilot
    pin pine pink pipe pirate pit pitch pizza place plain plan planet plant plate play plaza plot plum plume pocket
    poem poet point polar pole polish pond pony pool pop porch port pose post pot potato pottery pouch powder power
    praise press pride prince print prism prize prose proud pulse pump pumpkin pupil puppet puppy purple purse puzzle`,
  q: `quack quail quake quarter queen query quest quick quiet quill quilt quite quiz quota`,
  r: `rabbit race rack radar radio raft rag rail rain rainbow raise rake ramp ranch range rapid rare rate raven
    raw ray razor reach react read ready real realm reason rebel recipe record red reed reef relax relay relic remedy
    rent repair reply rescue rest result retro return reward rhyme rhythm rib ribbon rice rich ride ridge rifle right
    ring rinse ripple rise risk ritual river road roast robe robin robot rock rocket rodeo role roll roof room root
    rope rose rotor round route rover row royal rubber ruby rug rule rumor run rush rust`,
  s: `saddle safe saga sail salad salmon salt sample sand sandal satin sauce save scale scarf scene scent school
    score scout screen sea seal season seat second secret seed seek select sense serve set settle seven shade shadow
    shape share shark shed sheep shelf shell shield shift shine ship shirt shore short shout show shower shrub side
    sight sign silent silk silver simple sing siren sister sit size skate sketch ski skill skin skirt sky slate sled
    sleep sleeve slice slide slope slow small smile smoke snack snail snake snow soap soccer sock sofa soft soil solar
    soldier solid solo son song sound soup south space spare spark speed spell spice spider spin spirit splash spoon
    sport spot spring sprout square squash stable stack stage stair stamp star stare start state station steam steel
    stem step stick still stone stool storm story stove straw stream street string stripe strong studio style sugar
    suit summer summit sun sunset super supper surf swan sweet swift swim swing sword`,
  t: `table tablet tail talent tale talk tall tank tape target task taste tea teach team tear tease teeth temple
    tempo ten tender tennis tent term test text thank theater theme thick thief thin think thorn thread three throne
    thumb thunder ticket tide tiger tile timber time tin tiny tip title toast today toe token tomato tone tongue tool
    tooth top topic torch total touch tour towel tower town toy trace track trade trail train tray treat tree trend
    trial tribe trick trio trip trophy truck true trumpet trunk trust truth tube tulip tune tunnel turn turtle twig
    twin`,
  u: `ugly umbrella uncle under unicorn union unit unity until upper urban urge usher usual`,
  v: `vacant valley value valve van vanilla vapor vase vast vault velvet vendor venom venture verb verse vessel
    vest veteran video view village vine violet violin virtue vision visit vital vivid vocal voice volcano vote
    voyage`,
  w: `wafer wage wagon waist wait wake walk wall walnut walrus wand war warm warrior wash wasp watch water wave wax
    way wealth weapon weather weave web wedge weed week weight well west whale wheat wheel whisk whistle white wick
    wide width wife wild will win wind window wine wing winter wire wise wish witch wizard wolf wonder wood wool word
    work world worm worth wreath wrist write`,
  x: `xenon xray xylophone`,
  y: `yacht yak yard yarn yawn year yeast yell yellow yes yeti yield yoga yogurt yolk young youth yoyo`,
  z: `zany zeal zebra zenith zero zest zigzag zinc zip zipper zone zoo zoom`,
};

/**
 * Words a round may open with: each ends in a two- or three-letter tail that several words in
 * the list begin with, so the first splice can already be a big one.
 */
export const START_WORDS = [
  'stare', 'planet', 'garden', 'master', 'cotton', 'button', 'lantern', 'harbor', 'castle', 'pirate',
  'thunder', 'winter', 'rocket', 'meteor', 'pearl', 'marble', 'forest', 'candle', 'silver', 'dragon',
  'orchard', 'carpet', 'ladder', 'falcon', 'ember', 'pasta', 'lemon', 'circle', 'tower', 'ballet',
];

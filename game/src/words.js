// SPLICE word list, written for this game: everyday English words of 3 to 9 letters, chosen so
// that common word endings (RE, ER, ON, AT, IN, ST, LE, ...) also open new words. One string per
// starting letter keeps the file short and easy to scan; dictionary.js splits and indexes it.
export const WORD_TEXT = {
  a: `able about above absent accent accept access ace acorn acre acrobat act action actor adapt add adore adult
    advice after again age agent ago agree ahead aid aim air aisle alarm album ale alert alien align alive all alley
    allow alloy almond alone alpine also alter alto amber amp ample anchor and angel anger angle ankle answer ant
    antler anvil any apart ape apple april apron arc arch are area arena argue arise arm armor army aroma arrow art
    artist ash aside ask aspen ate atlas atom attic audio aunt auto autumn avid avoid awake award aware away awe axe
    axis`,
  b: `bacon bad badge bag bait bake baker balance ball ballad ballet ban band banjo bank banner bar barber bare bark
    barn barrel base basin basket bat batch bath batter bay beach bead beam bean bear beard beast beat beaver bed
    bee beet beg begin bell belt bench berry best bet bias bib bid big bike bin bird birth bison bit bite blade
    blank blast blaze blend bless blink bliss block bloom blue blush board boast boat body bog boil bold bolt bond
    bone bonus boo book boot border bore born boss bottle bounce bow bowl box boy brain brake branch brand brave
    bread break breeze brick bride bridge brief bright brim bring brisk broad broom brother brush bubble bucket bud
    budget bug build bulb bull bun bunch bundle burn burst bus bush but butter button buy buzz bye`,
  c: `cab cabin cable cactus cage cake calm cam camel camera camp can canal candle candy cane canoe canvas canyon cap
    cape car caramel card care cargo carpet carrot carry cart carve case cash cast castle cat catch cattle cause
    cave cedar cell cellar cent center chain chair chalk champ change chant chapel charm chart chase cheer cheese
    cherry chess chest chick chief child chill chime chin chip choir chord chorus cider circle citrus city civic
    claim clam clap clash class claw clay clean clear clever cliff climb cloak clock close cloth cloud clove clown
    club clue coach coast coat cobra cocoa cod code cog coil coin cold collar colt comet comic comma coral cord core
    corn corner cost cosy cot cotton couch count court cousin cove cover cow crab craft crane crash crate crater
    crawl crayon cream create creek crest crew cricket crisp crop cross crow crowd crown crumb crust cry crystal cub
    cube cue cup curb cure curl current curve cushion cut cycle`,
  d: `dab dad dagger dairy daisy dam dance danger dare dark dart dash data date dawn day deal dear debate decay deck
    decor deep deer delay delta demand den dense dent depth desert design desk detail dew dial diamond diary dice
    did diet dig dim dime diner dinner dip direct dirt dish dive divide doctor doe dog doll dolphin dome don donkey
    door dot double dough dove down dozen draft dragon drain drama draw dream dress drift drill drink drip drive
    drop drum dry duck due dug dune dusk dust duty dye`,
  e: `each eager eagle ear early earn earth ease east easy eat eaten eater echo edge eel effort egg ego eight elbow
    elder elect elegant element elf elk elm else ember emerald empty emu enamel end endure enemy energy engine enjoy
    enlist enter entry envy epic equal era erase eraser errand error escape essay estate eternal ether eve even
    event ever evil ewe exact exam excel exit exotic expert extra eye`,
  f: `fable fabric face fact factor fad fade fair fairy faith falcon fall fame family fan fancy far farm fast fat fate
    father fault favor fax feast feather fed fee feed feel fence fern ferry festival fever few fiber field fig
    figure file fill film filter fin final find fine finger finish fir fire firm fish fist fit five fix flag flame
    flash flask flat flavor fleet flight flint float flock flood floor flour flow flower flute fly foam focus foe
    fog fold folk food fool foot for forest forge fork form fort fossil four fox frame free fresh friend frog front
    frost fruit fry fuel full fun fur furnace future`,
  g: `gadget gain gala galaxy gale gallery game gap garage garden garlic gas gate gather gear gel gem gene gentle
    gesture get ghost giant gift gig gin ginger giraffe girl give glad glass glide glove glow glue goal goat gold
    golf gong good goose gorilla got gown grace grain grand grant grape graph grass grave gravel gravity great green
    greet grid grill grin grip ground group grove grow growl guard guess guest guide guitar gulf gum gun gust guy
    gym`,
  h: `habit had hail hair half hall halo halt ham hammer hand handle harbor hard harp harvest has hat hatch haven hawk
    hay hazel head heal heap hear heart heat heaven hedge heel height helmet help hem hen her herb herd hero heron
    hid hill him hint hip his history hit hive hobby hoe hog hold hole holiday hollow home honest honey hood hook
    hop hope horizon horn horse host hot hotel hour house hover hub hug hum human humor hunt hurdle hut`,
  i: `ice icon idea ideal idle igloo image impact inch income index ink inlet inn inner insect inside interest into
    invent ion iris iron island isle item its ivory ivy`,
  j: `jab jacket jade jam jar jaw jazz jeans jelly jest jet jewel jig job jog join joke journal journey joy judge jug
    juice jump jungle junior jury just`,
  k: `kale keen keep keg kennel kettle key kick kid kin kind king kiss kit kitchen kite kitten knee knife knit knob
    knot know`,
  l: `lab label lace lad ladder lady lag lake lamb lamp land lane lantern lap large laser latch late later laugh lava
    law lawn lay layer lead leaf league lean learn least leather led leg lemon lend lens lesson let letter level
    lever liar library lid lie life lift light lily limb lime limit line linen lion lip liquid list listen lit
    litter live liver lizard load loaf loan lobster local lock lodge loft log logic long loop lord lot lotus loud
    love lover low loyal luck lumber lunar lunch lung`,
  m: `machine mad magic magnet maid mail main major maker mammal man mango manor map maple marble march margin marine
    mark market marsh mask mast master mat match mate may meadow meal mean meat medal media melody melon melt member
    memory men mend mentor menu merit mesh met metal meteor method mid middle mild mile milk mill mind mineral minor
    mint minute mirror mist mitten mix model mom moment monkey month moon moose mop moral morning moss moth motion
    motor mound mount mouse mouth move mud mug mule muscle museum music mustard`,
  n: `nag nail name nap napkin narrow nation native nature navy near neat neck need needle nerve nest net never new
    news next nice night nine nip noble nod node noise noodle noon nor normal north nose not note noted notes notice
    novel now number nurse nut nutmeg`,
  o: `oak oar oasis oat ocean octave odd off offer office often oil old olive omen once one onion only open opera
    optic option oracle orange orb orbit orchard orchid order ore organ origin other otter ounce our out outer oval
    oven over owe owl own owner oxygen oyster`,
  p: `pace pack pad paddle page pail paint pair pal palace palm pan panda panel panic paper parade parcel pardon park
    parrot part party pass past pasta paste pat patch path patio pause paw pay pea peace peach peak pear pearl
    pebble pedal peg pen pencil penguin people pepper perch person pet petal phone photo piano pick picnic pie piece
    pier pig pigeon pile pillow pilot pin pine pink pipe pirate pit pitch pizza place plain plan planet plant plate
    play plaza plot plum plume pocket pod poem poet point polar pole polish pond pony pool pop porch port pose post
    pot potato pottery pouch powder power praise press pride prince print prism prize prose proud pub pulse pump
    pumpkin pun pup pupil puppet puppy purple purse put puzzle`,
  q: `quack quail quake quarter queen query quest quick quiet quill quilt quite quiz quota`,
  r: `rabbit race rack radar radio raft rag rail rain rainbow raise rake ram ramp ran ranch range rapid rare rat rate
    raven raw ray razor reach react read ready real realm rear reason rebel recipe record red reed reef reel relax
    relay relic remedy rent repair reply rescue rest result retro return reward rhyme rhythm rib ribbon rice rich
    rid ride ridge rifle right rim ring rinse rip ripe ripple rise risk ritual river road roam roar roast rob robe
    robin robot rock rocket rod rodeo role roll roof room root rope rose rot rotor round route rover row royal rub
    rubber ruby rug rule rumor run rush rust`,
  s: `sad saddle safe sag saga sail salad salmon salt sample sand sandal sap sat satin sauce save saw say says scale
    scarf scene scent school score scout screen sea seal season seat second secret see seed seek seen select self
    sell send sense sent serve set settle seven shade shadow shape share shark she shed sheep shelf shell shield
    shift shine ship shirt shoe shop shore short shot shout show shower shrub shut sick side sigh sight sign silent
    silk silver simple sing sink sip siren sister sit site six size skate sketch ski skill skin skirt sky slate sled
    sleep sleeve slice slide slip slope slow small smile smoke snack snail snake snow soap soccer sock soda sofa
    soft soil solar sold soldier sole solid solo some son song soon sort soul sound soup sour south sow soy spa
    space spare spark speed spell spice spider spin spirit splash spoon sport spot spring sprout spy square squash
    stable stack stage stair stamp stand star stare start state station stay steam steel stem step stick still stir
    stone stool stop store storm story stove straw stream street string stripe strong studio style such sugar suit
    sum summer summit sun sunset super supper sure surf swan sweet swift swim swing sword`,
  t: `tab table tablet tag tail tale talent talk tall tan tank tap tape tar target task taste tax tea teach team tear
    tease teen teeth tell temple tempo ten tend tender tennis tent term test text than thank that the theater them
    theme then these they thick thief thin think this thorn those thread three throne thumb thunder ticket tide tidy
    tie tiger tile timber time tin tiny tip tire title toad toast today toe toes token told toll tomato ton tone
    tongue tool tooth top topic torch torn tot total touch tour tow towel tower town toy trace track trade trail
    train tray treat tree trend trial tribe trick trio trip trophy truck true trumpet trunk trust truth tube tug
    tulip tune tunnel turn turtle twig twin two type`,
  u: `ugly umbrella uncle under unicorn union unit unity until upon upper urban urge use used user usher usual`,
  v: `vacant valley value valve van vanilla vapor vase vast vault velvet vendor venom venture verb verse very vessel
    vest vet veteran video view village vine violet violin virtue vision visit vital vivid vocal voice volcano vote
    vow voyage`,
  w: `wafer wag wage wagon waist wait wake walk wall walnut walrus wand want war warm warrior was wash wasp watch
    water wave wax way weak wealth weapon wear weather weave web wed wedge weed week weight well went were west wet
    whale what wheat wheel when whisk whistle white who whom why wick wide width wife wig wild will win wind window
    wine wing winter wire wise wish wit witch with wizard wok wolf won wonder woo wood wool word wore work world
    worm worth wow wrap wreath wrist write`,
  x: `xenon xray xylophone`,
  y: `yacht yak yam yard yarn yawn year yeast yell yellow yes yet yeti yew yield yoga yogurt yolk you young your youth
    yoyo`,
  z: `zany zap zeal zebra zen zenith zero zest zigzag zinc zip zipper zone zoo zoom`,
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

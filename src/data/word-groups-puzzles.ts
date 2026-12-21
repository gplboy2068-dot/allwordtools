/**
 * Daily Word Groups — original puzzle bank.
 *
 * Every puzzle is written for AllWordTools: 12 words, 3 hidden groups of 4,
 * with a plain-language clue for each group. Categories were checked one by
 * one so a word should not plausibly belong to two groups in the same puzzle,
 * and scripts/validate-word-groups.mjs re-checks the structure (3x4, 12
 * unique words, no duplicate puzzles or groups, consistent casing).
 * Difficulty mixes everyday categories with wordplay — compound words,
 * silent letters, palindromes — without leaning on one country's pop culture.
 */

export type WordGroup = {
  /** Category name, revealed once the group is solved. */
  name: string;
  /** Gentler hint shown when the player asks for a clue. */
  clue: string;
  words: [string, string, string, string];
};

export type WordGroupsPuzzle = { groups: [WordGroup, WordGroup, WordGroup] };

export const WORD_GROUPS_PUZZLES: WordGroupsPuzzle[] = [
  { groups: [
    { name: "Fruits", clue: "They grow on trees or plants, and you can eat them fresh", words: ["APPLE", "MANGO", "PEAR", "PLUM"] },
    { name: "Kitchen tools", clue: "You would reach for these while cooking", words: ["WHISK", "LADLE", "TONGS", "GRATER"] },
    { name: "Words before BOOK", clue: "Add BOOK after each one", words: ["NOTE", "TEXT", "HAND", "SKETCH"] },
  ] },
  { groups: [
    { name: "Colours", clue: "You might find these in a paint box", words: ["VIOLET", "TEAL", "CORAL", "AMBER"] },
    { name: "Birds", clue: "They have feathers and wings", words: ["FALCON", "ROBIN", "HERON", "OWL"] },
    { name: "Words after SUN", clue: "Put SUN in front of each one", words: ["FLOWER", "SHINE", "SET", "RISE"] },
  ] },
  { groups: [
    { name: "Vegetables", clue: "They belong in the vegetable basket", words: ["CARROT", "ONION", "PEPPER", "CAULIFLOWER"] },
    { name: "Planets", clue: "They travel around the sun", words: ["MARS", "VENUS", "JUPITER", "SATURN"] },
    { name: "Palindromes", clue: "Read them forwards or backwards \u2014 same word", words: ["LEVEL", "RADAR", "KAYAK", "CIVIC"] },
  ] },
  { groups: [
    { name: "Musical instruments", clue: "You can make music with these", words: ["VIOLIN", "FLUTE", "DRUM", "HARP"] },
    { name: "Trees", clue: "They can grow tall in a forest", words: ["OAK", "PINE", "MAPLE", "BIRCH"] },
    { name: "Words before BALL", clue: "Add BALL after each one", words: ["FOOT", "BASE", "BASKET", "SNOW"] },
  ] },
  { groups: [
    { name: "Ocean animals", clue: "They live in the sea", words: ["SHARK", "WHALE", "OCTOPUS", "SEAHORSE"] },
    { name: "Gemstones", clue: "Jewellers polish and set these", words: ["RUBY", "EMERALD", "SAPPHIRE", "OPAL"] },
    { name: "Silent K", clue: "Each one starts with a K you do not say", words: ["KNEE", "KNIFE", "KNOCK", "KNOT"] },
  ] },
  { groups: [
    { name: "Countries", clue: "You would need a map to visit all four", words: ["JAPAN", "BRAZIL", "EGYPT", "CANADA"] },
    { name: "Flat shapes", clue: "You can draw these on paper", words: ["CIRCLE", "SQUARE", "TRIANGLE", "OVAL"] },
    { name: "Words before CAKE", clue: "Add CAKE after each one", words: ["CUP", "PAN", "CHEESE", "BIRTHDAY"] },
  ] },
  { groups: [
    { name: "Jobs people do", clue: "You might meet them at work", words: ["DOCTOR", "TEACHER", "BAKER", "PILOT"] },
    { name: "Weather", clue: "Look at the sky for these", words: ["RAIN", "SNOW", "FOG", "HAIL"] },
    { name: "Sounds like a letter", clue: "Say each one aloud \u2014 you will hear a single letter", words: ["BEE", "SEA", "WHY", "ARE"] },
  ] },
  { groups: [
    { name: "Flowers", clue: "They brighten up a garden", words: ["ROSE", "TULIP", "DAISY", "LILY"] },
    { name: "Furniture", clue: "You would find these inside a home", words: ["SOFA", "TABLE", "CHAIR", "SHELF"] },
    { name: "Words before LIGHT", clue: "Add LIGHT after each one", words: ["MOON", "STAR", "FLASH", "DAY"] },
  ] },
  { groups: [
    { name: "Insects", clue: "Six legs, every one of them", words: ["ANT", "BEETLE", "MOTH", "CRICKET"] },
    { name: "School supplies", clue: "They live in a school bag", words: ["PENCIL", "RULER", "ERASER", "NOTEBOOK"] },
    { name: "Silent final E", clue: "The last letter is never spoken", words: ["CAKE", "HOME", "CUBE", "GATE"] },
  ] },
  { groups: [
    { name: "Sports", clue: "People compete in these", words: ["TENNIS", "GOLF", "BOXING", "ROWING"] },
    { name: "Metals", clue: "Miners dig up the ore for these", words: ["IRON", "COPPER", "SILVER", "GOLD"] },
    { name: "Words after FIRE", clue: "Put FIRE in front of each one", words: ["WORK", "PLACE", "FLY", "WOOD"] },
  ] },
  { groups: [
    { name: "Drinks", clue: "You pour these into a cup or glass", words: ["TEA", "COFFEE", "JUICE", "LEMONADE"] },
    { name: "Landscapes", clue: "Geography class, all four", words: ["VALLEY", "CANYON", "ISLAND", "DESERT"] },
    { name: "Words before MAN", clue: "Add MAN after each one", words: ["SNOW", "SUPER", "FIRE", "MAIL"] },
  ] },
  { groups: [
    { name: "Joints of the body", clue: "They help your body bend", words: ["ELBOW", "ANKLE", "WRIST", "SHOULDER"] },
    { name: "Ways to travel", clue: "You can ride in or on these", words: ["TRAIN", "BICYCLE", "CANOE", "TRUCK"] },
    { name: "Double letter inside", clue: "Look for the same letter twice in a row", words: ["BALLOON", "LETTER", "SUMMER", "RABBIT"] },
  ] },
  { groups: [
    { name: "Spices", clue: "A little of these changes a whole dish", words: ["CINNAMON", "GINGER", "TURMERIC", "CUMIN"] },
    { name: "Rooms and spaces at home", clue: "You walk through these indoors", words: ["KITCHEN", "BEDROOM", "BATHROOM", "HALLWAY"] },
    { name: "Words before HOUSE", clue: "Add HOUSE after each one", words: ["TREE", "LIGHT", "GREEN", "CLUB"] },
  ] },
  { groups: [
    { name: "Farm animals", clue: "You might hear them at dawn", words: ["GOAT", "DONKEY", "PIG", "CHICKEN"] },
    { name: "Clothes for cold weather", clue: "Reach for these in winter", words: ["JACKET", "SCARF", "GLOVES", "SWEATER"] },
    { name: "No A, E, I, O or U", clue: "Vowels are missing completely", words: ["RHYTHM", "MYTH", "GYM", "CRYPT"] },
  ] },
  { groups: [
    { name: "Great rivers", clue: "They flow for thousands of kilometres", words: ["NILE", "AMAZON", "DANUBE", "GANGES"] },
    { name: "Desserts", clue: "The sweet course at the end", words: ["PUDDING", "BROWNIE", "CUSTARD", "TIRAMISU"] },
    { name: "Words after BOOK", clue: "Put BOOK in front of each one", words: ["SHELF", "MARK", "CASE", "WORM"] },
  ] },
  { groups: [
    { name: "Hand tools", clue: "A toolbox feels empty without them", words: ["HAMMER", "WRENCH", "PLIERS", "DRILL"] },
    { name: "Feelings", clue: "Your face often gives these away", words: ["JOY", "ANGER", "FEAR", "PRIDE"] },
    { name: "Words before BOW", clue: "Add BOW after each one", words: ["RAIN", "CROSS", "LONG", "HAIR"] },
  ] },
  { groups: [
    { name: "Birds that stand out", clue: "Feathers, beaks and very different sizes", words: ["PENGUIN", "OSTRICH", "EAGLE", "PEACOCK"] },
    { name: "Fabrics", clue: "Clothes begin as these", words: ["COTTON", "SILK", "LINEN", "WOOL"] },
    { name: "Words after BLACK", clue: "Put BLACK in front of each one", words: ["BOARD", "BERRY", "SMITH", "OUT"] },
  ] },
  { groups: [
    { name: "Fruits", clue: "Sweet, juicy and full of seeds or stones", words: ["BANANA", "GRAPE", "PEACH", "MELON"] },
    { name: "Things in space", clue: "A telescope helps you see these", words: ["COMET", "METEOR", "GALAXY", "NEBULA"] },
    { name: "Words before ROOM", clue: "Add ROOM after each one", words: ["BED", "CLASS", "NEWS", "LIVING"] },
  ] },
  { groups: [
    { name: "Green vegetables", clue: "They make a plate look healthy", words: ["SPINACH", "BROCCOLI", "CABBAGE", "KALE"] },
    { name: "Dance styles", clue: "Music starts, feet follow", words: ["TANGO", "SALSA", "WALTZ", "BALLET"] },
    { name: "Silent H", clue: "There is an H you never hear", words: ["GHOST", "HONEST", "HOUR", "RHYME"] },
  ] },
  { groups: [
    { name: "Wild animals", clue: "National parks protect these", words: ["TIGER", "ZEBRA", "GIRAFFE", "HIPPO"] },
    { name: "School subjects", clue: "They fill a timetable", words: ["HISTORY", "GEOGRAPHY", "ALGEBRA", "BIOLOGY"] },
    { name: "Words after TOOTH", clue: "Put TOOTH in front of each one", words: ["BRUSH", "PASTE", "ACHE", "FAIRY"] },
  ] },
  { groups: [
    { name: "Fresh herbs", clue: "Cooks tear these over finished dishes", words: ["BASIL", "MINT", "PARSLEY", "THYME"] },
    { name: "Public buildings", clue: "Anyone can walk into these", words: ["LIBRARY", "MUSEUM", "HOSPITAL", "THEATRE"] },
    { name: "Words before WORK", clue: "Add WORK after each one", words: ["HOME", "FRAME", "NET", "ART"] },
  ] },
  { groups: [
    { name: "Garden flowers", clue: "They bloom in warm weather", words: ["SUNFLOWER", "ORCHID", "JASMINE", "MARIGOLD"] },
    { name: "Kitchen appliances", clue: "They plug in or heat up", words: ["OVEN", "FRIDGE", "TOASTER", "BLENDER"] },
    { name: "Words before STORM", clue: "Add STORM after each one", words: ["THUNDER", "SNOW", "SAND", "BRAIN"] },
  ] },
  { groups: [
    { name: "Sports gear", clue: "Players carry or wear these", words: ["RACKET", "HELMET", "NET", "GLOVE"] },
    { name: "Trees for timber", clue: "Carpenters know these woods well", words: ["CEDAR", "WILLOW", "TEAK", "MAHOGANY"] },
    { name: "Sounds like a number", clue: "Say them aloud and count", words: ["WON", "TOO", "FOR", "ATE"] },
  ] },
  { groups: [
    { name: "Countries", clue: "Four flags, four continents' worth of travel", words: ["FRANCE", "INDIA", "KENYA", "CHILE"] },
    { name: "Jewellery", clue: "You wear these to dress up", words: ["NECKLACE", "BRACELET", "EARRING", "ANKLET"] },
    { name: "Words after HAND", clue: "Put HAND in front of each one", words: ["SHAKE", "WRITING", "BAG", "MADE"] },
  ] },
  { groups: [
    { name: "Frozen and rich desserts", clue: "Keep a spoon handy", words: ["SORBET", "GELATO", "FUDGE", "MOUSSE"] },
    { name: "Sky and air", clue: "Forecasters talk about these", words: ["THUNDER", "LIGHTNING", "BREEZE", "FROST"] },
    { name: "Words before PRINT", clue: "Add PRINT after each one", words: ["FOOT", "FINGER", "BLUE", "NEWS"] },
  ] },
  { groups: [
    { name: "Musical instruments", clue: "Strings, keys and brass", words: ["GUITAR", "PIANO", "TRUMPET", "CLARINET"] },
    { name: "Vegetables", clue: "They grow above and below the soil", words: ["EGGPLANT", "PUMPKIN", "RADISH", "BEETROOT"] },
    { name: "Palindromes", clue: "Backwards is forwards here", words: ["MADAM", "NOON", "PEEP", "DEIFIED"] },
  ] },
  { groups: [
    { name: "Slow and gentle animals", clue: "None of them is in a hurry", words: ["PANDA", "KOALA", "SLOTH", "TORTOISE"] },
    { name: "Colours", clue: "A designer would swatch these", words: ["MAGENTA", "TURQUOISE", "LAVENDER", "MAROON"] },
    { name: "Words after SNOW", clue: "Put SNOW in front of each one", words: ["FLAKE", "BALL", "MAN", "DROP"] },
  ] },
  { groups: [
    { name: "Skilled jobs", clue: "Training takes years for these", words: ["ARCHITECT", "ELECTRICIAN", "LIBRARIAN", "SURGEON"] },
    { name: "Tropical fruits", clue: "They love hot, humid climates", words: ["PINEAPPLE", "COCONUT", "PAPAYA", "GUAVA"] },
    { name: "Words before LINE", clue: "Add LINE after each one", words: ["DEAD", "HEAD", "BASE", "TIME"] },
  ] },
  { groups: [
    { name: "Organs of the body", clue: "They work quietly inside you", words: ["LUNGS", "HEART", "BRAIN", "LIVER"] },
    { name: "Machines that move", clue: "Engines power all four", words: ["HELICOPTER", "SUBMARINE", "SCOOTER", "TRACTOR"] },
    { name: "Double O inside", clue: "Two O's sit side by side", words: ["BOOK", "MOON", "SPOON", "BALLOON"] },
  ] },
  { groups: [
    { name: "Gemstones", clue: "They sparkle once they are cut", words: ["DIAMOND", "TOPAZ", "QUARTZ", "GARNET"] },
    { name: "Puzzles and wordplay", clue: "Your brain does the work", words: ["SUDOKU", "CROSSWORD", "ANAGRAM", "RIDDLE"] },
    { name: "Words after RAIN", clue: "Put RAIN in front of each one", words: ["BOW", "COAT", "DROP", "FOREST"] },
  ] },
  { groups: [
    { name: "Warming spices", clue: "Bakers reach for these in winter", words: ["CARDAMOM", "CLOVE", "NUTMEG", "SAFFRON"] },
    { name: "Big landforms", clue: "You can see these from very far away", words: ["MOUNTAIN", "PLATEAU", "GLACIER", "VOLCANO"] },
    { name: "Words before BIRD", clue: "Add BIRD after each one", words: ["LADY", "HUMMING", "BLACK", "BLUE"] },
  ] },
  { groups: [
    { name: "Flying insects", clue: "Wings carry them through gardens", words: ["BUTTERFLY", "DRAGONFLY", "GRASSHOPPER", "LADYBUG"] },
    { name: "Storage furniture", clue: "They hold clothes, books and clutter", words: ["WARDROBE", "DRESSER", "BOOKCASE", "CUPBOARD"] },
    { name: "Silent W", clue: "The W is written but never said", words: ["WRITE", "WRONG", "WRECK", "WRAP"] },
  ] },
  { groups: [
    { name: "Cafe drinks", clue: "Order these at a counter", words: ["SMOOTHIE", "MILKSHAKE", "ESPRESSO", "COCOA"] },
    { name: "Shapes with style", clue: "Geometry, but prettier", words: ["PENTAGON", "HEXAGON", "CRESCENT", "SPIRAL"] },
    { name: "Words after EYE", clue: "Put EYE in front of each one", words: ["BROW", "LASH", "SIGHT", "LINER"] },
  ] },
  { groups: [
    { name: "Big cats", clue: "Spots, stripes and silent paws", words: ["LION", "LEOPARD", "CHEETAH", "JAGUAR"] },
    { name: "Kitchen herbs", clue: "A pinch is usually enough", words: ["ROSEMARY", "OREGANO", "CILANTRO", "DILL"] },
    { name: "Words after MOON", clue: "Put MOON in front of each one", words: ["LIGHT", "SHINE", "STONE", "WALK"] },
  ] },
  { groups: [
    { name: "Countries", clue: "Capitals include Oslo and Hanoi", words: ["NORWAY", "MEXICO", "VIETNAM", "MOROCCO"] },
    { name: "Workshop tools", clue: "Wood and metal meet these", words: ["SAW", "CHISEL", "MALLET", "PLANE"] },
    { name: "Contains the letter X", clue: "One letter gives it away", words: ["BOX", "FOX", "MIX", "SIX"] },
  ] },
  { groups: [
    { name: "Flowers", clue: "Petals in very different shapes", words: ["HIBISCUS", "LOTUS", "IRIS", "POPPY"] },
    { name: "Olympic-style sports", clue: "Training starts years ahead", words: ["SWIMMING", "CYCLING", "ARCHERY", "FENCING"] },
    { name: "Words after STAR", clue: "Put STAR in front of each one", words: ["FISH", "LIGHT", "DUST", "SHIP"] },
  ] },
  { groups: [
    { name: "Salad vegetables", clue: "They often go into a salad raw", words: ["CUCUMBER", "LETTUCE", "RADISH", "CELERY"] },
    { name: "Alloys and metals", clue: "Heat shapes these", words: ["BRONZE", "BRASS", "NICKEL", "TITANIUM"] },
    { name: "Words before WALK", clue: "Add WALK after each one", words: ["SIDE", "CROSS", "BOARD", "MOON"] },
  ] },
  { groups: [
    { name: "Sea creatures", clue: "Salt water is home", words: ["DOLPHIN", "SEAHORSE", "JELLYFISH", "STARFISH"] },
    { name: "Clothes", clue: "A wardrobe holds all four", words: ["TROUSERS", "BLOUSE", "CARDIGAN", "PAJAMAS"] },
    { name: "Words after BUTTER", clue: "Put BUTTER in front of each one", words: ["FLY", "MILK", "CUP", "SCOTCH"] },
  ] },
  { groups: [
    { name: "Rivers", clue: "Cities grew up along their banks", words: ["THAMES", "MEKONG", "VOLGA", "ZAMBEZI"] },
    { name: "Things students carry", clue: "Check a backpack", words: ["BACKPACK", "CRAYON", "MARKER", "COMPASS"] },
    { name: "Words before GROUND", clue: "Add GROUND after each one", words: ["BACK", "PLAY", "UNDER", "CAMP"] },
  ] },
  { groups: [
    { name: "Inner states", clue: "Hard to photograph, easy to feel", words: ["JEALOUSY", "GRATITUDE", "CURIOSITY", "CALM"] },
    { name: "Buildings with character", clue: "Architecture tells a story here", words: ["PYRAMID", "CASTLE", "COTTAGE", "SKYSCRAPER"] },
    { name: "Palindromes", clue: "Mirror words, all four", words: ["REFER", "ROTOR", "SEES", "TENET"] },
  ] },
  { groups: [
    { name: "Berries", clue: "Small, soft and stain your fingers", words: ["STRAWBERRY", "BLUEBERRY", "RASPBERRY", "BLACKBERRY"] },
    { name: "Ways to get around", clue: "Streets and harbours see these daily", words: ["TRAM", "FERRY", "GONDOLA", "AMBULANCE"] },
    { name: "Words after PAPER", clue: "Put PAPER in front of each one", words: ["CLIP", "WORK", "PLANE", "BAG"] },
  ] },
  { groups: [
    { name: "Unusual birds", clue: "Bright beaks and odd habits", words: ["FLAMINGO", "TOUCAN", "PUFFIN", "KIWI"] },
    { name: "Fabrics", clue: "Tailors choose between these", words: ["DENIM", "VELVET", "SATIN", "CHIFFON"] },
    { name: "Words before PHONE", clue: "Add PHONE after each one", words: ["HEAD", "MICRO", "SMART", "TELE"] },
  ] },
  { groups: [
    { name: "Spices and flavourings", clue: "They sit in small jars", words: ["PAPRIKA", "FENNEL", "MUSTARD", "VANILLA"] },
    { name: "Corners of a house", clue: "Not the main rooms", words: ["ATTIC", "BASEMENT", "BALCONY", "PORCH"] },
    { name: "Double S inside", clue: "Two S's together", words: ["GLASS", "DRESS", "GRASS", "CROSS"] },
  ] },
  { groups: [
    { name: "Very large animals", clue: "The ground notices them", words: ["ELEPHANT", "RHINOCEROS", "BUFFALO", "ANTELOPE"] },
    { name: "Chess pieces", clue: "They move by strict rules", words: ["KING", "QUEEN", "ROOK", "BISHOP"] },
    { name: "Words after SUN", clue: "Put SUN in front of each one", words: ["BURN", "SCREEN", "GLASSES", "DIAL"] },
  ] },
  { groups: [
    { name: "Remarkable trees", clue: "Some live for thousands of years", words: ["BANYAN", "BAOBAB", "SEQUOIA", "MAGNOLIA"] },
    { name: "Drinks from around the world", clue: "Recipes travelled far", words: ["CHAI", "MATCHA", "KEFIR", "SODA"] },
    { name: "Silent B", clue: "The B at the end stays quiet", words: ["CLIMB", "COMB", "LAMB", "THUMB"] },
  ] },
  { groups: [
    { name: "Countries", clue: "From the Andes to West Africa", words: ["ARGENTINA", "THAILAND", "POLAND", "GHANA"] },
    { name: "Jewellery and ornaments", clue: "Small things, big shine", words: ["TIARA", "BROOCH", "PENDANT", "CUFFLINK"] },
    { name: "Words after WATER", clue: "Put WATER in front of each one", words: ["FALL", "MELON", "COLOUR", "PROOF"] },
  ] },
  { groups: [
    { name: "Vegetables", clue: "Markets pile these high", words: ["OKRA", "LEEK", "TURNIP", "PARSNIP"] },
    { name: "Orchestra instruments", clue: "You will hear them in a concert hall", words: ["CELLO", "BANJO", "OBOE", "TUBA"] },
    { name: "Words after BED", clue: "Put BED in front of each one", words: ["ROOM", "TIME", "SHEET", "SPREAD"] },
  ] },
  { groups: [
    { name: "Space and sky", clue: "Astronomers watch these", words: ["ASTEROID", "ECLIPSE", "ORBIT", "TELESCOPE"] },
    { name: "Bakery treats", clue: "Glass counters show these off", words: ["MACARON", "ECLAIR", "TRUFFLE", "CHEESECAKE"] },
    { name: "Ends in KEY", clue: "The last three letters match", words: ["MONKEY", "DONKEY", "TURKEY", "HOCKEY"] },
  ] },
  { groups: [
    { name: "Animals near water", clue: "They swim better than most of us", words: ["SEAL", "WALRUS", "OTTER", "BEAVER"] },
    { name: "Solid shapes", clue: "You could hold these in your hand", words: ["SPHERE", "CUBE", "CONE", "CYLINDER"] },
    { name: "Words after BLUE", clue: "Put BLUE in front of each one", words: ["BERRY", "PRINT", "TOOTH", "JEANS"] },
  ] },
  { groups: [
    { name: "Spring flowers", clue: "They announce warmer days", words: ["DAFFODIL", "CARNATION", "AZALEA", "CAMELLIA"] },
    { name: "Athletics events", clue: "Stadiums host these", words: ["MARATHON", "HURDLES", "JAVELIN", "DISCUS"] },
    { name: "Words before MARK", clue: "Add MARK after each one", words: ["LAND", "TRADE", "QUESTION", "BENCH"] },
  ] },
  { groups: [
    { name: "Herbs", clue: "Leaves with strong personalities", words: ["SAGE", "CHIVES", "TARRAGON", "LEMONGRASS"] },
    { name: "Cars and campers", clue: "Roads are their natural habitat", words: ["CARAVAN", "MINIVAN", "LIMOUSINE", "CONVERTIBLE"] },
    { name: "Reverses into a new word", clue: "Turn each one around", words: ["PART", "STOP", "DRAW", "LIVE"] },
  ] },
  { groups: [
    { name: "Animals with long necks or legs", clue: "Built for distance", words: ["CAMEL", "LLAMA", "ALPACA", "MOOSE"] },
    { name: "University subjects", clue: "Degrees are built on these", words: ["CHEMISTRY", "PHYSICS", "LITERATURE", "ECONOMICS"] },
    { name: "Words after FOOT", clue: "Put FOOT in front of each one", words: ["BALL", "PRINT", "STEP", "NOTE"] },
  ] },
  { groups: [
    { name: "Countries", clue: "Islands, mountains and coasts", words: ["ICELAND", "PERU", "NIGERIA", "CROATIA"] },
    { name: "Cutting tools", clue: "Edges do the work", words: ["KNIFE", "SCISSORS", "SAW", "AXE"] },
    { name: "Words before WEAR", clue: "Add WEAR after each one", words: ["UNDER", "FOOT", "EYE", "NIGHT"] },
  ] },
  { groups: [
    { name: "Fruits", clue: "Some are sweet, one is famously sour", words: ["FIG", "DATE", "AVOCADO", "LEMON"] },
    { name: "Weather events", clue: "Forecasters keep an eye on these", words: ["DRIZZLE", "MONSOON", "CYCLONE", "HEATWAVE"] },
    { name: "Ends in TION", clue: "The same ending, four times", words: ["NATION", "STATION", "VACATION", "EDUCATION"] },
  ] },
  { groups: [
    { name: "City birds", clue: "You have probably fed one", words: ["SPARROW", "PIGEON", "CROW", "CUCKOO"] },
    { name: "Places to sit or rest", clue: "Take the weight off", words: ["CRADLE", "HAMMOCK", "BENCH", "STOOL"] },
    { name: "Words after TEA", clue: "Put TEA in front of each one", words: ["POT", "CUP", "SPOON", "BAG"] },
  ] },
  { groups: [
    { name: "Gemstones", clue: "Polished stone, ready for a ring", words: ["AMETHYST", "JASPER", "ONYX", "AGATE"] },
    { name: "Dances", clue: "Rhythm looks different everywhere", words: ["FLAMENCO", "HULA", "POLKA", "SAMBA"] },
    { name: "Words before BOARD", clue: "Add BOARD after each one", words: ["KEY", "BLACK", "SURF", "SKATE"] },
  ] },
  { groups: [
    { name: "Vegetables", clue: "Strong flavours live here", words: ["GARLIC", "SHALLOT", "CASSAVA", "YAM"] },
    { name: "Coastal landforms", clue: "Where land meets water", words: ["CLIFF", "DUNE", "REEF", "LAGOON"] },
    { name: "Silent L", clue: "There is an L you do not pronounce", words: ["CALM", "PALM", "WALK", "TALK"] },
  ] },
  { groups: [
    { name: "Insects you keep away from", clue: "Picnics fear them", words: ["WASP", "HORNET", "TERMITE", "APHID"] },
    { name: "Rooms with a purpose", clue: "Each one has a job", words: ["STUDIO", "OFFICE", "PANTRY", "NURSERY"] },
    { name: "Words after CHOCOLATE", clue: "Put CHOCOLATE in front of each one", words: ["CAKE", "CHIP", "BAR", "SAUCE"] },
  ] },
  { groups: [
    { name: "Woodland animals", clue: "Trees and burrows are home", words: ["SQUIRREL", "RABBIT", "HEDGEHOG", "RACCOON"] },
    { name: "Muted colours", clue: "Quiet shades, all four", words: ["INDIGO", "SLATE", "BEIGE", "KHAKI"] },
    { name: "Double E inside", clue: "Two E's sit together", words: ["CHEESE", "BREEZE", "FREEZE", "SQUEEZE"] },
  ] },
  { groups: [
    { name: "Countries", clue: "Nordic lakes to West African coasts", words: ["FINLAND", "URUGUAY", "MALAYSIA", "SENEGAL"] },
    { name: "Gym equipment", clue: "Heavy, mostly", words: ["DUMBBELL", "TREADMILL", "KETTLEBELL", "BARBELL"] },
    { name: "Words before CLOCK", clue: "Add CLOCK after each one", words: ["ALARM", "CUCKOO", "WALL", "ATOMIC"] },
  ] },
  { groups: [
    { name: "Stone fruits", clue: "A hard pit hides inside", words: ["APRICOT", "CHERRY", "NECTARINE", "PLUM"] },
    { name: "Metals", clue: "One of them is liquid at room temperature", words: ["ALUMINIUM", "PLATINUM", "MERCURY", "LEAD"] },
    { name: "Short palindromes", clue: "Three letters, perfectly mirrored", words: ["MOM", "DAD", "POP", "EYE"] },
  ] },
  { groups: [
    { name: "Shellfish and squid", clue: "The sea provides dinner", words: ["CRAB", "LOBSTER", "SHRIMP", "SQUID"] },
    { name: "Places of worship", clue: "Quiet buildings, many traditions", words: ["TEMPLE", "MOSQUE", "CHURCH", "SYNAGOGUE"] },
    { name: "Words after DOOR", clue: "Put DOOR in front of each one", words: ["BELL", "STEP", "WAY", "KNOB"] },
  ] },
  { groups: [
    { name: "Spices", clue: "Seeds with serious flavour", words: ["ANISE", "CORIANDER", "FENUGREEK", "ALLSPICE"] },
    { name: "Boats", clue: "Wind or oars move these", words: ["YACHT", "SAILBOAT", "ROWBOAT", "CATAMARAN"] },
    { name: "Words before SIDE", clue: "Add SIDE after each one", words: ["SEA", "RIVER", "COUNTRY", "POOL"] },
  ] },
  { groups: [
    { name: "Primates", clue: "Our clever relatives", words: ["GORILLA", "ORANGUTAN", "BABOON", "LEMUR"] },
    { name: "Exotic flowers", clue: "Florists prize these", words: ["PROTEA", "ANEMONE", "FREESIA", "GARDENIA"] },
    { name: "Ends in NESS", clue: "Abstract nouns with the same ending", words: ["KINDNESS", "DARKNESS", "HAPPINESS", "FITNESS"] },
  ] },
];

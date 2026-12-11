import type { BotanicalCategory, Product } from '../utils/commerce';

export const CATEGORY_IMAGES: Record<BotanicalCategory, string> = {
  'Roots & Rhizomes': '/src/assets/images/cat_roots_rhizomes_1796993352981.jpg',
  'Seeds & Spices': '/src/assets/images/cat_seeds_spices_1796993353572.jpg',
  'Leaves & Flowers': '/src/assets/images/cat_flowers_leaves_1796993354165.jpg',
  'Barks & Woods': '/src/assets/images/cat_barks_woods_1796993354555.jpg',
  'Powders, Resins & Minerals': '/src/assets/images/cat_powders_resins_1796993354607.jpg',
};

export const HERO_IMAGE = '/src/assets/images/hero_botanical_apothecary_1796993353732.jpg';

export const BOTANICAL_CATEGORIES: BotanicalCategory[] = [
  'Roots & Rhizomes',
  'Seeds & Spices',
  'Leaves & Flowers',
  'Barks & Woods',
  'Powders, Resins & Minerals',
];

export const CATEGORY_DESCRIPTIONS: Record<BotanicalCategory, string> = {
  'Roots & Rhizomes': 'Sun-cured adaptogenic roots, rhizomes, tubers, and dried underground botanicals.',
  'Seeds & Spices': 'Aromatic whole spices, culinary seeds, kernels, dried fruits, and pods.',
  'Leaves & Flowers': 'Shade-dried whole leaves, blossoms, petals, and herbal infusion botanicals.',
  'Barks & Woods': 'Aged tree barks, aromatic heartwoods, stems, and dried root cuttings.',
  'Powders, Resins & Minerals': 'Stone-milled choornas, botanical extracts, natural gums, resins, and classical minerals.',
};

type RawCatalogEntry = [
  id: number,
  name: string,
  botanicalName: string,
];

const RAW_CATALOG: RawCatalogEntry[] = [
  [1, 'Aaladha Chakke', 'Ficus benghalensis'],
  [2, 'Abhraka Bhasma', 'Abraka Bhasma'],
  [3, 'Adsoge', 'Adathoda vasaka, Justicia adhatoda'],
  [4, 'Afsantheen', 'Artemisia absinthium'],
  [5, 'Afthimoon', 'Cuscuta reflexa'],
  [6, 'Agase Beeja', 'Linum usitatissimum'],
  [7, 'Agilu Shunti', 'Agilu Shunti, Paatha, Cyclea peltata'],
  [8, 'Agnimantha', 'Clerodendrum phlomidis'],
  [9, 'Ajamoda', 'Apium graveolens'],
  [10, 'Ajawain', 'Trachyspermum ammi'],
  [11, 'Akkalkhara', 'Anacyclus pyrethrum'],
  [12, 'All Spice', 'Pimenta dioica'],
  [13, 'Alve Beeja', 'Lepidium sativum'],
  [14, 'Amber Beeja', 'Zanthoxylum armatum'],
  [15, 'Amber Beeja (Szechuan)', 'Szechuan Pepper, Zanthoxylum armatum'],
  [16, 'Amchur', 'Amchur, Dried Mango'],
  [17, 'American Wax', 'American Wax, Pamco Wax'],
  [18, 'Amlakki', 'Emblica officinalis, Phyllanthus emblica'],
  [19, 'Amruthballi', 'Tinospora cordifolia'],
  [20, 'Amruthballi Sathva', 'Tinospora cordifolia Extract'],
  [21, 'Ane Gajjikayi', 'Caesalpinia crista'],
  [22, 'Angelica Roots', 'Angelica glauca, Angelica sinensis'],
  [23, 'Anisoon', 'Pimpinella anisum'],
  [24, 'Ankole Beeja', 'Alangium salviifolium'],
  [25, 'Annatto Seeds', 'Bixa orellana'],
  [26, 'Aragwadha Chakke', 'Cassia fistula Bark'],
  [27, 'Arashna Kombu', 'Curcuma longa'],
  [28, 'Arashna Powder', 'Curcuma longa Powder'],
  [29, 'Arjuna Chakke', 'Terminalia arjuna'],
  [30, 'Arlekayi', 'Terminalia chebula'],
  [31, 'Arlekayi Hoova', 'Terminalia chebula Galls'],
  [32, 'Arlekayi Sippe', 'Terminalia chebula Pericarp'],
  [33, 'Asaron', 'Pavonia odorata'],
  [34, 'Ashoka Chakke', 'Saraca asoca'],
  [35, 'Ashwagandha', 'Withania somnifera'],
  [36, 'Ashwagandha Tar', 'Withania somnifera Root Cut'],
  [37, 'Asthishrinkala', 'Cissus quadrangularis'],
  [38, 'Athibala Leaves', 'Sida rhombifolia, Abutilon indicum'],
  [39, 'Athimadhura', 'Glycyrrhiza glabra'],
  [40, 'Athimadhura 2', 'Jeshtamadhu, Glycyrrhiza glabra'],
  [41, 'Athimadhura Extract', 'Mulethi Extract, Liquorice Extract'],
  [42, 'Athivisha', 'Aconitum heterophyllum'],
  [43, 'Atti Chakke', 'Ficus racemosa'],
  [44, 'Avalasari Gandhaka', 'Sulphur Stones'],
  [45, 'Ayapana Leaves', 'Eupatorium triplinerve'],
  [46, 'Baage Mara Chakke', 'Albizia lebbeck'],
  [47, 'Babool Chakke', 'Acacia nilotica Bark, Acacia arabica'],
  [48, 'Babool Gondh', 'Acacia nilotica Gum, Acacia arabica'],
  [49, 'Badranj Boya', 'Melissa officinalis'],
  [50, 'Baje', 'Acorus calamus'],
  [51, 'Bakayan', 'Ailanthus excelsa'],
  [52, 'Bakula Chakke', 'Mimusops elengi Bark'],
  [53, 'Bala Harada', 'Terminalia chebula (Immature Fruit)'],
  [54, 'Bala Kwatha Choorna', 'Sida cordifolia Powder'],
  [55, 'Balamoola', 'Sida cordifolia'],
  [56, 'Bandh Guggula', 'Shorea robusta'],
  [57, 'Barberry Extract', 'Berberis Extract'],
  [58, 'Bavancha Beeja', 'Psoralea corylifolia'],
  [59, 'Bedana', 'Quince Seeds, Cydonia oblonga'],
  [60, 'Beej Bandh', 'Sida cordifolia Seeds'],
  [61, 'Beeke Badiyan', 'Foeniculum vulgare Roots'],
  [62, 'Beeke Karfas', 'Apium graveolens'],
  [63, 'Beeke Khasni', 'Cichorium intybus'],
  [64, 'Beekh-e-Anjubar', 'Polygonum bistorta'],
  [65, 'Beer Bhooti', 'Traditional Botanical Preparation'],
  [66, 'Beetroot Powder', 'Beta vulgaris Root Powder'],
  [67, 'Belegara', 'Sodium tetraborate decahydrate, Borax Crystals'],
  [68, 'Berg-e-Banafsha', 'Viola odorata Leaves'],
  [69, 'Berg-e-Gowzban', 'Onosma bracteatum Leaves'],
  [70, 'Bevina Beeja', 'Azadirachta indica Seeds'],
  [71, 'Bevina Chakke', 'Azadirachta indica Bark'],
  [72, 'Bevina Ele', 'Azadirachta indica Leaves'],
  [73, 'Bevina Hoova', 'Azadirachta indica Flowers'],
  [74, 'Bhringaraja Ele', 'Eclipta alba'],
  [75, 'Bidruppu', 'Bamboo Salt, Bambusa bambos'],
  [76, 'Big Aralekayi', 'Terminalia chebula'],
  [77, 'Big Kachora', 'Hedychium spicatum'],
  [78, 'Big Pathra Thalakam', 'Yellow Orpiment Flaky, Arsenic Trisulphide'],
  [79, 'Bili Dhoopa', 'Gum Damar, Shorea Resin'],
  [80, 'Bili Gulganji', 'White Abrus precatorius'],
  [81, 'Bili Komme Beru', 'Boerhavia diffusa'],
  [82, 'Bili Menasu', 'White Pepper, Piper nigrum'],
  [83, 'Bili Nasguni Beeja', 'Mucuna pruriens (White)'],
  [84, 'Bili Sasve', 'Brassica alba'],
  [85, 'Bili Thavre Hoova', 'Nelumbo nucifera (White Lotus)'],
  [86, 'Bili Thigde', 'Operculina turpethum'],
  [87, 'Bilpathre Kayi', 'Aegle marmelos, Bilva Fruit'],
  [88, 'Bilvapathre', 'Aegle marmelos Leaves'],
  [89, 'Bisfaij', 'Polypodium vulgare'],
  [90, 'Black Elakki', 'Black Cardamom, Amomum subulatum'],
  [91, 'Black Tea Leaves', 'Camellia sinensis'],
  [92, 'Borax Powder', 'Purified Borax Powder'],
  [93, 'Borki Pippli', 'Borky Hippli, Piper chaba'],
  [94, 'Bramhi', 'Centella asiatica'],
  [95, 'Brinjasif', 'Achillea millefolium'],
  [96, 'Butterfly Pea', 'Aparajitha, Clitoria ternatea'],
  [97, 'Calendula', 'Calendula officinalis'],
  [98, 'Carrot Seeds', 'Daucus carota'],
  [99, 'Chaksoo', 'Cassia absus'],
  [100, 'Chamomile Flowers', 'Matricaria chamomilla'],
  [101, 'Chava Patte', 'Piper chaba Stem'],
  [102, 'Chavya', 'Piper chaba, Balinese Pepper'],
  [103, 'Chilladha Beeja', 'Clearing Nuts, Strychnos potatorum'],
  [104, 'Chirabilva', 'Holoptelea integrifolia'],
  [105, 'Chiraytha', 'Swertia chirata'],
  [106, 'Chitramoola', 'Plumbago zeylanica'],
  [107, 'Curry Leaves', 'Murraya koenigii'],
  [108, 'Dalchini Chakke', 'Cinnamomum zeylanicum'],
  [109, 'Dandelion TBC', 'Taraxacum officinale'],
  [110, 'Danti Moola', 'Baliospermum montanum'],
  [111, 'Darunaj Akhrabi', 'Doronicum hookeri'],
  [112, 'Datturi Beeja', 'Datura metel'],
  [113, 'Devadari', 'Cedrus deodara'],
  [114, 'Dhalimbre Beeja', 'Punica granatum Seeds'],
  [115, 'Dhalimbre Hoova', 'Pomegranate Flowers, Punica granatum'],
  [116, 'Dhalimbre Sippe', 'Pomegranate Peel, Punica granatum'],
  [117, 'Dhamasa', 'Fagonia indica, Fagonia cretica'],
  [118, 'Dhappa Ashwagandha', 'Withania somnifera Thick Root'],
  [119, 'Dhappa Hippli', 'Scindapsus officinalis'],
  [120, 'Dhappa Neggilu Mullu', 'Big Caltrops, Pedalium murex'],
  [121, 'Dhappa Rashme', 'Siamese Ginger, Alpinia galanga'],
  [122, 'Dhappa Thatisakkare', 'Palm Rock Candy Crystals'],
  [123, 'Dhappa Unde Arashana', 'Curcuma longa Whole Bulb'],
  [124, 'Dhasvala Hoova', 'Hibiscus rosa-sinensis'],
  [125, 'Dhathaki Hoova', 'Fire Flame Flowers, Woodfordia fruticosa'],
  [126, 'Dhavana', 'Artemisia indica'],
  [127, 'Dhoopa Mena', 'Kokum Wax, Garcinia indica Butter'],
  [128, 'Dikamalli Gondh', 'Gardenia gummifera Resin'],
  [129, 'Dry Aloe Vera', 'Aloe barbadensis Dried'],
  [130, 'Ekanayakana Beru', 'Salacia reticulata'],
  [131, 'Ekkadha Gida', 'Arka Plant, Calotropis gigantea'],
  [132, 'Elakki', 'Cardamom, Elettaria cardamomum'],
  [133, 'Eleuthrococcus Extract', 'Eleutherococcus senticosus Extract'],
  [134, 'Epsom Salt', 'Magnesium Sulphate'],
  [135, 'Eshwari Beru', 'Indian Birthwort, Aristolochia indica'],
  [136, 'Finduk', 'Corylus avellana, Roasted Nut'],
  [137, 'Fish Stone', 'Sang-e-Sirmayi, Sangesarmahi'],
  [138, 'Gadde Karpoora', 'Camphor Lumps'],
  [139, 'Gadde Thalaka', 'Yellow Orpiment Stone, As2S3'],
  [140, 'Gajar Lavana', 'Romaka Lavana, Mineral Salt'],
  [141, 'Gajjikayi', 'Fever Nut, Caesalpinia bonduc'],
  [142, 'Gambhari', 'Gmelina arborea'],
  [143, 'Gantu Bharangi', 'Clerodendrum serratum'],
  [144, 'Garike Hullu', 'Cynodon dactylon'],
  [145, 'Garudashikhi', 'Selaginella pulvinata'],
  [146, 'Gasgase', 'Poppy Seeds, Papaver somniferum'],
  [147, 'Ghaati Modi Kaddi', 'Pippli Moola, Piper longum Root'],
  [148, 'Ginger', 'Zingiber officinale'],
  [149, 'Ginseng Extract', 'Panax ginseng Extract'],
  [150, 'Gowri Pashana', 'Yellow Arsenic Pentasulfide'],
  [151, 'Granthi Pachak Choorna', 'Traditional Compound Choorna'],
  [152, 'Granthige Thagara', 'Valeriana wallichii'],
  [153, 'Green Gram', 'Hesaru Kaalu, Vigna radiata'],
  [154, 'Green Tea Leaves', 'Camellia sinensis'],
  [155, 'Grey Kavade', 'Cypraea moneta Cowrie Shells'],
  [156, 'Gul-e-Banafsha', 'Viola odorata Flowers'],
  [157, 'Gul-e-Ghafiz', 'Gentiana kurroo, Gentiana olivieri'],
  [158, 'Gul-e-Gowzban', 'Onosma bracteatum Flowers'],
  [159, 'Gulganji Leaves', 'Abrus precatorius Leaves'],
  [160, 'Habbul Aas', 'True Myrtle, Myrtus communis'],
  [161, 'Hagalakayi', 'Bitter Gourd, Momordica charantia'],
  [162, 'Hajrul Yahood', 'Ber Patthar, Lapis judaicus'],
  [163, 'Hapusha', 'Common Juniper, Juniperus communis'],
  [164, 'Haralu Beru', 'Castor Roots, Ricinus communis'],
  [165, 'Harlu Beeja', 'Castor Seed, Ricinus communis'],
  [166, 'Harmal Beeja', 'Peganum harmala'],
  [167, 'Hatthi Beeja', 'Cotton Seeds, Gossypium hirsutum'],
  [168, 'Hippe Hoova', 'Madhuca longifolia Flowers'],
  [169, 'Hippli', 'Long Pepper, Piper longum'],
  [170, 'Hirabol', 'Myrrh, Commiphora myrrha'],
  [171, 'Honge Beeja', 'Karanja Seeds, Pongamia pinnata'],
  [172, 'Honne Mara Chakke', 'Vijaysar Chaal, Pterocarpus marsupium'],
  [173, 'Hurali Kalu', 'Horse Gram, Macrotyloma uniflorum'],
  [174, 'Indigo Leaves', 'Indigofera tinctoria'],
  [175, 'Indrajeevi Chakke', 'Holarrhena antidysenterica Bark'],
  [176, 'Indravaruni', 'Colocynth, Citrullus colocynthis'],
  [177, 'Ingalada Hannu', 'Balanites roxburghii'],
  [178, 'Irani Akkalkhara', 'Pyrethrum Roots, Anacyclus pyrethrum'],
  [179, 'Iron Powder', 'Loha Chura, Loha Choorna'],
  [180, 'Isabgol Beeja', 'Plantago ovata Seeds'],
  [181, 'Isabgol Boosa', 'Psyllium Husk, Plantago ovata'],
  [182, 'Jaali Beeja', 'Vachellia eburnea'],
  [183, 'Jade Bhoothali', 'Garcinia pedunculata'],
  [184, 'Jadwar', 'Delphinium denudatum'],
  [185, 'Jaikai', 'Nutmeg, Myristica fragrans'],
  [186, 'Jala Bramhi', 'Water Hyssop, Bacopa monnieri'],
  [187, 'Japala Beeja', 'Croton tiglium'],
  [188, 'Japathre', 'Mace, Myristica fragrans'],
  [189, 'Jasmine Flower', 'Jasminum officinale'],
  [190, 'Jatamamsi 1', 'Nardostachys jatamansi (Grade 1)'],
  [191, 'Jatamamsi 2', 'Nardostachys jatamansi (Grade 2)'],
  [192, 'Jeerige', 'Cumin Seeds, Cuminum cyminum'],
  [193, 'Jeevak', 'Crepidium acuminatum'],
  [194, 'Jeevanthi', 'Leptadenia reticulata'],
  [195, 'Jenu Mena 1', 'Natural Beeswax (Grade 1)'],
  [196, 'Jenu Mena 2', 'Natural Beeswax (Grade 2)'],
  [197, 'Jow', 'Hordeum vulgare, Whole Barley'],
  [198, 'Jungli Badam', 'Sterculia foetida'],
  [199, 'Jyothishmathi Beeja', 'Celastrus paniculatus'],
  [200, 'Kaakmaari Beeja', 'Anamirta cocculus'],
  [201, 'Kabazi', 'Malva rotundifolia'],
  [202, 'Kachora', 'White Turmeric, Hedychium spicatum'],
  [203, 'Kahi Indrajeevi', 'Holarrhena antidysenterica Seeds'],
  [204, 'Kahi Jeerige', 'Centratherum anthelminticum'],
  [205, 'Kahi Padiwala', 'Wild Snake Gourd, Trichosanthes dioica'],
  [206, 'Kahoo', 'Lactuca sativa Seeds'],
  [207, 'Kaiphal Chakke', 'Myrica nagi Bark'],
  [208, 'Kakanashika', 'Martynia annua'],
  [209, 'Kakkekayi', 'Cassia fistula Fruit'],
  [210, 'Kakoli', 'Roscoea purpurea'],
  [211, 'Kala Daana', 'Ipomoea hederacea Seeds'],
  [212, 'Kallu Hoova', 'Parmelia perlata, Stone Flower'],
  [213, 'Kalnaaru Powder', 'Classical Mineral Powder'],
  [214, 'Kalonji', 'Nigella sativa'],
  [215, 'Kamarkhas', 'Butea monosperma Gum'],
  [216, 'Kanchanar Bark', 'Bauhinia variegata'],
  [217, 'Kapardhika Bhasma', 'Purified Cowrie Shell Bhasma'],
  [218, 'Kari Arashna', 'Black Turmeric, Curcuma caesia'],
  [219, 'Kari Bhoothali', 'Aquilaria agallocha, Agarwood'],
  [220, 'Kari Geru', 'Marking Nuts, Semecarpus anacardium'],
  [221, 'Kari Gulganji', 'Abrus precatorius Seeds'],
  [222, 'Kari Menasu', 'Black Pepper, Piper nigrum'],
  [223, 'Kari Nasguni Beeja', 'Mucuna pruriens (Black)'],
  [224, 'Kari Pashana', 'Black Mineral Compound'],
  [225, 'Kari Sasve', 'Black Mustard, Brassica nigra'],
  [226, 'Kari Uddina Kalu', 'Black Gram, Vigna mungo'],
  [227, 'Kari Uppu Kallu', 'Black Salt Crystals'],
  [228, 'Kari Uppu Powder', 'Black Salt Powder'],
  [229, 'Karkata Shrungi', 'Pistacia integerrima'],
  [230, 'Karpoora Shilajith', 'Gypsum, Calcium Sulphate, Selenite'],
  [231, 'Kaseesa', 'Ferrous Sulphate, Green Vitriol'],
  [232, 'Kashmiri Lasoon', 'Snow Mountain Garlic, Allium schoenoprasum'],
  [233, 'Kasthuri Arashna Chips', 'Curcuma aromatica Chips'],
  [234, 'Kasthuri Arashna Finger Cut', 'Curcuma aromatica Finger Cut'],
  [235, 'Katukarohini', 'Picrorhiza kurroa'],
  [236, 'Keekhar Phalli', 'Acacia nilotica Pods'],
  [237, 'Keelanalli', 'Phyllanthus niruri'],
  [238, 'Kempu Gulganji', 'Raktha Gunja, Abrus precatorius'],
  [239, 'Khaavi Kallu', 'Gairika, Red Ochre Stone'],
  [240, 'Khaavi Powder', 'Gairika Powder, Red Ochre'],
  [241, 'Khadira Chakke', 'Senegalia catechu'],
  [242, 'Khasini Beeja', 'Chicory Seeds, Cichorium intybus'],
  [243, 'Khathira Gondh', 'Tragacanth Gum, Sterculia urens'],
  [244, 'Khitmi', 'Malva sylvestris'],
  [245, 'Khoobkala (Red)', 'Sisymbrium officinale'],
  [246, 'Khurasani Oma', 'Hyoscyamus niger'],
  [247, 'Kodampuli Dry', 'Malabar Tamarind, Garcinia cambogia'],
  [248, 'Kokum Dry', 'Garcinia indica'],
  [249, 'Kokum Salted', 'Garcinia indica (Salted)'],
  [250, 'Kombu Argu', 'Laksha, Laccifer lacca'],
  [251, 'Kongai Beeja', 'Traditional Seed'],
  [252, 'Koshta', 'Costus Root, Saussurea lappa'],
  [253, 'Ksheera Kakoli', 'Lilium polyphyllum'],
  [254, 'Kukkutandatwak Bhasma', 'Eggshell Calcium Bhasma'],
  [255, 'Kurfa', 'Purslane Seeds, Portulaca oleracea'],
  [256, 'Kuttekayi', 'Soapnuts, Sapindus mukorossi'],
  [257, 'Lajwanthi', 'Touch Me Not Seeds, Mimosa pudica'],
  [258, 'Lakshmana Phala Ele', 'Soursop Leaves, Annona muricata'],
  [259, 'Lal Bahaman', 'Salvia haematodes'],
  [260, 'Langali', 'Flame Lily, Gloriosa superba'],
  [261, 'Lavancha 1', 'Vetiveria zizanioides (Grade 1)'],
  [262, 'Lavancha 2', 'Vetiveria zizanioides (Grade 2)'],
  [263, 'Lemon Peel', 'Citrus limon Dried Peel'],
  [264, 'Lodhra Chakke', 'Symplocos racemosa'],
  [265, 'Macedonian Juniper Berries', 'Juniperus communis'],
  [266, 'Machikayi', 'Oak Galls, Quercus infectoria'],
  [267, 'Mahabeera Beeja', 'Salvia plebeia Seeds'],
  [268, 'Mahagony Seeds', 'Swietenia macrophylla'],
  [269, 'Mahamedha', 'Polygonatum verticillatum'],
  [270, 'Maida Lakdi', 'Litsea glutinosa'],
  [271, 'Makali Beru', 'Decalepis hamiltonii'],
  [272, 'Makoy', 'Solanum nigrum'],
  [273, 'Mamira', 'Coptis teeta'],
  [274, 'Mandoor Bhasma', 'Classical Iron Oxide Bhasma'],
  [275, 'Mangarekayi', 'Randia dumetorum'],
  [276, 'Mango Seeds', 'Mangifera indica Kernel'],
  [277, 'Manjishta', 'Rubia cordifolia'],
  [278, 'Maradarshna Chips', 'Berberis aristata Chips'],
  [279, 'Maradharshna', 'Berberis aristata Whole'],
  [280, 'Mashaparni', 'Phaseolus trilobus'],
  [281, 'Medha', 'Polygonatum cirrhifolium'],
  [282, 'Medium Modi Kaddi', 'Piper longum Roots'],
  [283, 'Mehendi Beeja', 'Lawsonia inermis Seeds'],
  [284, 'Mehendi Ele', 'Lawsonia inermis Leaves'],
  [285, 'Menthol', 'Natural Mint Crystals'],
  [286, 'Menthya', 'Fenugreek, Trigonella foenum-graecum'],
  [287, 'Mocharasa', 'Gum of Silk Cotton Tree, Bombax malabaricum'],
  [288, 'Moolangi Beeja', 'Radish Seeds, Raphanus sativus'],
  [289, 'Mugdhaparni', 'Pueraria montana'],
  [290, 'Muktha Shukthi Bhasma', 'Pearl Oyster Shell Bhasma'],
  [291, 'Mulethi Sat', 'Rubb-us-Soos, Liquorice Extract'],
  [292, 'Mullein Leaves', 'Verbascum thapsus'],
  [293, 'Multani Mitti Powder', 'Fuller’s Earth Fine Powder'],
  [294, 'Multani Mitti Stone', 'Fuller’s Earth Natural Clay'],
  [295, 'Mundi Hoova', 'Sphaeranthus indicus'],
  [296, 'Murdharshrungee', 'Litharge Mineral'],
  [297, 'Murva', 'Marsdenia tenacissima'],
  [298, 'Musambra', 'Aloe Vera Dried Resin Extract'],
  [299, 'Musambra Coins', 'Aloe Vera Extract Coins'],
  [300, 'Mushti Beeja', 'Strychnos nux-vomica Seeds'],
  [301, 'Muthukudha Hoova', 'Flame of the Forest, Butea monosperma'],
  [302, 'Muthukudha Beeja', 'Palash Seeds, Butea monosperma'],
  [303, 'Mylthuthi', 'Blue Vitriol, Copper Sulphate'],
  [304, 'Mysakshi Guggulu', 'Commiphora mukul'],
  [305, 'Naga Bhasma', 'Classical Naga Bhasma'],
  [306, 'Naga Bhoothali Chakke', 'Strychnos nux-vomica Bark'],
  [307, 'Nagakesari', 'Cinnamomum wightii'],
  [308, 'Nanjina Koradu', 'Strychnos nux-vomica Twigs'],
  [309, 'Navane', 'Foxtail Millet, Setaria italica'],
  [310, 'Navara Rice', 'Shashtika Shali, Oryza sativa'],
  [311, 'Neeli Beeja', 'Cassia tora'],
  [312, 'Neeli Thavre Hoova', 'Blue Lotus, Nymphaea nouchali'],
  [313, 'Nelabevu', 'Kalmegh, Andrographis paniculata'],
  [314, 'Nelathati Gadde', 'Kali Musli, Curculigo orchioides'],
  [315, 'Nerale Beeja', 'Jamun Seeds, Syzygium cumini'],
  [316, 'Nettle Leaves', 'Urtica dioica'],
  [317, 'Nilgiri Ele', 'Eucalyptus globulus Leaves'],
  [318, 'Nilgiri Oil Loose', 'Eucalyptus Essential Oil'],
  [319, 'Niranjan Phal', 'Malva Nut, Sterculia lychnophora'],
  [320, 'Nirgundi Beeja', 'Vitex negundo Seeds'],
  [321, 'Nirgundi Leaves', 'Vitex negundo Leaves'],
  [322, 'Nugge Kayi Beeja', 'Drumstick Seeds, Moringa oleifera'],
  [323, 'Nugge Kayi Ele', 'Moringa Leaves, Moringa oleifera'],
  [324, 'Nulkekayi', 'Indian Screw Tree, Helicteres isora'],
  [325, 'Olive Oil', 'Olea europaea Cold-Pressed Oil'],
  [326, 'Onion Seeds', 'Allium cepa Seeds'],
  [327, 'Orange Marigold Flowers', 'Tagetes minuta'],
  [328, 'Orange Peel', 'Citrus sinensis Dried Peel'],
  [329, 'Oregano', 'Origanum vulgare'],
  [330, 'Orris Roots Powder', 'Iris germanica Root Powder'],
  [331, 'Paadharasa', 'Classical Purified Mineral'],
  [332, 'Pachele', 'Patchouli, Pogostemon cablin'],
  [333, 'Pachkarpoora', 'Edible Camphor, Isoborneol Flakes'],
  [334, 'Padmaka Wood', 'Prunus cerasoides'],
  [335, 'Pagade Hoova', 'Mimusops elengi Flowers'],
  [336, 'Palasha Kshara', 'Butea monosperma Alkaline Ash'],
  [337, 'Palav Ele', 'Bay Leaf, Cinnamomum tamala'],
  [338, 'Palthutta', 'Purified Copper Mineral'],
  [339, 'Paneer Phool', 'Indian Rennet, Withania coagulans'],
  [340, 'Panja Musli', 'Salam Panja, Dactylorhiza hatagirea'],
  [341, 'Parangi Chakke', 'China Root, Smilax china'],
  [342, 'Parangi Sambrani', 'Shallaki, Boswellia serrata'],
  [343, 'Parijatha Ele', 'Nyctanthes arbor-tristis'],
  [344, 'Paripashtaka', 'Mollugo cerviana'],
  [345, 'Parisha', 'Thespesia populnea'],
  [346, 'Parsley', 'Petroselinum crispum'],
  [347, 'Pashan Bhed', 'Bergenia ligulata'],
  [348, 'Patala', 'Stereospermum suaveolens'],
  [349, 'Pathimugam', 'Sappan Wood, Caesalpinia sappan'],
  [350, 'Plaksha', 'Ficus lacor'],
  [351, 'Prasarani', 'Paederia foetida'],
  [352, 'Prishnaparni', 'Uraria picta'],
  [353, 'Priyangu', 'Callicarpa macrophylla'],
  [354, 'Pudina Leaves', 'Mentha spicata Leaves'],
  [355, 'Pushkaramoola', 'Inula racemosa'],
  [356, 'Puthrajeevi', 'Putranjiva roxburghii'],
  [357, 'Ramagulla', 'Solanum indicum'],
  [358, 'Ramgulla Mullu', 'Kantakari, Solanum xanthocarpum'],
  [359, 'Raswath', 'Berberis aristata Extract'],
  [360, 'Rathan Purush', 'Hybanthus enneaspermus'],
  [361, 'Raupya Bhasma', 'Classical Silver Bhasma'],
  [362, 'Red Alum', 'Lal Phitkari Mineral'],
  [363, 'Red Black Gulganji', 'Abrus precatorius'],
  [364, 'Red Nagakesari', 'Mesua ferrea'],
  [365, 'Revandchinni Chakke', 'Rhubarb, Rheum rhabarbarum'],
  [366, 'Revandchinni Gondh', 'Rheum Resin, Asare Revan'],
  [367, 'Riddhi', 'Habenaria intermedia'],
  [368, 'Rishabhak', 'Malaxis muscifera'],
  [369, 'Rohitaka Bark', 'Aphanamixis polystachya'],
  [370, 'Rose Petals', 'Rosa indica'],
  [371, 'Rosehip', 'Rosa canina Fruit'],
  [372, 'Roselle', 'Hibiscus sabdariffa'],
  [373, 'Rosemary Leaves', 'Rosmarinus officinalis'],
  [374, 'Rosin', 'Pine Tree Gum, Gandha Biroza'],
  [375, 'Round Hippli', 'Gol Pippli, Piper chaba'],
  [376, 'Rudrakshi', 'Guazuma tomentosa'],
  [377, 'Sabja', 'Sweet Basil Seeds, Ocimum basilicum'],
  [378, 'Sabsige Beeja', 'Dill Seeds, Anethum sowa'],
  [379, 'Safed Bahaman', 'Centaurea behen'],
  [380, 'Safed Musli', 'Chlorophytum borivilianum'],
  [381, 'Safed Musli 2', 'Chlorophytum borivilianum (Grade 2)'],
  [382, 'Safflower', 'Carthamus tinctorius'],
  [383, 'Safisthan', 'Cordia dichotoma'],
  [384, 'Sage Leaves', 'Salvia officinalis'],
  [385, 'Vajradanti', 'Barleria prionitis'],
  [386, 'Sajjakshara', 'Natural Sodium Carbonate'],
  [387, 'Sala Misri', 'Polygonatum verticillatum'],
  [388, 'Salab Gadda', 'Orchis latifolia Tuber'],
  [389, 'Samudra Nore', 'Samudra Phena, Cuttlefish Bone'],
  [390, 'Samundar Phal', 'Barringtonia acutangula'],
  [391, 'Sanna Neggilu Mullu', 'Gokshura, Tribulus terrestris'],
  [392, 'Sanna Rashme', 'Alpinia calcarata'],
  [393, 'Sappe Soppu Ele', 'Gymnema sylvestre'],
  [394, 'Sapthaparna', 'Alstonia scholaris'],
  [395, 'Sarpagandha', 'Rauwolfia serpentina'],
  [396, 'Seegekayi', 'Shikakai, Acacia concinna'],
  [397, 'Seesha Goli', 'Classical Mineral Spheres'],
  [398, 'Seesha Kaddi', 'Classical Mineral Sticks'],
  [399, 'Sendralavana Kallu', 'Himalayan Pink Rock Salt Crystals'],
  [400, 'Sendralavana Pudi', 'Himalayan Pink Rock Salt Powder'],
  [401, 'Shalaparni', 'Desmodium gangeticum'],
  [402, 'Shanka Bhasma', 'Conch Shell Bhasma'],
  [403, 'Shankapushpi', 'Convolvulus prostratus'],
  [404, 'Shankh Jeera Stone', 'Soapstone Mineral'],
  [405, 'Shanku Pashana', 'Classical Mineral'],
  [406, 'Shaqaqul Musli', 'Wild Parsnip, Pastinaca sativa'],
  [407, 'Sharapunkha', 'Tephrosia purpurea'],
  [408, 'Shathavari Beru', 'Asparagus racemosus'],
  [409, 'Shathra', 'Fumaria indica'],
  [410, 'Shilajith 10g', 'Purified Asphaltum Resin'],
  [411, 'Shilajith Bhasma', 'Asphaltum Bhasma'],
  [412, 'Shilajith Powder', 'Asphaltum Powder'],
  [413, 'Shivlinga Beeja', 'Bryonia laciniosa'],
  [414, 'Shlajith Slab', 'Raw Asphaltum Resin Slab'],
  [415, 'Shuddh Guggula', 'Purified Commiphora mukul'],
  [416, 'Shyonaka', 'Oroxylum indicum'],
  [417, 'Sihi Indrajeevi', 'Wrightia tinctoria'],
  [418, 'Silver Oak Wood', 'Hippophae salicifolia'],
  [419, 'Singada', 'Water Chestnut, Trapa natans'],
  [420, 'Sireesha Beeja', 'Albizia lebbeck Seeds'],
  [421, 'Small Modi Kaddi', 'Piper longum Fine Roots'],
  [422, 'Small Pathra Thalakam', 'Flaky Mineral Compound'],
  [423, 'Sogadeberu', 'Sariva, Hemidesmus indicus'],
  [424, 'Somalatha', 'Ephedra gerardiana'],
  [425, 'Sonamukhi Ele', 'Senna Leaves, Cassia angustifolia'],
  [426, 'Spatika', 'Alum Stone, Potassium Aluminium Sulfate'],
  [427, 'Spearmint Leaves', 'Mentha spicata'],
  [428, 'Stevia Leaves', 'Stevia rebaudiana'],
  [429, 'Stevia Sugar', 'Natural Stevia Granules'],
  [430, 'Stevia TBC', 'Stevia Tea Bag Cut'],
  [431, 'Suralipatte', 'Alkanet Root, Alkanna tinctoria'],
  [432, 'Suranjan Shirin', 'Colchicum luteum (Sweet)'],
  [433, 'Suranjan Talq', 'Colchicum luteum (Bitter)'],
  [434, 'Surma', 'Antimony Sulfide Mineral'],
  [435, 'Survali Seeds', 'Celosia argentea'],
  [436, 'Swarnamakshika', 'Copper Pyrite Mineral'],
  [437, 'Tankana Bhasma', 'Purified Borax Bhasma'],
  [438, 'Thalisapathre', 'Himalayan Silver Fir, Abies webbiana'],
  [439, 'Thalmakhana Brown', 'Hygrophila auriculata'],
  [440, 'Thangdi Hoova', 'Cassia auriculata Flowers'],
  [441, 'Tharekayi', 'Bibhitaki, Terminalia bellirica'],
  [442, 'Tharekayi Sippe', 'Terminalia bellirica Peel'],
  [443, 'Thavara', 'Classical Mineral'],
  [444, 'Thavre Beeja', 'Lotus Seeds, Nelumbo nucifera'],
  [445, 'Thavre Kusuma', 'Lotus Stamen, Nelumbo nucifera'],
  [446, 'Thriphala Kwatha Choorna', 'Amalaki, Bibhitaki & Haritaki Coarse Blend'],
  [447, 'Thumbe Gida', 'Leucas lavandulifolia'],
  [448, 'Thunge Gadde', 'Musta, Cyperus rotundus'],
  [449, 'Thymol', 'Ajwain Crystals, Thymol'],
  [450, 'Todri Red', 'Red Todri Seeds'],
  [451, 'Todri Safed', 'White Todri Seeds'],
  [452, 'Trivanga Bhasma', 'Classical Trivanga Bhasma'],
  [453, 'Tukhme Hummaz', 'Rumex vesicarius'],
  [454, 'Tulsi Leaves', 'Holy Basil, Ocimum sanctum'],
  [455, 'Udh-e-Salib', 'Paeonia emodi'],
  [456, 'Ummatti Beeja', 'Datura Seeds'],
  [457, 'Unde Adike', 'Whole Supari, Areca catechu'],
  [458, 'Unnab', 'Jujube Berries, Ziziphus jujuba'],
  [459, 'Usthe Khuddusa', 'French Lavender, Lavandula stoechas'],
  [460, 'Uttangan', 'Blepharis persica'],
  [461, 'Uttarani Beeja', 'Achyranthes aspera'],
  [462, 'Vakumba', 'Careya arborea'],
  [463, 'Vanga Bhasma', 'Classical Vanga Bhasma'],
  [464, 'Varahikhanda', 'Dioscorea bulbifera Tuber'],
  [465, 'Varuna Chakke', 'Crateva nurvala'],
  [466, 'Vatsanabhi', 'Aconitum chasmanthum'],
  [467, 'Vayuvilanga', 'Vidanga, Embelia ribes'],
  [468, 'Vidharikhanda', 'Pueraria tuberosa'],
  [469, 'Vriddhi', 'Habenaria edgeworthii'],
  [470, 'Wet Shallaki', 'Boswellia serrata Resin'],
  [471, 'White Wax', 'Refined Natural Wax'],
  [472, 'Whole Amla', 'Dried Phyllanthus emblica'],
  [473, 'Yavakshara', 'Barley Ash Potassium Carbonate'],
  [474, 'Yellow Marigold Flowers', 'Tagetes minuta'],
  [475, 'Yellow Shathavari', 'Asparagus racemosus'],
  [476, 'Zarawand', 'Aristolochia rotunda'],
  [477, 'Zeher Mohra', 'Serpentine Mineral Silicate'],
  [478, 'Zoofa', 'Hyssopus officinalis'],
];

const FEATURED_IDS = new Set([
  35, // Ashwagandha
  19, // Amruthballi
  18, // Amlakki
  29, // Arjuna Chakke
  94, // Bramhi
  408, // Shathavari Beru
  415, // Shuddh Guggula
  96, // Butterfly Pea
  446, // Thriphala Kwatha Choorna
  108, // Dalchini Chakke
  233, // Kasthuri Arashna Chips
  454, // Tulsi Leaves
  132, // Elakki
  370, // Rose Petals
  214, // Kalonji
  410, // Shilajith 10g
  423, // Sogadeberu
  380, // Safed Musli
]);

const CUSTOM_MONOGRAPHS: Record<number, { description: string; sourcing: string; price: number }> = {
  35: {
    description: 'Mature winter-harvested Withania somnifera roots, carefully sun-cured and graded for crisp snap and clean earthiness.',
    sourcing: 'Neemuch Apothecary Belt, Madhya Pradesh',
    price: 165,
  },
  19: {
    description: 'Whole cut stems of Tinospora cordifolia (Guduchi), shade-dried to preserve natural starch and bitter alkaloids.',
    sourcing: 'Western Ghats Foothills, Karnataka',
    price: 95,
  },
  18: {
    description: 'Desiccated Indian gooseberry (Phyllanthus emblica) segments rich in natural polyphenols and tart vitamin C profile.',
    sourcing: 'Pratapgarh Orchards, Uttar Pradesh',
    price: 110,
  },
  29: {
    description: 'Thick inner stem bark of Terminalia arjuna, traditionally decocted for cardiovascular wellness and herbal teas.',
    sourcing: 'Central India Riverbank Forests',
    price: 120,
  },
  94: {
    description: 'Whole shade-dried Centella asiatica herb harvested cleanly for cognitive infusions, oils, and fine grinding.',
    sourcing: 'Shimoga Wetland Farms, Karnataka',
    price: 145,
  },
  408: {
    description: 'Peeled and dried Asparagus racemosus tuberous roots with mild sweet aroma, ideal for choornas and decoctions.',
    sourcing: 'Satpura Forest Co-op, Madhya Pradesh',
    price: 185,
  },
  415: {
    description: 'Purified golden-amber oleo-gum resin of Commiphora mukul, cleaned and sorted for traditional formulations.',
    sourcing: 'Kutch Arid Reserves, Gujarat',
    price: 290,
  },
  96: {
    description: 'Whole dried cobalt-blue Clitoria ternatea blossoms for vibrant botanical infusions, teas, and natural tinting.',
    sourcing: 'Mysuru Shade Gardens, Karnataka',
    price: 240,
  },
  446: {
    description: 'Coarse kwatha grind combining equal proportions of Amlakki, Bibhitaki, and Haritaki pericarps for fresh decoction.',
    sourcing: 'Amruth Kesari Small-Batch Mill',
    price: 135,
  },
  108: {
    description: 'True thin-quilled Ceylon cinnamon (Cinnamomum zeylanicum) prized for sweet floral warmth and low coumarin content.',
    sourcing: 'Coorg & Malabar Spice Estates',
    price: 220,
  },
  233: {
    description: 'Fragrant wild-turmeric (Curcuma aromatica) slices dried gently for artisanal skincare ubtans and topical pastes.',
    sourcing: 'Wayanad Hills, Kerala',
    price: 175,
  },
  454: {
    description: 'Aromatic whole dried Rama & Krishna Tulsi leaves, harvested pre-bloom for crisp camphoraceous tea infusions.',
    sourcing: 'Mandya Organic Growers, Karnataka',
    price: 120,
  },
  132: {
    description: 'Bold green Elettaria cardamomum pods brimming with aromatic black seeds for culinary, chai, and apothecary blends.',
    sourcing: 'Idukki Cardamom Hills, Kerala',
    price: 440,
  },
  370: {
    description: 'Sun-kissed Rosa indica petals retaining natural fragrance and soft crimson hue for gulkand, teas, and bath soaks.',
    sourcing: 'Pushkar Valley, Rajasthan',
    price: 195,
  },
  214: {
    description: 'Jet-black Nigella sativa seeds cold-cleaned for culinary tempering, infusions, and cold-press oil preparation.',
    sourcing: 'Malwa Plateau, Madhya Pradesh',
    price: 140,
  },
  410: {
    description: 'High-altitude purified asphaltum resin tested for clean solubility and rich mineral fulvic profile.',
    sourcing: 'Upper Himalayan Valleys',
    price: 650,
  },
  423: {
    description: 'Aromatic Hemidesmus indicus roots (Nannari), valued for cooling traditional sharbats and blood-cleansing decoctions.',
    sourcing: 'Eastern Ghats Collectors',
    price: 180,
  },
  380: {
    description: 'Selected ivory-white Chlorophytum borivilianum root fingers, peeled and dried gently at low heat.',
    sourcing: 'Narmada Valley Farms',
    price: 480,
  },
};

function inferCategory(name: string, botanical: string): BotanicalCategory {
  const text = `${name} ${botanical}`.toLowerCase();

  if (
    /powder|choorna|churna|bhasma|extract|sathva|sat\b|wax|gondh|gum|resin|guggul|shilajith|shlajith|camphor|karpoora|salt|uppu|lavana|alum|spatika|borax|belegara|kshara|pashana|thalakam|thutta|kaseesa|oil|enna|enne|thymol|menthol|sugar|mitti|stone|ochre|khaavi|surma|soapstone|shell|kavade|nore|wax|musambra|sambrani|dhoopa|hirabol|rosin|mocharasa|asphalt|vitriol|sulphate|oxide|mercury|pyrite/.test(
      text,
    )
  ) {
    return 'Powders, Resins & Minerals';
  }

  if (
    /chakke|bark|wood|padmaka|dalchini|devadari|sappan|pathimugam|lakdi|sticks|kaddi|koradu|stem|sandal|agarwood|bhoothali|ashoka|arjuna|aragu|khadira|lodhra|bakula|rohitaka|varuna|indrajeevi/.test(
      text,
    )
  ) {
    return 'Barks & Woods';
  }

  if (
    /ele\b|leaf|leaves|hoova|flower|petal|blossom|kusuma|tulsi|pudina|mint|tea\b|chamomile|calendula|marigold|rose\b|roselle|hibiscus|dhasvala|bramhi|bilvapathre|curry|rosemary|sage|oregano|parsley|stevia|berg-e|gul-e|bhringaraja|sonamukhi|mullein|nettle|eucalyptus|nilgiri ele|mehendi ele|indigo/.test(
      text,
    )
  ) {
    return 'Leaves & Flowers';
  }

  if (
    /beeja|seed|kalu|pepper|menasu|jeerige|cumin|elakki|cardamom|ajawain|ajamoda|kalonji|sabja|fennel|anise|anisoon|mustard|sasve|fenugreek|menthya|nut|badam|jaikai|nutmeg|mace|japathre|berry|berries|fruit|kayi|hannu|amla|amlakki|arlekayi|tharekayi|kokum|kodampuli|rice|millet|navane|jow|gram|gasgase|poppy|isabgol|hippli|chavya|all spice|supari|adike|unnab|juniper|dill|sabsige|carrot|onion|radish|moolangi|quince|bedana|shivlinga|kakkekayi|amchur|peel|sippe/.test(
      text,
    )
  ) {
    return 'Seeds & Spices';
  }

  return 'Roots & Rhizomes';
}

function inferForm(name: string, botanical: string, category: BotanicalCategory): string {
  const text = `${name} ${botanical}`.toLowerCase();
  if (/powder|choorna|pudi/.test(text)) return 'Stone-Milled Powder';
  if (/bhasma|basma/.test(text)) return 'Classical Bhasma';
  if (/extract|sathva|sat\b/.test(text)) return 'Concentrated Extract';
  if (/oil|enna/.test(text)) return 'Botanical Oil';
  if (/gondh|gum|guggul|sambrani|dhoopa|hirabol|resin|rosin|shilajith|shlajith/.test(text))
    return 'Natural Resin / Gum';
  if (/chips|cut|tbc/.test(text)) return 'Cut & Sifted';
  if (/flower|hoova|petal|kusuma/.test(text)) return 'Whole Dried Blossoms';
  if (/ele\b|leaf|leaves/.test(text)) return 'Shade-Dried Leaves';
  if (/chakke|bark/.test(text)) return 'Raw Dried Bark';
  if (/beeja|seed/.test(text)) return 'Cleaned Whole Seeds';

  switch (category) {
    case 'Roots & Rhizomes':
      return 'Whole Dried Root';
    case 'Seeds & Spices':
      return 'Whole Raw Botanical';
    case 'Leaves & Flowers':
      return 'Dried Herb & Leaf';
    case 'Barks & Woods':
      return 'Aged Bark & Wood';
    case 'Powders, Resins & Minerals':
      return 'Apothecary Preparation';
  }
}

function inferPrice(id: number, name: string, category: BotanicalCategory): number {
  if (CUSTOM_MONOGRAPHS[id]) {
    return CUSTOM_MONOGRAPHS[id].price;
  }
  const text = name.toLowerCase();
  let base = 130;
  if (category === 'Roots & Rhizomes') base = 145;
  if (category === 'Seeds & Spices') base = 125;
  if (category === 'Leaves & Flowers') base = 115;
  if (category === 'Barks & Woods') base = 110;
  if (category === 'Powders, Resins & Minerals') base = 160;

  if (/shilajith|shlajith|musli|bhasma|extract|saffron|kesar|jadwar|jatamamsi|guggul|ginseng/.test(text)) {
    base += 160;
  } else if (/elakki|cardamom|rose|butterfly|chamomile|lavender|usthe|rosemary|oil|mace|nutmeg/.test(text)) {
    base += 95;
  } else if (/salt|uppu|alum|spatika|mitti|gram|kalu|rice|millet|peel|sippe/.test(text)) {
    base = Math.max(65, base - 45);
  }

  // Deterministic subtle variation by catalog ID rounded cleanly to ₹5
  const offset = ((id * 17) % 9) * 5;
  return Math.round((base + offset) / 5) * 5;
}

export const CATALOG_PRODUCTS: Product[] = RAW_CATALOG.map(([id, name, botanicalName]) => {
  const category = inferCategory(name, botanicalName);
  const form = inferForm(name, botanicalName, category);
  const monograph = CUSTOM_MONOGRAPHS[id];
  const code = `#${String(id).padStart(3, '0')}`;

  return {
    id,
    code,
    name,
    botanicalName,
    category,
    form,
    basePricePer100g: inferPrice(id, name, category),
    image: CATEGORY_IMAGES[category],
    description:
      monograph?.description ??
      `Authentic ${name} (${botanicalName}), carefully cleaned, sorted, and packed in moisture-barrier apothecary pouches to retain natural aroma and potency.`,
    sourcingNote:
      monograph?.sourcing ??
      `Batch-inspected raw botanical sourced from certified regional harvesters · Catalog ${code}`,
    featured: FEATURED_IDS.has(id),
    inStock: true,
  };
});

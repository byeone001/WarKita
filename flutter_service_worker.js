'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "05f14cc792da0e292d64876d1748009a",
".git/config": "920a11de313bfb8d93d81f4a3a5b71b6",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "a3357006eb75d12d3190571a92785a43",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "9471f1c3092bb5f866d706a976f8fc23",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "9ccb061d659cd2ed08fc4bae68861740",
".git/logs/refs/heads/main": "82d248cc45909a4d2928e894e715cfd7",
".git/objects/02/15b16c6c079231478218a9d4deb18bc3cbcf5a": "1f5817742eead1f32902724c3a6477fa",
".git/objects/02/1d4f3579879a4ac147edbbd8ac2d91e2bc7323": "9e9721befbee4797263ad5370cd904ff",
".git/objects/06/00964f76f97b897c0c18244ab4e7e3e4bd8891": "fa088367ea6c36779b8c0d1d074172dc",
".git/objects/06/b244a4779aa465eddd85498556e233bea54db6": "25820093653c5906c0215dc151196023",
".git/objects/06/fa3fc9ef2d31ba6c53800169cbdb17e43d4f63": "ed901cfe360625f0190c07e947f3a84f",
".git/objects/09/e6ddd6baf4ccba5fc929e6408db601c12246a5": "58cb8b9a66bcbc36c437841c36d9aa96",
".git/objects/0c/cdaf548a45a4a44553e965ebb2e6ddd580e4ce": "e076f64be4299679ece254a2b2e3e200",
".git/objects/0d/1d848868fdb28e8d33dd980a80833722c0e705": "fe9ffc9b7a71231d8224ffca64373f8d",
".git/objects/11/4cb6e4b749cabd61357ca058a85e3a08137ba5": "6a6d525c0e1b1c0afffc7720147b499c",
".git/objects/17/744a48681753ef0c3baa0be7a75df1cc1a8449": "eac02bbc29c105718519bf85cbcfef38",
".git/objects/19/46aebcf48957d13abfc6fc524030b00430f479": "313bfc32fd4b69af20d9c394dccb2f3c",
".git/objects/1c/45df8fa5ee84a9e52913952f2693558116b2cf": "d3f55d7076aae8beda86711b8bd776ae",
".git/objects/1f/8aa5e0acfd3984367c480f679e039f7859dd6f": "1feccdf61a2383b45c62433c291acda6",
".git/objects/20/3a3ff5cc524ede7e585dff54454bd63a1b0f36": "4b23a88a964550066839c18c1b5c461e",
".git/objects/22/d4eefcc0fa29fe806ab2764762600403a83327": "a132530ab8e2315a472c38babc96cb1a",
".git/objects/29/30b81361ed99978292d94748ae8cfef3089c6c": "008bcc798e197a39c5c9db49be6fd89b",
".git/objects/29/f22f56f0c9903bf90b2a78ef505b36d89a9725": "e85914d97d264694217ae7558d414e81",
".git/objects/2a/917575a8a14bc4318ae38b6c9aab5f26b71ca8": "85a0813e11074b01ef88cd8d56a94719",
".git/objects/2b/0519a723d9c44363abf4a8a88f5cad629d38ce": "5b7b88866cdbfe3ed990bd4f93385bf3",
".git/objects/2d/0971d7a35ff87c6c7fafe1e0360225abc0a72e": "06628f2d96dd1d567d86c78a20b2e4d8",
".git/objects/30/e722b704f5f8c58e8e74ba3f02004c67a05081": "a34e98ef08265815074d2af075e9f6b3",
".git/objects/32/782ed884ac17fe6dfa929676ede8b87a2e493a": "63081b582d3a41b63b0cb1db520f0c79",
".git/objects/3a/ce84dea034c4cace0d8322ec09c1a59028bc80": "c3186da8f9d94114a97db7984163c7be",
".git/objects/3e/7b168de1294d49e3aec9ad6c15f1c5e867adce": "e1d4ed3e198196b2f8f68159cd4a98bc",
".git/objects/3f/61230143d7d727beb0e564d13fed4c744cceec": "07be5298d3c9a4ac2c7881a829762437",
".git/objects/41/b80e00ce4b5c075857d05fca718636a752a130": "0ceebead5e62024b43ab809e8dec4a93",
".git/objects/43/804d0d14075229bbc9cb4a59387c10f7db3445": "71423c1e1aca0ebb7d6014a22848cb9e",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/4d/bf9da7bcce5387354fe394985b98ebae39df43": "534c022f4a0845274cbd61ff6c9c9c33",
".git/objects/4f/fbe6ec4693664cb4ff395edf3d949bd4607391": "2beb9ca6c799e0ff64e0ad79f9e55e69",
".git/objects/51/feefba12afc0745969c55b80330ec112698190": "c839e3305cfdb4b5bec0b68841ae8e19",
".git/objects/5a/b1360edb6a63cc1324964f30c7f77281cc3085": "5a6eb89bd660e6e71e7f186f74c0b0c5",
".git/objects/5d/016bd52b65db2fb9a8bf8e2e0c53b8576fec09": "f7c36627adafcf84a062c415476c7f55",
".git/objects/5f/5624d3af5e413660a98969ef7a88e8015b6274": "736c0e06367f308ac634e6413203dda7",
".git/objects/60/128cd9feb42ac1e117e8eb826af400c0f42ffc": "65a05d8645f5e60b9611c63212e81411",
".git/objects/63/773d40cd995f60a2a201af4ce74d21465ea91f": "2ffdbd302111aba76366fd93119a4850",
".git/objects/66/b73115b5c682b2722f90c65d4d7ce76a3582e6": "cd97af983f532d1caa423531cabce577",
".git/objects/6e/b9029055cc61e33e981c08061bb4d7053cab8a": "b8099a40f85dcf9bae31428b6cfe6890",
".git/objects/6f/129e764e9e7b736ac0e920b4db2c3e2dd89759": "b19add845f93d3fda5b8522307a7c73c",
".git/objects/71/0fad74aeb3dc96a663814f4f59084ecbfb3102": "8b11448b16ade654c57e4d86a99c8872",
".git/objects/76/ded8a5970c99dc4b36bbf73be52f4048b7efbf": "b2d6e13dc34ee6213434cc76511e8b24",
".git/objects/7a/6c1911dddaea52e2dbffc15e45e428ec9a9915": "f1dee6885dc6f71f357a8e825bda0286",
".git/objects/80/3f778d36af83ad49407a894d0cb03f8cc70ccf": "7e95337c620cd323b9d7be80ade43415",
".git/objects/82/489031c6d694642fcf5b3593342d0f0aacceba": "183632e2f205e7d39950e8e315db2bd6",
".git/objects/82/bee6f5dac24260007a833599e2bd461042630d": "272b550f4b813b5118dc7cb8b4ca7615",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/88/dd924621555017d18685c03c41596ba60ff38e": "1c81b66ddfd1339039a87eec5e869bed",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8d/d04c6398e1bd7dcf922964bf92de7611a3e3f0": "500b61a6328ed147f804d7b438486876",
".git/objects/98/0d49437042d93ffa850a60d02cef584a35a85c": "8e18e4c1b6c83800103ff097cc222444",
".git/objects/98/2b8ea25267de52083f09dcaa5c4235cd15021c": "e2adc0be19e2c217c958254570887265",
".git/objects/9b/3ef5f169177a64f91eafe11e52b58c60db3df2": "91d370e4f73d42e0a622f3e44af9e7b1",
".git/objects/9e/3b4630b3b8461ff43c272714e00bb47942263e": "accf36d08c0545fa02199021e5902d52",
".git/objects/a5/b40385627ee80372ceefb88e1277bf359d1153": "be93630b1dd0b7f39d86adfb3ad916b9",
".git/objects/ae/a65e4bb061e62aad00363f4afeca8c53206575": "3a8b6bad55c14f39f7aeede7afd8f6e3",
".git/objects/af/451606de8e29714dd993d2319d5ba66f527633": "3ee2994ad46f1ded31ddfd3896fbae62",
".git/objects/b3/5fc255ca7d4c3c1d11fa07e5228459717b8714": "b829c2fc2386cd03d6c8e7b0ef3f8c39",
".git/objects/b5/7a380bf5d59ea8518ddfeef996ec193350baf6": "0050d6da82c3c6d9f6094f083c8b6830",
".git/objects/b6/b8806f5f9d33389d53c2868e6ea1aca7445229": "b14016efdbcda10804235f3a45562bbf",
".git/objects/b6/fd5afa451fc10c607f6f8e1052522a3ac71768": "3c345f006faa8cb0105034ba0d0ad40b",
".git/objects/b7/40612a4d53e5a4debb40b2d68874d14c6e4e9a": "cba93382edb043dd09167661ff8d62ad",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b8/f28c45176fd1a4c0a58e7e3bad8b4069fa3ea6": "26c0124c46eeab4ccfa055d5c97c9744",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/be/a25cb823c9c7be8e8affac35068308c324246f": "90ed6bcdcd89840aea4dbba281fa0d7d",
".git/objects/c4/016f7d68c0d70816a0c784867168ffa8f419e1": "fdf8b8a8484741e7a3a558ed9d22f21d",
".git/objects/c4/a620e0313c1d3fa6a5379bd96820b1a6757b7c": "df754697952a1d5b26c006226ee1e442",
".git/objects/ca/3bba02c77c467ef18cffe2d4c857e003ad6d5d": "316e3d817e75cf7b1fd9b0226c088a43",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d4/b2258fc7e9ef3f377d0da7cca55068ca109a44": "6b6ce5559474b730ace622362666d308",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/e3/e9ee754c75ae07cc3d19f9b8c1e656cc4946a1": "14066365125dcce5aec8eb1454f0d127",
".git/objects/e5/38c60a5e3bffe03e0a2594b26e449f628ee8af": "1dc2f62e4948231bca3be0a8999cdb15",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/b55d4deb8363b6afa65df71d1f9fd8c7787f22": "886ebb77561ff26a755e09883903891d",
".git/objects/f0/ac9d609e8aa799932bea7fbd23b6c1e99f6bfc": "4008b8297164aa6d05ff16ab3591b9ac",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/6ca0291998e8e215ee35f989d9368e102438f1": "bb96ca1cef254a3875e145eaa6e67647",
".git/objects/f2/af392fd5137f368bee615714f30592db99033b": "953cf38116d9fa8d0ee1de08bf841208",
".git/objects/fc/ee511d4694159f469681c679a5bebc2b2244ae": "1bf35ca2a6459d2567a5facc7c838657",
".git/objects/fe/3b987e61ed346808d9aa023ce3073530ad7426": "dc7db10bf25046b27091222383ede515",
".git/ORIG_HEAD": "df61a0e394b55e0f63359fc940c53c3c",
".git/refs/heads/main": "b65f793f1fdb1ebe7e51fd0fd837577f",
"assets/AssetManifest.bin": "5879ecc729aedcbc99c2743b06dd816c",
"assets/AssetManifest.bin.json": "2871ac3195b6cd58dcbbede3990c85a8",
"assets/AssetManifest.json": "e39b42d64d92b948d2189a6a02ff7724",
"assets/assets/bakso.jpeg": "afd2dfce85fbe05c1b8ff0ee53cc9d28",
"assets/assets/buri.jpeg": "a135d2b09268f828ae20d09fd5bcc20f",
"assets/assets/Classic%2520Rib-Eye%2520Steak.jpg": "ee30b6e3a7deaf7605d9c885c4207074",
"assets/assets/Crispy%2520Calamari.jpg": "6157c468ddb1981f4b82fa56b9eef242",
"assets/assets/es%2520cendol%2520nangka.jpg": "f2d09ab94dda63d0a0861d40cbfaf939",
"assets/assets/es%2520jeruk.jpg": "921cc6a1109c88200d446272e151c82d",
"assets/assets/es%2520teh%2520manis.jpeg": "17162a2bc8fca660d19550f06168f8d2",
"assets/assets/es%2520teller.jpg": "37d250cd2547728352fbca222979dedc",
"assets/assets/gado%2520gado.jpg": "d308ad619938e2567bbc6fa33657fa4b",
"assets/assets/halim.jpg": "258743912fe51264aab37aaac40ea0b8",
"assets/assets/jus%2520alpukat.jpg": "45ae45657f74674c436f9cd443bdbd9d",
"assets/assets/logo.jpeg": "a584865753cfcc150e08121150a455af",
"assets/assets/LOGO.png": "6f371b7769aa78d75cb89ed86610fb91",
"assets/assets/Matcha%2520Latte.jpg": "8fddc541f67c27454a7d48cda21fefc7",
"assets/assets/mie%2520iblis.jpg": "8460b37b3679b615bc24a09a15165f6c",
"assets/assets/mie%2520setan.jpg": "29419409babec559107e4c52e035f866",
"assets/assets/nasi%2520goreng.jpg": "0f6e924db1b9b82fee52701e0790f42e",
"assets/assets/Pana%2520Cotta%2520Mangga.jpg": "a17b4578fd0bbe74579365e7d2077b02",
"assets/assets/pann%2520cotta.jpg": "f77c4fde5d378abbcee0719effe15465",
"assets/assets/rendang.jpeg": "6ef0957a81a004d399bab4a483159590",
"assets/assets/sate%2520ayam.jpg": "1b765f5f734b338ce080a0c1f8995f15",
"assets/assets/Sunrise%2520Paradise.jpg": "76a3baac003ccab4caa0104119c09c8c",
"assets/assets/unesa%2520logo.png": "91ae839e2fbf72e328bb9aea22e4f86f",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "257e63e983122c1fa0f14dd5a5eb12a9",
"assets/NOTICES": "fce438375ccad988641f78ff694a8ab3",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/getwidget/icons/dribble.png": "1e36936e4411f32b0e28fd8335495647",
"assets/packages/getwidget/icons/facebook.png": "293dc099a89c74ae34a028b1ecd2c1f0",
"assets/packages/getwidget/icons/google.png": "596c5544c21e9d6cb02b0768f60f589a",
"assets/packages/getwidget/icons/line.png": "da8d1b531d8189396d68dfcd8cb37a79",
"assets/packages/getwidget/icons/linkedin.png": "822742104a63a720313f6a14d3134f61",
"assets/packages/getwidget/icons/pinterest.png": "d52ccb1e2a8277e4c37b27b234c9f931",
"assets/packages/getwidget/icons/slack.png": "19155b848beeb39c1ffcf743608e2fde",
"assets/packages/getwidget/icons/twitter.png": "caee56343a870ebd76a090642d838139",
"assets/packages/getwidget/icons/wechat.png": "ba10e8b2421bde565e50dfabc202feb7",
"assets/packages/getwidget/icons/whatsapp.png": "30632e569686a4b84cc68169fb9ce2e1",
"assets/packages/getwidget/icons/youtube.png": "1bfda73ab724ad40eb8601f1e7dbc1b9",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "7114303de9534ec4dbcbcce8ba16ced7",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "e103f25cbe793d55bdb0488e27a9f407",
"/": "e103f25cbe793d55bdb0488e27a9f407",
"main.dart.js": "b7d2efdd22065081f72a703ac92a96ba",
"manifest.json": "b90e240b74411dfaf437ad34db3e4c06",
"version.json": "7f1ac3f01d92313feff852d213795d50"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}

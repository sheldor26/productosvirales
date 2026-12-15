import type { SocialPost } from "@/lib/types";

/**
 * Productos posteados en Threads/X/Instagram. HISTÓRICO Y RESPALDO.
 * Desde el 2026-12-15 la página /enlaces lee sus links de la tabla `enlaces`
 * de Neon (scripts/db/007_enlaces.sql): los posts nuevos se cargan ahí, NO acá.
 * Este archivo solo se usa como respaldo si la tabla todavía no existe
 * (src/lib/enlaces.ts) y como registro de lo que ya salió.
 * `postedAt` es la hora real de publicación (no la de generación de la imagen).
 */
export const socialPosts: SocialPost[] = [
  {
    title: "Aspiradora Trapeadora Robot Atma Atar21c1dh Blanca",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_608905-MLA99516871408_112025-F.jpg",
    affiliateUrl: "https://meli.la/1TWykcE",
    newPrice: "239.999",
    oldPrice: "410.399",
    offPct: "41",
    postedAt: "2026-09-08T10:42:31-03:00",
  },
  {
    title: "Licuadora de mano Peabody PE-LMA327B mixer 800 W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_994881-MLA99490288888_112025-F.jpg",
    affiliateUrl: "https://meli.la/2JgxVog",
    newPrice: "111.899",
    oldPrice: "149.999",
    offPct: "25",
    postedAt: "2026-08-31T09:35:12-03:00",
  },
  {
    title: "Tostadora Atma To20Wp Dos Rebanadas Color Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_686726-MLA94802541032_102025-F.webp",
    affiliateUrl: "https://meli.la/2e12DnC",
    newPrice: "45.246",
    oldPrice: "65.392",
    offPct: "30",
    postedAt: "2026-08-29T08:51:09-03:00",
  },
  {
    title: "Auriculares Gamer Razer Blackshark V2 X Classic Black",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_640861-MLA99990155459_112025-O.webp",
    affiliateUrl: "https://meli.la/2eMU81J",
    newPrice: "108.675",
    oldPrice: "120.500",
    offPct: "9",
    postedAt: "2026-08-28T18:04:51-03:00",
  },
  {
    title: "Cafetera Expresso Cuk By Gadnic 20 Bar",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_743583-MLA113988329118_072026-O.webp",
    affiliateUrl: "https://meli.la/31WJtS1",
    newPrice: "448.899",
    oldPrice: "1.047.399",
    offPct: "57",
    postedAt: "2026-08-13T11:18:27-03:00",
  },
  {
    title: "JBL Boombox 3 Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_955498-MLA99948623081_112025-O.webp",
    affiliateUrl: "https://meli.la/1ZwU3v2",
    newPrice: "639.199",
    oldPrice: "1.259.999",
    offPct: "49",
    postedAt: "2026-08-13T08:15:24-03:00",
  },
  {
    title: "Aspiradora Robot Fika Trapeadora Swift",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_688787-MLA107372121884_032026-O.webp",
    affiliateUrl: "https://meli.la/2GH7YcV",
    newPrice: "339.499",
    oldPrice: "750.000",
    offPct: "54",
    postedAt: "2026-08-13T12:21:36-03:00",
  },
  {
    title: "Nintendo Switch OLED + Mario Bros Wonder",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_656472-MLA98119452619_112025-O.webp",
    affiliateUrl: "https://meli.la/27Ky4i7",
    newPrice: "699.999",
    oldPrice: "999.999",
    offPct: "30",
    postedAt: "2026-08-13T12:21:36-03:00",
  },
  {
    title: "Impresora Multifuncional HP Smart Tank 580",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_912590-MLA114382596649_072026-O.webp",
    affiliateUrl: "https://meli.la/2dEcZm3",
    newPrice: "420.421",
    oldPrice: "770.000",
    offPct: "45",
    postedAt: "2026-08-13T14:54:59-03:00",
  },
  {
    title: "Silla Gamer Alpina Ergonómica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_665062-MLA100000173305_112025-O.webp",
    affiliateUrl: "https://meli.la/1PZmsVB",
    newPrice: "147.052",
    oldPrice: "250.000",
    offPct: "41",
    postedAt: "2026-08-13T14:54:59-03:00",
  },
  {
    title: "Barra de Sonido Gadnic Bluetooth 2.1 Canales Subwoofer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845956-MLA110761138734_052026-O.webp",
    affiliateUrl: "https://meli.la/2gC5yLR",
    newPrice: "185.149",
    oldPrice: "399.699",
    offPct: "53",
    postedAt: "2026-08-13T16:38:17-03:00",
  },
  {
    title: "Masajeador Cervical Eléctrico Portatil Femmto",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_965769-MLA110594813506_052026-O.webp",
    affiliateUrl: "https://meli.la/11F4Zws",
    newPrice: "41.999",
    oldPrice: "100.000",
    offPct: "58",
    postedAt: "2026-08-13T16:38:17-03:00",
  },
  {
    title: "Harman Kardon Aura Studio 4 Parlante Bluetooth",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_895512-MLA100039550147_122025-O.webp",
    affiliateUrl: "https://meli.la/2d6Bi3h",
    newPrice: "415.479",
    oldPrice: "699.999",
    offPct: "40",
    postedAt: "2026-08-14T08:19:30-03:00",
  },
  {
    title: "Moto Cross a Bateria Niños 6V con Luces y Sonido",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_878421-MLA99450345866_112025-O.webp",
    affiliateUrl: "https://meli.la/25hyabT",
    newPrice: "294.999",
    oldPrice: "389.564",
    offPct: "24",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Bicicleta Mtb Overtech R29 Q3 Con Suspension",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_738744-MLA114427070924_082026-O.webp",
    affiliateUrl: "https://meli.la/2xJ3czS",
    newPrice: "207.589",
    oldPrice: "449.999",
    offPct: "53",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Cama Elastica 1,8 metros Saltarina con Red Protectora",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636995-MLA109768878311_032026-O.webp",
    affiliateUrl: "https://meli.la/2eocPfM",
    newPrice: "242.499",
    oldPrice: "359.999",
    offPct: "32",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Bloques Magneticos Para Armar Estilo Minecraft 154 Piezas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_754294-MLA89909183767_082025-O.webp",
    affiliateUrl: "https://meli.la/1qRyKmT",
    newPrice: "50.160",
    oldPrice: "114.000",
    offPct: "56",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Juego De Mesa Monopoly Classic Tokens De Metal Hasbro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_619179-MLA108762963803_032026-O.webp",
    affiliateUrl: "https://meli.la/1uJvSG1",
    newPrice: "54.330",
    oldPrice: "109.990",
    offPct: "50",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Auto A Bateria Infantil Blanco Wmt-918",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637056-MLA95832811397_102025-O.webp",
    affiliateUrl: "https://meli.la/2JYtsPc",
    newPrice: "261.790",
    oldPrice: "499.990",
    offPct: "47",
    postedAt: "2026-08-14T11:50:08-03:00",
  },
  {
    title: "Sony PlayStation DualSense Joystick Inalambrico PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp",
    affiliateUrl: "https://meli.la/2eXut3S",
    newPrice: "109.999",
    oldPrice: "139.999",
    offPct: "21",
    postedAt: "2026-08-14T18:44:29-03:00",
  },
  {
    title: "Auriculares JBL Quantum 100M2 Headset Gamer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_964214-MLA99991757979_112025-O.webp",
    affiliateUrl: "https://meli.la/1BjK1z9",
    newPrice: "73.759",
    oldPrice: "97.999",
    offPct: "24",
    postedAt: "2026-08-15T08:00:22-03:00",
  },
  {
    title: "Nebulizador Mesh San-Up VitaAir 8ml",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_947381-MLA115018617495_072026-O.webp",
    affiliateUrl: "https://meli.la/1PkWyk6",
    newPrice: "66.419",
    oldPrice: "155.199",
    offPct: "57",
    postedAt: "2026-08-15T11:22:28-03:00",
  },
  {
    title: "Lego Classic Caja De Ladrillos Creativos Mediana 484 Piezas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_711582-MLA100016729245_122025-O.webp",
    affiliateUrl: "https://meli.la/2AUNzC1",
    newPrice: "116.390",
    oldPrice: "229.990",
    offPct: "49",
    postedAt: "2026-08-15T19:53:04-03:00",
  },
  {
    title: "Pista Hot Wheels Multi-Loop Race Off",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_622203-MLA99948530295_112025-O.webp",
    affiliateUrl: "https://meli.la/1k6yYzY",
    newPrice: "96.990",
    oldPrice: "179.990",
    offPct: "46",
    postedAt: "2026-08-15T19:53:04-03:00",
  },
  {
    title: "Casco Bicicleta Dakota Regulable Liviano Con Visera",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_621113-MLA115664225985_082026-O.webp",
    affiliateUrl: "https://meli.la/2LqxHEx",
    newPrice: "21.412",
    oldPrice: "32.990",
    offPct: "35",
    postedAt: "2026-08-16T12:27:24-03:00",
  },
  {
    title: "Blocky Pixeland La Invasion 263 Piezas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_865832-MLA99951941953_112025-O.webp",
    affiliateUrl: "https://meli.la/2dZwPLm",
    newPrice: "57.000",
    oldPrice: "79.400",
    offPct: "28",
    postedAt: "2026-08-16T12:27:24-03:00",
  },
  {
    title: "Set de 2 Camiones Duravit Volcador y Grua",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_977111-MLA96095502293_102025-O.webp",
    affiliateUrl: "https://meli.la/2ieVa2R",
    newPrice: "20.902",
    oldPrice: "26.184",
    offPct: "20",
    postedAt: "2026-08-16T17:34:16-03:00",
  },
  {
    title: "Dylan Blue EDT 200ml Versace para Hombre",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_606364-MLA89551235651_082025-O.webp",
    affiliateUrl: "https://meli.la/1mbLEBv",
    newPrice: "180.119",
    oldPrice: "354.000",
    offPct: "49",
    postedAt: "2026-08-17T10:38:59-03:00",
  },
  {
    title: "Aspiradora Robot Trapeadora Gadnic Navegacion Laser",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_724942-MLA106375069086_022026-O.webp",
    affiliateUrl: "https://meli.la/2ch8hdt",
    newPrice: "272.999",
    oldPrice: "678.749",
    offPct: "59",
    postedAt: "2026-08-17T10:38:59-03:00",
  },
  {
    title: "Maquina Depiladora Care by Gadnic D12",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_738903-MLA97019239613_112025-O.jpg",
    affiliateUrl: "https://meli.la/2BTGCn1",
    newPrice: "73.570",
    oldPrice: "156.799",
    offPct: "53",
    postedAt: "2026-08-18T11:43:29-03:00",
  },
  {
    title: "Humidificador de Ambiente Gadnic HM20B 2.2L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_959929-MLA91555372060_092025-F.webp",
    affiliateUrl: "https://meli.la/25VU32H",
    newPrice: "71.049",
    oldPrice: "133.349",
    offPct: "46",
    postedAt: "2026-08-18T11:43:29-03:00",
  },
  {
    title: "Teclado HyperX Alloy Core RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_694227-MLA99961920045_112025-F.jpg",
    affiliateUrl: "https://meli.la/12X3kBR",
    newPrice: "78.999",
    oldPrice: "139.999",
    offPct: "43",
    postedAt: "2026-08-18T11:43:29-03:00",
  },
  {
    title: "Samsung Galaxy Buds3 Pro Grafito",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_652688-MLA96099645533_102025-F.jpg",
    affiliateUrl: "https://meli.la/1yLBjSp",
    newPrice: "299.999",
    oldPrice: "399.999",
    offPct: "25",
    postedAt: "2026-08-18T16:42:50-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700G 16GB 480GB SSD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_877130-MLA105315029264_012026-O.webp",
    affiliateUrl: "https://meli.la/23NLQnq",
    newPrice: "743.019",
    oldPrice: "1.284.452",
    offPct: "42",
    postedAt: "2026-08-18T17:09:29-03:00",
  },
  {
    title: "Heladera Conservadora Termolar SUV 20L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_831093-MLA99997914339_112025-O.webp",
    affiliateUrl: "https://meli.la/2gnBknm",
    newPrice: "43.369",
    oldPrice: "69.950",
    offPct: "38",
    postedAt: "2026-08-18T19:58:35-03:00",
  },
  {
    title: "Heladera No Frost Whirlpool WRM42HB 386L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_769731-MLA89993556970_082025-O.webp",
    affiliateUrl: "https://meli.la/1xiSyY8",
    newPrice: "950.899",
    oldPrice: "1.099.999",
    offPct: "13",
    postedAt: "2026-08-18T19:58:35-03:00",
  },
  {
    title: "Monitor Gamer Gigabyte GS34WQC 34 Curvo UWQHD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_699006-MLA99442569860_112025-F.jpg",
    affiliateUrl: "https://meli.la/2bxB7q3",
    newPrice: "919.559",
    oldPrice: "1.099.999",
    offPct: "16",
    postedAt: "2026-08-19T08:23:17-03:00",
  },
  {
    title: "Balanza Digital Bluetooth Femmto 180kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845343-MLA114064454295_072026-O.webp",
    affiliateUrl: "https://meli.la/2NHBE7F",
    newPrice: "13.774",
    oldPrice: "27.999",
    offPct: "50",
    postedAt: "2026-08-20T08:25:22-03:00",
  },
  {
    title: "Masajeador de Pies Shiatsu San-Up ReflexWave",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_923793-MLA87078278911_072025-F.webp",
    affiliateUrl: "https://meli.la/1UxsxZo",
    newPrice: "209.999",
    oldPrice: "375.999",
    offPct: "44",
    postedAt: "2026-08-20T08:25:22-03:00",
  },
  {
    title: "Smartwatch JD Venecia Sport",
    imageUrl:
      "https://http2.mlstatic.com/D_Q_NP_956541-MLA109309748244_042026-F.webp",
    affiliateUrl: "https://meli.la/18gQkfQ",
    newPrice: "39.999",
    oldPrice: "49.999",
    offPct: "20",
    postedAt: "2026-08-20T08:25:22-03:00",
  },
  {
    title: "Cargador Portátil Gadnic 25000mAh",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_781826-MLA81270222720_122024-F.jpg",
    affiliateUrl: "https://meli.la/1qmUGMT",
    newPrice: "44.999",
    oldPrice: "64.999",
    offPct: "30",
    postedAt: "2026-08-20T08:25:22-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_788400-MLA99958400949_112025-O.webp",
    affiliateUrl: "https://meli.la/2TqsLsm",
    newPrice: "1.482.626",
    oldPrice: "1.699.999",
    offPct: "12",
    postedAt: "2026-08-20T11:02:56-03:00",
  },
  {
    title: "Bloques Magnéticos estilo Minecraft 60 Piezas",
    imageUrl:
      "https://http2.mlstatic.com/D_Q_NP_794124-MLA99258855342_112025-F.webp",
    affiliateUrl: "https://meli.la/1tiWjKH",
    newPrice: "29.999",
    oldPrice: "59.999",
    offPct: "50",
    postedAt: "2026-08-20T16:59:16-03:00",
  },
  {
    title: "Muñeca Mattel Monster High Draculaura",
    imageUrl:
      "https://http2.mlstatic.com/D_Q_NP_753432-MLA96402199741_102025-F.webp",
    affiliateUrl: "https://meli.la/2pZHtuK",
    newPrice: "89.990",
    oldPrice: "149.990",
    offPct: "40",
    postedAt: "2026-08-20T16:59:16-03:00",
  },
  {
    title: "Freidora de Aire Philips Canasta Doble 9L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_755248-MLA99988665433_112025-F.webp",
    affiliateUrl: "https://meli.la/155LXzo",
    newPrice: "249.143",
    oldPrice: "377.490",
    offPct: "34",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Bicicleta MTB Overtech R29",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_793841-MLA85365577803_052025-O.webp",
    affiliateUrl: "https://meli.la/1CadcbV",
    newPrice: "241.999",
    oldPrice: "499.999",
    offPct: "51",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Casco Bicicleta Dakota",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_925226-MLA91141039893_082025-O.webp",
    affiliateUrl: "https://meli.la/2EgBexp",
    newPrice: "23.211",
    oldPrice: "32.990",
    offPct: "29",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Notebook Asus TUF Gaming A15 RTX 3050",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_749137-MLA110076990586_042026-O.webp",
    affiliateUrl: "https://meli.la/1ihg8Za",
    newPrice: "1.840.199",
    oldPrice: "2.801.999",
    offPct: "34",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Silla Gamer Alpina Ergonómica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_929992-MLA100025507743_122025-F.jpg",
    affiliateUrl: "https://meli.la/2y3NTbJ",
    newPrice: "183.330",
    oldPrice: "280.000",
    offPct: "34",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Caloventor Liliana Blacksun",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_694331-MLA99496642372_112025-F.jpg",
    affiliateUrl: "https://meli.la/2yR3JAN",
    newPrice: "54.415",
    oldPrice: "61.999",
    offPct: "12",
    postedAt: "2026-08-24T10:49:31-03:00",
  },
  {
    title: "Monitor Samsung Odyssey G3 G30D 24 180Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_651661-MLA101215783396_122025-O.webp",
    affiliateUrl: "https://meli.la/2jHNRpN",
    newPrice: "263.199",
    oldPrice: "379.999",
    offPct: "30",
    postedAt: "2026-08-24T17:38:03-03:00",
  },
  {
    title: "Microondas Atma 20L MATDB20UAP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_852430-MLA99447789936_112025-O.webp",
    affiliateUrl: "https://meli.la/18Sm8zA",
    newPrice: "224.089",
    oldPrice: "499.999",
    offPct: "55",
    postedAt: "2026-08-24T17:38:03-03:00",
  },
  {
    title: "Teclado Gamer Redragon K622 Horus TKL",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_805662-MLA99443113410_112025-O.webp",
    affiliateUrl: "https://meli.la/2FFddS8",
    newPrice: "88.835",
    oldPrice: "97.999",
    offPct: "9",
    postedAt: "2026-08-25T12:41:22-03:00",
  },
  {
    title: "Monitor Noblex NXSM2200 22 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_656487-MLA99941666533_112025-O.webp",
    affiliateUrl: "https://meli.la/24VQhMv",
    newPrice: "133.499",
    oldPrice: "226.599",
    offPct: "41",
    postedAt: "2026-08-25T12:55:17-03:00",
  },
  {
    title: "Freidora de Aire y Grill Digital Atma FR901DP 6.3L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_727889-MLA99464081972_112025-O.webp",
    affiliateUrl: "https://meli.la/2288aRk",
    newPrice: "214.209",
    oldPrice: "309.999",
    offPct: "30",
    postedAt: "2026-08-25T12:55:17-03:00",
  },
  {
    title: "Smart TV Noblex 50\" 4K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_863179-MLA110194542346_052026-O.webp",
    affiliateUrl: "https://meli.la/2GTtgFh",
    newPrice: "634.500",
    oldPrice: "795.313",
    offPct: "20",
    postedAt: "2026-08-25T13:16:55-03:00",
  },
  {
    title: "Licuadora Atma Pro LI8450AP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_654240-MLA99514945598_112025-O.webp",
    affiliateUrl: "https://meli.la/2Cb43gM",
    newPrice: "83.599",
    oldPrice: "149.999",
    offPct: "44",
    postedAt: "2026-08-25T18:20:06-03:00",
  },
  {
    title: "Consola PS5 Digital + Astro Bot + Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762299-MLA96673496657_102025-O.webp",
    affiliateUrl: "https://meli.la/2uDAPvb",
    newPrice: "1.499.999",
    oldPrice: "1.939.999",
    offPct: "22",
    postedAt: "2026-08-25T20:06:04-03:00",
  },
  {
    title: "Parlante JBL Charge 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_886635-MLA100077802831_122025-O.webp",
    affiliateUrl: "https://meli.la/2wzqeGq",
    newPrice: "307.199",
    oldPrice: "349.999",
    offPct: "12",
    postedAt: "2026-08-26T08:13:40-03:00",
  },
  {
    title: "Sillón Masajeador Gadnic Titanium",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_628524-MLA114964176713_072026-O.webp",
    affiliateUrl: "https://meli.la/22pyuhT",
    newPrice: "1.162.080",
    oldPrice: "2.080.849",
    offPct: "44",
    postedAt: "2026-08-26T12:12:47-03:00",
  },
  {
    title: "Aire Acondicionado Portátil Sansei Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_887291-MLA112253413180_062026-O.webp",
    affiliateUrl: "https://meli.la/1N368W9",
    newPrice: "529.999",
    oldPrice: "659.999",
    offPct: "19",
    postedAt: "2026-08-26T13:31:22-03:00",
  },
  {
    title: "Cámara de Seguridad TP-Link Tapo C210",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_725717-MLA99943629485_112025-O.webp",
    affiliateUrl: "https://meli.la/163zVTJ",
    newPrice: "52.699",
    oldPrice: "80.000",
    offPct: "34",
    postedAt: "2026-08-26T18:12:34-03:00",
  },
  {
    title: "Teclado Gamer Redragon Kumara K552",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_649437-MLA99937224833_112025-O.webp",
    affiliateUrl: "https://meli.la/1zgaW6F",
    newPrice: "70.353",
    oldPrice: "87.941",
    offPct: "20",
    postedAt: "2026-08-27T09:35:06-03:00",
  },
  {
    title: "Freidora de Aire Atma Pro FR60AR 6.5L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_704928-MLA99450647716_112025-O.webp",
    affiliateUrl: "https://meli.la/1NYzyF1",
    newPrice: "117.934",
    oldPrice: "147.497",
    offPct: "20",
    postedAt: "2026-08-27T09:35:06-03:00",
  },
  {
    title: "Nebulizador San-Up ClearBreath",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_972088-MLA89662926705_082025-O.webp",
    affiliateUrl: "https://meli.la/1kgZM8w",
    newPrice: "61.749",
    oldPrice: "126.899",
    offPct: "51",
    postedAt: "2026-08-27T09:35:06-03:00",
  },
  {
    title: "Set de Mesas Ratonas Nórdicas Boomerang",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_639006-MLA102830949280_012026-O.webp",
    affiliateUrl: "https://meli.la/2FVeLbX",
    newPrice: "41.061",
    oldPrice: "84.990",
    offPct: "51",
    postedAt: "2026-08-27T09:35:06-03:00",
  },
  {
    title: "Auriculares Gamer Razer Blackshark V2 X",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_640861-MLA99990155459_112025-O.webp",
    affiliateUrl: "https://meli.la/2eMU81J",
    newPrice: "108.675",
    oldPrice: "120.500",
    offPct: "9",
    postedAt: "2026-08-28T08:38:46-03:00",
  },
  {
    title: "Auriculares JBL Quantum 360P Inalámbricos",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_709254-MLA99444648236_112025-O.webp",
    affiliateUrl: "https://meli.la/1116zLn",
    newPrice: "149.967",
    oldPrice: "248.999",
    offPct: "39",
    postedAt: "2026-08-28T09:22:46-03:00",
  },
  {
    title: "Cafetera Nespresso Essenza Mini",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_936786-MLA95729072378_102025-O.webp",
    affiliateUrl: "https://meli.la/2BL6EDJ",
    newPrice: "264.846",
    oldPrice: "441.410",
    offPct: "40",
    postedAt: "2026-08-28T09:52:51-03:00",
  },
  {
    title: "Microondas BGH Quick Chef 20L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_893583-MLA98164786504_112025-O.webp",
    affiliateUrl: "https://meli.la/1jXrzPY",
    newPrice: "169.199",
    oldPrice: "279.999",
    offPct: "39",
    postedAt: "2026-08-28T10:23:16-03:00",
  },
  {
    title: "Smartwatch Xiaomi Redmi 5 Lite 1.96",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661173-MLA99926131065_112025-O.webp",
    affiliateUrl: "https://meli.la/1zuT4jC",
    newPrice: "83.499",
    oldPrice: "104.999",
    offPct: "20",
    postedAt: "2026-08-28T10:52:52-03:00",
  },
  {
    title: "Smartwatch Amazfit Bip 6 Amoled",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_622879-MLA99965332573_112025-O.webp",
    affiliateUrl: "https://meli.la/2eTZSJx",
    newPrice: "175.200",
    oldPrice: "230.526",
    offPct: "23",
    postedAt: "2026-08-28T11:23:55-03:00",
  },
  {
    title: "Pava Eléctrica Vintage Peabody 2200W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_786211-MLA109752518549_032026-O.webp",
    affiliateUrl: "https://meli.la/1h5c9zR",
    newPrice: "74.099",
    oldPrice: "99.999",
    offPct: "25",
    postedAt: "2026-08-28T11:52:59-03:00",
  },
  {
    title: "Licuadora de Mano Peabody 800W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_994881-MLA99490288888_112025-O.webp",
    affiliateUrl: "https://meli.la/2JgxVog",
    newPrice: "111.899",
    oldPrice: "149.999",
    offPct: "25",
    postedAt: "2026-08-28T12:54:21-03:00",
  },
  {
    title: "Tostadora Atma Dos Rebanadas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_686726-MLA94802541032_102025-O.webp",
    affiliateUrl: "https://meli.la/2e12DnC",
    newPrice: "45.699",
    oldPrice: "59.999",
    offPct: "23",
    postedAt: "2026-08-28T12:58:07-03:00",
  },
  {
    title: "Consola PS5 Slim Digital + Astro Bot + GT7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_926948-MLA96423004168_102025-O.webp",
    affiliateUrl: "https://meli.la/1ASwNL2",
    newPrice: "1.693.619",
    oldPrice: "2.399.999",
    offPct: "29",
    postedAt: "2026-08-28T17:30:19-03:00",
  },
  {
    title: "Control DualSense PS5 Perla Chroma",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_837232-MLA85723989332_062025-O.webp",
    affiliateUrl: "https://meli.la/18GRRfv",
    newPrice: "203.299",
    oldPrice: "213.999",
    offPct: "5",
    postedAt: "2026-08-28T18:24:04-03:00",
  },
  {
    title: "Monitor Gamer ViewSonic 27\" VX2729 200Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_635708-MLA99414885660_112025-O.webp",
    affiliateUrl: "https://meli.la/15AWXst",
    newPrice: "250.680",
    oldPrice: "278.534",
    offPct: "10",
    postedAt: "2026-08-28T19:23:17-03:00",
  },
  {
    title: "Gamepad Redragon Harrow Pro Wireless G808pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_769478-MLA99951904179_112025-O.webp",
    affiliateUrl: "https://meli.la/2SPmDFH",
    newPrice: "58.678",
    oldPrice: "96.800",
    offPct: "39",
    postedAt: "2026-08-29T09:07:51-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24GS60F-B 24\" 180Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "211.389",
    oldPrice: "254.476",
    offPct: "16",
    postedAt: "2026-08-29T09:50:58-03:00",
  },
  {
    title: "Teclado Mecánico RK Royal Kludge R75 RGB con Perilla",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759934-MLU79199658749_092024-O.webp",
    affiliateUrl: "https://meli.la/168yhvM",
    newPrice: "91.179",
    oldPrice: "199.999",
    offPct: "54",
    postedAt: "2026-08-29T10:32:55-03:00",
  },
  {
    title: "Silla Gamer Cougar Speeder One Ergonómica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_910227-MLA95936539459_102025-O.webp",
    affiliateUrl: "https://meli.la/2FGrjUj",
    newPrice: "379.999",
    oldPrice: "479.999",
    offPct: "20",
    postedAt: "2026-08-29T11:14:57-03:00",
  },
  {
    title: "Auriculares Gamer Logitech G435 Wireless",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_697638-MLA99515510390_112025-O.webp",
    affiliateUrl: "https://meli.la/2iowCR3",
    newPrice: "195.326",
    oldPrice: "280.605",
    offPct: "30",
    postedAt: "2026-08-29T18:00:53-03:00",
  },
  {
    title: "Heladera No Frost Inverter 342L Drean Inox",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_820632-MLA107484343693_022026-O.webp",
    affiliateUrl: "https://meli.la/2Cgerm5",
    newPrice: "889.999",
    oldPrice: "1.499.999",
    offPct: "40",
    postedAt: "2026-08-29T18:44:29-03:00",
  },
  {
    title: "Smart TV Samsung Crystal UHD 50\" 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_989760-MLA99933062113_112025-O.webp",
    affiliateUrl: "https://meli.la/2XD4jpw",
    newPrice: "805.099",
    oldPrice: "1.499.999",
    offPct: "46",
    postedAt: "2026-08-29T19:27:14-03:00",
  },
  {
    title: "Notebook Asus TUF Gaming A16 RTX 5050 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_920562-MLA111000320795_042026-O.webp",
    affiliateUrl: "https://meli.la/2Z5Engk",
    newPrice: "2.772.099",
    oldPrice: "4.539.999",
    offPct: "38",
    postedAt: "2026-08-31T08:43:33-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB RTX 3050 1TB Armada Noxi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_604251-MLA115404754566_082026-O.webp",
    affiliateUrl: "https://meli.la/2fk63He",
    newPrice: "1.481.916",
    oldPrice: "2.499.999",
    offPct: "40",
    postedAt: "2026-08-31T09:26:37-03:00",
  },
  {
    title: "Monitor Gamer Gigabyte GO27Q24A 27\" QD-OLED 240Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_735839-MLA115185053086_082026-O.webp",
    affiliateUrl: "https://meli.la/1NEG8vM",
    newPrice: "1.031.554",
    oldPrice: "1.273.523",
    offPct: "19",
    postedAt: "2026-08-31T10:10:23-03:00",
  },
  {
    title: "Monitor Gamer X-Micro 34\" Curvo Ultrawide UWQHD 180Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_950869-MLA115771886135_082026-O.webp",
    affiliateUrl: "https://meli.la/1Qg81wG",
    newPrice: "514.219",
    oldPrice: "623.099",
    offPct: "17",
    postedAt: "2026-08-31T14:54:51-03:00",
  },
  {
    title: "Notebook Exo Smart T38 Intel N4020 4GB 128GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_674154-MLA99475153990_112025-O.webp",
    affiliateUrl: "https://meli.la/1Sx1zpr",
    newPrice: "329.999",
    oldPrice: "569.999",
    offPct: "42",
    postedAt: "2026-08-31T15:38:36-03:00",
  },
  {
    title: "Heladera Philco One Door con Dispenser 161L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_716378-MLA99982933229_112025-O.webp",
    affiliateUrl: "https://meli.la/2PcgbS1",
    newPrice: "422.999",
    oldPrice: "677.599",
    offPct: "37",
    postedAt: "2026-08-31T16:22:47-03:00",
  },
  {
    title: "Lavarropas Whirlpool Carga Frontal 8kg 1200 RPM Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_857139-MLA109485154664_042026-O.webp",
    affiliateUrl: "https://meli.la/2Jr9F9s",
    newPrice: "895.999",
    oldPrice: "1.299.999",
    offPct: "31",
    postedAt: "2026-08-31T17:06:22-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.729.990",
    oldPrice: "5.309.999",
    offPct: "29",
    postedAt: "2026-08-31T19:05:45-03:00",
  },
  {
    title: "Monitor Valkyrie VH2714 27\" 2K QHD 200Hz GSync IPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_673237-MLA99471985408_112025-O.webp",
    affiliateUrl: "https://meli.la/2BB7USw",
    newPrice: "320.319",
    oldPrice: "415.999",
    offPct: "23",
    postedAt: "2026-08-31T19:49:59-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB RTX 5060 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663379-MLA99504065230_112025-O.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "2.129.273",
    oldPrice: "3.555.139",
    offPct: "40",
    postedAt: "2026-09-01T08:18:19-03:00",
  },
  {
    title: "Monitor Gamer ASUS TUF Gaming VG34VQL3A 34\" 2K UWQHD Curvo 180Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_682053-MLA96076033449_102025-O.webp",
    affiliateUrl: "https://meli.la/1K8xPpe",
    newPrice: "1.032.499",
    oldPrice: "1.799.999",
    offPct: "42",
    postedAt: "2026-09-01T09:04:29-03:00",
  },
  {
    title: "Smart TV Sansei 55\" LED 4K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_859796-MLA95677461150_102025-O.webp",
    affiliateUrl: "https://meli.la/1TX1TF2",
    newPrice: "659.999",
    oldPrice: "920.699",
    offPct: "28",
    postedAt: "2026-09-01T09:45:49-03:00",
  },
  {
    title: "Smart TV Noblex 50\" Roku TV Disney+ Apple TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_890284-MLA110799509116_052026-O.webp",
    affiliateUrl: "https://meli.la/1NHJWR5",
    newPrice: "525.999",
    oldPrice: "899.999",
    offPct: "41",
    postedAt: "2026-09-01T10:28:07-03:00",
  },
  {
    title: "Cafetera Nespresso Inissia Negra",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_830105-MLA115307019012_082026-O.webp",
    affiliateUrl: "https://meli.la/1BNsCJb",
    newPrice: "181.950",
    oldPrice: "363.900",
    offPct: "50",
    postedAt: "2026-09-01T11:01:39-03:00",
  },
  {
    title: "Notebook Acer Aspire 3 AMD Ryzen 7 16GB 512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_632043-MLA100053885503_122025-O.webp",
    affiliateUrl: "https://meli.la/1yArcod",
    newPrice: "1.298.999",
    oldPrice: "1.890.898",
    offPct: "31",
    postedAt: "2026-09-01T11:10:33-03:00",
  },
  {
    title: "Notebook HP 255r G10 AMD Ryzen 5 24GB 512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_610241-MLA116718262577_082026-O.webp",
    affiliateUrl: "https://meli.la/2DMUFKB",
    newPrice: "1.399.999",
    oldPrice: "1.889.999",
    offPct: "25",
    postedAt: "2026-09-01T11:52:20-03:00",
  },
  {
    title: "Amazon Kindle Paperwhite 12 Gen 16GB Waterproof",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_940632-MLA99492505934_112025-O.webp",
    affiliateUrl: "https://meli.la/2jFN7Sy",
    newPrice: "354.040",
    oldPrice: "399.990",
    offPct: "11",
    postedAt: "2026-09-01T19:28:40-03:00",
  },
  {
    title: "Consola PS5 Digital + Astro Bot + Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762299-MLA96673496657_102025-O.webp",
    affiliateUrl: "https://meli.la/2uDAPvb",
    newPrice: "1.429.899",
    oldPrice: "1.999.999",
    offPct: "28",
    postedAt: "2026-09-01T19:43:24-03:00",
  },
  {
    title: "Meta Quest 3s 128GB VR Standalone/PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_825462-MLA99524415402_122025-O.webp",
    affiliateUrl: "https://meli.la/2iUE37b",
    newPrice: "930.999",
    oldPrice: "1.175.699",
    offPct: "20",
    postedAt: "2026-09-01T20:06:15-03:00",
  },
  {
    title: "Tablet Lenovo Idea Tab 11\" 8GB 128GB + Pen + Folio Case",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_968573-MLA100675338254_122025-O.webp",
    affiliateUrl: "https://meli.la/33yLv7P",
    newPrice: "549.999",
    oldPrice: "981.747",
    offPct: "43",
    postedAt: "2026-09-01T20:33:54-03:00",
  },
  {
    title: "Combo Kit Gamer Teclado Mecánico + Mouse Óptico Level Up",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_881192-MLA99451391438_112025-O.webp",
    affiliateUrl: "https://meli.la/1fhVLQt",
    newPrice: "87.267",
    oldPrice: "127.764",
    offPct: "31",
    postedAt: "2026-09-02T08:22:54-03:00",
  },
  {
    title: "Aspiradora Robot Gadnic Navegación Inteligente Multi Superficie",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_967228-MLA110649529480_052026-O.webp",
    affiliateUrl: "https://meli.la/2z24qVM",
    newPrice: "214.049",
    oldPrice: "356.749",
    offPct: "40",
    postedAt: "2026-09-02T09:04:58-03:00",
  },
  {
    title: "Freidora de Aire Analógica Kanjihome 2.7L 1000W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_770660-MLA99934710985_112025-O.webp",
    affiliateUrl: "https://meli.la/1DZKaiR",
    newPrice: "60.149",
    oldPrice: "108.999",
    offPct: "44",
    postedAt: "2026-09-02T09:47:03-03:00",
  },
  {
    title: "Celular Samsung Galaxy A16 128GB 4GB RAM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_988202-MLA99854807973_112025-O.webp",
    affiliateUrl: "https://meli.la/16kBq7h",
    newPrice: "269.999",
    oldPrice: "469.999",
    offPct: "42",
    postedAt: "2026-09-02T10:35:41-03:00",
  },
  {
    title: "JBL Tune 720BT Auriculares Inalámbricos",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_879868-MLA102084184934_122025-O.webp",
    affiliateUrl: "https://meli.la/1ofEfCJ",
    newPrice: "100.989",
    oldPrice: "199.999",
    offPct: "49",
    postedAt: "2026-09-02T11:19:27-03:00",
  },
  {
    title: "Smart TV LG 43\" Full HD con AI HDR10 Pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_712386-MLA111283217613_052026-O.webp",
    affiliateUrl: "https://meli.la/1tURebu",
    newPrice: "492.999",
    oldPrice: "611.599",
    offPct: "19",
    postedAt: "2026-09-02T12:04:15-03:00",
  },
  {
    title: "Torre de Sonido Philips TAX5309/77",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_932624-MLA89353704770_082025-O.webp",
    affiliateUrl: "https://meli.la/1WQ29ZH",
    newPrice: "399.999",
    oldPrice: "599.999",
    offPct: "33",
    postedAt: "2026-09-02T14:41:07-03:00",
  },
  {
    title: "Cafetera Espresso Digital Unnic 20 Bares",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_861859-MLA99453476496_112025-O.webp",
    affiliateUrl: "https://meli.la/13BBAbL",
    newPrice: "195.599",
    oldPrice: "299.999",
    offPct: "34",
    postedAt: "2026-09-02T17:14:05-03:00",
  },
  {
    title: "Freezer Horizontal Gafa 316L Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_686765-MLA113913813654_072026-O.webp",
    affiliateUrl: "https://meli.la/1rpttBU",
    newPrice: "699.999",
    oldPrice: "949.443",
    offPct: "26",
    postedAt: "2026-09-02T17:15:35-03:00",
  },
  {
    title: "Mouse Gamer Havit MS1038 RGB 8000 DPI",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_697593-MLA114199215868_082026-O.webp",
    affiliateUrl: "https://meli.la/2F5Fxgo",
    newPrice: "13.999",
    oldPrice: "24.999",
    offPct: "44",
    postedAt: "2026-09-02T18:27:13-03:00",
  },
  {
    title: "Silla Gamer Nictom SG01 Ergonómica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728755-MLA113984192350_072026-O.webp",
    affiliateUrl: "https://meli.la/1ExfY7z",
    newPrice: "184.999",
    oldPrice: "249.999",
    offPct: "26",
    postedAt: "2026-09-02T19:06:38-03:00",
  },
  {
    title: "Auriculares De Estudio Beyerdynamic DT 270 Pro Compact",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_719335-MLA108238315016_032026-O.webp",
    affiliateUrl: "https://meli.la/2sT5VGc",
    newPrice: "260.010",
    oldPrice: "346.680",
    offPct: "25",
    postedAt: "2026-09-02T19:49:55-03:00",
  },
  {
    title: "Teclado Mecánico Gamer Havit KB10L Pro-SP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_739949-MLA115092423229_072026-O.webp",
    affiliateUrl: "https://meli.la/1qUCKKF",
    newPrice: "49.999",
    oldPrice: "59.999",
    offPct: "16",
    postedAt: "2026-09-02T19:53:49-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim 1TB + Joystick + 1 Juego",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637688-MLA100002742147_112025-O.webp",
    affiliateUrl: "https://meli.la/1FntsbN",
    newPrice: "648.050",
    oldPrice: "997.000",
    offPct: "35",
    postedAt: "2026-09-03T08:15:29-03:00",
  },
  {
    title: "Hidrolavadora Trent Move 1600W 1885 PSI",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_695425-MLA99379266330_112025-O.webp",
    affiliateUrl: "https://meli.la/2NNfHZQ",
    newPrice: "126.040",
    oldPrice: "399.999",
    offPct: "68",
    postedAt: "2026-09-03T08:54:22-03:00",
  },
  {
    title: "Nebulizador Piston Portátil Silencioso Femmto",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_872500-MLA92882910515_092025-O.webp",
    affiliateUrl: "https://meli.la/23HUBef",
    newPrice: "39.999",
    oldPrice: "79.999",
    offPct: "50",
    postedAt: "2026-09-03T09:39:28-03:00",
  },
  {
    title: "Máquina Cortar Pelo Profesional Wmark NG-X1SET",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_766606-MLA106533222186_022026-O.webp",
    affiliateUrl: "https://meli.la/2HzZYNo",
    newPrice: "225.990",
    oldPrice: "299.000",
    offPct: "24",
    postedAt: "2026-09-03T10:20:45-03:00",
  },
  {
    title: "Pava Eléctrica Digital Novohome 2L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_703421-MLA104225933254_012026-O.webp",
    affiliateUrl: "https://meli.la/1qXNweU",
    newPrice: "44.399",
    oldPrice: "85.990",
    offPct: "48",
    postedAt: "2026-09-03T11:02:58-03:00",
  },
  {
    title: "Impresora HP Smart Tank 210 Sistema Continuo Wi-Fi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_804138-MLA114374992867_072026-O.webp",
    affiliateUrl: "https://meli.la/34fW3wn",
    newPrice: "304.999",
    oldPrice: "379.999",
    offPct: "19",
    postedAt: "2026-09-03T11:42:57-03:00",
  },
  {
    title: "Reloj Inteligente Xiaomi Redmi Watch 6",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_719429-MLA109950484140_042026-O.webp",
    affiliateUrl: "https://meli.la/1jaooAN",
    newPrice: "182.999",
    oldPrice: "249.999",
    offPct: "26",
    postedAt: "2026-09-03T12:03:22-03:00",
  },
  {
    title: "Monitor Gamer Level Up 27\" Curvo 200Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_798594-MLA115400825174_082026-O.webp",
    affiliateUrl: "https://meli.la/1Tb4CZF",
    newPrice: "294.975",
    oldPrice: "549.999",
    offPct: "46",
    postedAt: "2026-09-03T15:17:51-03:00",
  },
  {
    title: "Gabinete Raptor Nova Prime RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_948396-MLA95532818214_102025-O.webp",
    affiliateUrl: "https://meli.la/1akRynZ",
    newPrice: "59.784",
    oldPrice: "99.999",
    offPct: "40",
    postedAt: "2026-09-03T15:59:09-03:00",
  },
  {
    title: "Teclado Mecánico Inalámbrico Xtrike Me GK-995W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_707204-MLA99969853091_112025-O.webp",
    affiliateUrl: "https://meli.la/1XM8dKT",
    newPrice: "43.649",
    oldPrice: "79.999",
    offPct: "45",
    postedAt: "2026-09-03T16:02:28-03:00",
  },
  {
    title: "Auriculares JBL Quantum 100M2 Headset Negro Gamer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_964214-MLA99991757979_112025-O.webp",
    affiliateUrl: "https://meli.la/1BjK1z9",
    newPrice: "77.599",
    oldPrice: "89.999",
    offPct: "13",
    postedAt: "2026-09-03T19:02:25-03:00",
  },
  {
    title: "Silla Gamer Alpina Ergonómica ft-088",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_665062-MLA100000173305_112025-O.webp",
    affiliateUrl: "https://meli.la/1PZmsVB",
    newPrice: "213.000",
    oldPrice: "340.000",
    offPct: "37",
    postedAt: "2026-09-03T19:43:39-03:00",
  },
  {
    title: "Monitor Samsung 24 Gamer S3 S30GD Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_918310-MLA99927876503_112025-O.webp",
    affiliateUrl: "https://meli.la/23zeYi7",
    newPrice: "170.999",
    oldPrice: "249.999",
    offPct: "31",
    postedAt: "2026-09-04T08:33:18-03:00",
  },
  {
    title: "Notebook EXO MCF T2-37",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_903432-MLA99483314042_112025-O.webp",
    affiliateUrl: "https://meli.la/22H78FX",
    newPrice: "332.999",
    oldPrice: "569.999",
    offPct: "41",
    postedAt: "2026-09-04T09:14:38-03:00",
  },
  {
    title: "PC Gamer Armada Completa AMD Ryzen 7 5700G",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892795-MLA95502865654_102025-O.webp",
    affiliateUrl: "https://meli.la/29NDAm6",
    newPrice: "910.894",
    oldPrice: "1.668.799",
    offPct: "45",
    postedAt: "2026-09-04T09:55:40-03:00",
  },
  {
    title: "Smart TV 43\" TCL QLED 43S5K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_608008-MLA111568871398_062026-O.webp",
    affiliateUrl: "https://meli.la/2PPhFjF",
    newPrice: "459.899",
    oldPrice: "539.999",
    offPct: "14",
    postedAt: "2026-09-04T10:37:36-03:00",
  },
  {
    title: "Freezer Horizontal Philco 99L Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_890979-MLA106903487658_022026-O.webp",
    affiliateUrl: "https://meli.la/1niUk1F",
    newPrice: "435.999",
    oldPrice: "569.799",
    offPct: "23",
    postedAt: "2026-09-04T11:18:38-03:00",
  },
  {
    title: "Lavarropas Inverter Midea 8kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_665361-MLA96864371765_102025-O.webp",
    affiliateUrl: "https://meli.la/1Mzo768",
    newPrice: "617.599",
    oldPrice: "946.999",
    offPct: "34",
    postedAt: "2026-09-04T11:59:37-03:00",
  },
  {
    title: "Smart TV Philips 40\" HD Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_757937-MLA99477053774_112025-O.webp",
    affiliateUrl: "https://meli.la/2eJ62GR",
    newPrice: "392.945",
    oldPrice: "514.599",
    offPct: "23",
    postedAt: "2026-09-04T12:42:49-03:00",
  },
  {
    title: "Notebook Asus VivoBook Go 15 Ryzen 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_652024-MLA107245126123_022026-O.webp",
    affiliateUrl: "https://meli.la/2s678Er",
    newPrice: "945.999",
    oldPrice: "1.963.498",
    offPct: "51",
    postedAt: "2026-09-04T13:23:35-03:00",
  },
  {
    title: "Bundle Logitech G Volante G29 PS/PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_974490-MLA99860664763_112025-O.webp",
    affiliateUrl: "https://meli.la/1NqVdCE",
    newPrice: "619.871",
    oldPrice: "867.795",
    offPct: "28",
    postedAt: "2026-09-04T15:16:35-03:00",
  },
  {
    title: "Smart TV 65\" Samsung Crystal UHD 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_816045-MLA99935757295_112025-O.webp",
    affiliateUrl: "https://meli.la/11Pi96D",
    newPrice: "1.217.899",
    oldPrice: "1.699.999",
    offPct: "28",
    postedAt: "2026-09-04T15:35:18-03:00",
  },
  {
    title: "Notebook Acer Aspire Go 15 Ryzen 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_876025-MLA111198115363_052026-O.webp",
    affiliateUrl: "https://meli.la/1LvTEMc",
    newPrice: "1.234.999",
    oldPrice: "1.901.238",
    offPct: "35",
    postedAt: "2026-09-04T16:42:45-03:00",
  },
  {
    title: "Monitor Gamer Gigabyte 24.5\" GS25F14",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_907845-MLA107526357970_032026-O.webp",
    affiliateUrl: "https://meli.la/23SgBhM",
    newPrice: "199.999",
    oldPrice: "399.999",
    offPct: "50",
    postedAt: "2026-09-04T16:49:12-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Philco 3800W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987855-MLA111945222829_052026-O.webp",
    affiliateUrl: "https://meli.la/1eZ4zaF",
    newPrice: "799.999",
    oldPrice: "1.399.999",
    offPct: "42",
    postedAt: "2026-09-04T18:14:22-03:00",
  },
  {
    title: "Smart TV TCL QLED 55\" 4K 120Hz Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801835-MLA96126700023_102025-O.webp",
    affiliateUrl: "https://meli.la/1skqU94",
    newPrice: "799.999",
    oldPrice: "1.359.999",
    offPct: "41",
    postedAt: "2026-09-04T18:55:47-03:00",
  },
  {
    title: "JBL Boombox 3 Parlante Bluetooth",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_955498-MLA99948623081_112025-O.webp",
    affiliateUrl: "https://meli.la/1ZwU3v2",
    newPrice: "619.379",
    oldPrice: "1.259.999",
    offPct: "50",
    postedAt: "2026-09-04T19:11:27-03:00",
  },
  {
    title: "Freezer Horizontal Gafa 200L Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_926772-MLA116051897475_082026-O.webp",
    affiliateUrl: "https://meli.la/2NKjTfY",
    newPrice: "535.000",
    oldPrice: "772.232",
    offPct: "30",
    postedAt: "2026-09-04T19:26:09-03:00",
  },
  {
    title: "Soldadora Logus Lite SMLL-120SG",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_969052-MLA114423625724_082026-O.webp",
    affiliateUrl: "https://meli.la/1GAx6Qz",
    newPrice: "173.630",
    oldPrice: "305.998",
    offPct: "43",
    postedAt: "2026-09-04T19:29:03-03:00",
  },
  {
    title: "Nintendo Switch 2 Consola 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_788400-MLA99958400949_112025-O.webp",
    affiliateUrl: "https://meli.la/28gHdKR",
    newPrice: "1.160.000",
    oldPrice: "1.699.999",
    offPct: "32",
    postedAt: "2026-09-04T20:14:55-03:00",
  },
  {
    title: "Consola PS5 Digital + Astro Bot + Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762299-MLA96673496657_102025-O.webp",
    affiliateUrl: "https://meli.la/2uDAPvb",
    newPrice: "1.432.499",
    oldPrice: "1.499.999",
    offPct: "5",
    postedAt: "2026-09-04T20:16:38-03:00",
  },
  {
    title: "Monitor Gamer Gigabyte 24.5\" GS25F14",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_907845-MLA107526357970_032026-O.webp",
    affiliateUrl: "https://meli.la/23SgBhM",
    newPrice: "199.999",
    oldPrice: "399.999",
    offPct: "50",
    postedAt: "2026-09-05T08:34:52-03:00",
  },
  {
    title: "Smart TV TCL QLED 55\" 4K 120Hz Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801835-MLA96126700023_102025-O.webp",
    affiliateUrl: "https://meli.la/1skqU94",
    newPrice: "799.999",
    oldPrice: "1.359.999",
    offPct: "41",
    postedAt: "2026-09-05T09:16:36-03:00",
  },
  {
    title: "Nintendo Switch 2 Consola 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_788400-MLA99958400949_112025-O.webp",
    affiliateUrl: "https://meli.la/28gHdKR",
    newPrice: "1.160.000",
    oldPrice: "1.699.999",
    offPct: "32",
    postedAt: "2026-09-05T09:57:20-03:00",
  },
  {
    title: "Notebook Acer Aspire Go 15 Ryzen 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_876025-MLA111198115363_052026-O.webp",
    affiliateUrl: "https://meli.la/1LvTEMc",
    newPrice: "1.234.999",
    oldPrice: "1.901.238",
    offPct: "35",
    postedAt: "2026-09-05T10:36:34-03:00",
  },
  {
    title: "Consola PS5 Digital + Astro Bot + Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762299-MLA96673496657_102025-O.webp",
    affiliateUrl: "https://meli.la/2uDAPvb",
    newPrice: "1.432.499",
    oldPrice: "1.499.999",
    offPct: "5",
    postedAt: "2026-09-05T11:17:04-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Philco 3800W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987855-MLA111945222829_052026-O.webp",
    affiliateUrl: "https://meli.la/1eZ4zaF",
    newPrice: "799.999",
    oldPrice: "1.399.999",
    offPct: "42",
    postedAt: "2026-09-05T11:56:12-03:00",
  },
  {
    title: "Freidora de Aire Novohome 7L Digital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_939491-MLA112941234645_062026-O.webp",
    affiliateUrl: "https://meli.la/1esd9Ux",
    newPrice: "114.990",
    oldPrice: "296.979",
    offPct: "61",
    postedAt: "2026-09-05T15:57:38-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED Q6F 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "899.999",
    oldPrice: "1.099.999",
    offPct: "18",
    postedAt: "2026-09-05T16:47:31-03:00",
  },
  {
    title: "Notebook HP 255r G10 Ryzen 7 16GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_730278-MLA102672162393_122025-O.webp",
    affiliateUrl: "https://meli.la/2Y9NQAR",
    newPrice: "1.150.419",
    oldPrice: "2.606.998",
    offPct: "55",
    postedAt: "2026-09-05T17:27:52-03:00",
  },
  {
    title: "Notebook Asus VivoBook 16 Ryzen 7 16GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_814894-MLA111083832190_052026-O.webp",
    affiliateUrl: "https://meli.la/1FRtquh",
    newPrice: "1.506.999",
    oldPrice: "2.402.398",
    offPct: "37",
    postedAt: "2026-09-05T18:08:15-03:00",
  },
  {
    title: "Control DualSense Edge PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_995522-MLA82310242505_022025-O.webp",
    affiliateUrl: "https://meli.la/1HUxEyr",
    newPrice: "447.899",
    oldPrice: "559.999",
    offPct: "20",
    postedAt: "2026-09-05T19:40:52-03:00",
  },
  {
    title: "Control DualSense PS5 Edición Limitada 30 Años",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_679016-MLA99880015379_112025-O.webp",
    affiliateUrl: "https://meli.la/1SVZhme",
    newPrice: "399.999",
    oldPrice: "399.999",
    offPct: "0",
    postedAt: "2026-09-06T08:17:41-03:00",
  },
  {
    title: "Aspiradora Robot Xiaomi Vacuum H50",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_779219-MLA110348183166_052026-O.webp",
    affiliateUrl: "https://meli.la/246695Y",
    newPrice: "779.999",
    oldPrice: "1.019.999",
    offPct: "23",
    postedAt: "2026-09-06T11:53:41-03:00",
  },
  {
    title: "Notebook Lenovo IdeaPad 1 15.6\" Celeron",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_818976-MLA99992613487_112025-O.webp",
    affiliateUrl: "https://meli.la/1m9zm51",
    newPrice: "634.499",
    oldPrice: "1.024.647",
    offPct: "38",
    postedAt: "2026-09-06T12:00:12-03:00",
  },
  {
    title: "Cinta Caminadora Eléctrica Enerfit 735",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_742698-MLA100041243345_122025-O.webp",
    affiliateUrl: "https://meli.la/1bphiBo",
    newPrice: "535.696",
    oldPrice: "1.271.275",
    offPct: "57",
    postedAt: "2026-09-06T12:12:39-03:00",
  },
  {
    title: "Compresor de Aire 50L Maneko",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_800293-MLA115703987680_092026-O.webp",
    affiliateUrl: "https://meli.la/1tBqAfz",
    newPrice: "319.130",
    oldPrice: "470.000",
    offPct: "32",
    postedAt: "2026-09-06T12:53:24-03:00",
  },
  {
    title: "Aspiradora TP-Link Tapo RV20 MAX PLUS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_777217-MLA96905855908_112025-O.webp",
    affiliateUrl: "https://meli.la/1wRTtJR",
    newPrice: "382.946",
    oldPrice: "660.092",
    offPct: "41",
    postedAt: "2026-09-06T13:33:19-03:00",
  },
  {
    title: "Freidora Eléctrica Comercial 12L Novohome",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_824804-MLA113399076971_062026-O.webp",
    affiliateUrl: "https://meli.la/1qXpDYw",
    newPrice: "150.099",
    oldPrice: "199.990",
    offPct: "24",
    postedAt: "2026-09-06T14:14:04-03:00",
  },
  {
    title: "Smart TV Philco 55\" 4K UHD Google TV WiFi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_709413-MLA99902922317_112025-O.webp",
    affiliateUrl: "https://meli.la/1Ai29vW",
    newPrice: "636.099",
    oldPrice: "862.999",
    offPct: "26",
    postedAt: "2026-09-06T17:22:15-03:00",
  },
  {
    title: "Antena Starlink Mini Satelital Kit Car 12/24V",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_832862-MLA116944809109_082026-O.webp",
    affiliateUrl: "https://meli.la/2XhZ3Mq",
    newPrice: "387.903",
    oldPrice: "474.050",
    offPct: "18",
    postedAt: "2026-09-06T18:04:29-03:00",
  },
  {
    title: "Smart TV Roku TV Noblex FHD 43\"",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_662320-MLA110709001937_042026-O.webp",
    affiliateUrl: "https://meli.la/2LYyr3Q",
    newPrice: "389.599",
    oldPrice: "659.999",
    offPct: "40",
    postedAt: "2026-09-06T18:42:52-03:00",
  },
  {
    title: "Notebook HP 15-fd0331la Intel Core 3 8GB 512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_899224-MLA108576942549_032026-O.webp",
    affiliateUrl: "https://meli.la/1xNs8Ek",
    newPrice: "937.199",
    oldPrice: "1.899.999",
    offPct: "50",
    postedAt: "2026-09-07T08:25:14-03:00",
  },
  {
    title: "Bicicleta Spinning Shock Rider Profesional Energy Fit",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641627-MLA116701210345_082026-O.webp",
    affiliateUrl: "https://meli.la/2fap6Xp",
    newPrice: "497.000",
    oldPrice: "700.000",
    offPct: "29",
    postedAt: "2026-09-07T09:13:23-03:00",
  },
  {
    title: "Smart TV Samsung 65\" 4K UHD HDR PurColor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_826594-MLA105112585900_012026-O.webp",
    affiliateUrl: "https://meli.la/16Tnkzz",
    newPrice: "1.199.999",
    oldPrice: "1.559.999",
    offPct: "23",
    postedAt: "2026-09-07T09:44:33-03:00",
  },
  {
    title: "Lavarropas Samsung Inverter Carga Frontal 9.5kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_646739-MLA108870024921_032026-O.webp",
    affiliateUrl: "https://meli.la/2kevoRH",
    newPrice: "1.009.499",
    oldPrice: "1.345.999",
    offPct: "25",
    postedAt: "2026-09-07T10:16:51-03:00",
  },
  {
    title: "Control DualSense PS5 Volcanic Rojo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_944000-MLA99504547436_112025-O.webp",
    affiliateUrl: "https://meli.la/1g6UGcu",
    newPrice: "163.499",
    oldPrice: "249.999",
    offPct: "34",
    postedAt: "2026-09-07T10:47:39-03:00",
  },
  {
    title: "Aspiradora Robot Suono LaserPlus LiDAR 5000Pa",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_708182-MLA96662694332_112025-O.webp",
    affiliateUrl: "https://meli.la/1YgrrRA",
    newPrice: "275.599",
    oldPrice: "435.499",
    offPct: "36",
    postedAt: "2026-09-07T11:17:52-03:00",
  },
  {
    title: "Bicicleta MTB Aluminio Ghepard X2.0 Rodado 29",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_976958-MLA114676272126_082026-O.webp",
    affiliateUrl: "https://meli.la/1cbSHm5",
    newPrice: "226.316",
    oldPrice: "549.999",
    offPct: "58",
    postedAt: "2026-09-07T11:47:56-03:00",
  },
  {
    title: "Kit 2 Cámaras Seguridad Geotek IP 6MP WiFi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_938850-MLA105817489052_022026-O.webp",
    affiliateUrl: "https://meli.la/2Q8DFi6",
    newPrice: "123.556",
    oldPrice: "199.999",
    offPct: "38",
    postedAt: "2026-09-07T12:08:47-03:00",
  },
  {
    title: "Aire Acondicionado Split Samsung Inverter 4500F Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_837848-MLA104256824673_012026-O.webp",
    affiliateUrl: "https://meli.la/2e4nezK",
    newPrice: "1.105.837",
    oldPrice: "1.899.999",
    offPct: "41",
    postedAt: "2026-09-07T12:19:23-03:00",
  },
  {
    title: "Parlante Portátil Soundcore by Anker Select 3",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_790884-MLA111406179517_052026-O.webp",
    affiliateUrl: "https://meli.la/2qMM2wY",
    newPrice: "53.990",
    oldPrice: "155.990",
    offPct: "65",
    postedAt: "2026-09-07T15:38:12-03:00",
  },
  {
    title: "Monopatín Eléctrico Logus L6 350W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_948237-MLA116667790695_082026-O.webp",
    affiliateUrl: "https://meli.la/1gpD7bd",
    newPrice: "497.523",
    oldPrice: "998.999",
    offPct: "50",
    postedAt: "2026-09-07T16:15:47-03:00",
  },
  {
    title: "Termotanque a Gas Multigas Señorial 85L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_706798-MLA97509884274_112025-O.webp",
    affiliateUrl: "https://meli.la/32LtPmK",
    newPrice: "430.541",
    oldPrice: "545.690",
    offPct: "21",
    postedAt: "2026-09-07T16:22:19-03:00",
  },
  {
    title: "Dispenser de Agua Frío/Calor Frimax Premium",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_922652-MLA117140597243_092026-O.webp",
    affiliateUrl: "https://meli.la/2NR8NpP",
    newPrice: "266.499",
    oldPrice: "409.999",
    offPct: "35",
    postedAt: "2026-09-07T16:42:31-03:00",
  },
  {
    title: "Freezer De Pozo Telefunken 50L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_622145-MLA99929754875_112025-O.webp",
    affiliateUrl: "https://meli.la/2GFsLbo",
    newPrice: "321.503",
    oldPrice: "509.999",
    offPct: "36",
    postedAt: "2026-09-07T17:20:46-03:00",
  },
  {
    title: "Monitor Gamer Samsung 22\" Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641204-MLA100016236545_122025-O.webp",
    affiliateUrl: "https://meli.la/2EyYGLm",
    newPrice: "154.899",
    oldPrice: "249.999",
    offPct: "38",
    postedAt: "2026-09-07T18:00:25-03:00",
  },
  {
    title: "Tablet Xiaomi Redmi Pad 2 11\" 128GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_975815-MLA99510216084_112025-O.webp",
    affiliateUrl: "https://meli.la/1HSpdAY",
    newPrice: "399.999",
    oldPrice: "890.000",
    offPct: "55",
    postedAt: "2026-09-07T18:21:12-03:00",
  },
  {
    title: "Disco Duro Externo Seagate Expansion 4TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_764965-MLA95705979678_102025-O.webp",
    affiliateUrl: "https://meli.la/1uC32HS",
    newPrice: "308.999",
    oldPrice: "372.576",
    offPct: "17",
    postedAt: "2026-09-07T19:00:31-03:00",
  },
  {
    title: "Pistola Masajeadora Gadnic 30 Velocidades",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_978462-MLA113987338714_072026-O.webp",
    affiliateUrl: "https://meli.la/1CpvjBH",
    newPrice: "73.539",
    oldPrice: "120.899",
    offPct: "39",
    postedAt: "2026-09-07T19:19:56-03:00",
  },
  {
    title: "PC de Escritorio Completa i5 16GB 240GB + Monitor 19\"",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_698308-MLA98501862216_112025-O.webp",
    affiliateUrl: "https://meli.la/1uQiDtT",
    newPrice: "572.828",
    oldPrice: "1.208.078",
    offPct: "52",
    postedAt: "2026-09-07T19:22:31-03:00",
  },
  {
    title: "Impresora Multifunción Pantum M6559NW WiFi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_631449-MLA108015890067_032026-O.webp",
    affiliateUrl: "https://meli.la/2LDjirF",
    newPrice: "261.998",
    oldPrice: "475.999",
    offPct: "44",
    postedAt: "2026-09-07T19:46:13-03:00",
  },
  {
    title: "Placa de Video Asus Prime RTX 5060 Ti OC 8GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_645077-MLA96868694463_102025-O.webp",
    affiliateUrl: "https://meli.la/1eH5ncA",
    newPrice: "965.092",
    oldPrice: "1.499.999",
    offPct: "35",
    postedAt: "2026-09-07T20:01:47-03:00",
  },
  {
    title: "Parlante Bluetooth Aiwa Portátil 80W Mega Bass",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_951630-MLA106982036286_022026-O.webp",
    affiliateUrl: "https://meli.la/2m2fLi7",
    newPrice: "166.299",
    oldPrice: "336.149",
    offPct: "50",
    postedAt: "2026-09-08T08:18:34-03:00",
  },
  {
    title: "Consola Nintendo Switch 2",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_788400-MLA99958400949_112025-O.webp",
    affiliateUrl: "https://meli.la/2TqsLsm",
    newPrice: "1.499.999",
    oldPrice: "1.699.999",
    offPct: "11",
    postedAt: "2026-09-08T08:34:19-03:00",
  },
  {
    title: "Cocina Multigas Drean 60cm Inox con Display",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_917626-MLA104282339258_012026-O.webp",
    affiliateUrl: "https://meli.la/2e9ztww",
    newPrice: "1.259.999",
    oldPrice: "1.935.998",
    offPct: "34",
    postedAt: "2026-09-08T08:37:34-03:00",
  },
  {
    title: "Xiaomi TV Box S 3rd Gen 32GB/2GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_980909-MLA99852696239_112025-O.webp",
    affiliateUrl: "https://meli.la/2gCBm4o",
    newPrice: "174.600",
    oldPrice: "268.616",
    offPct: "35",
    postedAt: "2026-09-08T09:24:12-03:00",
  },
  {
    title: 'Smart TV Samsung 65" QLED 4K QN65Q6FAAGCZB',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_986582-MLA113362216941_062026-O.webp",
    affiliateUrl: "https://meli.la/2sq4PA4",
    newPrice: "1.353.149",
    oldPrice: "2.399.999",
    offPct: "43",
    postedAt: "2026-09-08T09:27:04-03:00",
  },
  {
    title: 'Smart TV Samsung 50" UHD 4K 50U8000F',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813072-MLA115849865992_092026-O.webp",
    affiliateUrl: "https://meli.la/2qa9jL5",
    newPrice: "699.999",
    oldPrice: "917.999",
    offPct: "23",
    postedAt: "2026-09-08T10:10:56-03:00",
  },
  {
    title: "Auriculares Gamer Logitech G435 Wireless",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_697638-MLA99515510390_112025-O.webp",
    affiliateUrl: "https://meli.la/2iowCR3",
    newPrice: "177.338",
    oldPrice: "292.224",
    offPct: "39",
    postedAt: "2026-09-08T10:43:29-03:00",
  },
  {
    title: "Monitor Gaming Xiaomi G24i 200Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_778222-MLA100027334288_122025-O.webp",
    affiliateUrl: "https://meli.la/1GAyhFf",
    newPrice: "244.499",
    oldPrice: "379.999",
    offPct: "35",
    postedAt: "2026-09-08T10:44:57-03:00",
  },
  {
    title: 'Smart TV Samsung 50" Crystal UHD 4K UN50DU7000',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_632846-MLA99936966813_112025-O.webp",
    affiliateUrl: "https://meli.la/1nABcrb",
    newPrice: "711.780",
    oldPrice: "1.999.999",
    offPct: "64",
    postedAt: "2026-09-08T12:30:36-03:00",
  },
  {
    title: 'Smart TV Samsung 43" FHD 43F6000',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_781807-MLA95283852822_102025-O.webp",
    affiliateUrl: "https://meli.la/2PgFpcG",
    newPrice: "454.999",
    oldPrice: "599.999",
    offPct: "24",
    postedAt: "2026-09-08T12:31:41-03:00",
  },
  {
    title: "Silla Gamer Cougar Fusion Ex",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_622518-MLA115722874507_082026-O.webp",
    affiliateUrl: "https://meli.la/2DevJ4S",
    newPrice: "259.999",
    oldPrice: "399.999",
    offPct: "35",
    postedAt: "2026-09-08T15:55:22-03:00",
  },
  {
    title: 'Smart TV Led TCL 65" V6C UHD Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_861101-MLA110273924557_042026-O.webp",
    affiliateUrl: "https://meli.la/1ShQsft",
    newPrice: "1.050.799",
    oldPrice: "1.599.999",
    offPct: "34",
    postedAt: "2026-09-08T15:56:57-03:00",
  },
  {
    title: "Silla Gamer Nictom Pro Pc Ergonómica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845201-MLA113985074882_072026-O.webp",
    affiliateUrl: "https://meli.la/1Q8auWM",
    newPrice: "219.999",
    oldPrice: "449.999",
    offPct: "51",
    postedAt: "2026-09-08T16:43:48-03:00",
  },
  {
    title: 'Monitor Gamer Level Up 27" Curvo 200Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_798594-MLA115400825174_082026-O.webp",
    affiliateUrl: "https://meli.la/1Tb4CZF",
    newPrice: "294.975",
    oldPrice: "549.999",
    offPct: "46",
    postedAt: "2026-09-08T16:44:39-03:00",
  },
  {
    title: 'Monitor Gamer ASRock Challenger CL25FFA 24.5"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728524-MLA100464313074_122025-O.webp",
    affiliateUrl: "https://meli.la/1i4UDgo",
    newPrice: "179.999",
    oldPrice: "339.999",
    offPct: "47",
    postedAt: "2026-09-08T16:45:28-03:00",
  },
  {
    title: "Teclado Mecánico Gamer Havit KB10L Pro-SP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_739949-MLA115092423229_072026-O.webp",
    affiliateUrl: "https://meli.la/1qUCKKF",
    newPrice: "32.999",
    oldPrice: "59.999",
    offPct: "45",
    postedAt: "2026-09-08T16:46:25-03:00",
  },
  {
    title: 'Smart TV Noblex 75" 4K LED Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_829456-MLA99524474450_122025-O.webp",
    affiliateUrl: "https://meli.la/2H6Yy1Y",
    newPrice: "1.529.899",
    oldPrice: "1.999.999",
    offPct: "23",
    postedAt: "2026-09-08T16:47:17-03:00",
  },
  {
    title: 'Smart TV Hisense 50" 50A4NV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_676272-MLA108106492272_032026-O.webp",
    affiliateUrl: "https://meli.la/1k1jmkL",
    newPrice: "533.599",
    oldPrice: "661.999",
    offPct: "19",
    postedAt: "2026-09-08T16:48:20-03:00",
  },
  {
    title: 'Smart TV Philco 43" PLD43FS24VH',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_816219-MLA99953477533_112025-O.webp",
    affiliateUrl: "https://meli.la/1UrjMw7",
    newPrice: "399.999",
    oldPrice: "799.999",
    offPct: "50",
    postedAt: "2026-09-08T16:49:18-03:00",
  },
  {
    title: 'Smart TV Sansei 55" LED 4K Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_859796-MLA95677461150_102025-O.webp",
    affiliateUrl: "https://meli.la/1TX1TF2",
    newPrice: "616.999",
    oldPrice: "920.699",
    offPct: "32",
    postedAt: "2026-09-08T16:50:12-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24GS60F-B",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "211.389",
    oldPrice: "254.476",
    offPct: "16",
    postedAt: "2026-09-08T17:38:54-03:00",
  },
  {
    title: "Memoria RAM DDR4 Kingdian 16GB 3200MHz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_954180-MLA99988530147_112025-O.webp",
    affiliateUrl: "https://meli.la/11Qwxys",
    newPrice: "189.149",
    oldPrice: "300.000",
    offPct: "36",
    postedAt: "2026-09-08T17:39:50-03:00",
  },
  {
    title: "Silla Gamer Con Luces LED",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_704523-MLA95696481722_102025-O.webp",
    affiliateUrl: "https://meli.la/2XyT379",
    newPrice: "189.999",
    oldPrice: "269.999",
    offPct: "29",
    postedAt: "2026-09-08T17:40:49-03:00",
  },
  {
    title: 'Smart TV Kanji 50" QLED 4K UHD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_699722-MLA107761789868_032026-O.webp",
    affiliateUrl: "https://meli.la/1rnLSpE",
    newPrice: "532.172",
    oldPrice: "666.999",
    offPct: "20",
    postedAt: "2026-09-08T17:41:42-03:00",
  },
  {
    title: 'Smart TV Noblex 40" Roku TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_841735-MLA110793474055_042026-O.webp",
    affiliateUrl: "https://meli.la/2jR5qpe",
    newPrice: "366.599",
    oldPrice: "449.999",
    offPct: "18",
    postedAt: "2026-09-08T17:42:37-03:00",
  },
  {
    title: 'Monitor Gamer Samsung Odyssey OLED G5 27"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_814343-MLA112767436142_062026-O.webp",
    affiliateUrl: "https://meli.la/1inzT3G",
    newPrice: "903.167",
    oldPrice: "1.199.999",
    offPct: "24",
    postedAt: "2026-09-08T19:24:32-03:00",
  },
  {
    title: 'Smart TV Hisense 43" Q6QV QLED 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_677642-MLA92680388687_092025-O.webp",
    affiliateUrl: "https://meli.la/2ZzB2CU",
    newPrice: "566.999",
    oldPrice: "784.299",
    offPct: "27",
    postedAt: "2026-09-08T19:25:31-03:00",
  },
  {
    title: "Memoria RAM DDR4 Kingdian 8GB 3200MHz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_866861-MLA113924720241_062026-O.webp",
    affiliateUrl: "https://meli.la/2xmgqmR",
    newPrice: "111.645",
    oldPrice: "249.999",
    offPct: "55",
    postedAt: "2026-09-08T19:26:24-03:00",
  },
  {
    title: 'Monitor Gamer Gigabyte GS27QA 27" QHD 180Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_944335-MLA82415934409_022025-O.webp",
    affiliateUrl: "https://meli.la/1nCTCTa",
    newPrice: "415.199",
    oldPrice: "549.999",
    offPct: "24",
    postedAt: "2026-09-08T19:27:44-03:00",
  },
  {
    title: "Silla Gamer Corsair TC100 Relaxed",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_994900-MLA100006936639_122025-O.webp",
    affiliateUrl: "https://meli.la/2noBZBp",
    newPrice: "600.000",
    oldPrice: "600.000",
    offPct: "0",
    postedAt: "2026-09-09T08:40:40-03:00",
  },
  {
    title: "Auriculares Razer Blackshark V3 Wireless",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_790278-MLA102205734370_122025-O.webp",
    affiliateUrl: "https://meli.la/1SBkjog",
    newPrice: "298.395",
    oldPrice: "697.999",
    offPct: "57",
    postedAt: "2026-09-09T08:40:40-03:00",
  },
  {
    title: 'Televisor LG NanoCell AI 55" Smart 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919486-MLA112316627188_062026-O.webp",
    affiliateUrl: "https://meli.la/2nCudaK",
    newPrice: "899.999",
    oldPrice: "1.154.999",
    offPct: "22",
    postedAt: "2026-09-09T08:43:18-03:00",
  },
  {
    title: 'Smart TV RCA 55" LED Google TV 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_998055-MLA98258465709_112025-O.webp",
    affiliateUrl: "https://meli.la/2xsJEYR",
    newPrice: "694.599",
    oldPrice: "919.999",
    offPct: "24",
    postedAt: "2026-09-09T08:44:30-03:00",
  },
  {
    title: "Notebook Gamer ASUS ROG Strix G16",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892514-MLA100014561565_122025-O.webp",
    affiliateUrl: "https://meli.la/1fz95cW",
    newPrice: "3.599.900",
    oldPrice: "6.043.487",
    offPct: "24",
    postedAt: "2026-09-09T09:10:49-03:00",
  },
  {
    title: "Auriculares Shokz Sport OpenMove",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_803122-MLA99949138607_112025-O.webp",
    affiliateUrl: "https://meli.la/1vgyado",
    newPrice: "148.799",
    oldPrice: "279.990",
    offPct: "46",
    postedAt: "2026-09-09T09:41:12-03:00",
  },
  {
    title: 'Smart TV Philips 43" LED Full HD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_924223-MLA99850743303_112025-O.webp",
    affiliateUrl: "https://meli.la/1V7Ke9H",
    newPrice: "429.999",
    oldPrice: "560.299",
    offPct: "23",
    postedAt: "2026-09-09T10:14:00-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700G Armada",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748643-MLA117243371601_092026-O.webp",
    affiliateUrl: "https://meli.la/21sAMAV",
    newPrice: "782.303",
    oldPrice: "1.499.999",
    offPct: "47",
    postedAt: "2026-09-09T10:45:00-03:00",
  },
  {
    title: 'Smart TV Samsung 75" QLED 4K Q7F',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_751811-MLA99979895739_112025-O.webp",
    affiliateUrl: "https://meli.la/1Kw4jwr",
    newPrice: "1.999.999",
    oldPrice: "2.599.999",
    offPct: "23",
    postedAt: "2026-09-09T11:11:00-03:00",
  },
  {
    title: "Consola PlayStation 5 Pro CFI-7020 2TB Digital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892350-MLA99979858751_112025-O.webp",
    affiliateUrl: "https://meli.la/2Sm9w1m",
    newPrice: "2.600.000",
    oldPrice: "2.600.000",
    offPct: "0",
    postedAt: "2026-09-09T11:37:00-03:00",
  },
  {
    title: "Consola Xbox Series X 1TB con Lector de Disco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_942133-MLA74651936102_022024-O.webp",
    affiliateUrl: "https://meli.la/2q4Z8JD",
    newPrice: "2.870.010",
    oldPrice: "2.870.010",
    offPct: "0",
    postedAt: "2026-09-09T12:03:00-03:00",
  },
  {
    title: "Consola Gaming ROG Xbox Ally X (Handheld)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_839887-MLA100027827461_122025-O.webp",
    affiliateUrl: "https://meli.la/1QtJmCA",
    newPrice: "2.509.999",
    oldPrice: "3.959.991",
    offPct: "36",
    postedAt: "2026-09-09T12:29:00-03:00",
  },
  {
    title: 'Televisor Samsung 75" Crystal UHD 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_874342-MLA99945639743_112025-O.webp",
    affiliateUrl: "https://meli.la/2wKnLrW",
    newPrice: "1.697.111",
    oldPrice: "4.999.999",
    offPct: "66",
    postedAt: "2026-09-09T12:55:00-03:00",
  },
  {
    title: 'Smart TV TCL 32" Full HD QLED 32S5K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_729575-MLA108093465164_032026-O.webp",
    affiliateUrl: "https://meli.la/2NekMgX",
    newPrice: "294.339",
    oldPrice: "499.999",
    offPct: "41",
    postedAt: "2026-09-09T13:37:00-03:00",
  },
  {
    title: "Notebook Samsung Galaxy Book4 Core i7 16GB/1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_827427-MLA99551740948_122025-O.webp",
    affiliateUrl: "https://meli.la/1kWht6Y",
    newPrice: "1.786.099",
    oldPrice: "2.499.999",
    offPct: "28",
    postedAt: "2026-09-09T15:02:00-03:00",
  },
  {
    title: "Notebook Dell Dc15255 Ryzen 7 32GB/1TB Táctil",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_627588-MLA108315695160_032026-O.webp",
    affiliateUrl: "https://meli.la/2Dg4AeW",
    newPrice: "1.849.499",
    oldPrice: "2.899.048",
    offPct: "36",
    postedAt: "2026-09-09T15:34:00-03:00",
  },
  {
    title: 'Monitor Gamer LG UltraGear 24GS60F-B 24" 180Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "211.389",
    oldPrice: "254.476",
    offPct: "16",
    postedAt: "2026-09-09T16:00:00-03:00",
  },
  {
    title: "Colchón La Espumería Freestyle Plus Queen 160x200",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_643865-MLA111167365793_052026-O.webp",
    affiliateUrl: "https://meli.la/34jtfHL",
    newPrice: "549.405",
    oldPrice: "1.121.000",
    offPct: "50",
    postedAt: "2026-09-09T16:46:00-03:00",
  },
  {
    title: "Smartwatch Garmin Forerunner 170 AMOLED GPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_789085-MLA111955965755_052026-O.webp",
    affiliateUrl: "https://meli.la/1887Rgx",
    newPrice: "629.999",
    oldPrice: "727.999",
    offPct: "13",
    postedAt: "2026-09-09T17:12:00-03:00",
  },
  {
    title: "Kit Taladro Percutor + Atornillador Impacto 20V Dewalt",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_860524-MLA99458988754_112025-O.webp",
    affiliateUrl: "https://meli.la/2NWEPzj",
    newPrice: "816.750",
    oldPrice: "1.094.684",
    offPct: "25",
    postedAt: "2026-09-09T17:38:00-03:00",
  },
  {
    title: 'Monitor Gamer 27" Samsung Full HD IPS 100Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "212.999",
    oldPrice: "282.999",
    offPct: "24",
    postedAt: "2026-09-09T18:05:00-03:00",
  },
  {
    title: 'Smart TV Hisense 55" Mini LED 4K QLED',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_672048-MLA108582917659_032026-O.webp",
    affiliateUrl: "https://meli.la/2exNsM8",
    newPrice: "899.999",
    oldPrice: "1.059.999",
    offPct: "15",
    postedAt: "2026-09-09T18:30:00-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Mario Kart World Bundle",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_809465-MLA96646066067_102025-O.webp",
    affiliateUrl: "https://meli.la/2zuntCS",
    newPrice: "1.780.000",
    oldPrice: "1.780.000",
    offPct: "0",
    postedAt: "2026-09-09T18:57:00-03:00",
  },
  {
    title: "Auriculares Razer Blackshark V3 Pro Wireless ANC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_797687-MLA97119335735_112025-O.webp",
    affiliateUrl: "https://meli.la/2vE6PHb",
    newPrice: "559.999",
    oldPrice: "1.163.999",
    offPct: "51",
    postedAt: "2026-09-11T08:29:00-03:00",
  },
  {
    title: 'Smart TV LG 50" UHD 4K con AI ThinQ',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641601-MLA97540338121_112025-O.webp",
    affiliateUrl: "https://meli.la/2x9uzyk",
    newPrice: "772.065",
    oldPrice: "965.082",
    offPct: "20",
    postedAt: "2026-09-11T08:54:00-03:00",
  },
  {
    title: "Ghost of Yotei Standard Edition (Físico) PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663353-MLA107045635684_022026-O.webp",
    affiliateUrl: "https://meli.la/1hnph7d",
    newPrice: "106.699",
    oldPrice: "137.999",
    offPct: "22",
    postedAt: "2026-09-11T09:20:00-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901655-MLA94134417812_102025-O.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "887.549",
    oldPrice: "1.021.002",
    offPct: "13",
    postedAt: "2026-09-11T09:46:00-03:00",
  },
  {
    title: "Aire Acondicionado Split Hyundai Inverter Wi-Fi Frío/Calor 3200W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_712004-MLA113359456409_062026-O.webp",
    affiliateUrl: "https://meli.la/1bFz2V8",
    newPrice: "756.168",
    oldPrice: "1.356.557",
    offPct: "44",
    postedAt: "2026-09-11T10:11:00-03:00",
  },
  {
    title: 'Monitor Gamer Gigabyte 24,5" GS25F14 144Hz 1ms FHD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_907845-MLA107526357970_032026-O.webp",
    affiliateUrl: "https://meli.la/23SgBhM",
    newPrice: "199.999",
    oldPrice: "399.999",
    offPct: "50",
    postedAt: "2026-09-11T10:36:00-03:00",
  },
  {
    title: 'LED Smart TV 65" RCA UHD 4K Android TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_796442-MLA99548996006_122025-O.webp",
    affiliateUrl: "https://meli.la/18E9GPe",
    newPrice: "999.999",
    oldPrice: "1.099.999",
    offPct: "9",
    postedAt: "2026-09-11T11:01:00-03:00",
  },
  {
    title: "Notebook Asus VivoBook Go 15 Ryzen 5 8GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_639604-MLA112551219242_062026-O.webp",
    affiliateUrl: "https://meli.la/16Y16YT",
    newPrice: "871.099",
    oldPrice: "1.689.999",
    offPct: "48",
    postedAt: "2026-09-11T11:26:00-03:00",
  },
  {
    title: "Hidrolavadora Eléctrica Trent HLT307 1400W 1600 PSI",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_602300-MLA110125772377_042026-O.webp",
    affiliateUrl: "https://meli.la/15xYoEW",
    newPrice: "101.845",
    oldPrice: "170.000",
    offPct: "40",
    postedAt: "2026-09-11T11:51:00-03:00",
  },
  {
    title: "Aspiradora Robot Trapeadora Fika Nexos Giroscópica",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_736352-MLA110410344464_052026-O.webp",
    affiliateUrl: "https://meli.la/1srs9gG",
    newPrice: "168.659",
    oldPrice: "299.999",
    offPct: "43",
    postedAt: "2026-09-11T14:48:00-03:00",
  },
  {
    title: 'Notebook Philco 14.1" Ryzen 3-3200U 4GB/128GB',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_662139-MLA99931423681_112025-O.webp",
    affiliateUrl: "https://meli.la/2YM6re9",
    newPrice: "392.999",
    oldPrice: "867.899",
    offPct: "54",
    postedAt: "2026-09-11T15:13:00-03:00",
  },
  {
    title: "Lavasecarropas Samsung SAWD11A4453BWUBG",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_806970-MLA113966385577_062026-O.webp",
    affiliateUrl: "https://meli.la/1SAG8Ny",
    newPrice: "1.399.999",
    oldPrice: "1.799.999",
    offPct: "22",
    postedAt: "2026-09-11T15:39:00-03:00",
  },
  {
    title: "Martillo Demoledor Total 20 Joules 1300W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_655207-MLA89579501078_082025-O.webp",
    affiliateUrl: "https://meli.la/14e1x6r",
    newPrice: "216.999",
    oldPrice: "427.081",
    offPct: "49",
    postedAt: "2026-09-11T16:04:00-03:00",
  },
  {
    title: "Taladro Inalámbrico Percutor Brushless Metalkraff 21V",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_929378-MLA96776680226_112025-O.webp",
    affiliateUrl: "https://meli.la/1y6JTGQ",
    newPrice: "91.762",
    oldPrice: "215.000",
    offPct: "57",
    postedAt: "2026-09-11T17:44:00-03:00",
  },
  {
    title: 'Monitor Noblex 27" NXSM2700 LED FHD 1ms 100Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728527-MLA99914838207_112025-O.webp",
    affiliateUrl: "https://meli.la/1Rc4gT2",
    newPrice: "187.999",
    oldPrice: "356.399",
    offPct: "47",
    postedAt: "2026-09-11T18:18:00-03:00",
  },
  {
    title: "Silla Sillón Ejecutivo Gerencial Nictom SDO03",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_760940-MLA115443828712_082026-O.webp",
    affiliateUrl: "https://meli.la/2ZHCbvi",
    newPrice: "156.749",
    oldPrice: "249.999",
    offPct: "37",
    postedAt: "2026-09-11T18:44:00-03:00",
  },
  {
    title: "Auriculares JBL Wave Beam 2 TWS In-ear",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_826282-MLA99972049705_112025-O.webp",
    affiliateUrl: "https://meli.la/2KvPA5x",
    newPrice: "94.939",
    oldPrice: "155.999",
    offPct: "39",
    postedAt: "2026-09-11T19:15:00-03:00",
  },
  {
    title: 'Smart TV Enova 43" Full HD Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_672702-MLA110306008890_052026-O.webp",
    affiliateUrl: "https://meli.la/2bDxCyo",
    newPrice: "399.199",
    oldPrice: "465.000",
    offPct: "14",
    postedAt: "2026-09-11T19:41:00-03:00",
  },
  {
    title: "Purificador de Agua Hidrolit Senic Out Classic",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_761788-MLA111902183361_052026-O.webp",
    affiliateUrl: "https://meli.la/1ckramB",
    newPrice: "135.140",
    oldPrice: "324.000",
    offPct: "58",
    postedAt: "2026-09-11T20:07:00-03:00",
  },
  {
    title: "Anafe Eléctrico Empotrable Hoffman 2H 3000W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_805012-MLA112946125017_062026-O.webp",
    affiliateUrl: "https://meli.la/1mbMVCC",
    newPrice: "151.319",
    oldPrice: "262.972",
    offPct: "42",
    postedAt: "2026-09-11T20:33:00-03:00",
  },
  {
    title: "Notebook Asus Vivobook 15 M1502NAQ Ryzen 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_979784-MLA112165566127_052026-O.webp",
    affiliateUrl: "https://meli.la/28wHNPw",
    newPrice: "1.210.999",
    oldPrice: "2.242.347",
    offPct: "45",
    postedAt: "2026-09-12T08:51:00-03:00",
  },
  {
    title: 'Monitor Valkyrie VH2714 27" 2K QHD 200Hz GSync',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_673237-MLA99471985408_112025-O.webp",
    affiliateUrl: "https://meli.la/2BB7USw",
    newPrice: "320.319",
    oldPrice: "415.999",
    offPct: "23",
    postedAt: "2026-09-12T09:15:00-03:00",
  },
  {
    title: 'Monitor Noblex 22" NXSM2200 LED FHD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_656487-MLA99941666533_112025-O.webp",
    affiliateUrl: "https://meli.la/24VQhMv",
    newPrice: "129.999",
    oldPrice: "226.599",
    offPct: "42",
    postedAt: "2026-09-12T09:41:00-03:00",
  },
  {
    title: "Freezer Horizontal Philco 198L Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801031-MLA106892031188_022026-O.webp",
    affiliateUrl: "https://meli.la/2ijTZq3",
    newPrice: "553.585",
    oldPrice: "831.989",
    offPct: "33",
    postedAt: "2026-09-12T10:07:00-03:00",
  },
  {
    title: "Kit 5 Cámaras Seguridad Geotek IP WiFi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_713307-MLA96994347360_112025-O.webp",
    affiliateUrl: "https://meli.la/18FyCgq",
    newPrice: "221.987",
    oldPrice: "374.999",
    offPct: "40",
    postedAt: "2026-09-12T10:31:00-03:00",
  },
  {
    title: 'Ventilador de Pared Industrial Liliana 32"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_847987-MLA99991840785_112025-O.webp",
    affiliateUrl: "https://meli.la/2k3EP9t",
    newPrice: "257.089",
    oldPrice: "359.999",
    offPct: "28",
    postedAt: "2026-09-12T10:57:00-03:00",
  },
  {
    title: "Freidora de Aire Digital Atma Pro 6.5L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_857947-MLA99506125010_112025-O.webp",
    affiliateUrl: "https://meli.la/1DLgsPY",
    newPrice: "98.513",
    oldPrice: "144.607",
    offPct: "31",
    postedAt: "2026-09-12T11:21:00-03:00",
  },
  {
    title: "Bicicleta MTB Overtech Q6 R29 Aluminio 21V",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_949112-MLA99972195497_112025-O.webp",
    affiliateUrl: "https://meli.la/12qFZRc",
    newPrice: "263.796",
    oldPrice: "599.999",
    offPct: "56",
    postedAt: "2026-09-12T11:46:00-03:00",
  },
  {
    title: 'Smart TV Philips 40" HD Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_757937-MLA99477053774_112025-O.webp",
    affiliateUrl: "https://meli.la/2eJ62GR",
    newPrice: "392.945",
    oldPrice: "514.599",
    offPct: "23",
    postedAt: "2026-09-12T12:09:00-03:00",
  },
  {
    title: "JBL Boombox 3",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_955498-MLA99948623081_112025-O.webp",
    affiliateUrl: "https://meli.la/1ZwU3v2",
    newPrice: "619.379",
    oldPrice: "1.259.999",
    offPct: "50",
    postedAt: "2026-09-12T15:13:00-03:00",
  },
  {
    title: "Motorola Moto G04s 64GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_725710-MLA78586550893_082024-O.webp",
    affiliateUrl: "https://meli.la/25bWfkm",
    newPrice: "199.511",
    oldPrice: "279.999",
    offPct: "28",
    postedAt: "2026-09-12T17:32:00-03:00",
  },
  {
    title: "Motorola Moto G17 256GB Alaskan Blue",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_841724-MLA115773510915_082026-O.webp",
    affiliateUrl: "https://meli.la/2isoA5z",
    newPrice: "349.999",
    oldPrice: "449.999",
    offPct: "22",
    postedAt: "2026-09-12T17:59:00-03:00",
  },
  {
    title: "Motorola Edge 70 Fusion Silhouette",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_909424-MLA111034523114_052026-O.webp",
    affiliateUrl: "https://meli.la/32YG2Lm",
    newPrice: "719.999",
    oldPrice: "999.999",
    offPct: "28",
    postedAt: "2026-09-12T18:26:00-03:00",
  },
  {
    title: "Moto G06 64GB NFC Tapestry",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813216-MLA114426971976_082026-O.webp",
    affiliateUrl: "https://meli.la/2RiZM8R",
    newPrice: "183.604",
    oldPrice: "259.999",
    offPct: "29",
    postedAt: "2026-09-12T18:54:00-03:00",
  },
  {
    title: 'Samsung Galaxy Tab A11 64GB 4GB RAM 8.7"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_773359-MLA108327032321_032026-O.webp",
    affiliateUrl: "https://meli.la/2srsjUh",
    newPrice: "254.999",
    oldPrice: "324.999",
    offPct: "21",
    postedAt: "2026-09-12T19:21:00-03:00",
  },
  {
    title: "Aire Acondicionado Philco Inverter 3750W A++ Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_836672-MLA107516172167_022026-O.webp",
    affiliateUrl: "https://meli.la/1UNDCK1",
    newPrice: "819.999",
    oldPrice: "1.049.999",
    offPct: "21",
    postedAt: "2026-09-12T20:26:00-03:00",
  },
  {
    title: "Panel Calefactor Alta Gama Elegante Placa Caloventor Split",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_678185-MLA111507975219_052026-O.webp",
    affiliateUrl: "https://meli.la/2BStHki",
    newPrice: "61.740",
    oldPrice: "74.990",
    offPct: "17",
    postedAt: "2026-09-13T11:59:00-03:00",
  },
  {
    title: "Aire Acondicionado Philco Inverter 3800W/3268FG",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987855-MLA111945222829_052026-O.webp",
    affiliateUrl: "https://meli.la/1eZ4zaF",
    newPrice: "869.999",
    oldPrice: "1.399.999",
    offPct: "37",
    postedAt: "2026-09-13T12:00:00-03:00",
  },
  {
    title: "Volante Logitech G G923 True Force PS4/PS5/PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_676551-MLA95728382608_102025-O.webp",
    affiliateUrl: "https://meli.la/2uGGSgF",
    newPrice: "519.840",
    oldPrice: "900.000",
    offPct: "42",
    postedAt: "2026-09-13T12:26:00-03:00",
  },
  {
    title: "Silla Gamer Ergonómica Somorini Reclinable Lumbar",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_911231-MLA107994938892_032026-O.webp",
    affiliateUrl: "https://meli.la/2R4gevg",
    newPrice: "169.450",
    oldPrice: "230.890",
    offPct: "26",
    postedAt: "2026-09-13T12:52:00-03:00",
  },
  {
    title: 'Smart TV Samsung 55" QLED Q6F 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "879.999",
    oldPrice: "1.099.999",
    offPct: "20",
    postedAt: "2026-09-13T13:18:00-03:00",
  },
  {
    title: 'Smart TV LG 43" UHD 4K con AI ThinQ',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "629.997",
    oldPrice: "999.999",
    offPct: "37",
    postedAt: "2026-09-13T13:45:00-03:00",
  },
  {
    title: "Notebook HP 15 Intel Core Ultra 5 8GB/512GB Táctil",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_642850-MLA107389391447_022026-O.webp",
    affiliateUrl: "https://meli.la/1qJJVik",
    newPrice: "1.899.999",
    oldPrice: "2.559.999",
    offPct: "26",
    postedAt: "2026-09-13T15:18:00-03:00",
  },
  {
    title: 'Notebook HP OmniBook 3 AMD Ryzen 5 8GB/512GB 14" 2K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_739601-MLA114370317037_072026-O.webp",
    affiliateUrl: "https://meli.la/29k2WTh",
    newPrice: "1.299.999",
    oldPrice: "2.119.999",
    offPct: "38",
    postedAt: "2026-09-13T15:33:00-03:00",
  },
  {
    title: "Notebook HP 15 AMD Ryzen 7 8GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_825957-MLA107343343293_022026-O.webp",
    affiliateUrl: "https://meli.la/1Zx4bfe",
    newPrice: "1.699.999",
    oldPrice: "2.439.999",
    offPct: "30",
    postedAt: "2026-09-13T16:00:00-03:00",
  },
  {
    title: "PC Gamer Ryzen 5 3400G 16GB/480GB SSD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_893635-MLA110421217879_042026-O.webp",
    affiliateUrl: "https://meli.la/1cSK83m",
    newPrice: "514.099",
    oldPrice: "1.199.805",
    offPct: "57",
    postedAt: "2026-09-13T16:27:00-03:00",
  },
  {
    title: 'Notebook Gadnic 14" Intel Celeron 4GB/128GB',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_753000-MLA106640794680_022026-O.webp",
    affiliateUrl: "https://meli.la/1cEPvBn",
    newPrice: "416.549",
    oldPrice: "694.249",
    offPct: "40",
    postedAt: "2026-09-13T16:54:00-03:00",
  },
  {
    title: "PC Gamer Ryzen 7 5700G 16GB/480GB RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_877130-MLA105315029264_012026-O.webp",
    affiliateUrl: "https://meli.la/23NLQnq",
    newPrice: "756.639",
    oldPrice: "1.191.984",
    offPct: "36",
    postedAt: "2026-09-13T17:20:00-03:00",
  },
  {
    title: 'PC Armada Ryzen 7 5700G + Kit Gamer + Monitor 24"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_912385-MLA113637068078_072026-O.webp",
    affiliateUrl: "https://meli.la/2KfZi73",
    newPrice: "1.445.298",
    oldPrice: "2.182.558",
    offPct: "33",
    postedAt: "2026-09-13T17:46:00-03:00",
  },
  {
    title: 'Smart TV TCL 43" QLED 43S5K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_608008-MLA111568871398_062026-O.webp",
    affiliateUrl: "https://meli.la/2PPhFjF",
    newPrice: "453.999",
    oldPrice: "799.999",
    offPct: "43",
    postedAt: "2026-09-13T18:48:00-03:00",
  },
  {
    title: 'Smart TV Noblex 43" Dv43x7180',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_629031-MLA104651778717_012026-O.webp",
    affiliateUrl: "https://meli.la/2qvXEmu",
    newPrice: "449.999",
    oldPrice: "724.999",
    offPct: "37",
    postedAt: "2026-09-13T22:03:00-03:00",
  },
  {
    title: 'Smart TV TCL QLED 55" 55P7L 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_656292-MLA114244890400_082026-O.webp",
    affiliateUrl: "https://meli.la/2Vf5yaA",
    newPrice: "799.999",
    oldPrice: "1.099.999",
    offPct: "27",
    postedAt: "2026-09-13T22:30:00-03:00",
  },
  {
    title: 'Smart TV TCL 55" 55V6C-F 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_900058-MLA108865608835_032026-O.webp",
    affiliateUrl: "https://meli.la/33tSwiC",
    newPrice: "659.999",
    oldPrice: "1.099.999",
    offPct: "40",
    postedAt: "2026-09-14T08:37:00-03:00",
  },
  {
    title: 'Smart TV TCL QLED 50" 50S5K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_638480-MLA115203929179_072026-O.webp",
    affiliateUrl: "https://meli.la/2aStFPn",
    newPrice: "592.077",
    oldPrice: "999.999",
    offPct: "40",
    postedAt: "2026-09-14T09:07:00-03:00",
  },
  {
    title: 'Smart TV Samsung 55" QLED Q7F 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_681441-MLA106499099083_022026-O.webp",
    affiliateUrl: "https://meli.la/2FXWxvR",
    newPrice: "1.079.999",
    oldPrice: "1.399.999",
    offPct: "22",
    postedAt: "2026-09-14T09:33:00-03:00",
  },
  {
    title: 'Super Mario Party Jamboree (Físico) — Nintendo Switch',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_819782-MLA105807567736_022026-O.webp",
    affiliateUrl: "https://meli.la/2CFkDwQ",
    newPrice: "79.999",
    oldPrice: "119.999",
    offPct: "33",
    postedAt: "2026-09-14T09:59:00-03:00",
  },
  {
    title: "Auriculares Gamer Noga A930BT Dual Bluetooth",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600250-MLA100690339388_122025-O.webp",
    affiliateUrl: "https://meli.la/2mVioUQ",
    newPrice: "52.835",
    oldPrice: "76.999",
    offPct: "31",
    postedAt: "2026-09-14T10:25:00-03:00",
  },
  {
    title: "Samsung Galaxy A17 128GB/4GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_907031-MLA99504284188_112025-O.webp",
    affiliateUrl: "https://meli.la/2jUPUgd",
    newPrice: "352.999",
    oldPrice: "469.999",
    offPct: "24",
    postedAt: "2026-09-14T10:53:00-03:00",
  },
  {
    title: 'Smart TV Philco 58" Android TV 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_912753-MLA109922923667_042026-O.webp",
    affiliateUrl: "https://meli.la/12thCq5",
    newPrice: "799.000",
    oldPrice: "1.999.999",
    offPct: "60",
    postedAt: "2026-09-14T12:11:00-03:00",
  },
  {
    title: "Juego Elden Ring PS4",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_725418-MLA99467871458_112025-O.webp",
    affiliateUrl: "https://meli.la/2EQc7Vt",
    newPrice: "70.809",
    oldPrice: "107.999",
    offPct: "34",
    postedAt: "2026-09-14T13:20:00-03:00",
  },
  {
    title: 'Smart TV QLED 4K Philips 55" Ambilight',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_911879-MLA99990364693_112025-O.webp",
    affiliateUrl: "https://meli.la/22do7Jx",
    newPrice: "766.299",
    oldPrice: "1.299.999",
    offPct: "41",
    postedAt: "2026-09-14T15:36:00-03:00",
  },
  {
    title: 'Smart TV Motorola 55" 4K UHD Google TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_627835-MLA101662948687_122025-O.webp",
    affiliateUrl: "https://meli.la/1Rt8XhN",
    newPrice: "749.999",
    oldPrice: "1.407.649",
    offPct: "46",
    postedAt: "2026-09-14T16:04:00-03:00",
  },
  {
    title: "Juego EA Sports FC 26 (Físico) PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_973506-MLA93958254733_102025-O.webp",
    affiliateUrl: "https://meli.la/2CVnr9g",
    newPrice: "50.159",
    oldPrice: "75.999",
    offPct: "34",
    postedAt: "2026-09-14T18:32:00-03:00",
  },
  {
    title: 'PC Gamer Ryzen 5 3400G + Monitor 24"',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_871359-MLA116447633309_082026-O.webp",
    affiliateUrl: "https://meli.la/2svw3Zs",
    newPrice: "745.054",
    oldPrice: "1.999.999",
    offPct: "62",
    postedAt: "2026-09-15T08:13:00-03:00",
  },
  {
    title: "PC Gamer Noxi Ryzen 5 8500G 16GB/480GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_660961-MLA105975654218_022026-OO.jpg",
    affiliateUrl: "https://meli.la/2xXoHMe",
    newPrice: "1.019.999",
    oldPrice: "1.499.999",
    offPct: "32",
    postedAt: "2026-09-15T08:15:00-03:00",
  },
  {
    title: "Parlante JBL Boombox 3 Camuflado",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_657003-MLA96143992615_102025-O.webp",
    affiliateUrl: "https://meli.la/15Aasxv",
    newPrice: "665.999",
    oldPrice: "1.259.999",
    offPct: "47",
    postedAt: "2026-09-15T08:17:00-03:00",
  },
  {
    title: "Harman Kardon Onyx Studio 9",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_773849-MLA114122651117_072026-O.webp",
    affiliateUrl: "https://meli.la/2kPurh9",
    newPrice: "320.999",
    oldPrice: "949.999",
    offPct: "66",
    postedAt: "2026-09-15T08:18:00-03:00",
  },
  {
    title: "Samsung Galaxy Tab A9 64GB/4GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_910323-MLA99972076929_112025-O.webp",
    affiliateUrl: "https://meli.la/2Ebi1NW",
    newPrice: "267.325",
    oldPrice: "399.999",
    offPct: "33",
    postedAt: "2026-09-15T08:20:00-03:00",
  },
  {
    title: 'Smart TV Philips 50" 4K Titan OS',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_650889-MLA99533780732_122025-O.webp",
    affiliateUrl: "https://meli.la/1PtNNSn",
    newPrice: "641.299",
    oldPrice: "999.998",
    offPct: "35",
    postedAt: "2026-09-15T08:22:00-03:00",
  },
  {
    title: "PC Gamer Ryzen 5 3400G + RTX 3050",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_848577-MLA81968537116_022025-OO.jpg",
    affiliateUrl: "https://meli.la/2shSN8A",
    newPrice: "1.057.299",
    oldPrice: "2.000.319",
    offPct: "47",
    postedAt: "2026-09-15T08:24:00-03:00",
  },
  {
    title: 'Notebook Lenovo IdeaPad Slim 3 Ryzen 7',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_758776-MLA115037431210_082026-O.webp",
    affiliateUrl: "https://meli.la/1K4WzSm",
    newPrice: "1.219.999",
    oldPrice: "1.973.398",
    offPct: "38",
    postedAt: "2026-09-15T08:26:00-03:00",
  },
  {
    title: 'Smart TV Samsung 43" Neo QLED Gaming Serie 9',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_974854-MLA99964931539_112025-O.webp",
    affiliateUrl: "https://meli.la/29c7RMz",
    newPrice: "1.605.599",
    oldPrice: "1.999.999",
    offPct: "19",
    postedAt: "2026-09-15T08:29:00-03:00",
  },
  {
    title: 'Monitor Samsung Odyssey G4 27" 240Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702284-MLA99507222496_112025-O.webp",
    affiliateUrl: "https://meli.la/2zK5U2Q",
    newPrice: "538.499",
    oldPrice: "717.999",
    offPct: "25",
    postedAt: "2026-09-15T08:31:00-03:00",
  },
  {
    title: 'Monitor Samsung Odyssey G6 27" 240Hz QHD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_687603-MLU74727084616_032024-O.webp",
    affiliateUrl: "https://meli.la/1RJCx8D",
    newPrice: "1.160.999",
    oldPrice: "1.934.999",
    offPct: "40",
    postedAt: "2026-09-15T09:52:00-03:00",
  },
  {
    title: "Aire Acondicionado Philco Inverter 5700W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_715208-MLA113927429468_072026-O.webp",
    affiliateUrl: "https://meli.la/1hsdbUW",
    newPrice: "1.249.999",
    oldPrice: "1.999.999",
    offPct: "37",
    postedAt: "2026-09-15T10:19:00-03:00",
  },
  {
    title: 'Smart TV Samsung Neo QLED 55" Qn70f',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_967595-MLA113918919823_062026-O.webp",
    affiliateUrl: "https://meli.la/24iAhUz",
    newPrice: "1.874.039",
    oldPrice: "2.759.999",
    offPct: "32",
    postedAt: "2026-09-15T11:07:00-03:00",
  },
  {
    title: 'Televisor Samsung 43" Crystal UHD 4K',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_961459-MLA109098668609_032026-O.webp",
    affiliateUrl: "https://meli.la/2cfiAvZ",
    newPrice: "638.999",
    oldPrice: "899.899",
    offPct: "28",
    postedAt: "2026-09-15T11:34:00-03:00",
  },
  {
    title: "PC Gamer Ryzen 5 8600G 32GB/1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_864056-MLA114918506893_072026-O.webp",
    affiliateUrl: "https://meli.la/2xRwcpD",
    newPrice: "1.703.999",
    oldPrice: "2.399.999",
    offPct: "29",
    postedAt: "2026-09-15T12:00:00-03:00",
  },
  {
    title: "Unidad Lectora Disco Consola Sony PS5 Digital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_729364-MLA89736978469_082025-O.webp",
    affiliateUrl: "https://meli.la/2FpWGFq",
    newPrice: "261.899",
    oldPrice: "399.999",
    offPct: "34",
    postedAt: "2026-09-15T15:47:05-03:00",
  },
  {
    title: "Auriculares Anker Soundcore Liberty 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_897235-MLA111570500944_062026-O.webp",
    affiliateUrl: "https://meli.la/1vkJjrx",
    newPrice: "155.199",
    oldPrice: "329.990",
    offPct: "52",
    postedAt: "2026-09-15T16:13:19-03:00",
  },
  {
    title: "Smart TV Hisense 55\" Q7QG QLED 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_606641-MLA97101744127_112025-O.webp",
    affiliateUrl: "https://meli.la/1RvULdi",
    newPrice: "902.098",
    oldPrice: "1.340.254",
    offPct: "32",
    postedAt: "2026-09-15T16:48:04-03:00",
  },
  {
    title: "Aire Acondicionado Whirlpool Inverter 5160fg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_785839-MLA115448571190_082026-O.webp",
    affiliateUrl: "https://meli.la/2K3VNEr",
    newPrice: "1.232.870",
    oldPrice: "2.250.139",
    offPct: "45",
    postedAt: "2026-09-15T18:21:53-03:00",
  },
  {
    title: "Micrófono Maono DM30 RGB USB Gaming/Streaming",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_638694-MLA99464013798_112025-O.webp",
    affiliateUrl: "https://meli.la/2F2Dce6",
    newPrice: "101.101",
    oldPrice: "249.999",
    offPct: "59",
    postedAt: "2026-09-15T18:47:35-03:00",
  },
  {
    title: "Cámara Web 4K Emeet S600 con Trípode",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_959000-MLA86337607631_062025-O.webp",
    affiliateUrl: "https://meli.la/1juQcZ3",
    newPrice: "181.449",
    oldPrice: "378.649",
    offPct: "52",
    postedAt: "2026-09-15T19:14:01-03:00",
  },
  {
    title: "Mouse Gamer Corsair M75 Air Ultra-Ligero",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_938903-MLA99938418699_112025-O.webp",
    affiliateUrl: "https://meli.la/3188zuQ",
    newPrice: "85.809",
    oldPrice: "139.999",
    offPct: "38",
    postedAt: "2026-09-15T19:40:41-03:00",
  },
  {
    title: "Soundbar Samsung Ultra Slim HW-S801D 3.1.2",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_920647-MLA106134993948_022026-O.webp",
    affiliateUrl: "https://meli.la/1rzhSoN",
    newPrice: "1.039.999",
    oldPrice: "1.579.998",
    offPct: "34",
    postedAt: "2026-09-15T20:06:37-03:00",
  },
  {
    title: "Mini Proyector Fika 4K Portátil B2",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_718088-MLA105896407662_022026-O.webp",
    affiliateUrl: "https://meli.la/1w56uM9",
    newPrice: "204.079",
    oldPrice: "399.999",
    offPct: "48",
    postedAt: "2026-09-16T08:32:36-03:00",
  },
  {
    title: "Televisor LG QNED AI 55\" 55QNED82ASG",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_766321-MLA110304086166_052026-O.webp",
    affiliateUrl: "https://meli.la/2HvTsDJ",
    newPrice: "1.234.999",
    oldPrice: "2.399.999",
    offPct: "48",
    postedAt: "2026-09-16T08:59:43-03:00",
  },
  {
    title: "Kit 2 Cámaras Seguridad Geotek 3MP WiFi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_615628-MLA107470659885_022026-O.webp",
    affiliateUrl: "https://meli.la/1eyVTV9",
    newPrice: "89.850",
    oldPrice: "149.999",
    offPct: "40",
    postedAt: "2026-09-16T10:35:04-03:00",
  },
  {
    title: "Parlante Portátil Noblex PSB2000P RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_988641-MLA114050152479_072026-O.webp",
    affiliateUrl: "https://meli.la/2xxA3aG",
    newPrice: "138.999",
    oldPrice: "182.599",
    offPct: "23",
    postedAt: "2026-09-16T11:12:35-03:00",
  },
  {
    title: "Auriculares Gamer BOGAST Captain 780",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_618612-MLA115632587891_082026-O.webp",
    affiliateUrl: "https://meli.la/2pwNzho",
    newPrice: "134.248",
    oldPrice: "346.000",
    offPct: "61",
    postedAt: "2026-09-16T11:39:34-03:00",
  },
  {
    title: "Joystick GameSir G7 Pro para Xbox Series X|S y PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_803527-CBT114829473769_072026-O.webp",
    affiliateUrl: "https://meli.la/2oVv4Xj",
    newPrice: "133.869",
    oldPrice: "178.644",
    offPct: "25",
    postedAt: "2026-09-16T18:30:11-03:00",
  },
  {
    title: "Auriculares Gamer Redragon H510-PRO",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_849742-MLA115366363526_082026-O.webp",
    affiliateUrl: "https://meli.la/2NEJM1u",
    newPrice: "129.999",
    oldPrice: "199.999",
    offPct: "35",
    postedAt: "2026-09-16T18:57:31-03:00",
  },
  {
    title: "Auriculares HyperX Cloud Stinger 2 Core PS5/PS4",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_956220-MLU78660384639_082024-O.webp",
    affiliateUrl: "https://meli.la/1ZWgq5H",
    newPrice: "75.725",
    oldPrice: "176.595",
    offPct: "57",
    postedAt: "2026-09-16T19:25:26-03:00",
  },
  {
    title: "Resident Evil Requiem Nintendo Switch 2 (Físico)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_850880-MLA108793811771_032026-O.webp",
    affiliateUrl: "https://meli.la/2YbrWPa",
    newPrice: "110.042",
    oldPrice: "151.792",
    offPct: "27",
    postedAt: "2026-09-16T19:53:49-03:00",
  },
  {
    title: "Yoshi y el Misterioso Libro Nintendo Switch 2 (Físico)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_835374-MLA110696421738_052026-O.webp",
    affiliateUrl: "https://meli.la/2bXnzt5",
    newPrice: "121.004",
    oldPrice: "166.922",
    offPct: "27",
    postedAt: "2026-09-17T08:22:16-03:00",
  },
  {
    title: "SSD Kingston Fury Renegade 1TB con Disipador (PS5)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_790946-MLA99981965631_112025-O.webp",
    affiliateUrl: "https://meli.la/1kzisCV",
    newPrice: "524.198",
    oldPrice: "720.548",
    offPct: "27",
    postedAt: "2026-09-17T08:50:50-03:00",
  },
  {
    title: "SSD WD Black SN850P 2TB con Licencia Oficial PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840222-MLU74140575071_012024-O.webp",
    affiliateUrl: "https://meli.la/2fQimCq",
    newPrice: "776.856",
    oldPrice: "1.617.785",
    offPct: "51",
    postedAt: "2026-09-17T09:19:05-03:00",
  },
  {
    title: "Helldivers 2 Formato Físico (PS5)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_828611-MLA99926447745_112025-O.webp",
    affiliateUrl: "https://meli.la/2DXiFin",
    newPrice: "53.737",
    oldPrice: "99.999",
    offPct: "46",
    postedAt: "2026-09-17T09:47:57-03:00",
  },
  {
    title: "Smart TV Samsung The Frame 55\" QLED 4K Art Mode",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_929246-MLA85628040440_062025-O.webp",
    affiliateUrl: "https://meli.la/2egjnrV",
    newPrice: "2.131.699",
    oldPrice: "3.199.999",
    offPct: "33",
    postedAt: "2026-09-17T16:37:46-03:00",
  },
  {
    title: "Smart TV Led TCL 65V6C UHD Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_861101-MLA110273924557_042026-O.webp",
    affiliateUrl: "https://meli.la/1ShQsft",
    newPrice: "1.021.051",
    oldPrice: "1.599.999",
    offPct: "36",
    postedAt: "2026-09-17T17:05:53-03:00",
  },
  {
    title: "Parlante JBL Flip 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_922346-MLA83308650209_032025-O.webp",
    affiliateUrl: "https://meli.la/2miUH8o",
    newPrice: "343.199",
    oldPrice: "532.999",
    offPct: "35",
    postedAt: "2026-09-17T17:34:07-03:00",
  },
  {
    title: "Taladro Percutor Bosch GSB 180-LI 18V",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_938201-MLA83157167690_032025-O.webp",
    affiliateUrl: "https://meli.la/22BwWhw",
    newPrice: "199.999",
    oldPrice: "346.894",
    offPct: "42",
    postedAt: "2026-09-17T18:03:04-03:00",
  },
  {
    title: "Bicicleta Fija Spinning Randers ARG-845SP 6kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801659-MLA109464172765_032026-O.webp",
    affiliateUrl: "https://meli.la/1n1aX8i",
    newPrice: "323.772",
    oldPrice: "621.000",
    offPct: "48",
    postedAt: "2026-09-17T18:31:08-03:00",
  },
  {
    title: "Aspiradora Inalámbrica Rowenta X-Force Flex 13.60 Animal",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_631973-MLA99957232895_112025-O.webp",
    affiliateUrl: "https://meli.la/1tiKrMT",
    newPrice: "525.299",
    oldPrice: "699.999",
    offPct: "24",
    postedAt: "2026-09-17T18:59:59-03:00",
  },
  {
    title: "Reloj Inteligente Redmi Watch 5 Lite con GPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_771998-MLA83226994797_032025-O.webp",
    affiliateUrl: "https://meli.la/1LNQQ34",
    newPrice: "95.999",
    oldPrice: "219.999",
    offPct: "56",
    postedAt: "2026-09-17T20:28:52-03:00",
  },
  {
    title: "Monitor Gamer AOC 27\" 144Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_722522-MLA109742458315_032026-O.webp",
    affiliateUrl: "https://meli.la/1avXEyD",
    newPrice: "329.899",
    oldPrice: "594.089",
    offPct: "44",
    postedAt: "2026-09-18T08:02:27-03:00",
  },
  {
    title: "Cámara IP WiFi TP-Link Tapo C400K + Panel Solar",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_900126-MLA111149959182_052026-O.webp",
    affiliateUrl: "https://meli.la/1ykzQuG",
    newPrice: "113.393",
    oldPrice: "185.700",
    offPct: "38",
    postedAt: "2026-09-18T08:27:55-03:00",
  },
  {
    title: "Cafetera DeLonghi Dedica EC685 Automática",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_803121-MLA93081104674_092025-O.webp",
    affiliateUrl: "https://meli.la/1DodmEa",
    newPrice: "703.087",
    oldPrice: "875.000",
    offPct: "19",
    postedAt: "2026-09-18T08:54:02-03:00",
  },
  {
    title: "Silla Gamer Ergonómica MTI Infinity Reclinable",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_856406-MLA99576703608_122025-O.webp",
    affiliateUrl: "https://meli.la/2Eu3Vxm",
    newPrice: "164.899",
    oldPrice: "402.355",
    offPct: "59",
    postedAt: "2026-09-18T09:20:46-03:00",
  },
  {
    title: "Barra de Sonido Gadnic Soundbar + Subwoofer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_957290-MLA111595123801_052026-O.webp",
    affiliateUrl: "https://meli.la/19qBZsz",
    newPrice: "306.899",
    oldPrice: "674.000",
    offPct: "54",
    postedAt: "2026-09-18T10:00:47-03:00",
  },
  {
    title: "Soldadora Inverter Vohler 130A 3en1 + Accesorios",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_804846-MLA117423243833_092026-O.webp",
    affiliateUrl: "https://meli.la/1U5M2Cx",
    newPrice: "193.999",
    oldPrice: "299.999",
    offPct: "35",
    postedAt: "2026-09-18T10:27:15-03:00",
  },
  {
    title: "Cargador Portátil Magnético Anker MagGo 10000mAh",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_883674-MLA99948356481_112025-O.webp",
    affiliateUrl: "https://meli.la/1VVBzuL",
    newPrice: "139.199",
    oldPrice: "283.990",
    offPct: "50",
    postedAt: "2026-09-18T10:53:17-03:00",
  },
  {
    title: "Tensiómetro Digital Femmto KF-DT65S",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_750127-MLA114688955266_082026-O.webp",
    affiliateUrl: "https://meli.la/1y3KjeF",
    newPrice: "32.999",
    oldPrice: "49.999",
    offPct: "34",
    postedAt: "2026-09-18T11:20:28-03:00",
  },
  {
    title: "Joystick Gamepad Redragon Juno G818",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_628700-MLA99998989991_112025-O.webp",
    affiliateUrl: "https://meli.la/12bjmUH",
    newPrice: "60.799",
    oldPrice: "79.750",
    offPct: "23",
    postedAt: "2026-09-18T11:46:16-03:00",
  },
  {
    title: "Cinta de Correr Eléctrica Randers Arg-404",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661961-MLA111699316859_052026-O.webp",
    affiliateUrl: "https://meli.la/2bYWQVc",
    newPrice: "494.870",
    oldPrice: "874.014",
    offPct: "43",
    postedAt: "2026-09-18T12:12:15-03:00",
  },
  {
    title: "Microondas Digital Philco MPHDW20UAP 20L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_868419-MLA99510230448_112025-O.webp",
    affiliateUrl: "https://meli.la/251RdCn",
    newPrice: "169.901",
    oldPrice: "249.999",
    offPct: "32",
    postedAt: "2026-09-18T12:43:00-03:00",
  },
  {
    title: "Afeitadora Eléctrica VGR V-325 Recargable",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_781043-MLA99501107520_112025-O.webp",
    affiliateUrl: "https://meli.la/1wK9dgT",
    newPrice: "42.190",
    oldPrice: "79.580",
    offPct: "46",
    postedAt: "2026-09-18T13:09:13-03:00",
  },
  {
    title: "Ratón Inalámbrico Redragon King Pro M916-pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_650659-MLA99983693429_112025-O.webp",
    affiliateUrl: "https://meli.la/1sXmuxT",
    newPrice: "62.305",
    oldPrice: "79.100",
    offPct: "21",
    postedAt: "2026-09-18T17:05:26-03:00",
  },
  {
    title: "Pava Eléctrica Digital Atma PE23IHDP 1.7L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919325-MLA99529405156_122025-O.webp",
    affiliateUrl: "https://meli.la/2Ss3yxH",
    newPrice: "60.999",
    oldPrice: "104.499",
    offPct: "41",
    postedAt: "2026-09-18T17:31:15-03:00",
  },
  {
    title: "Combo Hidrolavadora + Aspiradora Trent HLT307",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_639539-MLA109280515034_042026-O.webp",
    affiliateUrl: "https://meli.la/1LZhdQk",
    newPrice: "157.922",
    oldPrice: "399.999",
    offPct: "60",
    postedAt: "2026-09-18T17:57:32-03:00",
  },
  {
    title: "Colchón Norden Essence 2 Plazas 140x190cm",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_984960-MLA117201716407_092026-O.webp",
    affiliateUrl: "https://meli.la/1wCPYFz",
    newPrice: "294.950",
    oldPrice: "499.999",
    offPct: "41",
    postedAt: "2026-09-18T18:23:09-03:00",
  },
  {
    title: "Mochila Viaje Carry On Alpina 295 25L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_775976-MLA105254284245_012026-O.webp",
    affiliateUrl: "https://meli.la/1w6jm88",
    newPrice: "43.301",
    oldPrice: "63.990",
    offPct: "32",
    postedAt: "2026-09-18T18:49:02-03:00",
  },
  {
    title: "Cama Antiansiedad ComfyPetys XL 100x100",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_741258-MLA115386840755_072026-O.webp",
    affiliateUrl: "https://meli.la/1zWBh2i",
    newPrice: "79.340",
    oldPrice: "141.000",
    offPct: "43",
    postedAt: "2026-09-18T19:15:03-03:00",
  },
  {
    title: "Bicicleta Eléctrica Valentini Plegable 350W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_850707-MLA117541086659_092026-O.webp",
    affiliateUrl: "https://meli.la/1YyWtgb",
    newPrice: "1.399.000",
    oldPrice: "2.798.000",
    offPct: "50",
    postedAt: "2026-09-18T19:41:05-03:00",
  },
  {
    title: "Guitarra Eléctrica Stratocaster Dyvan + Amplificador",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_629775-MLA115099122081_072026-O.webp",
    affiliateUrl: "https://meli.la/2ue4ok5",
    newPrice: "249.999",
    oldPrice: "725.826",
    offPct: "65",
    postedAt: "2026-09-18T20:07:14-03:00",
  },
  {
    title: "Smart TV 58\" Noblex Android TV DB58X7580 4K UHD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_988162-MLA109315839756_042026-O.webp",
    affiliateUrl: "https://meli.la/1cQmMp7",
    newPrice: "683.999",
    oldPrice: "923.999",
    offPct: "25",
    postedAt: "2026-09-19T10:21:11-03:00",
  },
  {
    title: "Teclado Mecánico Redragon K724RGB-Pro Pantalla LCD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_978416-MLA112812653326_072026-O.webp",
    affiliateUrl: "https://meli.la/1Zizmgp",
    newPrice: "108.999",
    oldPrice: "149.999",
    offPct: "27",
    postedAt: "2026-09-19T10:48:13-03:00",
  },
  {
    title: "Cepillo Secador Modelador Alisador Suono 5 en 1",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_803690-MLA117500977635_092026-O.webp",
    affiliateUrl: "https://meli.la/285dKqt",
    newPrice: "52.199",
    oldPrice: "145.999",
    offPct: "64",
    postedAt: "2026-09-19T11:15:14-03:00",
  },
  {
    title: "Comedero Automático Waggs 6L Control App Wi-Fi",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_727205-MLA106933814437_022026-O.webp",
    affiliateUrl: "https://meli.la/1BW2yeg",
    newPrice: "99.990",
    oldPrice: "176.598",
    offPct: "43",
    postedAt: "2026-09-19T11:42:13-03:00",
  },
  {
    title: "Kit de Mancuernas Ajustables BS Fit 20kg con Discos y Barra",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_695893-MLA95966779103_102025-O.webp",
    affiliateUrl: "https://meli.la/1A124tu",
    newPrice: "64.999",
    oldPrice: "99.999",
    offPct: "35",
    postedAt: "2026-09-19T16:36:50-03:00",
  },
  {
    title: "Amoladora Angular Eléctrica 750W Omaha 115mm",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_607107-MLA112945793402_072026-O.webp",
    affiliateUrl: "https://meli.la/2CRgg8r",
    newPrice: "64.299",
    oldPrice: "94.980",
    offPct: "32",
    postedAt: "2026-09-19T17:04:16-03:00",
  },
  {
    title: "Cafetera Espresso Oster 15 Bares Bvstem5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_778703-MLA99949455603_112025-O.webp",
    affiliateUrl: "https://meli.la/1wPEuq1",
    newPrice: "271.999",
    oldPrice: "339.999",
    offPct: "20",
    postedAt: "2026-09-19T17:30:25-03:00",
  },
  {
    title: "Consola PS5 Slim con Lectora 1TB + FC 26 Digital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_693779-MLA101300527306_122025-O.webp",
    affiliateUrl: "https://meli.la/23TKi72",
    newPrice: "1.623.999",
    oldPrice: "1.623.999",
    offPct: "0",
    postedAt: "2026-09-19T17:57:12-03:00",
  },
  {
    title: "Kit de Internet Vía Satélite Starlink Mini X",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_807657-MLA106594620491_022026-O.webp",
    affiliateUrl: "https://meli.la/2jdx8dn",
    newPrice: "219.000",
    oldPrice: "299.000",
    offPct: "26",
    postedAt: "2026-09-19T18:48:34-03:00",
  },
  {
    title: "Notebook Lenovo IdeaPad Slim 3 Ryzen 5 256GB/8GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_882540-MLA115291523015_072026-O.webp",
    affiliateUrl: "https://meli.la/1SEUpoc",
    newPrice: "929.999",
    oldPrice: "1.749.999",
    offPct: "46",
    postedAt: "2026-09-19T19:15:18-03:00",
  },
  {
    title: "Aire Acondicionado Split BGH Silent Air 3000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_884326-MLA99959160847_112025-O.webp",
    affiliateUrl: "https://meli.la/18ftwuW",
    newPrice: "959.999",
    oldPrice: "1.999.999",
    offPct: "52",
    postedAt: "2026-09-19T19:43:53-03:00",
  },
  {
    title: "Depiladora IPL Philips Lumea Prestige BRI947",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_836926-MLU71242140084_082023-O.webp",
    affiliateUrl: "https://meli.la/2RxdLDk",
    newPrice: "611.088",
    oldPrice: "1.090.789",
    offPct: "43",
    postedAt: "2026-09-19T20:17:50-03:00",
  },
  {
    title: "Ventilador Retráctil de Techo Novohome 6 Velocidades",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_932802-MLA113050185405_062026-O.webp",
    affiliateUrl: "https://meli.la/1GXsKvG",
    newPrice: "106.690",
    oldPrice: "170.990",
    offPct: "37",
    postedAt: "2026-09-20T11:09:01-03:00",
  },
  {
    title: "Combo Caladora + Fresadora Inalámbrica 20V DeWalt",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_785396-MLA99455387406_112025-O.webp",
    affiliateUrl: "https://meli.la/1xQo1Xu",
    newPrice: "650.000",
    oldPrice: "1.057.320",
    offPct: "38",
    postedAt: "2026-09-20T11:34:58-03:00",
  },
  {
    title: "Sillón Skarpo x4 + Mesa Ratona Garden Life",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_716474-MLA111542394845_052026-O.webp",
    affiliateUrl: "https://meli.la/1G87zCn",
    newPrice: "349.999",
    oldPrice: "509.399",
    offPct: "31",
    postedAt: "2026-09-20T12:00:35-03:00",
  },
  {
    title: "Cafetera Expresso Automática Philips Serie 5500",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_875997-MLA111832258952_062026-O.webp",
    affiliateUrl: "https://meli.la/22zLrYh",
    newPrice: "1.298.497",
    oldPrice: "1.699.999",
    offPct: "23",
    postedAt: "2026-09-20T12:29:46-03:00",
  },
  {
    title: "Mesa Plegable Portátil Camping Circle Line 1.80m",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_726412-MLA86680981498_062025-O.webp",
    affiliateUrl: "https://meli.la/2HVs2WJ",
    newPrice: "75.500",
    oldPrice: "109.999",
    offPct: "31",
    postedAt: "2026-09-20T12:55:50-03:00",
  },
  {
    title: "Sérum Anti-arrugas Isdinceutics Retinal Intense 50ml",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_753886-MLU54977991087_042023-O.webp",
    affiliateUrl: "https://meli.la/1kH67cy",
    newPrice: "115.638",
    oldPrice: "199.376",
    offPct: "42",
    postedAt: "2026-09-20T13:24:08-03:00",
  },
  {
    title: "Omega 3 Max Innovanaturals Ifos x2 Unidades",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_776198-MLA99995332277_112025-O.webp",
    affiliateUrl: "https://meli.la/1vT9XmS",
    newPrice: "146.333",
    oldPrice: "240.588",
    offPct: "39",
    postedAt: "2026-09-20T13:50:48-03:00",
  },
  {
    title: "Joystick Sony Dualshock 3 para PS3 y PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_737317-MLA116194012258_092026-O.webp",
    affiliateUrl: "https://meli.la/23kGZJ8",
    newPrice: "24.915",
    oldPrice: "49.830",
    offPct: "50",
    postedAt: "2026-09-20T16:57:57-03:00",
  },
  {
    title: "Minecraft Xbox One Físico",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_995974-MLA99562267540_122025-O.webp",
    affiliateUrl: "https://meli.la/25QHCp2",
    newPrice: "18.050",
    oldPrice: "38.000",
    offPct: "52",
    postedAt: "2026-09-20T17:23:50-03:00",
  },
  {
    title: "Controlador Inalámbrico Onikuma C6",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_708527-MLA99453433788_112025-O.webp",
    affiliateUrl: "https://meli.la/2Vun14x",
    newPrice: "56.099",
    oldPrice: "93.499",
    offPct: "40",
    postedAt: "2026-09-20T17:49:56-03:00",
  },
  {
    title: "Smart TV BGH Vidaa 43\" Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_810619-MLA109768635799_032026-O.webp",
    affiliateUrl: "https://meli.la/1yE8rfZ",
    newPrice: "407.399",
    oldPrice: "599.999",
    offPct: "32",
    postedAt: "2026-09-20T18:15:51-03:00",
  },
  {
    title: "Google TV Streamer 4K 32GB con Control por Voz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_843575-MLA96106296725_102025-O.webp",
    affiliateUrl: "https://meli.la/1zG88kA",
    newPrice: "223.649",
    oldPrice: "314.999",
    offPct: "29",
    postedAt: "2026-09-21T08:10:01-03:00",
  },
  {
    title: "Kit Mancuernas + Barra DeporAr 25kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_750350-MLA114905526091_072026-O.webp",
    affiliateUrl: "https://meli.la/1oxodWu",
    newPrice: "91.189",
    oldPrice: "211.978",
    offPct: "56",
    postedAt: "2026-09-21T08:36:44-03:00",
  },
  {
    title: "Colchón 1 Plaza Fika Pocket 80x190 20cm",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_989725-MLA105597362748_012026-O.webp",
    affiliateUrl: "https://meli.la/2ac4GYV",
    newPrice: "199.999",
    oldPrice: "299.999",
    offPct: "33",
    postedAt: "2026-09-21T09:02:56-03:00",
  },
  {
    title: "Desmalezadora Motoguadaña 52cc Omaha 3HP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_654838-MLA114596967418_082026-O.webp",
    affiliateUrl: "https://meli.la/2YQ8Q94",
    newPrice: "146.911",
    oldPrice: "264.581",
    offPct: "44",
    postedAt: "2026-09-21T09:28:57-03:00",
  },
  {
    title: "Máquina de Coser Portátil Eléctrica 12 Puntadas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_613993-MLA108916959540_032026-O.webp",
    affiliateUrl: "https://meli.la/1G2hMd2",
    newPrice: "57.522",
    oldPrice: "79.999",
    offPct: "28",
    postedAt: "2026-09-21T09:54:56-03:00",
  },
  {
    title: "2 Cajas Tiras Reactivas Accu-Chek Guide (100 total)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636824-MLA112947758994_072026-O.webp",
    affiliateUrl: "https://meli.la/24oZ9Sf",
    newPrice: "72.337",
    oldPrice: "198.316",
    offPct: "63",
    postedAt: "2026-09-21T10:21:01-03:00",
  },
  {
    title: "Cepillo Secador Alisador Ondulador 5en1 Bellissima Italia",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_678222-MLA99518309512_112025-O.webp",
    affiliateUrl: "https://meli.la/2taSj3s",
    newPrice: "79.477",
    oldPrice: "110.709",
    offPct: "28",
    postedAt: "2026-09-21T10:47:04-03:00",
  },
  {
    title: "Licuadora Moulinex Powermix 8 Velocidades 2L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_885454-MLA100016698107_122025-O.webp",
    affiliateUrl: "https://meli.la/2Y66uwT",
    newPrice: "53.999",
    oldPrice: "82.999",
    offPct: "34",
    postedAt: "2026-09-21T11:13:13-03:00",
  },
  {
    title: "Marvel Spider-Man 2 PS5 Edición Lanzamiento",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_655367-MLA99502430822_112025-O.webp",
    affiliateUrl: "https://meli.la/1M4Y3Wp",
    newPrice: "86.433",
    oldPrice: "137.999",
    offPct: "37",
    postedAt: "2026-09-21T12:03:21-03:00",
  },
  {
    title: "Samsung Galaxy A07 64GB Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_657554-MLA116975789799_082026-O.webp",
    affiliateUrl: "https://meli.la/116T81r",
    newPrice: "183.999",
    oldPrice: "299.999",
    offPct: "38",
    postedAt: "2026-09-21T16:53:25-03:00",
  },
  {
    title: "Termotanque Eléctrico Thermex 30L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_913153-MLA115193879953_072026-O.webp",
    affiliateUrl: "https://meli.la/2PG4sb2",
    newPrice: "260.948",
    oldPrice: "378.900",
    offPct: "31",
    postedAt: "2026-09-21T17:24:06-03:00",
  },
  {
    title: "Cinta Caminadora Eléctrica Noxi Sport CM-03",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845450-MLA114368307321_072026-O.webp",
    affiliateUrl: "https://meli.la/1BR9sPj",
    newPrice: "289.799",
    oldPrice: "499.999",
    offPct: "42",
    postedAt: "2026-09-21T17:50:21-03:00",
  },
  {
    title: "Cama Elástica 3.05m Proshop",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_640499-MLA108913221796_032026-O.webp",
    affiliateUrl: "https://meli.la/2PaaJJu",
    newPrice: "319.905",
    oldPrice: "399.999",
    offPct: "20",
    postedAt: "2026-09-21T18:16:25-03:00",
  },
  {
    title: "Hidrolavadora Inalámbrica Portátil 2 Baterías",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919339-MLA112968633452_072026-O.webp",
    affiliateUrl: "https://meli.la/1GCMXrt",
    newPrice: "56.882",
    oldPrice: "79.990",
    offPct: "28",
    postedAt: "2026-09-21T18:43:33-03:00",
  },
  {
    title: "Lavarropas Philco 11kg Carga Frontal",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661270-MLA115893908073_082026-O.webp",
    affiliateUrl: "https://meli.la/18NiP4b",
    newPrice: "734.999",
    oldPrice: "1.199.999",
    offPct: "38",
    postedAt: "2026-09-21T19:09:40-03:00",
  },
  {
    title: "Aspiradora Industrial Trent Iron 4en1",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_902040-MLA110561353541_042026-O.webp",
    affiliateUrl: "https://meli.la/1tcj6ns",
    newPrice: "235.224",
    oldPrice: "399.999",
    offPct: "41",
    postedAt: "2026-09-21T19:37:34-03:00",
  },
  {
    title: "Horno Eléctrico Smartlife Convección 40L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663465-MLA99453937446_112025-O.webp",
    affiliateUrl: "https://meli.la/2Ef5iBZ",
    newPrice: "161.499",
    oldPrice: "189.999",
    offPct: "15",
    postedAt: "2026-09-21T20:04:34-03:00",
  },
  {
    title: "Smartwatch Huawei Watch GT 6 Pro 46mm",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_909358-MLA99507690196_112025-O.webp",
    affiliateUrl: "https://meli.la/1y4MF31",
    newPrice: "419.999",
    oldPrice: "701.999",
    offPct: "40",
    postedAt: "2026-09-22T09:24:44-03:00",
  },
  {
    title: "Compresor de Aire Portátil 50L Pektra",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762675-MLA114665741958_082026-O.webp",
    affiliateUrl: "https://meli.la/1R7uGE7",
    newPrice: "242.499",
    oldPrice: "309.999",
    offPct: "21",
    postedAt: "2026-09-22T09:52:29-03:00",
  },
  {
    title: "Colchón Atma One 2 Plazas",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930899-MLA115655241076_092026-O.webp",
    affiliateUrl: "https://meli.la/2drhfZT",
    newPrice: "294.599",
    oldPrice: "417.999",
    offPct: "29",
    postedAt: "2026-09-22T10:19:51-03:00",
  },
  {
    title: "Aire Portátil Smart Midea 3010kcal",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_922393-MLA100028044275_122025-O.webp",
    affiliateUrl: "https://meli.la/2JzHZmg",
    newPrice: "588.999",
    oldPrice: "967.999",
    offPct: "39",
    postedAt: "2026-09-22T10:52:44-03:00",
  },
  {
    title: "Tableta Gráfica Carrello ArtPad 6 Pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840340-MLA114963424319_072026-O.webp",
    affiliateUrl: "https://meli.la/2HLB7NS",
    newPrice: "67.299",
    oldPrice: "149.998",
    offPct: "55",
    postedAt: "2026-09-22T11:18:41-03:00",
  },
  {
    title: "Auriculares Gamer Anker Soundcore P30i",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901581-MLA95398078746_102025-O.webp",
    affiliateUrl: "https://meli.la/1nvkJ39",
    newPrice: "61.999",
    oldPrice: "146.990",
    offPct: "57",
    postedAt: "2026-09-22T11:45:40-03:00",
  },
  {
    title: "Smartphone ZTE Blade A56 Pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_782141-MLA111548455055_052026-O.webp",
    affiliateUrl: "https://meli.la/1Ut7FWs",
    newPrice: "199.998",
    oldPrice: "299.999",
    offPct: "33",
    postedAt: "2026-09-22T16:43:27-03:00",
  },
  {
    title: "Rotomartillo Taladro Percutor 850W Lüsqtoff",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_943469-MLA115063745067_072026-O.webp",
    affiliateUrl: "https://meli.la/2F1JisY",
    newPrice: "97.549",
    oldPrice: "142.999",
    offPct: "31",
    postedAt: "2026-09-22T17:10:39-03:00",
  },
  {
    title: "Notebook Gamer Asus TUF A15 Ryzen 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_989670-MLA99875576011_112025-O.webp",
    affiliateUrl: "https://meli.la/186bc8r",
    newPrice: "1.646.999",
    oldPrice: "3.728.999",
    offPct: "55",
    postedAt: "2026-09-22T17:37:48-03:00",
  },
  {
    title: "Notebook HP Gamer Ryzen 7 AI",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_784570-MLA111992941745_052026-O.webp",
    affiliateUrl: "https://meli.la/16aSqzb",
    newPrice: "1.436.625",
    oldPrice: "3.265.090",
    offPct: "56",
    postedAt: "2026-09-22T18:03:55-03:00",
  },
  {
    title: "Smart TV TCL 75T6C 75\" QLED 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_804763-MLA113630929328_072026-O.webp",
    affiliateUrl: "https://meli.la/2uAVwka",
    newPrice: "1.748.299",
    oldPrice: "2.999.999",
    offPct: "41",
    postedAt: "2026-09-22T18:30:25-03:00",
  },
  {
    title: "Smart TV Philips 55\" QLED 4K Ambilight",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_911879-MLA99990364693_112025-O.webp",
    affiliateUrl: "https://meli.la/22do7Jx",
    newPrice: "775.796",
    oldPrice: "1.428.570",
    offPct: "45",
    postedAt: "2026-09-22T18:57:29-03:00",
  },
  {
    title: "Smart TV Samsung 32\" HD H5000",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_970019-MLA96276090674_102025-O.webp",
    affiliateUrl: "https://meli.la/2o7Etwk",
    newPrice: "323.999",
    oldPrice: "599.999",
    offPct: "46",
    postedAt: "2026-09-22T19:23:52-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Philco 3800W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987855-MLA111945222829_052026-O.webp",
    affiliateUrl: "https://meli.la/1eZ4zaF",
    newPrice: "875.327",
    oldPrice: "987.399",
    offPct: "11",
    postedAt: "2026-09-22T19:50:39-03:00",
  },
  {
    title: "Freezer Horizontal Midea Inverter 285L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_794713-MLA111276990563_052026-O.webp",
    affiliateUrl: "https://meli.la/2eBGsKD",
    newPrice: "645.850",
    oldPrice: "879.999",
    offPct: "26",
    postedAt: "2026-09-22T20:16:56-03:00",
  },
  {
    title: "Lavarropas Inverter Midea 8kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_978419-MLA96864350903_102025-O.webp",
    affiliateUrl: "https://meli.la/341K19X",
    newPrice: "679.067",
    oldPrice: "1.014.999",
    offPct: "33",
    postedAt: "2026-09-22T21:06:57-03:00",
  },
  {
    title: "Comedero Elevado para Mascotas Gadnic PET09",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_640518-MLA112638744059_062026-O.webp",
    affiliateUrl: "https://meli.la/18BX4rm",
    newPrice: "52.767",
    oldPrice: "85.949",
    offPct: "38",
    postedAt: "2026-09-23T12:22:08-03:00",
  },
  {
    title: "Manta para Sillón Tiendas Landmark",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_849851-MLA91036870391_082025-O.webp",
    affiliateUrl: "https://meli.la/2dgRuXH",
    newPrice: "193.000",
    oldPrice: "241.900",
    offPct: "20",
    postedAt: "2026-09-23T12:48:52-03:00",
  },
  {
    title: "Reposera Tumbona Bahía Utile",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_871924-MLA108590848330_032026-O.webp",
    affiliateUrl: "https://meli.la/2rj9Qo8",
    newPrice: "161.496",
    oldPrice: "201.870",
    offPct: "20",
    postedAt: "2026-09-23T13:16:20-03:00",
  },
  {
    title: "Smart TV Philips 32\" LED HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_756620-MLA99506612808_112025-O.webp",
    affiliateUrl: "https://meli.la/2SF2UD5",
    newPrice: "314.999",
    oldPrice: "399.999",
    offPct: "21",
    postedAt: "2026-09-23T13:43:28-03:00",
  },
  {
    title: "Termotanque Eléctrico Exahome 40L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_629119-MLA108921293084_032026-O.webp",
    affiliateUrl: "https://meli.la/23WApYu",
    newPrice: "266.634",
    oldPrice: "429.990",
    offPct: "37",
    postedAt: "2026-09-24T08:24:00-03:00",
  },
  {
    title: 'Smart TV Samsung 75" 4K Crystal UHD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_875494-MLA99029638996_112025-O.webp",
    affiliateUrl: "https://meli.la/2pmu3WM",
    newPrice: "1.899.999",
    oldPrice: "2.389.999",
    offPct: "20",
    postedAt: "2026-09-24T09:09:35-03:00",
  },
  {
    title: "Aspiradora Vertical Trapeadora Gadnic FLS31 2en1",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_751300-MLA99453995620_112025-O.webp",
    affiliateUrl: "https://meli.la/1XfEwgH",
    newPrice: "555.399",
    oldPrice: "925.649",
    offPct: "39",
    postedAt: "2026-09-24T09:38:42-03:00",
  },
  {
    title: 'Smart TV BGH Vidaa 32" LED HD',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637503-MLA99995727113_112025-O.webp",
    affiliateUrl: "https://meli.la/1tAXkV5",
    newPrice: "268.199",
    oldPrice: "350.999",
    offPct: "23",
    postedAt: "2026-09-24T11:11:36-03:00",
  },
  {
    title: "PS4 Fat 500GB + Juego + 2 Joysticks (Reacondicionado)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_810854-MLA117282152391_092026-O.webp",
    affiliateUrl: "https://meli.la/2mgPjYX",
    newPrice: "599.500",
    oldPrice: "890.000",
    offPct: "32",
    postedAt: "2026-09-24T11:40:39-03:00",
  },
  {
    title: "Base Dobe Dual Cargador Joystick PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_684156-MLA89079343687_072025-O.webp",
    affiliateUrl: "https://meli.la/13j2h34",
    newPrice: "19.602",
    oldPrice: "23.335",
    offPct: "15",
    postedAt: "2026-09-24T12:12:41-03:00",
  },
  {
    title: "Silla Gamer Cougar Explore Royal",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_644932-MLA101056155159_122025-O.webp",
    affiliateUrl: "https://meli.la/2qK715N",
    newPrice: "399.999",
    oldPrice: "512.999",
    offPct: "22",
    postedAt: "2026-09-24T16:42:50-03:00",
  },
  {
    title: 'Smart TV Noblex 32" HD Vidaa',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_679109-MLA100245563133_122025-O.webp",
    affiliateUrl: "https://meli.la/146z165",
    newPrice: "295.999",
    oldPrice: "389.399",
    offPct: "23",
    postedAt: "2026-09-24T17:16:26-03:00",
  },
  {
    title: 'Smart TV Gadnic 32" Android TV',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_844815-MLA105408263742_012026-O.webp",
    affiliateUrl: "https://meli.la/1w14j8b",
    newPrice: "269.999",
    oldPrice: "493.499",
    offPct: "45",
    postedAt: "2026-09-24T17:44:51-03:00",
  },
  {
    title: 'Smart TV LG 43" UHD 4K AI ThinQ',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "603.699",
    oldPrice: "999.999",
    offPct: "39",
    postedAt: "2026-09-25T08:29:33-03:00",
  },
  {
    title: "Freezer Vertical Bajo Mesada Vondom 64L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_803829-MLA99700916602_122025-O.webp",
    affiliateUrl: "https://meli.la/2jqHEBH",
    newPrice: "399.990",
    oldPrice: "550.999",
    offPct: "27",
    postedAt: "2026-09-25T09:04:27-03:00",
  },
  {
    title: "Notebook Asus VivoBook 14 X1404VA",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_671182-MLA99899388239_112025-O.webp",
    affiliateUrl: "https://meli.la/1kTeZ1g",
    newPrice: "828.379",
    oldPrice: "1.187.998",
    offPct: "30",
    postedAt: "2026-09-25T09:30:15-03:00",
  },
  {
    title: "Lavarropas Smartlife 11.5kg Inverter Carga Frontal",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_683155-MLA99979994617_112025-O.webp",
    affiliateUrl: "https://meli.la/2KBxGU5",
    newPrice: "771.999",
    oldPrice: "993.879",
    offPct: "22",
    postedAt: "2026-09-25T09:57:05-03:00",
  },
  {
    title: 'Monitor Gamer X-Micro 34" Curvo Ultrawide UWQHD 180Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_950869-MLA115771886135_082026-O.webp",
    affiliateUrl: "https://meli.la/1Qg81wG",
    newPrice: "496.425",
    oldPrice: "623.099",
    offPct: "20",
    postedAt: "2026-09-25T10:24:49-03:00",
  },
  {
    title: "Aire Acondicionado Split Siam 5000W Frío/Calor Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_723888-MLA115747673280_092026-O.webp",
    affiliateUrl: "https://meli.la/17Smium",
    newPrice: "1.009.769",
    oldPrice: "1.869.999",
    offPct: "46",
    postedAt: "2026-09-25T10:51:10-03:00",
  },
  {
    title: "Auriculares Inalámbricos Bluetooth Sony WH-CH520",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_932176-MLA99502277578_112025-O.webp",
    affiliateUrl: "https://meli.la/2bJ3ytv",
    newPrice: "89.999",
    oldPrice: "106.999",
    offPct: "15",
    postedAt: "2026-09-25T11:34:22-03:00",
  },
  {
    title: "Heladera Midea Multi Door 475L Inverter Smart",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_994433-MLA85311910900_062025-O.webp",
    affiliateUrl: "https://meli.la/2UBgV9o",
    newPrice: "1.799.999",
    oldPrice: "2.199.999",
    offPct: "18",
    postedAt: "2026-09-25T19:17:37-03:00",
  },
  {
    title: "PC Armada Gamer Ryzen 7 5700X + RTX 5070",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_874553-MLA99979667177_112025-O.webp",
    affiliateUrl: "https://meli.la/1W8UP1t",
    newPrice: "2.899.999",
    oldPrice: "3.499.999",
    offPct: "17",
    postedAt: "2026-09-26T09:35:34-03:00",
  },
  {
    title: "Super Mario Galaxy + Galaxy 2 Nintendo Switch (Físico)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636639-MLA99542553282_122025-O.webp",
    affiliateUrl: "https://meli.la/1CvZ4ns",
    newPrice: "132.015",
    oldPrice: "208.999",
    offPct: "36",
    postedAt: "2026-09-28T08:48:29-03:00",
  },
  {
    title: "Xbox Series S 512GB Kit con Control Extra Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_651459-MLA99508334610_112025-O.webp",
    affiliateUrl: "https://meli.la/17WkLCZ",
    newPrice: "1.233.946",
    oldPrice: "1.357.000",
    offPct: "9",
    postedAt: "2026-09-28T09:18:54-03:00",
  },
  {
    title: "PS5 Slim 825GB Digital Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.401.999",
    oldPrice: "1.401.999",
    offPct: "0",
    postedAt: "2026-09-28T09:49:20-03:00",
  },
  {
    title: "Consola Portátil Gaming ROG Ally AMD Ryzen Z2",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_793083-MLA99126402146_112025-O.webp",
    affiliateUrl: "https://meli.la/1ccp8aU",
    newPrice: "1.554.999",
    oldPrice: "2.699.999",
    offPct: "42",
    postedAt: "2026-09-28T10:19:06-03:00",
  },
  {
    title: "Monitor Gamer X-Micro 24 Pulgadas Full HD 75Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_983777-MLA118261819089_092026-O.webp",
    affiliateUrl: "https://meli.la/2kdoEwW",
    newPrice: "134.999",
    oldPrice: "209.999",
    offPct: "35",
    postedAt: "2026-09-28T10:50:10-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Neon",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661962-MLA99529485202_122025-O.webp",
    affiliateUrl: "https://meli.la/2m8nAtf",
    newPrice: "820.999",
    oldPrice: "820.999",
    offPct: "0",
    postedAt: "2026-09-28T11:20:12-03:00",
  },
  {
    title: "Assassin's Creed Shadows PS5 (Físico)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_630563-MLA99988861329_112025-O.webp",
    affiliateUrl: "https://meli.la/2ocECtL",
    newPrice: "95.059",
    oldPrice: "179.990",
    offPct: "47",
    postedAt: "2026-09-28T11:50:09-03:00",
  },
  {
    title: "PS4 Slim 1TB Standard Negro Azabache",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_798586-MLA40076060236_122019-O.webp",
    affiliateUrl: "https://meli.la/2HdaBDZ",
    newPrice: "650.000",
    oldPrice: "650.000",
    offPct: "0",
    postedAt: "2026-09-28T16:53:04-03:00",
  },
  {
    title: "DualSense PS5 GTA VI Edición Limitada",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_900620-MLA116075398226_092026-O.webp",
    affiliateUrl: "https://meli.la/1MPYU1Q",
    newPrice: "219.385",
    oldPrice: "219.385",
    offPct: "0",
    postedAt: "2026-09-28T18:25:11-03:00",
  },
  {
    title: "Monitor Gamer ASRock Phantom Gaming 27 Curvo 280Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_784317-MLA115398141657_072026-O.webp",
    affiliateUrl: "https://meli.la/2yCTy1r",
    newPrice: "345.481",
    oldPrice: "388.079",
    offPct: "10",
    postedAt: "2026-09-28T18:56:03-03:00",
  },
  {
    title: "Smart TV TCL 55 4K UHD Google TV HDMI 2.1",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919501-MLA95706693678_102025-O.webp",
    affiliateUrl: "https://meli.la/24ammfr",
    newPrice: "780.000",
    oldPrice: "780.000",
    offPct: "0",
    postedAt: "2026-09-28T19:27:39-03:00",
  },
  {
    title: "Heladera Con Freezer No Frost 300L Steel Drean Color Gris",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_898647-MLA99968145659_112025-O.webp",
    affiliateUrl: "https://meli.la/1Adsppj",
    newPrice: "929.899",
    oldPrice: "929.899",
    offPct: "0",
    postedAt: "2026-09-28T19:58:12-03:00",
  },
  {
    title: 'Monitor MSI Pro MP242L 23.8" FHD 100Hz',
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637316-MLA99984541487_112025-O.webp",
    affiliateUrl: "https://meli.la/2DBfRx1",
    newPrice: "189.999",
    oldPrice: "249.999",
    offPct: "24",
    postedAt: "2026-09-29T08:17:53-03:00",
  },
  {
    title: "Consola PS5 Slim Digital 825GB + Juego Digital a Elección",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_982505-MLA114536064316_082026-O.webp",
    affiliateUrl: "https://meli.la/1uc88XU",
    newPrice: "1.519.050",
    oldPrice: "1.599.000",
    offPct: "5",
    postedAt: "2026-09-29T08:48:13-03:00",
  },
  {
    title: "Smart TV TCL 55 55C6K Mini LED QLED 4K 144Hz Game Master",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_826843-MLA115291503609_072026-O.webp",
    affiliateUrl: "https://meli.la/1NUgnvd",
    newPrice: "1.318.123",
    oldPrice: "1.318.123",
    offPct: "0",
    postedAt: "2026-09-29T09:18:24-03:00",
  },
  {
    title: "Hidrolavadora Inalámbrica MTL 48V Multiuso",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_667010-MLA115107859942_082026-O.webp",
    affiliateUrl: "https://meli.la/2Rfn3nV",
    newPrice: "49.990",
    oldPrice: "77.128",
    offPct: "35",
    postedAt: "2026-09-29T09:48:44-03:00",
  },
  {
    title: "Notebook Gigabyte Aero X16 HX 370 RTX 5070 32GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_689640-MLA109813483025_032026-O.webp",
    affiliateUrl: "https://meli.la/1DauqHn",
    newPrice: "4.927.599",
    oldPrice: "7.653.070",
    offPct: "35",
    postedAt: "2026-09-29T10:18:55-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Pokémon Legends Z-A",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_734825-MLA97378328254_112025-O.webp",
    affiliateUrl: "https://meli.la/2rr26qy",
    newPrice: "1.389.000",
    oldPrice: "1.389.000",
    offPct: "0",
    postedAt: "2026-09-29T10:49:14-03:00",
  },
  {
    title: "Smart TV BGH 43 Full HD Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_620453-MLA115299583159_072026-O.webp",
    affiliateUrl: "https://meli.la/19Smrtx",
    newPrice: "477.336",
    oldPrice: "616.999",
    offPct: "22",
    postedAt: "2026-09-29T11:20:31-03:00",
  },
  {
    title: "Teclado Mecánico Wayra X21 Retroiluminado RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_689531-MLA96894971844_112025-O.webp",
    affiliateUrl: "https://meli.la/1KEZXXs",
    newPrice: "31.131",
    oldPrice: "56.397",
    offPct: "44",
    postedAt: "2026-09-29T11:50:28-03:00",
  },
  {
    title: "Mouse Gamer Carrello M536 1600 DPI RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_824115-MLA116440075815_082026-O.webp",
    affiliateUrl: "https://meli.la/1EAA4SM",
    newPrice: "30.554",
    oldPrice: "51.999",
    offPct: "41",
    postedAt: "2026-09-29T17:02:14-03:00",
  },
  {
    title: "Lavarropas Carga Frontal Boher 8kg 1200rpm Inverter",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_607191-MLA114671326486_082026-O.webp",
    affiliateUrl: "https://meli.la/1zWHv26",
    newPrice: "565.999",
    oldPrice: "734.712",
    offPct: "22",
    postedAt: "2026-09-29T17:32:33-03:00",
  },
  {
    title: "Auriculares Gamer Noga ST-3990 Dual USB 2.4G Bluetooth",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_910626-MLA98820685822_112025-O.webp",
    affiliateUrl: "https://meli.la/1xKbjPa",
    newPrice: "61.749",
    oldPrice: "68.999",
    offPct: "10",
    postedAt: "2026-09-29T18:02:47-03:00",
  },
  {
    title: "Parlante Bluetooth Lidimi Portátil 60W Luz RGB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_753827-MLA116063135809_082026-O.webp",
    affiliateUrl: "https://meli.la/2sE3PVP",
    newPrice: "94.300",
    oldPrice: "115.000",
    offPct: "18",
    postedAt: "2026-09-29T18:33:00-03:00",
  },
  {
    title: "Freidora de Aire AF905 Liliana Lumifry 5L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_771247-MLA99394092368_112025-O.webp",
    affiliateUrl: "https://meli.la/2mMNkyj",
    newPrice: "87.299",
    oldPrice: "189.999",
    offPct: "54",
    postedAt: "2026-09-29T19:03:11-03:00",
  },
  {
    title: "Smartwatch QX12 Táctico Deportivo IP68",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_949599-MLA110891880753_042026-O.webp",
    affiliateUrl: "https://meli.la/2kgCsc4",
    newPrice: "62.999",
    oldPrice: "69.999",
    offPct: "10",
    postedAt: "2026-09-29T19:33:37-03:00",
  },
  {
    title: "Cámara Web Gadnic FHD 1080P Micrófono 30 FPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_983205-MLA112333806403_052026-O.webp",
    affiliateUrl: "https://meli.la/1Lp2FEJ",
    newPrice: "18.999",
    oldPrice: "49.599",
    offPct: "61",
    postedAt: "2026-09-30T08:32:35-03:00",
  },
  {
    title: "Power Bank Cargador Portátil 20.000mAh Mixio",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_836588-MLA116713490502_092026-O.webp",
    affiliateUrl: "https://meli.la/1D9DHbF",
    newPrice: "23.000",
    oldPrice: "49.999",
    offPct: "53",
    postedAt: "2026-09-30T09:00:26-03:00",
  },
  {
    title: "Mouse Inalámbrico Logitech M280",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_601859-MLA100188226311_122025-O.webp",
    affiliateUrl: "https://meli.la/2nu538p",
    newPrice: "25.856",
    oldPrice: "55.252",
    offPct: "53",
    postedAt: "2026-09-30T09:28:11-03:00",
  },
  {
    title: "Roku Streaming Stick 3840br 2025",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_655745-MLA99925314687_112025-O.webp",
    affiliateUrl: "https://meli.la/11NXvf3",
    newPrice: "77.000",
    oldPrice: "91.100",
    offPct: "15",
    postedAt: "2026-09-30T11:15:00-03:00",
  },
  {
    title: "Yogurtera Digital Ultracomb YG-2712V 12 Frascos",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_970444-MLA111727513058_062026-O.webp",
    affiliateUrl: "https://meli.la/2Fu8LK2",
    newPrice: "62.600",
    oldPrice: "116.619",
    offPct: "46",
    postedAt: "2026-09-30T12:02:00-03:00",
  },
  {
    title: "Joystick DualSense PS5 Gray Camouflage",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845127-MLA110352998993_042026-O.webp",
    affiliateUrl: "https://meli.la/2JHM1aj",
    newPrice: "205.000",
    oldPrice: "205.000",
    offPct: "0",
    postedAt: "2026-10-01T08:28:00-03:00",
  },
  {
    title: "Smartphone Moto G17 Evening Blue 128GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_638602-MLA106598723027_022026-O.webp",
    affiliateUrl: "https://meli.la/1GFfX7s",
    newPrice: "338.209",
    oldPrice: "429.057",
    offPct: "21",
    postedAt: "2026-10-01T08:58:00-03:00",
  },
  {
    title: "Samsung Galaxy S26 Ultra 512GB Cobalt Violet",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_763049-MLA107401577298_032026-O.webp",
    affiliateUrl: "https://meli.la/2ecMH9b",
    newPrice: "2.240.000",
    oldPrice: "2.240.000",
    offPct: "0",
    postedAt: "2026-10-01T09:26:00-03:00",
  },
  {
    title: "Auriculares Xiaomi Redmi Buds 8 Active",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_808059-MLA108298214531_032026-O.webp",
    affiliateUrl: "https://meli.la/23SPB5G",
    newPrice: "45.890",
    oldPrice: "76.842",
    offPct: "40",
    postedAt: "2026-10-01T09:56:00-03:00",
  },
  {
    title: "Neumático Onyx NY-806 175/65 R14",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_673093-MLA117496431071_092026-O.webp",
    affiliateUrl: "https://meli.la/2AyffbQ",
    newPrice: "95.917",
    oldPrice: "162.962",
    offPct: "41",
    postedAt: "2026-10-01T10:26:00-03:00",
  },
  {
    title: "Aspiradora Yelmo AS-3240 Para Auto Recargable",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_622390-MLA115077354443_072026-O.webp",
    affiliateUrl: "https://meli.la/15WW7yE",
    newPrice: "40.999",
    oldPrice: "99.999",
    offPct: "59",
    postedAt: "2026-10-01T11:00:00-03:00",
  },
  {
    title: "Yogurtera Yelmo YG-1717 Yogur Griego",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_656138-MLA110554233185_042026-O.webp",
    affiliateUrl: "https://meli.la/2hLTWsv",
    newPrice: "49.653",
    oldPrice: "84.999",
    offPct: "41",
    postedAt: "2026-10-01T11:31:00-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Mario Kart World (paquete)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.364.279",
    oldPrice: "1.364.279",
    offPct: "0",
    postedAt: "2026-10-02T08:15:46-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED Q6F 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "864.499",
    oldPrice: "1.099.999",
    offPct: "21",
    postedAt: "2026-10-02T08:42:01-03:00",
  },
  {
    title: "PS5 Slim Digital 825GB Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.380.000",
    oldPrice: "1.380.000",
    offPct: "0",
    postedAt: "2026-10-02T09:12:56-03:00",
  },
  {
    title: "Lavarropas Philco 5kg Carga Superior Gris",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_838014-MLA108088518600_032026-O.webp",
    affiliateUrl: "https://meli.la/1JdCCrM",
    newPrice: "469.999",
    oldPrice: "699.999",
    offPct: "32",
    postedAt: "2026-10-02T09:43:58-03:00",
  },
  {
    title: "Smart TV TCL 43\" QLED Full HD Google TV 43S5K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_608008-MLA111568871398_062026-O.webp",
    affiliateUrl: "https://meli.la/2PPhFjF",
    newPrice: "446.674",
    oldPrice: "799.999",
    offPct: "44",
    postedAt: "2026-10-02T10:15:07-03:00",
  },
  {
    title: "Notebook Lenovo V15 G4 Ryzen 7 8GB 512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_906295-MLA100021103793_122025-O.webp",
    affiliateUrl: "https://meli.la/2onpM9P",
    newPrice: "1.414.999",
    oldPrice: "1.862.848",
    offPct: "24",
    postedAt: "2026-10-02T10:46:05-03:00",
  },
  {
    title: "Aire Acondicionado Split Philco 2900 Frigorías Frío/Calor (PHS32HA4CNE)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_960914-MLA107829968120_032026-O.webp",
    affiliateUrl: "https://meli.la/2ARhvUP",
    newPrice: "709.799",
    oldPrice: "899.999",
    offPct: "21",
    postedAt: "2026-10-02T11:17:02-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB (standalone)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.155.000",
    oldPrice: "1.155.000",
    offPct: "0",
    postedAt: "2026-10-02T11:43:07-03:00",
  },
  {
    title: "Smart TV Philips 55\" QLED 4K Ambilight (55PUD8250/77)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_883466-MLA114912357631_072026-O.webp",
    affiliateUrl: "https://meli.la/22do7Jx",
    newPrice: "758.711",
    oldPrice: "1.299.999",
    offPct: "41",
    postedAt: "2026-10-02T17:09:42-03:00",
  },
  {
    title: "Auriculares Sony WH-CH520 Bluetooth Azul",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840938-MLA99416676892_112025-O.webp",
    affiliateUrl: "https://meli.la/1Qz8poT",
    newPrice: "87.999",
    oldPrice: "109.998",
    offPct: "20",
    postedAt: "2026-10-02T17:36:09-03:00",
  },
  {
    title: "Notebook Lenovo IdeaPad Slim 3 15,6\" Intel N100 8GB 128GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845734-MLA112934092297_062026-O.webp",
    affiliateUrl: "https://meli.la/1qpv6Fx",
    newPrice: "704.524",
    oldPrice: "830.595",
    offPct: "15",
    postedAt: "2026-10-02T18:06:50-03:00",
  },
  {
    title: "PC Gamer Ryzen 7 5700G 16GB 480GB SSD (Gaming City)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_877130-MLA105315029264_012026-O.webp",
    affiliateUrl: "https://meli.la/23NLQnq",
    newPrice: "722.769",
    oldPrice: "1.249.999",
    offPct: "42",
    postedAt: "2026-10-02T18:37:00-03:00",
  },
  {
    title: "Smart TV Samsung 50\" UHD 4K 50U8000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813072-MLA115849865992_092026-O.webp",
    affiliateUrl: "https://meli.la/2qa9jL5",
    newPrice: "682.499",
    oldPrice: "899.999",
    offPct: "24",
    postedAt: "2026-10-02T19:08:08-03:00",
  },
  {
    title: "Motorola Moto G17 128GB 4GB RAM Evening Blue",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_638602-MLA106598723027_022026-O.webp",
    affiliateUrl: "https://meli.la/1GFfX7s",
    newPrice: "289.999",
    oldPrice: "372.252",
    offPct: "22",
    postedAt: "2026-10-02T19:35:13-03:00",
  },
  {
    title: "Smart TV TCL 50\" QLED Full HD Google TV 50S5K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_638480-MLA115203929179_072026-O.webp",
    affiliateUrl: "https://meli.la/2aStFPn",
    newPrice: "566.478",
    oldPrice: "999.999",
    offPct: "43",
    postedAt: "2026-10-03T08:40:32-03:00",
  },
  {
    title: "Monitor Gamer MSI MAG 255F 25\" 240Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_642566-MLA112371737276_062026-O.webp",
    affiliateUrl: "https://meli.la/2uNvai8",
    newPrice: "246.533",
    oldPrice: "281.699",
    offPct: "12",
    postedAt: "2026-10-03T09:12:44-03:00",
  },
  {
    title: "Aire Acondicionado Split BGH Likon 2700F Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_839779-MLA116661309134_092026-O.webp",
    affiliateUrl: "https://meli.la/1FiHhAg",
    newPrice: "699.999",
    oldPrice: "999.999",
    offPct: "30",
    postedAt: "2026-10-03T09:44:11-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB (standalone)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.057.880",
    oldPrice: "1.057.880",
    offPct: "0",
    postedAt: "2026-10-03T10:15:59-03:00",
  },
  {
    title: "Celular Samsung Galaxy A16 128GB 4GB RAM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_988202-MLA99854807973_112025-O.webp",
    affiliateUrl: "https://meli.la/16kBq7h",
    newPrice: "277.797",
    oldPrice: "469.999",
    offPct: "40",
    postedAt: "2026-10-03T10:47:19-03:00",
  },
  {
    title: "Hidrolavadora Kroner 1400W 105 Bar con Autostop",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_639649-MLA109619103155_032026-O.webp",
    affiliateUrl: "https://meli.la/2cXdK8h",
    newPrice: "82.922",
    oldPrice: "142.606",
    offPct: "41",
    postedAt: "2026-10-03T11:19:12-03:00",
  },
  {
    title: "Heladera Drean 396L con Freezer Cíclica Gris (HDR400F41E)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_878169-MLA99988275851_112025-O.webp",
    affiliateUrl: "https://meli.la/2gTdRCs",
    newPrice: "839.999",
    oldPrice: "1.072.967",
    offPct: "21",
    postedAt: "2026-10-03T11:50:17-03:00",
  },
  {
    title: "Samsung Galaxy S26 Ultra 512GB 12GB RAM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_763049-MLA107401577298_032026-O.webp",
    affiliateUrl: "https://meli.la/2ecMH9b",
    newPrice: "2.165.000",
    oldPrice: "2.165.000",
    offPct: "0",
    postedAt: "2026-10-04T12:50:20-03:00",
  },
  {
    title: "Monitor Gamer Samsung 27\" Full HD IPS 100Hz (LS27D300GALX)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "210.799",
    oldPrice: "358.884",
    offPct: "41",
    postedAt: "2026-10-04T16:19:05-03:00",
  },
  {
    title: "Smart TV Philips 43\" LED Full HD Titan OS (43PFD6910/77)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_867025-MLA118393535447_092026-O.webp",
    affiliateUrl: "https://meli.la/1V7Ke9H",
    newPrice: "419.216",
    oldPrice: "560.299",
    offPct: "25",
    postedAt: "2026-10-04T16:46:35-03:00",
  },
  {
    title: "Aire Acondicionado Split Philco Inverter 3750W Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_836672-MLA107516172167_022026-O.webp",
    affiliateUrl: "https://meli.la/1UNDCK1",
    newPrice: "799.999",
    oldPrice: "1.499.999",
    offPct: "46",
    postedAt: "2026-10-05T08:10:23-03:00",
  },
  {
    title: "Smartphone Motorola Moto G06 128GB 4GB RAM Azul Marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "264.999",
    oldPrice: "399.999",
    offPct: "33",
    postedAt: "2026-10-05T08:40:43-03:00",
  },
  {
    title: "Joystick DualSense PS5 Gray Camouflage",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_845127-MLA110352998993_042026-O.webp",
    affiliateUrl: "https://meli.la/2JHM1aj",
    newPrice: "167.999",
    oldPrice: "189.999",
    offPct: "11",
    postedAt: "2026-10-05T09:11:23-03:00",
  },
  {
    title: "Heladera con Freezer Philco 199L Blanca (NPHCT225B)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_965189-MLA116978899387_082026-O.webp",
    affiliateUrl: "https://meli.la/1UV8axy",
    newPrice: "599.615",
    oldPrice: "999.999",
    offPct: "40",
    postedAt: "2026-10-05T09:41:48-03:00",
  },
  {
    title: "Paquete Nintendo Switch 2 + Mario Kart World 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.353.999",
    oldPrice: "1.353.999",
    offPct: "0",
    postedAt: "2026-10-05T10:08:24-03:00",
  },
  {
    title: "Xiaomi Redmi Note 15 Pro 8GB RAM 256GB Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_848773-MLA111914479146_062026-O.webp",
    affiliateUrl: "https://meli.la/1aA9zB9",
    newPrice: "567.000",
    oldPrice: "567.000",
    offPct: "0",
    postedAt: "2026-10-05T10:39:20-03:00",
  },
  {
    title: "Monitor Gamer ASRock Challenger CL25FFA 24,5\" 120Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728524-MLA100464313074_122025-O.webp",
    affiliateUrl: "https://meli.la/1i4UDgo",
    newPrice: "179.999",
    oldPrice: "339.999",
    offPct: "47",
    postedAt: "2026-10-05T11:10:14-03:00",
  },
  {
    title: "Motorola Moto G15 256GB 8GB RAM + Funda de regalo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_879184-MLA90557082581_082025-O.webp",
    affiliateUrl: "https://meli.la/1fjpzYB",
    newPrice: "327.999",
    oldPrice: "399.999",
    offPct: "18",
    postedAt: "2026-10-05T11:41:20-03:00",
  },
  {
    title: "Lavarropas Philco 6 Kg Carga Frontal Inverter Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930684-MLA108811432239_032026-O.webp",
    affiliateUrl: "https://meli.la/1AEdRwG",
    newPrice: "569.000",
    oldPrice: "799.999",
    offPct: "28",
    postedAt: "2026-10-05T17:02:33-03:00",
  },
  {
    title: "Auriculares Gamer Inalámbricos Redragon Zeus Pro H510-PRO",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_849742-MLA115366363526_082026-O.webp",
    affiliateUrl: "https://meli.la/2NEJM1u",
    newPrice: "126.000",
    oldPrice: "171.420",
    offPct: "26",
    postedAt: "2026-10-05T17:33:51-03:00",
  },
  {
    title: "Tablet Xiaomi Redmi Pad 2 11\" 4GB RAM 128GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_975815-MLA99510216084_112025-O.webp",
    affiliateUrl: "https://meli.la/1HSpdAY",
    newPrice: "396.500",
    oldPrice: "396.500",
    offPct: "0",
    postedAt: "2026-10-05T18:04:43-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Pro 2TB Digital CFI-7020",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892350-MLA99979858751_112025-O.webp",
    affiliateUrl: "https://meli.la/2Sm9w1m",
    newPrice: "2.544.000",
    oldPrice: "2.650.000",
    offPct: "4",
    postedAt: "2026-10-05T18:35:54-03:00",
  },
  {
    title: "Heladera con Freezer Cíclica Drean 215L Inox (RZD215PVARX0)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_731158-MLA106669410739_022026-O.webp",
    affiliateUrl: "https://meli.la/1jwp1UU",
    newPrice: "639.999",
    oldPrice: "909.998",
    offPct: "29",
    postedAt: "2026-10-05T19:06:46-03:00",
  },
  {
    title: "Smartwatch Xiaomi Smart Band 10 Pro AMOLED 1.74\" GPS 5ATM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801838-MLA117189212949_092026-O.webp",
    affiliateUrl: "https://meli.la/33xQ6Nr",
    newPrice: "147.999",
    oldPrice: "299.999",
    offPct: "50",
    postedAt: "2026-10-05T19:37:53-03:00",
  },
  {
    title: "Joystick Sony PlayStation DualSense Inalámbrico Black PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp",
    affiliateUrl: "https://meli.la/2eXut3S",
    newPrice: "144.999",
    oldPrice: "144.999",
    offPct: "0",
    postedAt: "2026-10-05T20:09:07-03:00",
  },
  {
    title: "Smartphone Motorola Moto G06 128GB 4GB RAM Azul Marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "257.049",
    oldPrice: "399.999",
    offPct: "35",
    postedAt: "2026-10-06T08:15:57-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim CUH-20 1TB Standard Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_798586-MLA40076060236_122019-O.webp",
    affiliateUrl: "https://meli.la/2HdaBDZ",
    newPrice: "645.000",
    oldPrice: "645.000",
    offPct: "0",
    postedAt: "2026-10-06T08:46:47-03:00",
  },
  {
    title: "Monitor Noblex 27\" NXSM2700 Full HD 1ms 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728527-MLA99914838207_112025-O.webp",
    affiliateUrl: "https://meli.la/1Rc4gT2",
    newPrice: "185.999",
    oldPrice: "356.399",
    offPct: "47",
    postedAt: "2026-10-06T09:12:38-03:00",
  },
  {
    title: "Celular TCL K70 128GB 4GB RAM Midnight Black",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_757592-MLA112459004514_062026-O.webp",
    affiliateUrl: "https://meli.la/24qvUvc",
    newPrice: "199.999",
    oldPrice: "319.999",
    offPct: "37",
    postedAt: "2026-10-06T09:45:05-03:00",
  },
  {
    title: "Amazon Kindle E-reader 2024 11ª Gen 6\" 16GB Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_985552-MLA99883033435_112025-O.webp",
    affiliateUrl: "https://meli.la/1MMyC5J",
    newPrice: "289.999",
    oldPrice: "289.999",
    offPct: "0",
    postedAt: "2026-10-06T10:16:23-03:00",
  },
  {
    title: "Heladera Smartlife No Frost Inverter 260L con Dispenser",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_938794-MLA99990284005_112025-O.webp",
    affiliateUrl: "https://meli.la/2FtbWR8",
    newPrice: "799.999",
    oldPrice: "999.999",
    offPct: "20",
    postedAt: "2026-10-06T10:48:01-03:00",
  },
  {
    title: "Lavarropas Philco 6 Kg Carga Frontal Inverter Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930684-MLA108811432239_032026-O.webp",
    affiliateUrl: "https://meli.la/1AEdRwG",
    newPrice: "569.000",
    oldPrice: "799.999",
    offPct: "28",
    postedAt: "2026-10-06T11:19:22-03:00",
  },
  {
    title: "Paquete Nintendo Switch 2 + Mario Kart World 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.353.999",
    oldPrice: "1.353.999",
    offPct: "0",
    postedAt: "2026-10-06T11:50:18-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Pro 2TB Digital CFI-7020",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892350-MLA99979858751_112025-O.webp",
    affiliateUrl: "https://meli.la/2Sm9w1m",
    newPrice: "2.519.999",
    oldPrice: "2.519.999",
    offPct: "0",
    postedAt: "2026-10-06T16:38:27-03:00",
  },
  {
    title: "Heladera Midea Top Mount 240L Blanca (MDRT333FGE01A)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_699970-MLA107726946923_022026-O.webp",
    affiliateUrl: "https://meli.la/2x5XaPQ",
    newPrice: "689.999",
    oldPrice: "899.999",
    offPct: "23",
    postedAt: "2026-10-06T17:09:45-03:00",
  },
  {
    title: "Motorola Moto G86 Power 5G 8GB RAM 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_607066-MLA105588045805_012026-O.webp",
    affiliateUrl: "https://meli.la/2pYLoUQ",
    newPrice: "558.081",
    oldPrice: "558.081",
    offPct: "0",
    postedAt: "2026-10-06T17:41:31-03:00",
  },
  {
    title: "Auriculares Sony Bluetooth Inalámbricos WH-CH520 Azul",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840938-MLA99416676892_112025-O.webp",
    affiliateUrl: "https://meli.la/1Qz8poT",
    newPrice: "87.999",
    oldPrice: "87.999",
    offPct: "0",
    postedAt: "2026-10-06T18:12:42-03:00",
  },
  {
    title: "Samsung Galaxy A56 5G 8GB RAM 128GB Rosa",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_961354-MLA99386204570_112025-O.webp",
    affiliateUrl: "https://meli.la/24QH2dA",
    newPrice: "597.829",
    oldPrice: "597.829",
    offPct: "0",
    postedAt: "2026-10-06T18:43:49-03:00",
  },
  {
    title: "Smartwatch Xiaomi Smart Band 10 Pro AMOLED 1.74\" GPS 5ATM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801838-MLA117189212949_092026-O.webp",
    affiliateUrl: "https://meli.la/33xQ6Nr",
    newPrice: "143.299",
    oldPrice: "199.999",
    offPct: "28",
    postedAt: "2026-10-06T19:15:21-03:00",
  },
  {
    title: "Monitor Gamer ASRock Challenger CL25FFA 24,5\" 120Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728524-MLA100464313074_122025-O.webp",
    affiliateUrl: "https://meli.la/1i4UDgo",
    newPrice: "179.999",
    oldPrice: "339.999",
    offPct: "47",
    postedAt: "2026-10-06T19:46:51-03:00",
  },
  {
    title: "Joystick Sony PlayStation DualSense Inalámbrico Black PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp",
    affiliateUrl: "https://meli.la/2eXut3S",
    newPrice: "144.999",
    oldPrice: "144.999",
    offPct: "0",
    postedAt: "2026-10-06T20:18:17-03:00",
  },
  {
    title: "Aire Acondicionado Split Philco PHS32HA4CNE 2900F Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_960914-MLA107829968120_032026-O.webp",
    affiliateUrl: "https://meli.la/2ARhvUP",
    newPrice: "671.142",
    oldPrice: "899.999",
    offPct: "25",
    postedAt: "2026-10-07T08:10:22-03:00",
  },
  {
    title: "Xiaomi Redmi 15C 8GB RAM 128GB Dual SIM Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_923666-MLA99523869358_122025-O.webp",
    affiliateUrl: "https://meli.la/2PHhcXR",
    newPrice: "319.000",
    oldPrice: "319.000",
    offPct: "0",
    postedAt: "2026-10-07T08:36:28-03:00",
  },
  {
    title: "Amazon Kindle E-reader 2024 11ª Gen 6\" 16GB Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_985552-MLA99883033435_112025-O.webp",
    affiliateUrl: "https://meli.la/1MMyC5J",
    newPrice: "284.900",
    oldPrice: "284.900",
    offPct: "0",
    postedAt: "2026-10-07T09:07:56-03:00",
  },
  {
    title: "Smartwatch Xiaomi Smart Band 10 Pro AMOLED 1.74\" GPS 5ATM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_801838-MLA117189212949_092026-O.webp",
    affiliateUrl: "https://meli.la/33xQ6Nr",
    newPrice: "143.299",
    oldPrice: "199.999",
    offPct: "28",
    postedAt: "2026-10-07T09:39:24-03:00",
  },
  {
    title: "Joystick Sony PlayStation DualSense Inalámbrico Black PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp",
    affiliateUrl: "https://meli.la/2eXut3S",
    newPrice: "144.999",
    oldPrice: "144.999",
    offPct: "0",
    postedAt: "2026-10-07T10:10:51-03:00",
  },
  {
    title: "Paquete Nintendo Switch 2 + Mario Kart World 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.353.999",
    oldPrice: "1.353.999",
    offPct: "0",
    postedAt: "2026-10-07T10:42:35-03:00",
  },
  {
    title: "Lavarropas Philco 6 Kg Carga Frontal Inverter Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930684-MLA108811432239_032026-O.webp",
    affiliateUrl: "https://meli.la/1AEdRwG",
    newPrice: "569.000",
    oldPrice: "799.999",
    offPct: "28",
    postedAt: "2026-10-07T11:13:49-03:00",
  },
  {
    title: "Smartphone Motorola Moto G06 128GB 4GB RAM Azul Marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "257.049",
    oldPrice: "399.999",
    offPct: "35",
    postedAt: "2026-10-07T11:45:33-03:00",
  },
  {
    title: "Auriculares Gamer Inalámbricos Redragon Zeus Pro H510-PRO",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_849742-MLA115366363526_082026-O.webp",
    affiliateUrl: "https://meli.la/2NEJM1u",
    newPrice: "124.125",
    oldPrice: "163.305",
    offPct: "23",
    postedAt: "2026-10-07T16:56:50-03:00",
  },
  {
    title: "Notebook HP 15 AMD Ryzen 7 8GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_825957-MLA107343343293_022026-O.webp",
    affiliateUrl: "https://meli.la/1Zx4bfe",
    newPrice: "1.279.999",
    oldPrice: "2.459.999",
    offPct: "47",
    postedAt: "2026-10-08T09:10:46-03:00",
  },
  {
    title: "Nintendo Switch OLED + Super Mario Bros. Wonder",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813812-MLA118587329809_102026-O.webp",
    affiliateUrl: "https://meli.la/27Ky4i7",
    newPrice: "719.999",
    oldPrice: "719.999",
    offPct: "0",
    postedAt: "2026-10-08T09:42:44-03:00",
  },
  {
    title: "PlayStation Portal Remote Player Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919284-MLA99994125807_112025-O.webp",
    affiliateUrl: "https://meli.la/2HHKzvz",
    newPrice: "590.491",
    oldPrice: "664.999",
    offPct: "11",
    postedAt: "2026-10-08T10:14:21-03:00",
  },
  {
    title: "Aspiradora Gadnic 2 en 1 Vertical + de Mano 600W 15KPa",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_928530-MLA109897100656_042026-O.webp",
    affiliateUrl: "https://meli.la/2f8MBrw",
    newPrice: "75.749",
    oldPrice: "138.749",
    offPct: "45",
    postedAt: "2026-10-08T10:47:31-03:00",
  },
  {
    title: "Gamepad Redragon Harrow Pro Inalámbrico G808PRO",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_769478-MLA99951904179_112025-O.webp",
    affiliateUrl: "https://meli.la/2SPmDFH",
    newPrice: "56.336",
    oldPrice: "96.800",
    offPct: "41",
    postedAt: "2026-10-08T11:18:49-03:00",
  },
  {
    title: "Samsung Galaxy A57 5G 8GB/256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_903196-MLA111298938664_052026-O.webp",
    affiliateUrl: "https://meli.la/2H2fxbo",
    newPrice: "834.199",
    oldPrice: "834.199",
    offPct: "0",
    postedAt: "2026-10-08T11:45:50-03:00",
  },
  {
    title: "Smart TV Philco 32\" HD Vidaa PLD32HS24VH",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_725232-MLA99510129160_112025-O.webp",
    affiliateUrl: "https://meli.la/1A6T42k",
    newPrice: "304.999",
    oldPrice: "304.999",
    offPct: "0",
    postedAt: "2026-10-08T12:11:48-03:00",
  },
  {
    title: "Monitor Gamer Valkyrie VH2410V2 24\" 200Hz IPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641240-MLA99974331101_112025-O.webp",
    affiliateUrl: "https://meli.la/1wdd7tH",
    newPrice: "223.999",
    oldPrice: "319.999",
    offPct: "30",
    postedAt: "2026-10-08T18:02:15-03:00",
  },
  {
    title: "Tensiómetro Digital de Brazo Bluetooth Femmto KF-DT65S",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_750127-MLA114688955266_082026-O.webp",
    affiliateUrl: "https://meli.la/1y3KjeF",
    newPrice: "32.999",
    oldPrice: "49.999",
    offPct: "34",
    postedAt: "2026-10-08T18:33:00-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "206.499",
    oldPrice: "309.990",
    offPct: "33",
    postedAt: "2026-10-08T19:04:52-03:00",
  },
  {
    title: "Lavarropas Philco 5kg Carga Superior Gris",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_838014-MLA108088518600_032026-O.webp",
    affiliateUrl: "https://meli.la/1JdCCrM",
    newPrice: "469.999",
    oldPrice: "699.999",
    offPct: "32",
    postedAt: "2026-10-08T19:36:44-03:00",
  },
  {
    title: "Monitor Samsung 22\" Gamer Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641204-MLA100016236545_122025-O.webp",
    affiliateUrl: "https://meli.la/2EyYGLm",
    newPrice: "157.139",
    oldPrice: "233.999",
    offPct: "32",
    postedAt: "2026-10-08T20:03:16-03:00",
  },
  {
    title: "Creatina Monohidratada Star Nutrition 300g Doypack",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_822619-MLA99367408620_112025-O.webp",
    affiliateUrl: "https://meli.la/2tGov2r",
    newPrice: "25.000",
    oldPrice: "25.000",
    offPct: "0",
    postedAt: "2026-10-09T10:20:19-03:00",
  },
  {
    title: "Smartphone Motorola Moto G06 128GB 4GB RAM Azul Marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "254.751",
    oldPrice: "399.999",
    offPct: "36",
    postedAt: "2026-10-09T10:46:55-03:00",
  },
  {
    title: "Xiaomi Redmi Note 15 Pro 8GB/256GB 4G",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_848773-MLA111914479146_062026-O.webp",
    affiliateUrl: "https://meli.la/1aA9zB9",
    newPrice: "554.453",
    oldPrice: "554.453",
    offPct: "0",
    postedAt: "2026-10-09T11:14:52-03:00",
  },
  {
    title: "Monitor Samsung 24\" Gamer S3 S30GD Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_918310-MLA99927876503_112025-O.webp",
    affiliateUrl: "https://meli.la/23zeYi7",
    newPrice: "169.645",
    oldPrice: "169.645",
    offPct: "0",
    postedAt: "2026-10-09T11:42:54-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "211.389",
    oldPrice: "279.194",
    offPct: "24",
    postedAt: "2026-10-09T18:57:51-03:00",
  },
  {
    title: "Monitor Noblex 27\" Full HD 100Hz 1ms NXSM2700",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728527-MLA99914838207_112025-O.webp",
    affiliateUrl: "https://meli.la/1Rc4gT2",
    newPrice: "185.999",
    oldPrice: "356.399",
    offPct: "47",
    postedAt: "2026-10-09T19:26:06-03:00",
  },
  {
    title: "Planchita de Pelo BaBylissPRO Nano Titanium 9559",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_857948-MLA99963813379_112025-O.webp",
    affiliateUrl: "https://meli.la/1MVKvBn",
    newPrice: "224.990",
    oldPrice: "308.788",
    offPct: "27",
    postedAt: "2026-10-09T19:54:13-03:00",
  },
  {
    title: "Amoladora Angular 115mm 820W Black+Decker G720",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_687450-MLA99371744100_112025-O.webp",
    affiliateUrl: "https://meli.la/2CTttGb",
    newPrice: "68.274",
    oldPrice: "82.300",
    offPct: "17",
    postedAt: "2026-10-09T20:22:29-03:00",
  },
  {
    title: "Motorola Moto G15 256GB 8GB RAM + Funda",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_879184-MLA90557082581_082025-O.webp",
    affiliateUrl: "https://meli.la/1fjpzYB",
    newPrice: "327.999",
    oldPrice: "399.999",
    offPct: "18",
    postedAt: "2026-10-09T20:58:46-03:00",
  },
  {
    title: "Smart TV Noblex 32\" HD Roku TV DB32X3010",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_948298-MLA112571889079_062026-O.webp",
    affiliateUrl: "https://meli.la/1vUatQt",
    newPrice: "264.999",
    oldPrice: "359.999",
    offPct: "26",
    postedAt: "2026-10-10T09:17:10-03:00",
  },
  {
    title: "Consola PlayStation 5 Slim Digital 1TB + Returnal y Ratchet",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_939311-MLA95740904228_102025-O.webp",
    affiliateUrl: "https://meli.la/1goVQeh",
    newPrice: "1.299.000",
    oldPrice: "1.299.000",
    offPct: "0",
    postedAt: "2026-10-10T09:48:15-03:00",
  },
  {
    title: "Notebook Lenovo IdeaPad Slim Core i3 N305 8GB 128GB 15.6\"",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_927566-MLA113529511351_062026-O.webp",
    affiliateUrl: "https://meli.la/2HduPTr",
    newPrice: "789.999",
    oldPrice: "1.410.748",
    offPct: "44",
    postedAt: "2026-10-10T10:19:28-03:00",
  },
  {
    title: "Auriculares Sony Bluetooth Inalámbricos WH-CH520 Azul",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840938-MLA99416676892_112025-O.webp",
    affiliateUrl: "https://meli.la/1Qz8poT",
    newPrice: "83.999",
    oldPrice: "103.999",
    offPct: "19",
    postedAt: "2026-10-10T10:52:29-03:00",
  },
  {
    title: "Cepillo Secador y Voluminizador Exxtra Tech DM2 con Iones",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_693429-MLA112745524611_062026-O.webp",
    affiliateUrl: "https://meli.la/31vJrH8",
    newPrice: "19.999",
    oldPrice: "24.999",
    offPct: "20",
    postedAt: "2026-10-10T11:23:25-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim 500GB Standard con DualShock 4 (CUH-2215A)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892617-MLA115781234667_082026-O.webp",
    affiliateUrl: "https://meli.la/1C8gaXq",
    newPrice: "566.519",
    oldPrice: "566.519",
    offPct: "0",
    postedAt: "2026-10-10T11:49:00-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Standard Color Neón",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661962-MLA99529485202_122025-O.webp",
    affiliateUrl: "https://meli.la/2m8nAtf",
    newPrice: "735.300",
    oldPrice: "735.300",
    offPct: "0",
    postedAt: "2026-10-10T16:42:47-03:00",
  },
  {
    title: "Monitor MSI Pro MP242L 23.8\" Full HD 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637316-MLA99984541487_112025-O.webp",
    affiliateUrl: "https://meli.la/2DBfRx1",
    newPrice: "179.999",
    oldPrice: "249.999",
    offPct: "28",
    postedAt: "2026-10-10T17:08:23-03:00",
  },
  {
    title: "Videojuego Super Mario Galaxy + Galaxy 2 para Nintendo Switch",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636639-MLA99542553282_122025-O.webp",
    affiliateUrl: "https://meli.la/1CvZ4ns",
    newPrice: "114.999",
    oldPrice: "114.999",
    offPct: "0",
    postedAt: "2026-10-10T17:35:22-03:00",
  },
  {
    title: "Microondas Digital Smartlife 23L con Grill",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_628245-MLA109090156076_042026-O.webp",
    affiliateUrl: "https://meli.la/22MzVYX",
    newPrice: "180.000",
    oldPrice: "180.000",
    offPct: "0",
    postedAt: "2026-10-10T18:02:44-03:00",
  },
  {
    title: "Heladera Smartlife No Frost Inverter 260L con Dispenser",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_938794-MLA99990284005_112025-O.webp",
    affiliateUrl: "https://meli.la/2FtbWR8",
    newPrice: "776.365",
    oldPrice: "776.365",
    offPct: "0",
    postedAt: "2026-10-10T18:30:15-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "206.399",
    oldPrice: "206.399",
    offPct: "0",
    postedAt: "2026-10-10T18:57:24-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "211.389",
    oldPrice: "279.194",
    offPct: "24",
    postedAt: "2026-10-10T19:25:16-03:00",
  },
  {
    title: "Notebook Lenovo IdeaPad Slim Core i3 N305 8GB 128GB 15.6\"",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_927566-MLA113529511351_062026-O.webp",
    affiliateUrl: "https://meli.la/2HduPTr",
    newPrice: "789.999",
    oldPrice: "1.410.748",
    offPct: "44",
    postedAt: "2026-10-11T08:54:15-03:00",
  },
  {
    title: "Videojuego Super Mario Galaxy + Galaxy 2 para Nintendo Switch",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636639-MLA99542553282_122025-O.webp",
    affiliateUrl: "https://meli.la/1CvZ4ns",
    newPrice: "114.999",
    oldPrice: "114.999",
    offPct: "0",
    postedAt: "2026-10-11T09:21:33-03:00",
  },
  {
    title: "Perfume Carolina Herrera La Bomba 80ml Edp Mujer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_605112-MLA92822618683_092025-O.webp",
    affiliateUrl: "https://meli.la/2rBB2EA",
    newPrice: "85.754",
    oldPrice: "85.754",
    offPct: "0",
    postedAt: "2026-10-11T09:48:53-03:00",
  },
  {
    title: "Sérum Láser Triple Acción L'Oréal Paris Revitalift Anti-Edad 30ml",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_602682-MLA93316343250_092025-O.webp",
    affiliateUrl: "https://meli.la/1cNSnk1",
    newPrice: "34.794",
    oldPrice: "57.990",
    offPct: "40",
    postedAt: "2026-10-11T09:48:53-03:00",
  },
  {
    title: "Cafetera Moulinex Dolce Gusto Piccolo XS Black",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987636-MLA99378032752_112025-O.webp",
    affiliateUrl: "https://meli.la/2CvQMKA",
    newPrice: "179.999",
    oldPrice: "179.999",
    offPct: "0",
    postedAt: "2026-10-11T09:48:53-03:00",
  },
  {
    title: "Masajeador Cervical Eléctrico Inalámbrico Femmto",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_965769-MLA110594813506_052026-O.webp",
    affiliateUrl: "https://meli.la/11F4Zws",
    newPrice: "40.739",
    oldPrice: "40.739",
    offPct: "0",
    postedAt: "2026-10-11T09:48:53-03:00",
  },
  {
    title: "Perfume Carolina Herrera La Bomba 80ml Edp Mujer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_605112-MLA92822618683_092025-O.webp",
    affiliateUrl: "https://meli.la/2rBB2EA",
    newPrice: "85.754",
    oldPrice: "85.754",
    offPct: "0",
    postedAt: "2026-10-11T10:15:24-03:00",
  },
  {
    title: "Cafetera Moulinex Dolce Gusto Piccolo XS Black",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_987636-MLA99378032752_112025-O.webp",
    affiliateUrl: "https://meli.la/2CvQMKA",
    newPrice: "179.999",
    oldPrice: "179.999",
    offPct: "0",
    postedAt: "2026-10-11T16:59:01-03:00",
  },
  {
    title: "Alhajero Joyero con Cajones Organizador Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_657072-MLA101186276510_122025-O.webp",
    affiliateUrl: "https://meli.la/2Q1bJJN",
    newPrice: "32.700",
    oldPrice: "32.700",
    offPct: "0",
    postedAt: "2026-10-11T17:27:11-03:00",
  },
  {
    title: "Juego de Sábanas Queen 600h Cotton Touch Beige 160x200",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_906566-MLA104311744172_012026-O.webp",
    affiliateUrl: "https://meli.la/1ZdRrpM",
    newPrice: "28.952",
    oldPrice: "32.900",
    offPct: "12",
    postedAt: "2026-10-11T17:55:11-03:00",
  },
  {
    title: "Set de Cubiertos Tramontina New Kolor 23199 Rojo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_792114-MLA99446768788_112025-O.webp",
    affiliateUrl: "https://meli.la/23qf7b7",
    newPrice: "29.159",
    oldPrice: "32.999",
    offPct: "11",
    postedAt: "2026-10-11T19:46:22-03:00",
  },
  {
    title: "Perfume Carolina Herrera La Bomba 80ml Edp Mujer",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_605112-MLA92822618683_092025-O.webp",
    affiliateUrl: "https://meli.la/2rBB2EA",
    newPrice: "80.545",
    oldPrice: "80.545",
    offPct: "0",
    postedAt: "2026-10-12T10:41:30-03:00",
  },
  {
    title: "Secador de Pelo Teknikpro Full Technology 5000 Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_973034-MLA110628062137_042026-O.webp",
    affiliateUrl: "https://meli.la/2jzvayx",
    newPrice: "69.990",
    oldPrice: "79.990",
    offPct: "12",
    postedAt: "2026-10-12T11:12:05-03:00",
  },
  {
    title: "Motorola Moto G06 128GB 4GB RAM Azul Marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "254.751",
    oldPrice: "399.999",
    offPct: "36",
    postedAt: "2026-10-12T11:40:14-03:00",
  },
  {
    title: "Smart TV Hisense 43\" Full HD 43A42K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_762716-MLA117092682051_092026-O.webp",
    affiliateUrl: "https://meli.la/32pRQSf",
    newPrice: "433.039",
    oldPrice: "550.999",
    offPct: "21",
    postedAt: "2026-10-12T12:08:44-03:00",
  },
  {
    title: "Planchita de Pelo Philips StraightCare Essential HP8401/40",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_719011-MLA74642491522_022024-O.webp",
    affiliateUrl: "https://meli.la/1xFgHvZ",
    newPrice: "25.730",
    oldPrice: "53.319",
    offPct: "51",
    postedAt: "2026-10-12T17:17:30-03:00",
  },
  {
    title: "Secador de Pelo Studio 9 Professional 2400W Iónico Plegable Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901629-MLA80777820709_112024-O.webp",
    affiliateUrl: "https://meli.la/211MTMP",
    newPrice: "41.994",
    oldPrice: "69.990",
    offPct: "40",
    postedAt: "2026-10-12T19:50:50-03:00",
  },
  {
    title: "Perfume Moschino Fresh Couture Pink EDT 100ml Mujeres Floral",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_817149-MLA96501645211_102025-O.webp",
    affiliateUrl: "https://meli.la/2gCXLVX",
    newPrice: "90.636",
    oldPrice: "90.636",
    offPct: "0",
    postedAt: "2026-10-12T20:18:47-03:00",
  },
  {
    title: "Kérastase K Set Première: Pre Shampoo Concentré 250ml + Shampoo 250ml",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_952486-MLA99885757177_112025-O.webp",
    affiliateUrl: "https://meli.la/2f8T62d",
    newPrice: "165.390",
    oldPrice: "194.576",
    offPct: "14",
    postedAt: "2026-10-12T20:46:10-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Standard Color Neón",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661962-MLA99529485202_122025-O.webp",
    affiliateUrl: "https://meli.la/2m8nAtf",
    newPrice: "735.300",
    oldPrice: "735.300",
    offPct: "0",
    postedAt: "2026-10-13T08:41:06-03:00",
  },
  {
    title: "Videojuego Super Mario Galaxy + Galaxy 2 para Nintendo Switch",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_636639-MLA99542553282_122025-O.webp",
    affiliateUrl: "https://meli.la/1CvZ4ns",
    newPrice: "105.599",
    oldPrice: "105.599",
    offPct: "0",
    postedAt: "2026-10-13T09:08:22-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Pokémon Legends Z-A Edition Color Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_734825-MLA97378328254_112025-O.webp",
    affiliateUrl: "https://meli.la/2rr26qy",
    newPrice: "1.290.099",
    oldPrice: "1.389.999",
    offPct: "7",
    postedAt: "2026-10-13T09:35:40-03:00",
  },
  {
    title: "Smart TV BGH 43\" Full HD Vidaa B4325FH5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_810619-MLA109768635799_032026-O.webp",
    affiliateUrl: "https://meli.la/1yE8rfZ",
    newPrice: "398.868",
    oldPrice: "398.868",
    offPct: "0",
    postedAt: "2026-10-13T19:00:47-03:00",
  },
  {
    title: "Monitor MSI Pro MP242L 23.8\" Full HD 100Hz 4ms",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637316-MLA99984541487_112025-O.webp",
    affiliateUrl: "https://meli.la/2DBfRx1",
    newPrice: "179.899",
    oldPrice: "249.999",
    offPct: "28",
    postedAt: "2026-10-13T19:28:40-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Slim Digital 825GB 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.354.829",
    oldPrice: "1.849.999",
    offPct: "26",
    postedAt: "2026-10-14T08:10:00-03:00",
  },
  {
    title: "Smart TV LG 43\" UHD 4K con AI ThinQ 43UA8050PSA",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "594.999",
    oldPrice: "999.999",
    offPct: "40",
    postedAt: "2026-10-14T08:37:04-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.239.990",
    oldPrice: "4.499.999",
    offPct: "28",
    postedAt: "2026-10-14T09:03:56-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB SSD 1TB GeForce RTX 5060",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663379-MLA99504065230_112025-O.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "1.882.264",
    oldPrice: "2.369.999",
    offPct: "20",
    postedAt: "2026-10-14T19:00:36-03:00",
  },
  {
    title: "Smart TV BGH 43\" Full HD Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_620453-MLA115299583159_072026-O.webp",
    affiliateUrl: "https://meli.la/19Smrtx",
    newPrice: "492.450",
    oldPrice: "802.123",
    offPct: "38",
    postedAt: "2026-10-14T19:28:18-03:00",
  },
  {
    title: "Paquete Nintendo Switch 2 + Mario Kart World 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.345.119",
    oldPrice: "1.345.119",
    offPct: "0",
    postedAt: "2026-10-15T08:06:57-03:00",
  },
  {
    title: "Notebook Gigabyte Aero X16 Ryzen AI 9 HX 370 RTX 5070 32GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_689640-MLA109813483025_032026-O.webp",
    affiliateUrl: "https://meli.la/1DauqHn",
    newPrice: "4.765.999",
    oldPrice: "7.665.480",
    offPct: "37",
    postedAt: "2026-10-15T08:34:04-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim 500GB con DualShock 4 (CUH-2215A)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892617-MLA115781234667_082026-O.webp",
    affiliateUrl: "https://meli.la/1C8gaXq",
    newPrice: "566.519",
    oldPrice: "960.000",
    offPct: "40",
    postedAt: "2026-10-15T09:00:56-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901655-MLA94134417812_102025-O.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "915.757",
    oldPrice: "1.289.799",
    offPct: "29",
    postedAt: "2026-10-15T19:00:46-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "205.999",
    oldPrice: "299.999",
    offPct: "31",
    postedAt: "2026-10-15T19:28:10-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Standard Color Neón",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661962-MLA99529485202_122025-O.webp",
    affiliateUrl: "https://meli.la/2m8nAtf",
    newPrice: "735.300",
    oldPrice: "735.300",
    offPct: "0",
    postedAt: "2026-10-16T08:03:40-03:00",
  },
  {
    title: "Smart TV Samsung 50\" UHD 4K 50U8000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813072-MLA115849865992_092026-O.webp",
    affiliateUrl: "https://meli.la/2qa9jL5",
    newPrice: "681.999",
    oldPrice: "917.999",
    offPct: "25",
    postedAt: "2026-10-16T08:31:09-03:00",
  },
  {
    title: "Monitor Gamer ASRock Challenger CL25FFA 24,5\" Full HD IPS 120Hz 1ms",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728524-MLA100464313074_122025-O.webp",
    affiliateUrl: "https://meli.la/1i4UDgo",
    newPrice: "178.216",
    oldPrice: "236.422",
    offPct: "24",
    postedAt: "2026-10-16T08:58:04-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K Q6F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "814.999",
    oldPrice: "1.049.999",
    offPct: "22",
    postedAt: "2026-10-17T08:34:56-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.175.999",
    oldPrice: "1.175.999",
    offPct: "0",
    postedAt: "2026-10-17T09:04:52-03:00",
  },
  {
    title: "Eau de Toilette Cacharel Amor Amor Mujer 100ml",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_670549-MLA110528476045_042026-O.webp",
    affiliateUrl: "https://meli.la/34jYZ47",
    newPrice: "84.750",
    oldPrice: "145.000",
    offPct: "41",
    postedAt: "2026-10-17T09:32:14-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.142.790",
    oldPrice: "4.499.999",
    offPct: "30",
    postedAt: "2026-10-19T09:30:48-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim 500GB con DualShock 4 (CUH-2215A)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892617-MLA115781234667_082026-O.webp",
    affiliateUrl: "https://meli.la/1C8gaXq",
    newPrice: "566.519",
    oldPrice: "760.000",
    offPct: "25",
    postedAt: "2026-10-19T09:58:03-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901655-MLA94134417812_102025-O.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "888.285",
    oldPrice: "1.289.799",
    offPct: "31",
    postedAt: "2026-10-19T19:00:29-03:00",
  },
  {
    title: "Smart TV LG 43\" UHD 4K con AI ThinQ 43UA8050PSA",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "601.257",
    oldPrice: "999.999",
    offPct: "39",
    postedAt: "2026-10-19T19:26:58-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB SSD 1TB GeForce RTX 5060",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663379-MLA99504065230_112025-O.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "1.900.099",
    oldPrice: "2.369.999",
    offPct: "19",
    postedAt: "2026-10-19T19:53:41-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Slim Digital 825GB 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.344.960",
    oldPrice: "1.344.960",
    offPct: "0",
    postedAt: "2026-10-20T07:15:52-03:00",
  },
  {
    title: "Monitor MSI Pro MP242L 24\" Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_637316-MLA99984541487_112025-O.webp",
    affiliateUrl: "https://meli.la/2DBfRx1",
    newPrice: "159.999",
    oldPrice: "249.999",
    offPct: "36",
    postedAt: "2026-10-20T08:03:42-03:00",
  },
  {
    title: "Smart TV Philips 43\" LED Full HD 43PFD6910/77",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_867025-MLA118393535447_092026-O.webp",
    affiliateUrl: "https://meli.la/1V7Ke9H",
    newPrice: "419.216",
    oldPrice: "560.299",
    offPct: "25",
    postedAt: "2026-10-20T08:31:01-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.169.999",
    oldPrice: "1.169.999",
    offPct: "0",
    postedAt: "2026-10-20T08:57:49-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180Hz Full HD (24GS60F-B)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "210.810",
    oldPrice: "210.810",
    offPct: "0",
    postedAt: "2026-10-20T09:25:06-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Standard Color Neón",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_661962-MLA99529485202_122025-O.webp",
    affiliateUrl: "https://meli.la/2m8nAtf",
    newPrice: "735.300",
    oldPrice: "735.300",
    offPct: "0",
    postedAt: "2026-10-20T19:00:32-03:00",
  },
  {
    title: "Smart TV TCL 55\" LED 4K UHD Google TV 55P635-F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919501-MLA95706693678_102025-O.webp",
    affiliateUrl: "https://meli.la/24ammfr",
    newPrice: "775.999",
    oldPrice: "775.999",
    offPct: "0",
    postedAt: "2026-10-20T19:26:59-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "199.940",
    oldPrice: "309.990",
    offPct: "35",
    postedAt: "2026-10-20T19:54:03-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Hyundai 3200W Wi-Fi HY11INV-3200FCW",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_712004-MLA113359456409_062026-O.webp",
    affiliateUrl: "https://meli.la/1bFz2V8",
    newPrice: "742.049",
    oldPrice: "742.049",
    offPct: "0",
    postedAt: "2026-10-21T11:15:49-03:00",
  },
  {
    title: "Cocina Escorial Candor S2 Blanca a Gas Natural",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_873732-MLA117020687241_092026-O.webp",
    affiliateUrl: "https://meli.la/22BFnVn",
    newPrice: "384.999",
    oldPrice: "535.200",
    offPct: "28",
    postedAt: "2026-10-21T11:41:49-03:00",
  },
  {
    title: "Lavarropas Philco 5kg Carga Superior Gris 700 RPM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_838014-MLA108088518600_032026-O.webp",
    affiliateUrl: "https://meli.la/1JdCCrM",
    newPrice: "444.708",
    oldPrice: "699.999",
    offPct: "36",
    postedAt: "2026-10-21T12:09:26-03:00",
  },
  {
    title: "Heladera Whirlpool No Frost 340 Lts (WRM40MB)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_917396-MLA111512367284_062026-O.webp",
    affiliateUrl: "https://meli.la/1JeQoCn",
    newPrice: "879.999",
    oldPrice: "1.049.999",
    offPct: "16",
    postedAt: "2026-10-21T13:42:15-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901655-MLA94134417812_102025-O.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "888.285",
    oldPrice: "1.289.799",
    offPct: "31",
    postedAt: "2026-10-21T19:00:34-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.142.790",
    oldPrice: "4.499.999",
    offPct: "30",
    postedAt: "2026-10-21T19:26:55-03:00",
  },
  {
    title: "Smart TV LG 43\" UHD 4K con AI ThinQ 43UA8050PSA",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "601.257",
    oldPrice: "999.999",
    offPct: "39",
    postedAt: "2026-10-21T19:53:29-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB SSD 1TB GeForce RTX 5060",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663379-MLA99504065230_112025-O.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "1.900.099",
    oldPrice: "2.369.999",
    offPct: "19",
    postedAt: "2026-10-21T20:20:37-03:00",
  },
  {
    title: "Smart TV BGH 43\" Full HD Vidaa B4325FH5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_810619-MLA109768635799_032026-O.webp",
    affiliateUrl: "https://meli.la/1yE8rfZ",
    newPrice: "398.970",
    oldPrice: "465.000",
    offPct: "14",
    postedAt: "2026-10-22T06:43:54-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.149.000",
    oldPrice: "1.149.000",
    offPct: "0",
    postedAt: "2026-10-22T07:32:16-03:00",
  },
  {
    title: "Aire Acondicionado Split Philco Inverter 3750W Frío/Calor A++ PHIN37HA2AN",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_836672-MLA107516172167_022026-O.webp",
    affiliateUrl: "https://meli.la/1UNDCK1",
    newPrice: "799.999",
    oldPrice: "799.999",
    offPct: "0",
    postedAt: "2026-10-22T08:04:10-03:00",
  },
  {
    title: "Monitor Gamer ASRock Challenger CL25FFA 24,5\" Full HD IPS 120Hz 1ms",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_728524-MLA100464313074_122025-O.webp",
    affiliateUrl: "https://meli.la/1i4UDgo",
    newPrice: "178.216",
    oldPrice: "236.422",
    offPct: "24",
    postedAt: "2026-10-22T08:31:01-03:00",
  },
  {
    title: "Lavarropas Philco 6 Kg Carga Frontal Inverter Blanco 1200 RPM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930684-MLA108811432239_032026-O.webp",
    affiliateUrl: "https://meli.la/1AEdRwG",
    newPrice: "569.000",
    oldPrice: "799.999",
    offPct: "28",
    postedAt: "2026-10-22T08:57:53-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Slim Digital 825GB 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.400.000",
    oldPrice: "1.400.000",
    offPct: "0",
    postedAt: "2026-10-22T19:00:35-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K Q6F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "879.999",
    oldPrice: "1.099.999",
    offPct: "20",
    postedAt: "2026-10-22T19:26:55-03:00",
  },
  {
    title: "Heladera con Freezer Cíclica Drean 215 L Inox RZD215PVARX0",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_731158-MLA106669410739_022026-O.webp",
    affiliateUrl: "https://meli.la/1jwp1UU",
    newPrice: "699.999",
    oldPrice: "699.999",
    offPct: "0",
    postedAt: "2026-10-22T19:53:27-03:00",
  },
  {
    title: "Smart TV Noblex 32\" HD Vidaa Dolby Digital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_679109-MLA100245563133_122025-O.webp",
    affiliateUrl: "https://meli.la/146z165",
    newPrice: "287.119",
    oldPrice: "389.399",
    offPct: "26",
    postedAt: "2026-10-23T08:04:43-03:00",
  },
  {
    title: "Monitor Gamer Samsung 22\" Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641204-MLA100016236545_122025-O.webp",
    affiliateUrl: "https://meli.la/2EyYGLm",
    newPrice: "150.410",
    oldPrice: "233.999",
    offPct: "35",
    postedAt: "2026-10-23T08:31:05-03:00",
  },
  {
    title: "Aire Acondicionado Split Frío/Calor Philco 2900F PHS32HA4CNE 3400W",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_960914-MLA107829968120_032026-O.webp",
    affiliateUrl: "https://meli.la/2ARhvUP",
    newPrice: "690.999",
    oldPrice: "974.999",
    offPct: "29",
    postedAt: "2026-10-23T08:58:03-03:00",
  },
  {
    title: "Monitor Gamer Samsung 24\" Full HD IPS 100Hz S30GD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_918310-MLA99927876503_112025-O.webp",
    affiliateUrl: "https://meli.la/23zeYi7",
    newPrice: "168.755",
    oldPrice: "168.755",
    offPct: "0",
    postedAt: "2026-10-23T09:24:55-03:00",
  },
  {
    title: "Smart TV Samsung 50\" UHD 4K 50U8000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_813072-MLA115849865992_092026-O.webp",
    affiliateUrl: "https://meli.la/2qa9jL5",
    newPrice: "728.999",
    oldPrice: "999.999",
    offPct: "27",
    postedAt: "2026-10-23T09:51:54-03:00",
  },
  {
    title: "Smartphone Motorola Moto G06 128GB 4GB RAM azul marino",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_999997-MLA93732490421_092025-O.webp",
    affiliateUrl: "https://meli.la/1XQ2eVP",
    newPrice: "239.999",
    oldPrice: "399.999",
    offPct: "40",
    postedAt: "2026-10-23T19:00:39-03:00",
  },
  {
    title: "Smart TV TCL 55\" LED 4K UHD Google TV 55P635-F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919501-MLA95706693678_102025-O.webp",
    affiliateUrl: "https://meli.la/24ammfr",
    newPrice: "780.000",
    oldPrice: "780.000",
    offPct: "0",
    postedAt: "2026-10-23T19:27:10-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180Hz Full HD (24GS60F-B)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-O.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "210.810",
    oldPrice: "210.810",
    offPct: "0",
    postedAt: "2026-10-23T19:53:50-03:00",
  },
  {
    title: "Smart TV Philips 43\" LED Full HD 43PFD6910/77",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_867025-MLA118393535447_092026-O.webp",
    affiliateUrl: "https://meli.la/1V7Ke9H",
    newPrice: "424.415",
    oldPrice: "424.415",
    offPct: "0",
    postedAt: "2026-10-24T08:07:14-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_901655-MLA94134417812_102025-O.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "888.285",
    oldPrice: "1.289.799",
    offPct: "31",
    postedAt: "2026-10-24T08:35:44-03:00",
  },
  {
    title: "Lavarropas Philco 5kg Carga Superior Gris 700 RPM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_838014-MLA108088518600_032026-O.webp",
    affiliateUrl: "https://meli.la/1JdCCrM",
    newPrice: "444.708",
    oldPrice: "699.999",
    offPct: "36",
    postedAt: "2026-10-24T09:01:22-03:00",
  },
  {
    title: "Smart TV LG 43\" UHD 4K con AI ThinQ 43UA8050PSA",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "601.257",
    oldPrice: "999.999",
    offPct: "39",
    postedAt: "2026-10-24T09:27:01-03:00",
  },
  {
    title: "Heladera Whirlpool No Frost 340 Lts (WRM40MB)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_917396-MLA111512367284_062026-O.webp",
    affiliateUrl: "https://meli.la/1JeQoCn",
    newPrice: "879.999",
    oldPrice: "1.049.999",
    offPct: "16",
    postedAt: "2026-10-24T09:53:44-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.199.990",
    oldPrice: "4.499.999",
    offPct: "28",
    postedAt: "2026-10-26T09:28:42-03:00",
  },
  {
    title: "Sony PlayStation 4 Slim 500GB con DualShock 4 (CUH-2215A)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892617-MLA115781234667_082026-O.webp",
    affiliateUrl: "https://meli.la/1C8gaXq",
    newPrice: "559.550",
    oldPrice: "559.550",
    offPct: "0",
    postedAt: "2026-10-26T09:56:12-03:00",
  },
  {
    title: "Monitor Gamer MSI MAG 255F 25\" 240Hz Full HD 0.5ms",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_642566-MLA112371737276_062026-O.webp",
    affiliateUrl: "https://meli.la/2uNvai8",
    newPrice: "239.863",
    oldPrice: "274.999",
    offPct: "12",
    postedAt: "2026-10-26T10:23:12-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_935475-MLA85089057919_052025-O.webp",
    affiliateUrl: "https://meli.la/2rJFZck",
    newPrice: "1.180.000",
    oldPrice: "1.180.000",
    offPct: "0",
    postedAt: "2026-10-26T19:00:40-03:00",
  },
  {
    title: "Smart TV LG 43\" UHD 4K AI ThinQ (43UA8050PSA)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_953036-MLA110596173662_052026-O.webp",
    affiliateUrl: "https://meli.la/1iH3eVh",
    newPrice: "601.257",
    oldPrice: "999.999",
    offPct: "39",
    postedAt: "2026-10-26T19:27:48-03:00",
  },
  {
    title: "Consola PlayStation 5 Slim Digital 825GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.453.000",
    oldPrice: "1.453.000",
    offPct: "0",
    postedAt: "2026-10-27T11:42:22-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K Q6F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "879.999",
    oldPrice: "1.099.999",
    offPct: "20",
    postedAt: "2026-10-27T12:08:59-03:00",
  },
  {
    title: "Monitor Gamer ASRock 27\" Curvo 280Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_784317-MLA115398141657_072026-O.webp",
    affiliateUrl: "https://meli.la/2yCTy1r",
    newPrice: "358.979",
    oldPrice: "388.079",
    offPct: "7",
    postedAt: "2026-10-27T12:34:52-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K Q6F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "879.999",
    oldPrice: "1.099.999",
    offPct: "20",
    postedAt: "2026-10-27T18:47:43-03:00",
  },
  {
    title: "Smart TV TCL 55\" 55P635-F LED 4K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_919501-MLA95706693678_102025-O.webp",
    affiliateUrl: "https://meli.la/24ammfr",
    newPrice: "775.999",
    oldPrice: "775.999",
    offPct: "0",
    postedAt: "2026-10-27T18:47:43-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Pro 2TB Digital CFI-7020",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_892350-MLA99979858751_112025-O.webp",
    affiliateUrl: "https://meli.la/2Sm9w1m",
    newPrice: "2.472.586",
    oldPrice: "2.472.586",
    offPct: "0",
    postedAt: "2026-10-28T19:41:54-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "202.420",
    oldPrice: "202.420",
    offPct: "0",
    postedAt: "2026-10-28T20:08:57-03:00",
  },
  {
    title: "Monitor Gamer ASUS TUF Gaming VG34VQL3A 34\" WQHD Curvo 180Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_682053-MLA96076033449_102025-O.webp",
    affiliateUrl: "https://meli.la/1K8xPpe",
    newPrice: "911.799",
    oldPrice: "1.019.999",
    offPct: "10",
    postedAt: "2026-10-29T11:18:59-03:00",
  },
  {
    title: "Smart TV Philips 43\" Full HD 43PFD6910/77",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_867025-MLA118393535447_092026-O.webp",
    affiliateUrl: "https://meli.la/1V7Ke9H",
    newPrice: "442.868",
    oldPrice: "462.699",
    offPct: "4",
    postedAt: "2026-10-29T11:45:54-03:00",
  },
  {
    title: "Apple iPhone 18 Pro Max 256 GB (preventa)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_784536-MLA116011154830_092026-O.webp",
    affiliateUrl: "https://meli.la/25rGnrK",
    newPrice: "3.999.999",
    oldPrice: "3.999.999",
    offPct: "0",
    postedAt: "2026-10-29T16:48:54-03:00",
  },
  {
    title: "Apple iPhone 18 Pro 256 GB (preventa)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_784536-MLA116011154830_092026-O.webp",
    affiliateUrl: "https://meli.la/1b6kWgt",
    newPrice: "3.799.999",
    oldPrice: "3.799.999",
    offPct: "0",
    postedAt: "2026-10-29T16:49:00-03:00",
  },
  {
    title: "Monitor Gamer Valkyrie VH2410V2 24\" 200Hz IPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641240-MLA99974331101_112025-O.webp",
    affiliateUrl: "https://meli.la/1wdd7tH",
    newPrice: "223.999",
    oldPrice: "319.999",
    offPct: "30",
    postedAt: "2026-10-30T16:35:14-03:00",
  },
  {
    title: "Auriculares Gamer Inalámbricos Redragon Zeus Pro H510-PRO",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_930330-MLA84300927016_052025-O.webp",
    affiliateUrl: "https://meli.la/2NEJM1u",
    newPrice: "117.511",
    oldPrice: "150.000",
    offPct: "21",
    postedAt: "2026-10-30T17:02:28-03:00",
  },
  {
    title: "Monitor Gamer Valkyrie VH2410V2 24\" 200Hz IPS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_641240-MLA99974331101_112025-O.webp",
    affiliateUrl: "https://meli.la/1wdd7tH",
    newPrice: "223.999",
    oldPrice: "319.999",
    offPct: "30",
    postedAt: "2026-10-30T18:21:30-03:00",
  },
  {
    title: "Monitor Gamer 27\" Samsung Full HD IPS 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-O.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "210.166",
    oldPrice: "293.695",
    offPct: "28",
    postedAt: "2026-10-30T18:21:30-03:00",
  },
  {
    title: "Smart TV TCL 55\" 55C6K Mini LED QLED 4K 144Hz Game Master",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_826843-MLA115291503609_072026-O.webp",
    affiliateUrl: "https://meli.la/1NUgnvd",
    newPrice: "1.252.000",
    oldPrice: "1.252.000",
    offPct: "0",
    postedAt: "2026-10-31T19:31:49-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB SSD 1TB GeForce RTX 5060",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_663379-MLA99504065230_112025-O.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "1.901.088",
    oldPrice: "1.901.088",
    offPct: "0",
    postedAt: "2026-10-31T19:58:32-03:00",
  },
  {
    title: "Consola Sony PlayStation 5 Slim Digital 825GB Blanca",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_600358-MLA99951902509_112025-O.webp",
    affiliateUrl: "https://meli.la/2eZWGvi",
    newPrice: "1.370.000",
    oldPrice: "1.370.000",
    offPct: "0",
    postedAt: "2026-11-01T12:31:29-03:00",
  },
  {
    title: "Notebook Gamer MSI Cyborg 15 Core Ultra 7 RTX 5070 16GB 1TB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_748480-MLA98409502572_112025-O.webp",
    affiliateUrl: "https://meli.la/32EUAe2",
    newPrice: "3.167.999",
    oldPrice: "3.399.999",
    offPct: "6",
    postedAt: "2026-11-01T13:48:06-03:00",
  },
  {
    title: "Paquete Nintendo Switch 2 + Mario Kart World 256GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_702013-MLA99442057204_112025-O.webp",
    affiliateUrl: "https://meli.la/2811cfs",
    newPrice: "1.344.999",
    oldPrice: "1.344.999",
    offPct: "0",
    postedAt: "2026-11-01T15:18:52-03:00",
  },
  {
    title: "Smart TV Samsung 75\" 4K Crystal UHD 75U8000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_875494-MLA99029638996_112025-O.webp",
    affiliateUrl: "https://meli.la/2svJMyS",
    newPrice: "1.892.999",
    oldPrice: "1.892.999",
    offPct: "0",
    postedAt: "2026-11-01T15:45:59-03:00",
  },
  {
    title: "Sony PlayStation DualSense Joystick Inalámbrico Negro PS5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_759059-MLA99508283678_112025-O.webp",
    affiliateUrl: "https://meli.la/2eXut3S",
    newPrice: "149.899",
    oldPrice: "149.899",
    offPct: "0",
    postedAt: "2026-11-01T16:33:04-03:00",
  },
  {
    title: "Nintendo Switch OLED 64GB Neón + Super Mario Bros. Wonder",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_670243-MLA99993162789_112025-F.webp",
    affiliateUrl: "https://meli.la/1yoa1Y7",
    newPrice: "625.099",
    oldPrice: "625.099",
    offPct: "0",
    postedAt: "2026-11-02T08:38:16-03:00",
  },
  {
    title: "Nintendo Switch 2 + EA SPORTS FC 27",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_891780-MLA118776556471_102026-F.webp",
    affiliateUrl: "https://meli.la/2Y6a6mK",
    newPrice: "1.472.499",
    oldPrice: "1.779.999",
    offPct: "17",
    postedAt: "2026-11-02T09:31:05-03:00",
  },
  {
    title: "Volante Logitech G29 con Pedalera PS5 PS4 PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_789821-MLA99726889699_112025-F.webp",
    affiliateUrl: "https://meli.la/1a2ntCN",
    newPrice: "502.599",
    oldPrice: "502.599",
    offPct: "0",
    postedAt: "2026-11-02T09:58:07-03:00",
  },
  {
    title: "Auriculares Logitech Astro A50 Gen 5 con Base",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_706136-MLA99542649562_122025-F.webp",
    affiliateUrl: "https://meli.la/2kWuVZz",
    newPrice: "740.200",
    oldPrice: "740.200",
    offPct: "0",
    postedAt: "2026-11-02T10:25:50-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED Q6F 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_840312-MLA108249322714_032026-F.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "819.999",
    oldPrice: "819.999",
    offPct: "0",
    postedAt: "2026-11-02T10:51:31-03:00",
  },
  {
    title: "Smart TV TCL 55\" QLED 4K 55T6C Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_641225-MLA83385122312_042025-F.webp",
    affiliateUrl: "https://meli.la/2A3J6nT",
    newPrice: "729.999",
    oldPrice: "729.999",
    offPct: "0",
    postedAt: "2026-11-02T11:40:58-03:00",
  },
  {
    title: "Monitor Xiaomi A27Qi 27\" 2K QHD 120Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_867676-MLA111041191241_042026-F.webp",
    affiliateUrl: "https://meli.la/1uJ1iiz",
    newPrice: "299.999",
    oldPrice: "299.999",
    offPct: "0",
    postedAt: "2026-11-02T12:08:56-03:00",
  },
  {
    title: "Monitor Gamer MSI MAG 255F 25\" 240Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_642566-MLA112371737276_062026-F.webp",
    affiliateUrl: "https://meli.la/2uNvai8",
    newPrice: "231.805",
    oldPrice: "231.805",
    offPct: "0",
    postedAt: "2026-11-02T12:35:56-03:00",
  },
  {
    title: "Auriculares Razer BlackShark V2 HyperSpeed Wireless",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_956653-MLA108928504404_032026-F.webp",
    affiliateUrl: "https://meli.la/33J2n3x",
    newPrice: "285.999",
    oldPrice: "285.999",
    offPct: "0",
    postedAt: "2026-11-02T13:04:02-03:00",
  },
  {
    title: "Notebook Acer Aspire Go 15 Ryzen 7 16GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_876025-MLA111198115363_052026-F.webp",
    affiliateUrl: "https://meli.la/1LvTEMc",
    newPrice: "1290599",
    oldPrice: "1290599",
    offPct: "0",
    postedAt: "2026-11-02T16:01:03-03:00",
  },
  {
    title: "Monitor MSI Pro MP242 23.8\" FHD 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_637316-MLA99984541487_112025-F.webp",
    affiliateUrl: "https://meli.la/2CpJCCk",
    newPrice: "169999",
    oldPrice: "169999",
    offPct: "0",
    postedAt: "2026-11-03T10:38:04-03:00",
  },
  {
    title: "Aspiradora Robot Gadnic Láser LDS con trapeado",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_724942-MLA106375069086_022026-F.webp",
    affiliateUrl: "https://meli.la/2ch8hdt",
    newPrice: "276399",
    oldPrice: "276399",
    offPct: "0",
    postedAt: "2026-11-03T11:06:27-03:00",
  },
  {
    title: "Deshumidificador Portátil Gadnic 6 L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_637845-MLA109034776689_032026-F.webp",
    affiliateUrl: "https://meli.la/2aV4aZz",
    newPrice: "288749",
    oldPrice: "288749",
    offPct: "0",
    postedAt: "2026-11-03T11:35:43-03:00",
  },
  {
    title: "Notebook ASUS Vivobook 14 Core 3 8GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_977481-MLA119477327355_102026-F.webp",
    affiliateUrl: "https://meli.la/1PXdKbH",
    newPrice: "939999",
    oldPrice: "939999",
    offPct: "0",
    postedAt: "2026-11-03T12:07:50-03:00",
  },
  {
    title: "Smart TV Noblex DL65X9500 65\" QLED 4K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_781060-MLA119343339303_102026-F.webp",
    affiliateUrl: "https://meli.la/1ybSpTR",
    newPrice: "1143999",
    oldPrice: "1143999",
    offPct: "0",
    postedAt: "2026-11-03T16:39:31-03:00",
  },
  {
    title: "Apple iPad 11 Wi-Fi 128 GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_736872-MLA96642290566_112025-F.webp",
    affiliateUrl: "https://meli.la/1ios3xB",
    newPrice: "1249999",
    oldPrice: "1249999",
    offPct: "0",
    postedAt: "2026-11-03T17:05:44-03:00",
  },
  {
    title: "Samsung Galaxy A37 5G 256 GB 8 GB RAM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_957703-MLA111073380432_052026-F.webp",
    affiliateUrl: "https://meli.la/1SFF7Fx",
    newPrice: "859999",
    oldPrice: "859999",
    offPct: "0",
    postedAt: "2026-11-03T18:06:32-03:00",
  },
  {
    title: "Apple iPhone 15 128 GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_784557-MLA95493924244_102025-F.webp",
    affiliateUrl: "https://meli.la/31Qz7JT",
    newPrice: "1529999",
    oldPrice: "1529999",
    offPct: "0",
    postedAt: "2026-11-03T18:32:58-03:00",
  },
  {
    title: "Motorola Edge 70 Fusion 5G",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_775922-MLA111036681324_052026-F.webp",
    affiliateUrl: "https://meli.la/2BLkZZe",
    newPrice: "799999",
    oldPrice: "799999",
    offPct: "0",
    postedAt: "2026-11-03T18:58:50-03:00",
  },
  {
    title: "Motorola Razr 70 Plegable 5G 256 GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_617314-MLA110156462842_042026-F.webp",
    affiliateUrl: "https://meli.la/12vBwoU",
    newPrice: "1299999",
    oldPrice: "1299999",
    offPct: "0",
    postedAt: "2026-11-03T19:25:01-03:00",
  },
  {
    title: "Heladera No Frost Philco Inverter 244 L",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_769145-MLA115950132716_092026-F.webp",
    affiliateUrl: "https://meli.la/1MmAbbW",
    newPrice: "679999",
    oldPrice: "679999",
    offPct: "0",
    postedAt: "2026-11-04T10:19:48-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Sansei 4730 Fg Frío/Calor",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_825337-MLA118354442118_102026-F.webp",
    affiliateUrl: "https://meli.la/17ogAsj",
    newPrice: "999999",
    oldPrice: "999999",
    offPct: "0",
    postedAt: "2026-11-04T10:46:28-03:00",
  },
  {
    title: "Smart TV TCL 55\" 4K 55V6C-F Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_900058-MLA108865608835_032026-F.webp",
    affiliateUrl: "https://meli.la/33tSwiC",
    newPrice: "679999",
    oldPrice: "679999",
    offPct: "0",
    postedAt: "2026-11-04T12:06:38-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED Q6F 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_840312-MLA108249322714_032026-F.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "776899",
    oldPrice: "776899",
    offPct: "0",
    postedAt: "2026-11-04T13:30:49-03:00",
  },
  {
    title: "Monitor MSI Pro MP242 23.8\" FHD 100Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_637316-MLA99984541487_112025-F.webp",
    affiliateUrl: "https://meli.la/2CpJCCk",
    newPrice: "169999",
    oldPrice: "169999",
    offPct: "0",
    postedAt: "2026-11-04T14:39:18-03:00",
  },
  {
    title: "Notebook HP 15-fd0267la Core i5 8GB/512GB Táctil con mochila y mouse",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_638456-MLA108805561183_032026-F.webp",
    affiliateUrl: "https://meli.la/2QVLF63",
    newPrice: "1149999",
    oldPrice: "1149999",
    offPct: "0",
    postedAt: "2026-11-06T10:35:23-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED Q6F 4K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_840312-MLA108249322714_032026-F.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "811999",
    oldPrice: "1099999",
    offPct: "26",
    postedAt: "2026-11-10T19:16:49-03:00",
  },
  {
    title: "Meta Quest 3s 128GB Realidad Mixta",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_901655-MLA94134417812_102025-F.webp",
    affiliateUrl: "https://meli.la/1cTtpdH",
    newPrice: "888284",
    oldPrice: "1327002",
    offPct: "33",
    postedAt: "2026-11-10T19:43:20-03:00",
  },
  {
    title: "Smart TV Samsung 50\" UHD 4K 50U8000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_813072-MLA115849865992_092026-F.webp",
    affiliateUrl: "https://meli.la/2qa9jL5",
    newPrice: "719999",
    oldPrice: "917999",
    offPct: "21",
    postedAt: "2026-11-10T20:09:46-03:00",
  },
  {
    title: "Smart TV TCL 55\" 55C6K Mini LED QLED 4K 144Hz Game Master",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_826843-MLA115291503609_072026-F.webp",
    affiliateUrl: "https://meli.la/1NUgnvd",
    newPrice: "1299999",
    oldPrice: "1299999",
    offPct: "0",
    postedAt: "2026-11-11T07:35:40-03:00",
  },
  {
    title: "PC Gamer AMD Ryzen 7 5700 32GB SSD 1TB RTX 5060",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_663379-MLA99504065230_112025-F.webp",
    affiliateUrl: "https://meli.la/2B9VmzP",
    newPrice: "1901088",
    oldPrice: "2189399",
    offPct: "13",
    postedAt: "2026-11-11T08:05:32-03:00",
  },
  {
    title: "Volante Logitech G29 con Pedalera PS5 PS4 PC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_789821-MLA99726889699_112025-F.webp",
    affiliateUrl: "https://meli.la/1a2ntCN",
    newPrice: "502298",
    oldPrice: "502298",
    offPct: "0",
    postedAt: "2026-11-11T08:35:29-03:00",
  },
  {
    title: "Monitor Xiaomi A27Qi 27\" 2K 120Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_867676-MLA111041191241_042026-F.webp",
    affiliateUrl: "https://meli.la/1uJ1iiz",
    newPrice: "299999",
    oldPrice: "412999",
    offPct: "27",
    postedAt: "2026-11-11T09:01:14-03:00",
  },
  {
    title: "Monitor Gamer Asus TUF Gaming VG34VQL3A 34\" 2K UWQHD Curvo 180Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_682053-MLA96076033449_102025-F.webp",
    affiliateUrl: "https://meli.la/1K8xPpe",
    newPrice: "983040",
    oldPrice: "1799999",
    offPct: "45",
    postedAt: "2026-11-11T09:35:35-03:00",
  },
  {
    title: "Notebook Acer Aspire Go 15 Ryzen 7 7730U 16GB/512GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_876025-MLA111198115363_052026-F.webp",
    affiliateUrl: "https://meli.la/1LvTEMc",
    newPrice: "1279999",
    oldPrice: "2102097",
    offPct: "39",
    postedAt: "2026-11-11T10:05:40-03:00",
  },
  {
    title: "Cafetera Espresso Gadnic 20 bar panel tactil",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_713672-MLA120067515955_102026-F.webp",
    affiliateUrl: "https://meli.la/2t5xGLd",
    newPrice: "129649",
    oldPrice: "129649",
    offPct: "0",
    postedAt: "2026-11-11T15:35:41-03:00",
  },
  {
    title: "Aire Acondicionado Split BGH Inverter Frio/Calor 3000F",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_809747-MLA120735211877_112026-F.webp",
    affiliateUrl: "https://meli.la/1FyXJuh",
    newPrice: "809999",
    oldPrice: "809999",
    offPct: "0",
    postedAt: "2026-11-11T18:05:40-03:00",
  },
  {
    title: "Smart TV Samsung 43\" FHD 43F6000",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_781807-MLA95283852822_102025-F.webp",
    affiliateUrl: "https://meli.la/2PgFpcG",
    newPrice: "489999",
    oldPrice: "489999",
    offPct: "0",
    postedAt: "2026-11-11T18:35:30-03:00",
  },
  {
    title: "Deshumidificador Gadnic 12 L por dia",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_921242-MLA106539050018_022026-F.webp",
    affiliateUrl: "https://meli.la/2PRdJQQ",
    newPrice: "386299",
    oldPrice: "386299",
    offPct: "0",
    postedAt: "2026-11-11T19:05:38-03:00",
  },
  {
    title: "Nintendo Switch 2 + Mario Kart World",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_702013-MLA99442057204_112025-F.webp",
    affiliateUrl: "https://meli.la/29WUKaF",
    newPrice: "1395054",
    oldPrice: "1395054",
    offPct: "0",
    postedAt: "2026-11-12T20:54:20-03:00",
  },
  {
    title: "MSI GeForce RTX 5060 8GB Gaming OC",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_839183-MLA93704386442_102025-F.webp",
    affiliateUrl: "https://meli.la/1EMqvDp",
    newPrice: "1099999",
    oldPrice: "1099999",
    offPct: "0",
    postedAt: "2026-11-12T21:19:55-03:00",
  },
  {
    title: "Smart TV Samsung 65\" QLED 4K QN65Q6FAAGCZB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_986582-MLA113362216941_062026-F.webp",
    affiliateUrl: "https://meli.la/2sq4PA4",
    newPrice: "1298999",
    oldPrice: "1298999",
    offPct: "0",
    postedAt: "2026-11-13T14:39:35-03:00",
  },
  {
    title: "Kit Starlink Estándar V4 Internet Satelital",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_976904-MLA96137902943_102025-F.webp",
    affiliateUrl: "https://meli.la/1zzE1Ja",
    newPrice: "399999",
    oldPrice: "399999",
    offPct: "0",
    postedAt: "2026-11-13T15:12:06-03:00",
  },
  {
    title: "Smart TV Philips 50\" 4K Titan OS",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_912188-MLA116833018632_092026-F.webp",
    affiliateUrl: "https://meli.la/1PtNNSn",
    newPrice: "674999",
    oldPrice: "674999",
    offPct: "0",
    postedAt: "2026-11-13T16:37:45-03:00",
  },
  {
    title: "Monitor Gamer Samsung Odyssey G5 27\" QHD 165Hz Curvo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_801812-MLA99982334521_112025-F.webp",
    affiliateUrl: "https://meli.la/1AKBHiw",
    newPrice: "589999",
    oldPrice: "729999",
    offPct: "19",
    postedAt: "2026-11-13T19:21:47-03:00",
  },
  {
    title: "Consola PS5 Digital + Astro Bot + Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_762299-MLA96673496657_102025-F.webp",
    affiliateUrl: "https://meli.la/2uDAPvb",
    newPrice: "1599999",
    oldPrice: "1599999",
    offPct: "0",
    postedAt: "2026-11-13T19:48:16-03:00",
  },
  {
    title: "Notebook Lenovo LOQ Ryzen 7 RTX 4050 16GB 512GB 15.6\"",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_850177-MLA117082512279_092026-F.webp",
    affiliateUrl: "https://meli.la/2o7WvqV",
    newPrice: "2543454",
    oldPrice: "2543454",
    offPct: "0",
    postedAt: "2026-11-13T20:13:59-03:00",
  },
  {
    title: "Consola PS5 Pro 2TB Digital CFI-7020",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_892350-MLA99979858751_112025-F.webp",
    affiliateUrl: "https://meli.la/2Sm9w1m",
    newPrice: "2599999",
    oldPrice: "3058899",
    offPct: "15",
    postedAt: "2026-11-14T11:04:28-03:00",
  },
  {
    title: "Nintendo Switch 2 + Mario Kart World Bundle",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_860675-MLA118776527077_102026-F.webp",
    affiliateUrl: "https://meli.la/1Gpd9Rf",
    newPrice: "1789999",
    oldPrice: "1789999",
    offPct: "0",
    postedAt: "2026-11-14T11:30:30-03:00",
  },
  {
    title: "Apple iPhone 17 256 GB Lavanda",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_951124-MLA92147446613_092025-F.webp",
    affiliateUrl: "https://meli.la/1WVVC7v",
    newPrice: "2559999",
    oldPrice: "2799999",
    offPct: "8",
    postedAt: "2026-11-16T11:00:38-03:00",
  },
  {
    title: "Nintendo Switch OLED Edicion Splatoon 3 Amarillo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_824926-MLA99492776220_112025-F.webp",
    affiliateUrl: "https://meli.la/2kejoVd",
    newPrice: "999999",
    oldPrice: "999999",
    offPct: "0",
    postedAt: "2026-11-16T11:26:09-03:00",
  },
  {
    title: "JBL Charge 6 Parlante Bluetooth Portatil",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_973327-MLA99424547378_112025-F.webp",
    affiliateUrl: "https://meli.la/1mRjLs2",
    newPrice: "339999",
    oldPrice: "339999",
    offPct: "0",
    postedAt: "2026-11-16T13:34:42-03:00",
  },
  {
    title: "PlayStation 5 Slim 1 TB con lectora + Astro Bot y Gran Turismo 7",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_736294-MLA101162877425_122025-F.webp",
    affiliateUrl: "https://meli.la/1NBouny",
    newPrice: "1799999",
    oldPrice: "1799999",
    offPct: "0",
    postedAt: "2026-11-17T10:15:34-03:00",
  },
  {
    title: "Cafetera Philips Series 1200 súper automática con molinillo",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_887302-MLA111500495975_052026-F.webp",
    affiliateUrl: "https://meli.la/2jGNpJg",
    newPrice: "698834",
    oldPrice: "698834",
    offPct: "0",
    postedAt: "2026-11-17T10:45:32-03:00",
  },
  {
    title: "Samsung Galaxy S25 Ultra 256 GB 12 GB RAM Titanio Negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_856101-MLA106843601508_022026-F.webp",
    affiliateUrl: "https://meli.la/2QKbGbW",
    newPrice: "1848999",
    oldPrice: "2419999",
    offPct: "23",
    postedAt: "2026-11-17T11:15:33-03:00",
  },
  {
    title: "Smart TV LG OLED evo C5 55 pulgadas 4K (2025)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_985455-MLA92900419244_092025-F.webp",
    affiliateUrl: "https://meli.la/1r9akTV",
    newPrice: "2494257",
    oldPrice: "3599999",
    offPct: "30",
    postedAt: "2026-11-17T11:45:47-03:00",
  },
  {
    title: "Sony WH-1000XM6 auriculares Bluetooth inalámbricos negro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_796937-MLA95636516020_102025-F.webp",
    affiliateUrl: "https://meli.la/1tCYWqS",
    newPrice: "799999",
    oldPrice: "940999",
    offPct: "14",
    postedAt: "2026-11-18T09:45:18-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180 Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_721575-MLA99938046415_112025-F.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "208722",
    oldPrice: "208722",
    offPct: "0",
    postedAt: "2026-11-18T10:15:34-03:00",
  },
  {
    title: "Hidrolavadora eléctrica Trent HLT203 110 bar con accesorios",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_870020-MLA110125632865_042026-F.webp",
    affiliateUrl: "https://meli.la/1Y5ivW5",
    newPrice: "134999",
    oldPrice: "150000",
    offPct: "10",
    postedAt: "2026-11-18T10:45:44-03:00",
  },
  {
    title: "Cámara de acción GoPro HERO13 Black 5.3K",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_864219-MLA98419902588_112025-F.webp",
    affiliateUrl: "https://meli.la/2L42Dcn",
    newPrice: "880614",
    oldPrice: "880614",
    offPct: "0",
    postedAt: "2026-11-18T11:15:22-03:00",
  },
  {
    title: "Monitor Samsung 27\" Full HD IPS 100 Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_685774-MLA99523893106_122025-F.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "203991",
    oldPrice: "203991",
    offPct: "0",
    postedAt: "2026-11-18T11:45:44-03:00",
  },
  {
    title: "Grand Theft Auto VI PS5 (caja con código de descarga)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_842232-MLA121830003203_112026-O.webp",
    affiliateUrl: "https://meli.la/2CX1Yxv",
    newPrice: "188000",
    oldPrice: "188000",
    offPct: "0",
    postedAt: "2026-11-20T09:55:23-03:00",
  },
  {
    title: "Samsung Galaxy A57 5G 256 GB / 8 GB RAM",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_903196-MLA111298938664_052026-O.webp",
    affiliateUrl: "https://meli.la/2H2fxbo",
    newPrice: "920011",
    oldPrice: "920011",
    offPct: "0",
    postedAt: "2026-11-20T10:25:39-03:00",
  },
  {
    title: "Monitor Gamer Samsung Odyssey CRG5 24\" curvo 144 Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_648738-MLA99593277644_122025-O.webp",
    affiliateUrl: "https://meli.la/1ZbhP3Z",
    newPrice: "370929",
    oldPrice: "431963",
    offPct: "14",
    postedAt: "2026-11-20T10:55:31-03:00",
  },
  {
    title: "Mouse Logitech PRO X Superlight 2 inalámbrico blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_742556-MLA99590549150_122025-O.webp",
    affiliateUrl: "https://meli.la/2jtrWKh",
    newPrice: "249999",
    oldPrice: "249999",
    offPct: "0",
    postedAt: "2026-11-20T11:25:30-03:00",
  },
  {
    title: "Smart TV Noblex 50\" 4K Google TV",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_863179-MLA110194542346_052026-O.webp",
    affiliateUrl: "https://meli.la/2GTtgFh",
    newPrice: "643499",
    oldPrice: "766583",
    offPct: "16",
    postedAt: "2026-11-20T11:55:26-03:00",
  },
  {
    title: "Samsung Galaxy Buds3 Pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_652688-MLA96099645533_102025-O.webp",
    affiliateUrl: "https://meli.la/1yLBjSp",
    newPrice: "346299",
    oldPrice: "346299",
    offPct: "0",
    postedAt: "2026-11-20T12:27:59-03:00",
  },
  {
    title: "Aspiradora robot Roborock Q7 L5 con trapeador",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_791889-MLA99507901502_112025-O.webp",
    affiliateUrl: "https://meli.la/2mDT6ky",
    newPrice: "672516",
    oldPrice: "672516",
    offPct: "0",
    postedAt: "2026-11-20T17:24:47-03:00",
  },
  {
    title: "Control DualSense Edge PS5 blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_915932-MLA99925683685_112025-O.webp",
    affiliateUrl: "https://meli.la/14QRUZN",
    newPrice: "449999",
    oldPrice: "449999",
    offPct: "0",
    postedAt: "2026-11-20T17:50:25-03:00",
  },
  {
    title: "Monitor Gamer Gigabyte GS34WQCA 34\" curvo WQHD 120 Hz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_625589-MLA93278737843_092025-O.webp",
    affiliateUrl: "https://meli.la/24Q1XcV",
    newPrice: "761449",
    oldPrice: "761449",
    offPct: "0",
    postedAt: "2026-11-20T18:20:42-03:00",
  },
  {
    title: "Teclado Gamer Razer Huntsman Mini 60% RGB inglés US",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_647438-MLA99503310144_112025-O.webp",
    affiliateUrl: "https://meli.la/2fRESbA",
    newPrice: "210599",
    oldPrice: "259999",
    offPct: "19",
    postedAt: "2026-11-20T18:50:33-03:00",
  },
  {
    title: "Colchón y Sommier Simmons Hotel Bilt Queen 200x160",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_823447-MLA96137100121_102025-O.webp",
    affiliateUrl: "https://meli.la/1jX77Q3",
    newPrice: "906292",
    oldPrice: "906292",
    offPct: "0",
    postedAt: "2026-11-21T16:40:31-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K con Tizen (Q6F)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_840312-MLA108249322714_032026-O.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "900499",
    oldPrice: "900499",
    offPct: "0",
    postedAt: "2026-11-21T17:06:59-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K con Tizen (Q6F)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_840312-MLA108249322714_032026-F.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "899999",
    oldPrice: "899999",
    offPct: "0",
    postedAt: "2026-12-01T10:33:00-03:00",
  },
  {
    title: "Colchón y Sommier Simmons Hotel Bilt Queen 200x160",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_823447-MLA96137100121_102025-F.webp",
    affiliateUrl: "https://meli.la/1jX77Q3",
    newPrice: "835339",
    oldPrice: "835339",
    offPct: "0",
    postedAt: "2026-12-01T10:33:00-03:00",
  },
  {
    title: "Samsung Galaxy S26 FE 256 GB",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_672530-MLA117486618951_092026-F.webp",
    affiliateUrl: "https://meli.la/2YU2PPW",
    newPrice: "1599999",
    oldPrice: "1599999",
    offPct: "0",
    postedAt: "2026-12-01T10:33:00-03:00",
  },
  {
    title: "Cinta caminadora Enerfit T2000A",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_983497-MLA111514968464_062026-F.webp",
    affiliateUrl: "https://meli.la/1fJhE1T",
    newPrice: "389999",
    oldPrice: "389999",
    offPct: "0",
    postedAt: "2026-12-01T11:01:00-03:00",
  },
  {
    title: "Monitor Noblex 27\" Full HD 100 Hz NXSM2700",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_728527-MLA99914838207_112025-F.webp",
    affiliateUrl: "https://meli.la/1Rc4gT2",
    newPrice: "329419",
    oldPrice: "329419",
    offPct: "0",
    postedAt: "2026-12-01T11:01:00-03:00",
  },
  {
    title: "Parlante JBL Charge 5",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_886635-MLA100077802831_122025-F.webp",
    affiliateUrl: "https://meli.la/2wzqeGq",
    newPrice: "343169",
    oldPrice: "343169",
    offPct: "0",
    postedAt: "2026-12-01T11:01:00-03:00",
  },
  {
    title: "Smart TV Samsung 55\" QLED 4K con Tizen (Q6F)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_840312-MLA108249322714_032026-F.webp",
    affiliateUrl: "https://meli.la/2GdMxYx",
    newPrice: "899999",
    oldPrice: "899999",
    offPct: "0",
    postedAt: "2026-12-02T09:57:00-03:00",
  },
  {
    title: "Caminadora Walking Pad G-Fitness 1 HP",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_662396-MLA110340638128_052026-F.webp",
    affiliateUrl: "https://meli.la/1fSJLy8",
    newPrice: "359998",
    oldPrice: "359998",
    offPct: "0",
    postedAt: "2026-12-02T09:57:00-03:00",
  },
  {
    title: "Auriculares Sennheiser HD 280 Pro",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_725683-MLA99456727358_112025-F.webp",
    affiliateUrl: "https://meli.la/2wcZ8Ya",
    newPrice: "286229",
    oldPrice: "286229",
    offPct: "0",
    postedAt: "2026-12-02T09:57:00-03:00",
  },
  {
    title: "Monitor Gamer LG UltraGear 24\" 180 Hz Full HD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_721575-MLA99938046415_112025-F.webp",
    affiliateUrl: "https://meli.la/1kdUXCc",
    newPrice: "217499",
    oldPrice: "217499",
    offPct: "0",
    postedAt: "2026-12-02T10:25:00-03:00",
  },
  {
    title: "Monitor Gamer Samsung 27\" IPS 100 Hz LS27D300GALX",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_685774-MLA99523893106_122025-F.webp",
    affiliateUrl: "https://meli.la/2AZ85ZP",
    newPrice: "208070",
    oldPrice: "208070",
    offPct: "0",
    postedAt: "2026-12-02T10:25:00-03:00",
  },
  {
    title: "Teclado Gamer Razer Huntsman Mini 60% Purple ingles",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_913054-MLA99590084480_122025-F.webp",
    affiliateUrl: "https://meli.la/2EqdLku",
    newPrice: "155720",
    oldPrice: "155720",
    offPct: "0",
    postedAt: "2026-12-02T10:25:00-03:00",
  },
  {
    title: "Notebook HP OmniBook 3 AI 14 táctil Core 5 8GB 512GB SSD",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_861372-MLA120193627567_102026-F.webp",
    affiliateUrl: "https://meli.la/2bkfiC8",
    newPrice: "2427075",
    oldPrice: "3069999",
    offPct: "20",
    postedAt: "2026-12-03T11:51:00-03:00",
  },
  {
    title: "Consola Nintendo Switch OLED + Super Mario Bros. Wonder",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_813812-MLA118587329809_102026-F.webp",
    affiliateUrl: "https://meli.la/27Ky4i7",
    newPrice: "775753",
    oldPrice: "775753",
    offPct: "0",
    postedAt: "2026-12-03T19:55:00-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Mario Kart World + 3 meses de Online",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_860675-MLA118776527077_102026-F.webp",
    affiliateUrl: "https://meli.la/1Gpd9Rf",
    newPrice: "1599999",
    oldPrice: "1599999",
    offPct: "0",
    postedAt: "2026-12-03T20:22:00-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + EA Sports FC 27 (juego descargable)",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_891780-MLA118776556471_102026-F.webp",
    affiliateUrl: "https://meli.la/2Y6a6mK",
    newPrice: "1599999",
    oldPrice: "1599999",
    offPct: "0",
    postedAt: "2026-12-03T20:22:00-03:00",
  },
  {
    title: "Consola Nintendo Switch 2 + Nintendo Switch Sports Resort + 3 meses de Online",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_870257-MLA118460300957_092026-F.webp",
    affiliateUrl: "https://meli.la/2kRwyXF",
    newPrice: "1599999",
    oldPrice: "1599999",
    offPct: "0",
    postedAt: "2026-12-03T20:22:00-03:00",
  },
  {
    title: "Aire Acondicionado Split Inverter Sansei Frio Calor 3225 Frigorias",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_786406-MLA114186789596_082026-F.webp",
    affiliateUrl: "https://meli.la/1rL8p2M",
    newPrice: "729999",
    oldPrice: "1138999",
    offPct: "35",
    postedAt: "2026-12-04T09:08:00-03:00",
  },
  {
    title: "Lavarropas Automatico Gafa Digifit Blanco 6.5kg",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_797115-MLA121833144795_112026-F.webp",
    affiliateUrl: "https://meli.la/1QEGBnJ",
    newPrice: "498999",
    oldPrice: "665443",
    offPct: "25",
    postedAt: "2026-12-04T09:34:00-03:00",
  },
  {
    title: "Joystick Sony DualSense Edge PS5 Blanco",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_915932-MLA99925683685_112025-F.webp",
    affiliateUrl: "https://meli.la/14QRUZN",
    newPrice: "409999",
    oldPrice: "616999",
    offPct: "33",
    postedAt: "2026-12-04T18:50:00-03:00",
  },
  {
    title: "Smart TV Noblex 75 pulgadas 4K Google TV DV75X8580",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_829456-MLA99524474450_122025-F.webp",
    affiliateUrl: "https://meli.la/2H6Yy1Y",
    newPrice: "1319999",
    oldPrice: "2112999",
    offPct: "37",
    postedAt: "2026-12-04T19:16:00-03:00",
  },
  {
    title: "Tablet Lenovo Idea Tab 11 pulgadas 8GB 256GB 5G con teclado y lapiz",
    imageUrl:
      "https://http2.mlstatic.com/D_NQ_NP_2X_679112-MLA110163642592_042026-F.webp",
    affiliateUrl: "https://meli.la/2cLi4f9",
    newPrice: "799999",
    oldPrice: "1799999",
    offPct: "55",
    postedAt: "2026-12-04T19:45:00-03:00",
  },
];

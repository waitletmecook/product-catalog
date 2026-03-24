import { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 1,
    name: "Игровая мышь Logitech G Pro X",
    price: 12990,
    originalPrice: 15990,
    description: "Беспроводная игровая мышь с сенсором HERO 25K, вес 63 грамма",
    image: "https://avatars.mds.yandex.net/get-mpic/5238263/2a0000019371eb8cb3eb4c1f95430ce3491b/orig",
    category: "Периферия",
    rating: 4.8,
    inStock: true,
    discount: 19
  },
  {
    id: 2,
    name: "Механическая клавиатура Keychron K2",
    price: 8990,
    description: "Беспроводная механическая клавиатура с подсветкой, 84 клавиши",
    image: "https://avatars.mds.yandex.net/get-goods_pic/10523952/hat21ef3e8254076212e4cb81d2523bf923/orig",
    category: "Периферия",
    rating: 4.7,
    inStock: true,
    isNew: true
  },
  {
    id: 3,
    name: "Монитор Samsung Odyssey G7",
    price: 45990,
    originalPrice: 54990,
    description: "27-дюймовый QHD монитор, 240 Гц, 1 мс, изогнутый экран",
    image: "https://c.dns-shop.ru/thumb/st1/fit/0/0/0d1d2bca3a14bf25d6a07cbffd8a9dbb/46a120a8f9e4456093e42609c4ced6739e57ab51818d4967773d415b5944b635.png.webp",
    category: "Мониторы",
    rating: 4.9,
    inStock: true,
    discount: 16
  },
  {
    id: 4,
    name: "Наушники Sony WH-1000XM5",
    price: 29990,
    description: "Беспроводные наушники с шумоподавлением, 30 часов работы",
    image: "https://avatars.mds.yandex.net/get-mpic/4561793/2a00000193302e74cab0c77b0b5b8e89647e/optimize",
    category: "Аудио",
    rating: 4.9,
    inStock: true,
    isNew: true
  },
  {
    id: 5,
    name: "Видеокарта NVIDIA RTX 4070",
    price: 65990,
    originalPrice: 72990,
    description: "12 ГБ GDDR6X, поддержка трассировки лучей, DLSS 3",
    image: "https://cdn.xcomweb.ru/upload/pictures/690/n3dc6w1m7p86qkp3gmf85ye01vufxjgh/94+WWRrNTbUwL_600",
    category: "Комплектующие",
    rating: 4.8,
    inStock: false,
    discount: 10
  },
  {
    id: 6,
    name: "Процессор AMD Ryzen 7 7800X3D",
    price: 38990,
    description: "8 ядер, 16 потоков, до 5.0 ГГц, AM5",
    image: "https://30.img.avito.st/image/1/1.rxydc7a4A_Wr2sHwzwXnAdjSAfMj0oH969cB9y3aC_8r.D1MzUQ-RP9kCGnkkF4BmlZ943tIYZBSPJz3in36XpxM?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
    category: "Комплектующие",
    rating: 4.9,
    inStock: true,
    isNew: true
  },
  {
    id: 7,
    name: "SSD Samsung 980 Pro 1TB",
    price: 8990,
    originalPrice: 11990,
    description: "NVMe PCIe 4.0, скорость чтения до 7000 МБ/с",
    image: "https://avatars.mds.yandex.net/get-mpic/3732535/img_id8137292204181256474.jpeg/optimize",
    category: "Хранение",
    rating: 4.8,
    inStock: true,
    discount: 25
  },
  {
    id: 8,
    name: "Корпус NZXT H5 Flow",
    price: 7990,
    description: "Mid-Tower, отличная вентиляция, стеклянная панель",
    image: "https://i.ebayimg.com/images/g/5xMAAeSwauBpe3nd/s-l1600.jpg",
    category: "Комплектующие",
    rating: 4.6,
    inStock: true
  },
  {
    id: 9,
    name: "Блок питания Corsair RM850x",
    price: 12990,
    description: "850W, 80+ Gold, полностью модульный",
    image: "https://avatars.mds.yandex.net/get-mpic/17394233/2a00000198be7b7330379e9b9fcb34761ed9/optimize",
    category: "Комплектующие",
    rating: 4.7,
    inStock: true
  },
  {
    id: 10,
    name: "Веб-камера Logitech StreamCam",
    price: 11990,
    originalPrice: 14990,
    description: "1080p 60fps, USB-C, автоматическая фокусировка",
    image: "https://avatars.mds.yandex.net/get-mpic/7150287/2a000001920ef31de27030f641b4268a9fa3/optimize",
    category: "Периферия",
    rating: 4.5,
    inStock: true,
    discount: 20
  },
  {
    id: 11,
    name: "Микрофон HyperX QuadCast S",
    price: 9990,
    description: "RGB подсветка, антивибрационная подвеска, 4 режима",
    image: "https://yandex-images.clstorage.net/vt4Tz7284/02eb9dv7/PP2jzALiXuQFIwMRu1mWF4uVP7N01T-3nXCEpXYU8oKVYeARAaGRBlD0kqyyq4mxYv0mqWz9SuPFFX8ckUBrL1gpl5mTY8vw8GJTZb89I9KKlOrTlRXvlepiduYRFnHxQ8Oj8AGFhANEVXYI1FyIkDS5gs7Z6f80pwCvqBOAyzvuPJP6htRv1GeCsZL6z1aHmzDuwZV03PVLY_X3oIWiEwMQkBMhteagJzH2CiW87TFVCBNd6brP1GYy3bnjMEgoHKzDipT0vVX0kIJzCQ33taiz7yHVVRy1iSIHhxCFI4HjU0GBMPc3wacwBaumrWyCNpkBX2nqr0RVoB_rw3IaCqz9s9lUpa7UdeMDMstdJaWqM66RBnW9J0jglnbAxrKhw3ODc7EX1oOGoVa45y-9sTWJIC8reD7kR6D-OkGAWNic7YCr1zfs1QXiU1OaDDR1-BK_c0b1_4eZ0TaHkCZj4NAR4cPDV-dClrDkOgT8PYHnuTNuynsOVZWSnDtQMAlKjT_hWuREztQ1QUFTGP-ENNqDfnAGJa6XGMB2d7KVo9ECIHAzwAZkw-eRZ7vljB5zlRgznkjKP6bVs51p0QN5ym-eQFnlVT43VrMAkfksVKZq4z1jxwctZylQxebSNdIRgCIQcoIU9RJWcNYaFi5_0vVrYp_Kqs7W5aAs68LCSypNbMFZdscMRjXTAABYntXl6TFOcRYmDuQrYiS2A6TAYaMzkoEjROchR-AEWOVP7tI3e6G86uv9NTcSn6uzcgp6b6zwSNcUvMYmsCOAOv3mBmryr0JU9VymKXKXVACGQXFh0LEC48Qk0dSBdhgErT-T52iy3ol4_kZkoO-rwEE7-C_sYotkJg43BmARw4g91USoA59QJCTtJynSNbVDlYIS8DODwBPU5NGE0Be7p__NAwSLQt47u38n1FE92HNh-8sO_sPZ55e-NhQDwbJK7CdXu8LuEYQFzKUqg0WUoMQxg",
    category: "Аудио",
    rating: 4.7,
    inStock: true,
    isNew: true
  },
  {
    id: 12,
    name: "Игровое кресло Secretlab Titan Evo",
    price: 45990,
    description: "Эргономичное кресло, регулировки во всех направлениях",
    image: "https://avatars.mds.yandex.net/get-mpic/4080439/img_id5915104271994003630.jpeg/optimize",
    category: "Аксессуары",
    rating: 4.8,
    inStock: true
  },
  {
    id: 13,
    name: "Коврик для мыши SteelSeries QcK",
    price: 2490,
    description: "Большой коврик, размер 900x300мм, прошитые края",
    image: "https://main-cdn.sbermegamarket.ru/big2/hlr-system/-18/974/286/973/201/117/600023414235b1.jpg",
    category: "Аксессуары",
    rating: 4.5,
    inStock: true
  },
  {
    id: 14,
    name: "Звуковая карта Creative Sound Blaster",
    price: 5990,
    description: "USB, 7.1 каналов, поддержка высокого разрешения",
    image: "https://cdn.xcomweb.ru/upload/main_picture/3d7/yjrfd8uoy1fbbdnheqdoug1u27lk29l9/5c+i36hVXaBCl_600",
    category: "Аудио",
    rating: 4.4,
    inStock: false
  },
  {
    id: 15,
    name: "Сетевая карта TP-Link 2.5GbE",
    price: 3490,
    description: "PCIe, 2.5 Гбит/с, поддержка Wake-on-LAN",
    image: "https://cdn.xcomweb.ru/upload/main_picture/6d8/t93v19p2eqpiv8d1k4z6r4xp6mbtjakt/09+YE7AJnJBsl_600",
    category: "Комплектующие",
    rating: 4.6,
    inStock: true
  }
];
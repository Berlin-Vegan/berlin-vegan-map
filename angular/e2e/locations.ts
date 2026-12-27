// Made-up places in the format of the data backend.

const place = {
    street: "Teststraße 1",
    cityCode: "10115",
    city: "Berlin",
    latCoord: 52.52,
    longCoord: 13.4,
    created: "2020-01-01",
    pictures: [],
};

const gastro = { ...place, district: "Mitte" };

export const gastroLocations = [
    {
        ...gastro, id: "cafe", name: "Café Linse", tags: ["Cafe"], vegan: 5,
        telephone: "030 1234567", comment: "Kuchen und Torten",
    },
    { ...gastro, id: "pizzeria", name: "Pizzeria Rucola", tags: ["Restaurant"], vegan: 4, delivery: 1, comment: "Pizza" },
    { ...gastro, id: "imbiss", name: "Imbiss Kichererbse", tags: ["Imbiss"], vegan: 2, comment: "Falafel" },
];

export const shoppingLocations = [
    { ...place, id: "shop", name: "Laden Hafer", tags: ["foods"], vegan: 5, comment: "Lebensmittel" },
];



export interface Article {
    title: string,
    image: string,
    isSelected?: boolean | undefined,

}

export const sampleArticles = [
    {
        title: "Beach",
        image: "https://images.pexels.com/photos/30363406/pexels-photo-30363406.jpeg",
    },
    {
        title: "Hiking",
        image: "https://images.pexels.com/photos/3669288/pexels-photo-3669288.jpeg",
    },
    {
        title: "Lake",
        image: "https://images.pexels.com/photos/3226071/pexels-photo-3226071.jpeg",
    },
    {
        title: "Forest",
        image: "https://images.pexels.com/photos/158251/forest-the-sun-morning-tucholskie-158251.jpeg"
    },
    {
        title: "Waterfall",
        image: "https://images.pexels.com/photos/29897218/pexels-photo-29897218.jpeg"
    },
    {
        title: "Winter",
        image: "https://images.pexels.com/photos/6617798/pexels-photo-6617798.jpeg"
    }
]
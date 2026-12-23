export const EVENTS_DATA = [
    {
        image: "assets/event_pics/welcomingw3b.jpg",
        link: "https://www.instagram.com/p/CnbBzgkNpg8/",
        name: "Welcoming W3B",
        tags: [1],
        date: new Date('January 23, 2023'),
    },
    {
        image: 'assets/event_pics/davinci_comp2023.jpg', 
        /* 
        type: path to file, smth like: "assets/event_pics/eventpic.jpg"
        SIZE of file MUST be 1080x1080!! i dont want to deal with the sizes on the frontend lol
        (Actual jpg files, pls gather a few options including the picture in the instagram page so we can choose one. 
        this is not as important as it is dependent on what the marketing will give us, so if u can’t find any just do the ig pic for now)
        */
        link: "https://davincicompetition.ca/",
        /* 
        type: string
        (Link to instagram or another page)
        */
        name: "Davinci Competition 2023",
        /* 
        type: string
        (Name of event)
        */
        tags: [99, 1, 4],
        /* 
        type: int[], 3 tags max
        (List of tags by their ID [see task 2], just choose what tag u think matches)
        */
        date: new Date('October 28, 2023'),
        /* 
        type: date object
        (Date of event, can be estimate if cannot be found, used for sorting purposes)
        */
    },
    {
        image: "assets/event_pics/workingoutw3b1.jpg",
        link: "https://www.instagram.com/p/C8h-v1Jva9h/",
        name: "W3B's Badminton Tournament 2024",
        tags: [3, 4],
        date: new Date('June 28, 2024'),
    },
    { 
        image: "assets/event_pics/davinci_comp2024.jpg", 
        link: "https://www.davincicompetition.ca/", 
        name: "Davinci Competition 2024", 
        tags: [99, 1,4], 
        date: new Date('October 24, 2024'),
    },
    {
        image: "assets/event_pics/nft_pictionary.png",
        link: "https://www.instagram.com/p/DGvc7nqRpLF/?img_index=1",
        name: "NFT Pictionary",
        tags: [2, 6],
        date: new Date('March 10, 2025'),
    },
    {
        image: "assets/event_pics/Badminton1.png", 
        link: "https://www.instagram.com/p/DNzWrDxWGGa/?img_index=1", 
        name: "W3B's Badminton Tournament 2025",
        tags: [3, 4], 
        date: new Date('September 6, 2025'), 
    },
    {
        image: "assets/event_pics/davinci_comp2024.jpg", 
        link: "https://www.davincicompetition.ca/", 
        name: "Davinci Competition 2026",
        tags: [99, 1, 4], 
        date: new Date('January 25, 2026'),
    },
    {
        image: "assets/event_pics/Badminton2.jpg", 
        link: "https://www.instagram.com/reel/Dd4GNKoMPVM/?mdxt=MXkwZ2Nwdjg3eGM0bQ==", 
        name: "W3B's Badminton Tournament 2026",
        tags: [3, 4], 
        date: new Date('October 9, 2026'), 
    },
    {
        image: "assets/event_pics/ai_governance.png", 
        link: "https://me-l.co/k0a5hdit", 
        name: "AI Governance: W3B Cafe Chat",
        tags: [1, 2, 5], 
        date: new Date('November 12, 2026'),
    }, 
    {
        image: "assets/event_pics/davinci_comp2027.png", 
        link: "https://www.davincicompetition.ca/",
        name: "Davinci Competition 2027",
        tags: [99, 1, 4],
        date: new Date('February 10, 2027'),
    },
]
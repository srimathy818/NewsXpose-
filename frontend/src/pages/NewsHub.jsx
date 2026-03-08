import { useState } from "react";
import { FaGlobe, FaBuilding, FaSearch } from "react-icons/fa";

export default function NewsHub() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const newsChannels = [
        {
            id: 1,
            name: "BBC News",
            category: "Global",
            description: "World-class news and analysis from the most trusted global broadcaster.",
            url: "https://www.bbc.com/news",
            domain: "bbc.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/BBC_News_2022.svg/320px-BBC_News_2022.svg.png"
        },
        {
            id: 2,
            name: "Reuters",
            category: "Business",
            description: "Leading the global news effort with objective and breaking financial reporting.",
            url: "https://www.reuters.com",
            domain: "reuters.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Reuters_logo.svg/320px-Reuters_logo.svg.png"
        },
        {
            id: 3,
            name: "The Guardian",
            category: "Global",
            description: "Independent journalism and fearless world-wide investigative reporting.",
            url: "https://www.theguardian.com",
            domain: "theguardian.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/The_Guardian_2018.svg/320px-The_Guardian_2018.svg.png"
        },
        {
            id: 4,
            name: "Al Jazeera",
            category: "Global",
            description: "A leading voice in global journalism, offering deep-dive reporting on world events.",
            url: "https://www.aljazeera.com",
            domain: "aljazeera.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Al_Jazeera_logo.svg/320px-Al_Jazeera_logo.svg.png"
        },
        {
            id: 5,
            name: "CNN",
            category: "Global",
            description: "Go there for the latest breaking news and information on the top stories of the day.",
            url: "https://edition.cnn.com",
            domain: "cnn.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/320px-CNN.svg.png"
        },
        {
            id: 6,
            name: "Bloomberg",
            category: "Business",
            description: "Connecting decision makers to a dynamic network of data, people and ideas.",
            url: "https://www.bloomberg.com",
            domain: "bloomberg.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Bloomberg_Logo.svg/320px-Bloomberg_Logo.svg.png"
        },
        {
            id: 7,
            name: "Sun News",
            category: "Regional",
            description: "Tamil Nadu's premier 24-hour news network providing the latest regional updates.",
            url: "https://www.sunnews.in",
            domain: "sunnews.in",
            logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Sun_News_logo.svg/320px-Sun_News_logo.svg.png"
        },
        {
            id: 8,
            name: "Thanthi TV",
            category: "Regional",
            description: "A fast-growing Tamil news channel providing extensive state-wide coverage.",
            url: "https://www.thanthitv.com",
            domain: "thanthitv.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/THANTHI_TV_LOGO.png/320px-THANTHI_TV_LOGO.png"
        },
        {
            id: 9,
            name: "Puthiya Thalaimurai",
            category: "Regional",
            description: "Modern Tamil news channel focusing on political and social empowerment.",
            url: "http://www.puthiyathalaimurai.com",
            domain: "puthiyathalaimurai.com",
            logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/07/Puthiya_Thalaimurai_logo.svg/320px-Puthiya_Thalaimurai_logo.svg.png"
        },
        {
            id: 10,
            name: "Polimer News",
            category: "Regional",
            description: "Real-time news reporting and analysis for the Tamil-speaking world.",
            url: "https://www.polimernews.com",
            domain: "polimernews.com",
            logo: "https://www.polimernews.com/assets/images/logo.png"
        },
        {
            id: 11,
            name: "News7 Tamil",
            category: "Regional",
            description: "A vibrant news ecosystem catering to global Tamil audiences.",
            url: "https://ns7.tv",
            domain: "ns7.tv",
            logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/87/News7_Logo.png/320px-News7_Logo.png"
        },
        {
            id: 12,
            name: "News18 Tamil Nadu",
            category: "Regional",
            description: "Comprehensive news coverage from the leading news network in Tamil Nadu.",
            url: "https://tamil.news18.com",
            domain: "tamil.news18.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/News18_Tamil_Nadu_logo.png/320px-News18_Tamil_Nadu_logo.png"
        },
        {
            id: 13,
            name: "Jaya Plus",
            category: "Regional",
            description: "Leading Tamil news channel part of the Jaya TV network.",
            url: "https://jayanewslive.com",
            domain: "jayanewslive.com",
            logo: "https://yt3.googleusercontent.com/ytc/AIdro_md5eXpG8lXv_n-Y8z9j-F5u4mXkG6zY-S9A=s176-c-k-c0x00ffffff-no-rj"
        },
        {
            id: 14,
            name: "Sathiyam TV",
            category: "Regional",
            description: "Ethical news reporting and independent analysis in Tamil.",
            url: "https://sathiyam.tv",
            domain: "sathiyam.tv",
            logo: "https://yt3.googleusercontent.com/ytc/AIdro_md5eXpG8lXv_n-Y8z9j-F5u4mXkG6zY-S9A=s176-c-k-c0x00ffffff-no-rj"
        },
        {
            id: 15,
            name: "Wired",
            category: "Technology",
            description: "In-depth reporting on technology, innovation, and its global impact.",
            url: "https://www.wired.com",
            domain: "wired.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Wired_logo.svg/320px-Wired_logo.svg.png"
        },
        {
            id: 16,
            name: "TechCrunch",
            category: "Technology",
            description: "The latest news in the startup world and technical innovation.",
            url: "https://techcrunch.com",
            domain: "techcrunch.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/TechCrunch_logo.svg/320px-TechCrunch_logo.svg.png"
        },
        {
            id: 17,
            name: "Forbes",
            category: "Business",
            description: "Global media company, focusing on business, investing, technology, and leadership.",
            url: "https://www.forbes.com",
            domain: "forbes.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Forbes_logo.svg/320px-Forbes_logo.svg.png"
        },
        {
            id: 18,
            name: "The New York Times",
            category: "Global",
            description: "Live news, investigations, opinion, photos and video from more than 150 countries.",
            url: "https://www.nytimes.com",
            domain: "nytimes.com",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/New_York_Times_logo_variation.svg/320px-New_York_Times_logo_variation.svg.png"
        }
    ];

    const categories = ["All", "Global", "Regional", "Business", "Technology"];

    const filteredChannels = newsChannels.filter(channel => {
        const matchesSearch = channel.name.toLowerCase().includes(search.toLowerCase()) ||
            channel.description.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === "All" || channel.category === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="container-custom spacing-section animate-fade-in">
            {/* Header Section */}
            <div className="mb-16 text-left border-b border-primary-100 pb-12 animate-slide-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-6 animate-scale-in">
                    <FaGlobe className="text-primary-600 w-4 h-4" />
                    <span className="text-sm font-semibold text-primary-700">Reliable Sources</span>
                </div>
                <h1 className="hero-title mb-6">
                    News <span className="text-gradient">Hub</span>
                </h1>
                <p className="hero-subtitle mb-10 max-w-2xl text-[#475569]">
                    Access verified global and regional reporting networks. Our directory of primary sources and investigative channels.
                </p>

                <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
                    <div className="w-full max-w-sm">
                        <label className="text-sm font-semibold text-[#475569] mb-2 block">Search Sources</label>
                        <div className="relative">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#475569]/50" />
                            <input
                                type="text"
                                placeholder="Search by name or category..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-11 py-3 rounded-xl border-2 border-[#E8CFC0] bg-[#FFF3E8] text-[#5A3426] placeholder-[#475569]/60 input-premium outline-none"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {categories.map((cat, idx) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2 rounded-full font-semibold text-sm transition-all pill-filter animate-scale-in ${filter === cat ? 'bg-gradient-to-r from-[#8B4513] to-[#E07A3F] text-white shadow-md border-transparent active' : 'bg-[#FFF3E8] text-[#8B4513] border-[#E8CFC0] hover:bg-[#FFE4D6]'}`}
                                style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Channels Grid */}
            {filteredChannels.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {filteredChannels.map((channel, i) => (
                        <div
                            key={channel.id}
                            className="group h-full flex flex-col bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover animate-fade-in"
                            style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-16 h-16 bg-[#FFF9F5] rounded-2xl flex items-center justify-center p-2 shadow-soft border border-[#E8CFC0] group-hover:scale-110 transition-transform duration-300">
                                    <img
                                        src={channel.logo}
                                        alt={channel.name}
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = `https://www.google.com/s2/favicons?domain=${channel.domain}&sz=128`;
                                        }}
                                    />
                                </div>
                                <span className="badge bg-[#FFE4D6] text-primary-800 border border-[#E8CFC0]">
                                    {channel.category}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                                {channel.name}
                            </h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-8 flex-grow">
                                {channel.description}
                            </p>

                            <a
                                href={channel.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary w-full text-sm py-3 transition-transform duration-300 transform group-hover:translate-y-1 btn-premium"
                            >
                                Visit Source
                            </a>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state bg-[#FFF3E8] rounded-2xl border-2 border-dashed border-[#E8CFC0]">
                    <div className="empty-state-icon">🔍</div>
                    <h2 className="empty-state-title">No Sources Found</h2>
                    <p className="empty-state-text text-[#475569]">Try adjusting your search criteria or category filter.</p>
                </div>
            )}
        </div>
    );
}

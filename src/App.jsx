import { useState } from "react";

const flowers = [
  {
    name: "Lotus", key: "lotus",
    desc: "The lotus symbolizes purity and enlightenment, rising immaculate from muddy waters to bloom in radiant beauty.",
    emoji: "🪷", color: "#e87ea0",
    bg: "linear-gradient(145deg,#fff0f8 0%,#fdd6e8 50%,#f5eeff 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2015/01/28/02/35/lotus-614421_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/11/21/13/51/flower-1845520_1280.jpg",
      "https://cdn.pixabay.com/photo/2015/10/09/00/55/lotus-978659_1280.jpg",
      "https://cdn.pixabay.com/photo/2018/06/03/01/13/lotus-3449597_1280.jpg",
    ],
  },
  {
    name: "Tulips", key: "tulips",
    desc: "Tulips represent love and happiness, painting the world in vibrant spring colors with their iconic cup-shaped blooms.",
    emoji: "🌷", color: "#d4507a",
    bg: "linear-gradient(145deg,#fff0f5 0%,#fcd8e4 50%,#ffe8f0 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2020/03/18/19/52/wild-tulip-4945396_1280.jpg",
      "https://cdn.pixabay.com/photo/2023/04/21/15/35/fusilier-tulip-7942127_1280.jpg",
      "https://cdn.pixabay.com/photo/2022/04/22/04/27/tulips-7148773_1280.jpg",
      "https://cdn.pixabay.com/photo/2021/12/27/14/39/tulips-6897351_1280.jpg",
    ],
  },
  {
    name: "Rose", key: "rose",
    desc: "Roses are the timeless emblem of love, passion, and elegance — the most iconic flower in human history.",
    emoji: "🌹", color: "#c0392b",
    bg: "linear-gradient(145deg,#fff5f0 0%,#fcddd8 50%,#ffe8e0 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2017/06/18/21/37/rose-2417334_1280.jpg",
      "https://cdn.pixabay.com/photo/2020/04/26/11/08/rose-5094723_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/08/21/22/19/rose-1610932_1280.jpg",
      "https://cdn.pixabay.com/photo/2018/03/09/20/44/roses-3212567_1280.jpg",
    ],
  },
  {
    name: "Sakura", key: "sakura",
    desc: "Sakura blossoms whisper of life's fleeting beauty — Japanese cherry blossoms that blanket the world in pale pink.",
    emoji: "🌸", color: "#d46a8c",
    bg: "linear-gradient(145deg,#fff5f8 0%,#fddbe8 50%,#ffeef5 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2020/04/03/21/35/cherry-blossoms-5000242_1280.jpg",
      "https://cdn.pixabay.com/photo/2023/01/14/19/50/ai-generated-7718952_1280.jpg",
      "https://cdn.pixabay.com/photo/2022/04/20/05/23/cherry-blossoms-7144310_1280.jpg",
      "https://cdn.pixabay.com/photo/2020/06/02/01/33/sakura-5248955_1280.jpg",
    ],
  },
  {
    name: "Sunflower", key: "sunflower",
    desc: "Sunflowers follow the sun across the sky, symbolizing unwavering positivity, warmth, and the pursuit of light.",
    emoji: "🌻", color: "#d4820a",
    bg: "linear-gradient(145deg,#fffbf0 0%,#fdeecb 50%,#fff5e0 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2016/07/04/18/16/sun-flower-1497092_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/06/01/15/39/sun-flower-1429208_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/08/28/23/24/sunflower-1627193_1280.jpg",
      "https://cdn.pixabay.com/photo/2017/10/08/02/37/sunflower-2828677_1280.jpg",
    ],
  },
  {
    name: "Lily", key: "lily",
    desc: "Lilies embody refined beauty and purity, their trumpet blooms gracing gardens with aristocratic elegance.",
    emoji: "💐", color: "#7c4da0",
    bg: "linear-gradient(145deg,#f8f0ff 0%,#ecdcf8 50%,#f5eeff 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2020/07/26/07/31/flowers-5438650_1280.jpg",
      "https://cdn.pixabay.com/photo/2017/12/04/18/48/yellow-flowers-2997634_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/03/27/20/47/nature-1284224_1280.jpg",
      "https://cdn.pixabay.com/photo/2024/08/17/16/44/flower-8976250_1280.jpg",
    ],
  },
  {
    name: "Daisy", key: "daisy",
    desc: "Daisies are nature's smile — cheerful symbols of innocence, new beginnings, and the simple joys of life.",
    emoji: "🌼", color: "#b8920a",
    bg: "linear-gradient(145deg,#fffef0 0%,#fdf6c8 50%,#fff8e0 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2011/06/29/15/46/garden-8211_1280.jpg",
      "https://cdn.pixabay.com/photo/2026/01/23/13/07/chamomile-10084408_1280.jpg",
      "https://cdn.pixabay.com/photo/2018/04/28/18/43/flowers-3357958_1280.jpg",
      "https://cdn.pixabay.com/photo/2025/06/20/18/46/chamois-root-9671415_1280.jpg",
    ],
  },
  {
    name: "Orchid", key: "orchid",
    desc: "Orchids are the crown jewels of the floral world — exotic emblems of luxury, strength, and rare beauty.",
    emoji: "🌺", color: "#b838cc",
    bg: "linear-gradient(145deg,#fdf0ff 0%,#f5d0fc 50%,#f8e8ff 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2023/06/19/02/56/flower-8073359_1280.jpg",
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=1200&q=80",
      "https://cdn.pixabay.com/photo/2022/10/10/13/18/orchid-7511812_1280.jpg",
      "https://cdn.pixabay.com/photo/2013/11/19/10/52/orchid-213171_1280.jpg",
    ],
  },
  {
    name: "Lavender", key: "lavender",
    desc: "Lavender fields stretch to the horizon, filling the air with their legendary scent of calm and serenity.",
    emoji: "💜", color: "#7060c0",
    bg: "linear-gradient(145deg,#f5f0ff 0%,#e0d8f8 50%,#ede8ff 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2025/06/10/10/12/lavender-9651836_1280.jpg",
      "https://cdn.pixabay.com/photo/2019/10/04/18/36/milky-way-4526277_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/01/20/11/06/lavender-1151338_1280.jpg",
      "https://cdn.pixabay.com/photo/2020/04/22/08/32/lavender-5076595_1280.jpg",
    ],
  },
  {
    name: "Marigold", key: "marigold",
    desc: "Marigolds burst with solar energy — sacred flowers of warmth, creativity, and abundant prosperity.",
    emoji: "🌞", color: "#c05a10",
    bg: "linear-gradient(145deg,#fff8f0 0%,#fde5c8 50%,#ffe8d8 100%)",
    images: [
      "https://cdn.pixabay.com/photo/2022/09/09/03/43/marigold-7442293_1280.jpg",
      "https://cdn.pixabay.com/photo/2016/02/27/14/03/french-marigold-1225611_1280.jpg",
      "https://cdn.pixabay.com/photo/2021/09/09/15/35/marigold-6610933_1280.jpg",
      "https://cdn.pixabay.com/photo/2023/07/19/00/43/flowers-8135838_1280.jpg",
    ],
  },
];

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Jost', sans-serif; background: #fdf6f0; color: #3a2a1a; overflow: hidden; }

  /* HOME */
  .home {
    height: 100vh; display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    position: relative; overflow: hidden;
    background: linear-gradient(160deg,#fff0f5 0%,#fde8d8 35%,#e8f5e0 70%,#f0e8ff 100%);
  }
  .home-petals-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .bg-blob { position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.45; }
  .home-content { position: relative; z-index: 2; text-align: center; padding: 40px 32px; animation: fadeUp 1s ease both; }
  .home-eyebrow { letter-spacing: .4em; text-transform: uppercase; font-size: 11px; color: #b36a7a; font-weight: 400; margin-bottom: 18px; }
  .home-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(52px,10vw,96px); font-weight: 300; line-height: 1; letter-spacing: -.02em; margin-bottom: 20px; color: #3a2a1a; }
  .home-title em { font-style: italic; color: #c1515f; }
  .home-subtitle { font-size: 13px; font-weight: 300; color: rgba(58,42,26,0.55); letter-spacing: .12em; margin-bottom: 44px; }
  .deco-line { width: 56px; height: 1px; background: linear-gradient(90deg,transparent,#c9a96e,transparent); margin: 12px auto; }
  .btn-primary {
    display: inline-flex; align-items: center; gap: 10px; padding: 13px 38px;
    background: transparent; border: 1px solid rgba(179,106,122,0.55); color: #b36a7a;
    font-family: 'Jost', sans-serif; font-size: 12px; letter-spacing: .3em;
    text-transform: uppercase; cursor: pointer; transition: all .35s ease;
  }
  .btn-primary:hover { background: rgba(179,106,122,0.1); border-color: #b36a7a; letter-spacing: .4em; }

  .petal-float { position: absolute; pointer-events: none; animation: floatPetal linear infinite; }
  @keyframes floatPetal {
    0%   { transform: translateY(-30px) rotate(0deg) scale(1); opacity: .7; }
    50%  { transform: translateY(45vh) rotate(200deg) scale(0.9); opacity: .6; }
    100% { transform: translateY(102vh) rotate(400deg) scale(0.7); opacity: 0; }
  }

  /* COLLECTION */
  .collection {
    height: 100vh; padding: 24px 32px;
   background: linear-gradient(160deg,#fff0f5 0%,#fde8d8 35%,#e8f5e0 70%,#f0e8ff 100%);    display: flex; flex-direction: column; overflow-y: auto;
  }
  .coll-header { text-align: center; margin-bottom: 24px; animation: fadeUp 0.6s ease both; }
  .section-label { letter-spacing: .4em; text-transform: uppercase; font-size: 10px; color: #b36a7a; font-weight: 400; margin-bottom: 8px; }
  .coll-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(28px,5vw,48px); font-weight: 300; color: #3a2a1a; }
  .btn-back {
    display: inline-flex; align-items: center; gap: 8px; padding: 7px 18px;
    background: transparent; border: 1px solid rgba(58,42,26,0.2); color: rgba(58,42,26,0.55);
    font-family: 'Jost', sans-serif; font-size: 10px; letter-spacing: .2em;
    text-transform: uppercase; cursor: pointer; transition: all .3s ease; margin-bottom: 24px;
  }
  .btn-back:hover { border-color: rgba(58,42,26,0.45); color: #3a2a1a; }
  .flowers-grid { display: grid; grid-template-columns: repeat(auto-fill,minmax(200px,1fr)); gap: 16px; max-width: 1200px; margin: 0 auto; width: 100%; }
  .flower-card { position: relative; border-radius: 4px; overflow: hidden; cursor: pointer; aspect-ratio: 3/4; transition: transform .4s ease; }
  .flower-card:hover { transform: translateY(-5px); }
  .card-img { width: 100%; height: 100%; object-fit: cover; transition : transform 0.8s; }
     .flower-card:hover .card-img{
  transform: scale(1.1);
}
  .card-overlay { position: absolute; inset: 0; background: linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(58,30,15,0.8) 100%); }
  .card-info { position: absolute; bottom: 0; left: 0; right: 0; padding: 16px; z-index: 2; }
  .card-emoji { font-size: 16px; margin-bottom: 4px; display: block; }
  .card-name { font-family: 'Cormorant Garamond', serif; font-size: 20px; font-weight: 400; color: #fff8f0; }

  /* DETAIL / CAROUSEL PAGE - FULL VIEWPORT FIT */
  .detail { 
    height: 100vh; 
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    justify-content: space-between; 
    padding: 20px; 
    overflow: hidden;
  }
  .detail-top { width: 100%; max-width: 1000px; display: flex; align-items: center; justify-content: space-between; }
  .detail-header { text-align: center; animation: fadeUp 0.5s ease both; }
  
  /* EMOJI BESIDE NAME */
  .detail-name-row { display: flex; align-items: center; justify-content: center; gap: 15px; }
  .detail-emoji { font-size: clamp(24px, 5vw, 40px); }
  .detail-name { font-family: 'Cormorant Garamond', serif; font-size: clamp(32px,6vw,56px); font-weight: 300; line-height: 1; }
  
  .carousel-wrap { 
    position: relative; 
    width: min(90vw, 900px); 
    display: flex; 
    align-items: center; 
    gap: 15px; 
    flex: 1; /* Allow carousel to take available space */
    min-height: 0; /* Important for flex-shrink */
    margin: 15px 0;
  }
  .carousel-img-wrap { 
    flex: 1; 
    height: 100%; 
    max-height: 50vh; /* Limits image height to ensure fit */
    overflow: hidden; 
    border-radius: 8px; 
    position: relative; 
    box-shadow: 0 15px 40px rgba(0,0,0,0.15); 
  }
  .carousel-img { width: 100%; height: 100%; object-fit: cover; transition: opacity .3s ease; display: block; }
  .carousel-img.fade { opacity: 0; }
  
  .carousel-counter { position: absolute; bottom: 12px; right: 12px; font-size: 10px; color: #fff; background: rgba(0,0,0,0.3); padding: 4px 10px; border-radius: 20px; }
  .btn-arrow { width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.1); background: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.3s; }
  .btn-arrow:hover { background: #f0f0f0; transform: scale(1.1); }

  .dots { display: flex; gap: 8px; justify-content: center; margin-bottom: 15px; }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(0,0,0,0.1); cursor: pointer; border: none; }
  .dot.active { transform: scale(1.5); }

  .detail-desc { 
    width: min(90vw, 700px); 
    text-align: center; 
    font-family: 'Cormorant Garamond', serif; 
    font-size: clamp(14px, 1.8vw, 18px); 
    font-style: italic; 
    line-height: 1.6; 
    color: rgba(58,42,26,0.8); 
    padding: 15px 25px; 
    border-top: 1px solid rgba(0,0,0,0.05);
    margin-bottom: 10px;
  }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
`;

const petalColors = ["#f4a7c0", "#f9c0a0", "#c4b0f0", "#a0d8b0", "#f0e080"];

export default function App() {
  const [section, setSection] = useState("home");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const activeFlower = flowers.find((f) => f.key === section);

  const navigate = (to) => { setSection(to); setCurrentIndex(0); };

  const changeSlide = (dir) => {
    if (animating || !activeFlower) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        dir === "next"
          ? (prev + 1) % activeFlower.images.length
          : (prev - 1 + activeFlower.images.length) % activeFlower.images.length
      );
      setAnimating(false);
    }, 240);
  };

  const petals = Array.from({ length: 35 }, (_, i) => ({
    left: `${(i * 6.25 + Math.sin(i) * 10 + 50) % 100}%`,
    dur: `${7 + (i % 5) * 1.8}s`,
    delay: `${(i * 0.65) % 10}s`,
    color: petalColors[i % petalColors.length],
    size: 8 + (i % 4) * 4,
  }));

  return (
    <>
      <style>{css}</style>

      {/* HOME */}
      {section === "home" && (
        <div className="home">
          <div className="home-petals-bg">
            <div className="bg-blob" style={{ width: 420, height: 420, background: "#f9c0d8", left: -80, top: -60 }} />
            <div className="bg-blob" style={{ width: 380, height: 380, background: "#c8e8b0", right: -60, top: "20%" }} />
            <div className="bg-blob" style={{ width: 340, height: 340, background: "#c8b8f0", left: "20%", bottom: -40 }} />
            <div className="bg-blob" style={{ width: 280, height: 280, background: "#fde0a0", right: "10%", bottom: "10%" }} />
            {petals.map((p, i) => (
              <div key={i} className="petal-float" style={{ left: p.left, animationDuration: p.dur, animationDelay: p.delay, opacity: 0 }}>
                <svg width={p.size} height={p.size} viewBox="0 0 20 20">
                  <ellipse cx="10" cy="10" rx="5" ry="9" fill={p.color} opacity="0.65" transform={`rotate(${i * 37} 10 10)`} />
                </svg>
              </div>
            ))}
          </div>
          <div className="home-content">
            <p className="home-eyebrow">Nature's Finest Collection</p>
            <h1 className="home-title">The <em>Flower</em><br />Atelier</h1>
            <div className="deco-line" />
            <p className="home-subtitle">Discover 10 of the world's most beautiful blooms</p>
            <button className="btn-primary" onClick={() => navigate("list")}>Explore Collection →</button>
          </div>
        </div>
      )}

      {/* COLLECTION */}
      {section === "list" && (
        <div className="collection">
          <div className="coll-header">
            <p className="section-label">Curated Selection</p>
            <h2 className="coll-title">Flowers Collection</h2>
            <div className="deco-line" />
          </div>
          <div style={{ textAlign: "center" }}>
            <button className="btn-back" onClick={() => navigate("home")}>← Back to Home</button>
          </div>
          <div className="flowers-grid">
            {flowers.map((f, i) => (
              <div
                key={f.key}
                className="flower-card"
                style={{ animation: `fadeUp 0.5s ease ${i * 0.05}s both` }}
                onClick={() => navigate(f.key)}
              >
                <img className="card-img" src={f.images[0]} alt={f.name} loading="lazy" />
                <div className="card-overlay" />
                <div className="card-info">
                  <span className="card-emoji">{f.emoji}</span>
                  <div className="card-name">{f.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DETAIL - CAROUSEL PAGE */}
      {activeFlower && section !== "home" && section !== "list" && (
        <div className="detail" style={{ background: activeFlower.bg }}>
          <div className="detail-top">
            <button className="btn-back" onClick={() => navigate("list")} style={{ marginBottom: 0 }}>← Back</button>
            <p className="section-label" style={{ marginBottom: 0 }}>Gallery</p>
          </div>

          <div className="detail-header">
            <div className="detail-name-row">
              <h2 className="detail-name" style={{ color: activeFlower.color }}>{activeFlower.name}</h2>
              <span className="detail-emoji">{activeFlower.emoji}</span>
            </div>
            <div className="deco-line" />
          </div>

          <div className="carousel-wrap">
            <button className="btn-arrow" onClick={() => changeSlide("prev")}>‹</button>
            <div className="carousel-img-wrap">
              <img
                className={`carousel-img${animating ? " fade" : ""}`}
                src={activeFlower.images[currentIndex]}
                alt={activeFlower.name}
              />
              <div className="carousel-counter">{currentIndex + 1} / {activeFlower.images.length}</div>
            </div>
            <button className="btn-arrow" onClick={() => changeSlide("next")}>›</button>
          </div>

          <div className="dots">
            {activeFlower.images.map((_, i) => (
              <button
                key={i}
                className={`dot${i === currentIndex ? " active" : ""}`}
                style={i === currentIndex ? { background: activeFlower.color } : {}}
                onClick={() => setCurrentIndex(i)}
              />
            ))}
          </div>

          <div className="detail-desc">{activeFlower.desc}</div>
        </div>
      )}
    </>
  );
}
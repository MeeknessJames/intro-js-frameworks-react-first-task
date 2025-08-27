import "./App.css";
import ProfileCard from "./components/ProfileCard";

export default function App() {
  const profiles = [
    {
      name: "Ada Lovelace",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80",
      description:
        "Mathematician and early computing pioneer. Loves analytical engines and good coffee."
    },
    {
      name: "Grace Hopper",
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=1200&q=80",
      description:
        "Computer scientist and rear admiral. Known for COBOL and creative debugging."
    },
    {
      name: "Linus Torvalds",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      description:
        "Engineer behind the Linux kernel. Open-source enthusiast and sarcastic comedian."
    }
  ];

  return (
    <div className="app">
      <h1>Team Profiles</h1>
      <div className="card-grid">
        {profiles.map((p) => (
          <ProfileCard key={p.name} {...p} />
        ))}
      </div>
    </div>
  );
}


import {
  Clapperboard,
  Film,
  Tv,
  Star,
  Popcorn,
  Play,
  Sparkles,
} from "lucide-react";

import "./Marquee.css";

const categories = [
  { name: "MOVIES", icon: Film },
  { name: "WEB SERIES", icon: Tv },
  { name: "BLOCKBUSTERS", icon: Star },
  { name: "CINEMA", icon: Clapperboard },
  { name: "ENTERTAINMENT", icon: Popcorn },
  { name: "ORIGINALS", icon: Play },
  { name: "NEW RELEASES", icon: Sparkles },
];

const Marquee = () => {
  return (
    <section className="marquee-section">

      <div className="marquee-track">

        {[1, 2].map((group) => (
          <div className="marquee-content" key={group}>

            {categories.map((category, index) => {
              const Icon = category.icon;

              return (
                <div
                  className="marquee-item"
                  key={`${group}-${index}`}
                >
                  <Icon
                    size={19}
                    strokeWidth={2}
                    className="marquee-icon"
                  />

                  <span>{category.name}</span>

                  <span className="marquee-dot">✦</span>
                </div>
              );
            })}

          </div>
        ))}

      </div>

    </section>
  );
};

export default Marquee;

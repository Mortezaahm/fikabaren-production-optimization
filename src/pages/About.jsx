import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
);

const team = [
  {
    name: "Birgitta Lind",
    role: "Grundare & bagare",
    image: "/images/optimized/about/team-1.webp",
  },
  {
    name: "Jonas Ek",
    role: "Konditor",
    image: "/images/optimized/about/team-2.webp",
  },
  {
    name: "Amira Haddad",
    role: "Barista",
    image: "/images/optimized/about/team-3.webp",
  },
  {
    name: "Pelle Sundin",
    role: "Kafévärd",
    image: "/images/optimized/about/team-4.webp",
  },
];

const years = ["2019", "2020", "2021", "2022", "2023", "2024", "2025"];

export default function About() {
  return (
    <div className="page">
      <h1 className="page-title">Om Fikabaren</h1>

      <img
        className="about-hero"
        alt="Interiören på Fikabaren med sittplatser och bord för gäster"
        width="1200"
        height="800"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        src="/images/optimized/about/interior.webp"
        srcSet="
    /images/optimized/about/interior-400.webp 400w,
    /images/optimized/about/interior-800.webp 800w,
    /images/optimized/about/interior.webp 1200w
  "
        sizes="(max-width: 600px) 88vw, (max-width: 1252px) 92vw, 1152px"
      />

      <section className="about-text">
        <p>
          Fikabaren startades 1998 av Birgitta Lind i en gammal mjölkbutik. Det
          som började med en ugn och tre sorters bullar har vuxit till ett av
          stadens mest älskade kaféer.
        </p>
        <p>
          Vi tror på enkla råvaror, långa jäsningar och att fika är något man
          ska ta sig tid för. Därför har vi inga take away-muggar i plast och vi
          skänker allt som blir över till det lokala härbärget.
        </p>
      </section>

      <section>
        <h2>Fikabaren i siffror</h2>

        <div className="charts">
          <div className="chart">
            <Bar
              data={{
                labels: years,
                datasets: [
                  {
                    label: "Bakade kanelbullar (tusental)",
                    data: [42, 38, 51, 64, 71, 80, 92],
                    backgroundColor: "#c7a17a",
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    labels: {
                      generateLabels: undefined,
                    },
                  },
                },
              }}
              role="img"
              aria-label="Stapeldiagram över bakade kanelbullar mellan 2019 och 2025. Antalet ökade från 42 till 92 tusen."
            />
          </div>

          <div className="chart">
            <Line
              data={{
                labels: years,
                datasets: [
                  {
                    label: "Koppar kaffe per dag",
                    data: [180, 120, 210, 260, 300, 320, 355],
                    borderColor: "#6b4226",
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
              }}
              role="img"
              aria-label="Linjediagram över koppar kaffe per dag mellan 2019 och 2025. Antalet ökade från 180 till 355 koppar per dag."
            />
          </div>
        </div>
      </section>

      <section>
        <h2>Vi som jobbar här</h2>

        <div className="team">
          {team.map((m) => (
            <article key={m.name} className="team-member">
              <img
                src={m.image}
                alt={`${m.name}, ${m.role} på Fikabaren`}
                width="600"
                height="600"
                loading="eager"
                decoding="async"
              />

              <h3 className="team-name">{m.name}</h3>
              <p className="muted">{m.role}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

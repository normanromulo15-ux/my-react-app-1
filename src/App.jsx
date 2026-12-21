import "./App.css";

function App() {
  const maxPercentValue = 46.56; // Maximum percent value for scaling the bar widths
  const data = [
    {
      label: "Philippines",
      icon: <img src="/philippines.svg" width="36" height="24" />,
      indexValue: 46.56,
      indexValueLabel: "46.56",
      backgroundColor: "bg-[#13406C]",
    },
    {
      label: "India",
      icon: <img src="/india.svg" width="36" height="24" />,
      indexValue: 40.73,
      indexValueLabel: "40.73",
      backgroundColor: "bg-[#144473]",
    },
    {
      label: "Indonesia",
      icon: <img src="/indonesia.svg" width="36" height="24" />,
      indexValue: 39.8,
      indexValueLabel: "39.80",
      backgroundColor: "bg-[#16487B]",
    },
    {
      label: "Colombia",
      icon: <img src="/colombia.svg" width="36" height="24" />,
      indexValue: 39.26,
      indexValueLabel: "39.26",
      backgroundColor: "bg-[#174C82]",
    },
    {
      label: "Mexico",
      icon: <img src="/mexico.svg" width="36" height="24" />,
      indexValue: 38.96,
      indexValueLabel: "38.96",
      backgroundColor: "bg-[#185189]",
    },
    {
      label: "Myanmar",
      icon: <img src="/myanmar.svg" width="36" height="24" />,
      indexValue: 36.91,
      indexValueLabel: "36.91",
      backgroundColor: "bg-[#195590]",
    },
    {
      label: "Mozambique",
      icon: <img src="/mozambique.svg" width="36" height="24" />,
      indexValue: 34.39,
      indexValueLabel: "34.39",
      backgroundColor: "bg-[#1B5998]",
    },
    {
      label: "Russia",
      icon: <img src="/russia.svg" width="36" height="24" />,
      indexValue: 31.22,
      indexValueLabel: "31.22",
      backgroundColor: "bg-[#1C5D9F]",
    },
    {
      label: "China",
      icon: <img src="/china.svg" width="36" height="24" />,
      indexValue: 30.62,
      indexValueLabel: "30.62",
      backgroundColor: "bg-[#1D62A6]",
    },
    {
      label: "Pakistan",
      icon: <img src="/pakistan.svg" width="36" height="24" />,
      indexValue: 26.82,
      indexValueLabel: "26.82",
      backgroundColor: "bg-[#1F66AD]",
    },
  ];

  return (
    <div className="font-inter h-dvh py-8 px-6 flex flex-col justify-between">
      <header className="pb-4 border-b border-black">
        <h1 className="text-4xl font-bold">
          Top 10 Countries with the Highest Natural Disaster Risk Index
        </h1>
      </header>
      <main>
        <table className="w-full font-medium text-xl text-center">
          <thead className="bg-[#DEEBF7]">
            <tr>
              <th className="py-5 px-4">RANK</th>
              <th>COUNTRY</th>
              <th>WORLD RISK INDEX 2025</th>
            </tr>
          </thead>
          <tbody>
            {data.map((element, index) => {
              const {
                label,
                icon,
                indexValue,
                indexValueLabel,
                backgroundColor,
              } = element;
              return (
                <tr
                  key={index}
                  className={`border-b border-gray-600 ${index % 2 !== 0 && "bg-[#F9F9F9]"}`}
                >
                  <td className="">{index + 1}</td>
                  <td className="py-5 flex gap-3 items-center px-10">
                    <div className="outline">{icon}</div>
                    <h2>{label}</h2>
                  </td>
                  <td className="w-1/2 pl-4">
                    <div
                      className={`py-1 pl-2 ${backgroundColor} text-white text-left`}
                      style={{
                        width: `${(indexValue / maxPercentValue) * 100}%`,
                      }}
                    >
                      {indexValueLabel}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </main>
      <footer>
        <p className="text-justify">
          World Population Review. (2026). Natural disaster risk by country
          2026.{" "}
          <span className="italic">
            Retrieved December 21, 2026, from Visual Capitalist.
          </span>{" "}
          <span className="underline text-blue-600">
            https://worldpopulationreview.com/country-rankings/natural-disaster-risk-by-country
          </span>
        </p>
      </footer>
    </div>
  );
}

export default App;

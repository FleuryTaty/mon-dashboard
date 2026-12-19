import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { elementsMenu } from "./data/menu";
import KpiCard from "./components/KpiCard";
import { indicateurs } from "./data/indicateur";
function App() {
  function gererClicMenu(id) {
    console.log("Élément de menu cliqué :", id);
  }
  return (
    <main className="w-full h-screen flex justify-center bg-slate-50">
      {/* Barre de navigation Lateral */}
      <Sidebar elements={elementsMenu} onSelectionner={gererClicMenu} />
      {/* Rendu principal */}
      <section id="main" className="w-[82%]">
        <Header />

        <div className="ml-5 mt-1.5 font-mono">
          <h1 className="text-3xl text-slate-900  font-bold ">
            Tableau de bord
          </h1>
          <p className="text-slate-700">
            Aperçu globale des activités récentes et des performances
          </p>
        </div>

        <section
          id="container-card"
          className=" flex items-center gap-2 mx-5 mt-5"
        >
          {indicateurs.map((item) => (
            <KpiCard
              key={item.id}
              libelle={item.libelle}
              valeur={item.valeur}
              type={item.type}
              variation={item.variation}
              periode={item.periode}
            />
          ))}
        </section>
      </section>
    </main>
  );
}

export default App;

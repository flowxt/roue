"use client";

import { useState } from "react";

const besoins = [
  {
    id: 1,
    titre: "Protection familiale",
    sousTitre: "Santé & Prévoyance",
    couleur: "#E31A1A",
    angle: 0,
    questions: [
      "Comment vous sentez-vous actuellement au niveau de votre couverture santé ?",
      "Avez-vous une prévoyance en cas d'arrêt de travail ?",
      "Votre famille est-elle protégée en cas d'imprévu ?",
    ],
    solutions: [
      "Mutuelle santé Groupama",
      "Garanties décès/incapacité",
      "Prévoyance famille",
    ],
    icone: "🏥",
  },
  {
    id: 2,
    titre: "Sécurisation patrimoine",
    sousTitre: "Habitation & Auto",
    couleur: "#B71C1C",
    angle: 60,
    questions: [
      "Votre habitation est-elle bien assurée ?",
      "Votre véhicule bénéficie-t-il de toutes les garanties nécessaires ?",
      "Avez-vous une assistance 24h/24 ?",
    ],
    solutions: [
      "Assurance habitation MRH",
      "Assurance auto tous risques",
      "Garantie vol et assistance 24h",
    ],
    icone: "🏠",
  },
  {
    id: 3,
    titre: "Financement & Épargne",
    sousTitre: "Retraite & Projets",
    couleur: "#C62828",
    angle: 120,
    questions: [
      "Préparez-vous activement votre retraite ?",
      "Avez-vous des projets nécessitant un financement ?",
      "Vos placements sont-ils diversifiés ?",
    ],
    solutions: [
      "Assurance-vie Groupama",
      "Plan Épargne Retraite (PER)",
      "Placements responsables ESG",
    ],
    icone: "💰",
  },
  {
    id: 4,
    titre: "Mobilité & Vie courante",
    sousTitre: "Transport & Emprunteur",
    couleur: "#D32F2F",
    angle: 180,
    questions: [
      "Votre mobilité quotidienne est-elle sécurisée ?",
      "Avez-vous une assurance emprunteur adaptée ?",
      "Vos déplacements professionnels sont-ils couverts ?",
    ],
    solutions: [
      "Assurance transport",
      "Assurance emprunteur",
      "Garanties mobilité",
    ],
    icone: "🚗",
  },
  {
    id: 5,
    titre: "Risques professionnels",
    sousTitre: "Agricole & Cyber",
    couleur: "#F44336",
    angle: 240,
    questions: [
      "Votre activité professionnelle est-elle bien protégée ?",
      "Êtes-vous couvert contre les risques cyber ?",
      "Avez-vous des risques spécifiques à votre secteur ?",
    ],
    solutions: [
      "Solutions agricoles GARI",
      "Garantie cyber-risques",
      "Assurance professionnelle spécialisée",
    ],
    icone: "🔧",
  },
  {
    id: 6,
    titre: "Prévention & Assistance",
    sousTitre: "Services & Accompagnement",
    couleur: "#EF5350",
    angle: 300,
    questions: [
      "Bénéficiez-vous de services de prévention ?",
      "Avez-vous accès à une assistance personnalisée ?",
      "Votre assureur vous accompagne-t-il au quotidien ?",
    ],
    solutions: [
      "Services prévention habitat",
      "Assistance Mr Gabriel",
      "Accompagnement local expert",
    ],
    icone: "🛡️",
  },
];

export default function RoueDesBesoins() {
  const [segmentActif, setSegmentActif] = useState(null);
  const [evaluations, setEvaluations] = useState({});
  const [modePresentation, setModePresentation] = useState(false);

  const evaluerBesoin = (besoinId, note) => {
    setEvaluations((prev) => ({
      ...prev,
      [besoinId]: note,
    }));
  };

  const obtenirCouleurEvaluation = (note) => {
    if (note >= 4) return "bg-green-500";
    if (note >= 2) return "bg-yellow-500";
    return "bg-red-500";
  };

  const creerSegmentSVG = (besoin, index) => {
    const rayon = 180;
    const rayonInterne = 80;
    const angleDebut = (besoin.angle - 30) * (Math.PI / 180);
    const angleFin = (besoin.angle + 30) * (Math.PI / 180);

    const x1 = 250 + rayonInterne * Math.cos(angleDebut);
    const y1 = 250 + rayonInterne * Math.sin(angleDebut);
    const x2 = 250 + rayon * Math.cos(angleDebut);
    const y2 = 250 + rayon * Math.sin(angleDebut);
    const x3 = 250 + rayon * Math.cos(angleFin);
    const y3 = 250 + rayon * Math.sin(angleFin);
    const x4 = 250 + rayonInterne * Math.cos(angleFin);
    const y4 = 250 + rayonInterne * Math.sin(angleFin);

    const cheminD = [
      `M ${x1} ${y1}`,
      `L ${x2} ${y2}`,
      `A ${rayon} ${rayon} 0 0 1 ${x3} ${y3}`,
      `L ${x4} ${y4}`,
      `A ${rayonInterne} ${rayonInterne} 0 0 0 ${x1} ${y1}`,
      "Z",
    ].join(" ");

    const evaluation = evaluations[besoin.id];
    const opacite = segmentActif === besoin.id ? 1 : 0.8;

    return (
      <g key={besoin.id}>
        <path
          d={cheminD}
          fill={besoin.couleur}
          stroke="#ffffff"
          strokeWidth="3"
          opacity={opacite}
          className="roue-segment"
          onClick={() =>
            setSegmentActif(segmentActif === besoin.id ? null : besoin.id)
          }
        />
        {evaluation && (
          <circle
            cx={250 + (rayon - 30) * Math.cos(besoin.angle * (Math.PI / 180))}
            cy={250 + (rayon - 30) * Math.sin(besoin.angle * (Math.PI / 180))}
            r="8"
            className={obtenirCouleurEvaluation(evaluation)}
            stroke="#ffffff"
            strokeWidth="2"
          />
        )}
        <text
          x={250 + (rayon - 50) * Math.cos(besoin.angle * (Math.PI / 180))}
          y={250 + (rayon - 50) * Math.sin(besoin.angle * (Math.PI / 180))}
          textAnchor="middle"
          className="text-white text-xs font-bold"
          style={{ fontSize: "20px" }}
        >
          {besoin.icone}
        </text>
      </g>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      {/* En-tête Groupama */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-[var(--groupama-red)] mb-2">
          Roue des Besoins Groupama
        </h1>
        <p className="text-gray-600 text-lg">
          Outil de diagnostic client - Évaluez les besoins de votre prospect
        </p>
        <div className="flex justify-center mt-4 gap-4">
          <button
            onClick={() => setModePresentation(!modePresentation)}
            className="bg-[var(--groupama-red)] text-white px-6 py-2 rounded-lg hover:bg-[var(--groupama-dark-red)] transition-colors"
          >
            {modePresentation ? "Mode Diagnostic" : "Mode Présentation"}
          </button>
          <button
            onClick={() => setEvaluations({})}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Réinitialiser
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Roue interactive */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <svg width="500" height="500" className="drop-shadow-lg">
                {/* Cercle central */}
                <circle
                  cx="250"
                  cy="250"
                  r="80"
                  fill="white"
                  stroke="#E31A1A"
                  strokeWidth="4"
                />
                <text
                  x="250"
                  y="240"
                  textAnchor="middle"
                  className="text-[var(--groupama-red)] text-lg font-bold"
                >
                  DIAGNOSTIC
                </text>
                <text
                  x="250"
                  y="260"
                  textAnchor="middle"
                  className="text-[var(--groupama-red)] text-lg font-bold"
                >
                  CLIENT
                </text>

                {/* Segments de la roue */}
                {besoins.map(creerSegmentSVG)}
              </svg>

              {/* Légende des couleurs d'évaluation */}
              <div className="mt-4 flex justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span>Non couvert</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span>Partiellement</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span>Bien couvert</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel d'interaction */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            {!segmentActif ? (
              <div className="text-center py-12">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Cliquez sur un segment de la roue
                </h3>
                <p className="text-gray-600 mb-6">
                  Sélectionnez un domaine pour commencer le diagnostic de votre
                  prospect
                </p>

                {/* Aperçu des segments */}
                <div className="grid grid-cols-1 gap-3">
                  {besoins.map((besoin) => (
                    <button
                      key={besoin.id}
                      onClick={() => setSegmentActif(besoin.id)}
                      className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-lg hover:border-[var(--groupama-red)] hover:bg-[var(--groupama-light-red)] transition-all"
                    >
                      <span className="text-2xl">{besoin.icone}</span>
                      <div className="text-left">
                        <h4 className="font-semibold text-gray-800">
                          {besoin.titre}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {besoin.sousTitre}
                        </p>
                      </div>
                      {evaluations[besoin.id] && (
                        <div
                          className={`w-4 h-4 rounded-full ml-auto ${obtenirCouleurEvaluation(
                            evaluations[besoin.id]
                          )}`}
                        ></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {(() => {
                  const besoin = besoins.find((b) => b.id === segmentActif);
                  return (
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-4xl">{besoin.icone}</span>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800">
                            {besoin.titre}
                          </h3>
                          <p className="text-gray-600">{besoin.sousTitre}</p>
                        </div>
                      </div>

                      {!modePresentation ? (
                        <div>
                          {/* Questions de diagnostic */}
                          <h4 className="text-lg font-semibold mb-4 text-[var(--groupama-red)]">
                            Questions à poser :
                          </h4>
                          <div className="space-y-3 mb-6">
                            {besoin.questions.map((question, index) => (
                              <div
                                key={index}
                                className="bg-gray-50 p-3 rounded-lg"
                              >
                                <p className="text-gray-700">💬 {question}</p>
                              </div>
                            ))}
                          </div>

                          {/* Évaluation */}
                          <h4 className="text-lg font-semibold mb-4 text-[var(--groupama-red)]">
                            Évaluation du besoin :
                          </h4>
                          <div className="flex gap-2 mb-6">
                            {[1, 2, 3, 4, 5].map((note) => (
                              <button
                                key={note}
                                onClick={() => evaluerBesoin(besoin.id, note)}
                                className={`w-12 h-12 rounded-full border-2 font-bold transition-all ${
                                  evaluations[besoin.id] === note
                                    ? "bg-[var(--groupama-red)] text-white border-[var(--groupama-red)]"
                                    : "border-gray-300 hover:border-[var(--groupama-red)]"
                                }`}
                              >
                                {note}
                              </button>
                            ))}
                          </div>
                          <p className="text-sm text-gray-600 mb-6">
                            1 = Non couvert | 3 = Partiellement couvert | 5 =
                            Bien couvert
                          </p>
                        </div>
                      ) : (
                        <div>
                          {/* Mode présentation des solutions */}
                          <h4 className="text-lg font-semibold mb-4 text-[var(--groupama-red)]">
                            Solutions Groupama :
                          </h4>
                          <div className="space-y-3 mb-6">
                            {besoin.solutions.map((solution, index) => (
                              <div
                                key={index}
                                className="bg-[var(--groupama-light-red)] p-4 rounded-lg border-l-4 border-[var(--groupama-red)]"
                              >
                                <p className="font-semibold text-gray-800">
                                  ✅ {solution}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Valeurs Groupama */}
                      <div className="bg-gradient-to-r from-[var(--groupama-light-red)] to-white p-4 rounded-lg border border-[var(--groupama-red)]">
                        <h5 className="font-semibold text-[var(--groupama-red)] mb-2">
                          💡 Valeurs Groupama
                        </h5>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>
                            🤝 <strong>Proximité :</strong> Réseau régional
                            fort, expertise locale
                          </li>
                          <li>
                            🌱 <strong>Responsable :</strong> Engagement RSE et
                            solutions écoresponsables
                          </li>
                          <li>
                            🔧 <strong>Modulable :</strong> Solutions
                            personnalisées famille/pro/loisir
                          </li>
                          <li>
                            📱 <strong>Moderne :</strong> Outils numériques (Mr
                            Gabriel, GARI)
                          </li>
                        </ul>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>

        {/* Synthèse du diagnostic */}
        {Object.keys(evaluations).length > 0 && (
          <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-[var(--groupama-red)] mb-6">
              📊 Synthèse du diagnostic
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {besoins.map((besoin) => {
                const evaluation = evaluations[besoin.id];
                if (!evaluation) return null;

                return (
                  <div
                    key={besoin.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{besoin.icone}</span>
                      <h4 className="font-semibold text-gray-800">
                        {besoin.titre}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${obtenirCouleurEvaluation(
                          evaluation
                        )}`}
                      ></div>
                      <span className="text-sm text-gray-600">
                        Note : {evaluation}/5
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">
                🎯 Prochaines étapes recommandées :
              </h4>
              <ul className="text-blue-700 space-y-1">
                {Object.entries(evaluations)
                  .filter(([_, note]) => note <= 2)
                  .map(([besoinId, _]) => {
                    const besoin = besoins.find(
                      (b) => b.id === parseInt(besoinId)
                    );
                    return (
                      <li key={besoinId}>
                        • Approfondir le besoin &ldquo;{besoin.titre}&rdquo; -
                        Solutions prioritaires à présenter
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

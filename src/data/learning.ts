export const soundList = [
  "Vestricular breath sound",
  "Wheezes",
  "Fine Crackle",
  "Coarse Crackle",
  "Ronchi Crackle",
  "Stridor",
  "Bronchial",
  "Vesicular",
];

export const contentData: Record<string, { general: string; nursing: string }> =
  {
    "Vestricular breath sound": {
      general:
        "Vesicular sounds are soft, low-pitched sounds heard over most of the lung fields. Inspiration is longer than expiration.",
      nursing: "",
    },
    Wheezes: {
      general:
        "High-pitched, musical sounds heard primarily during expiration. Caused by narrowing of the airways.",
      nursing:
        "Nursing: Administer bronchodilators as prescribed. Encourage coughing and deep breathing. Monitor O2 saturation.",
    },
    "Fine Crackle": {
      general:
        "Brief, discontinuous, popping lung sounds that are high-pitched. Similar to the sound of wood burning in a fireplace.",
      nursing:
        "Nursing: Assess for signs of fluid overload or heart failure. Position patient for optimal lung expansion.",
    },
    "Coarse Crackle": {
      general:
        "Discontinuous, low-pitched, rattling sounds often heard during early inspiration and throughout expiration.",
      nursing:
        "Nursing: Assist with secretion clearance (suctioning if needed). Encourage hydration to thin secretions.",
    },
    "Ronchi Crackle": {
      general:
        "Low-pitched, snoring or rattling sounds caused by secretions in the large airways.",
      nursing:
        "Nursing: Encourage coughing to clear airways. Perform chest physiotherapy if ordered.",
    },
    Stridor: {
      general:
        "High-pitched, crowing sound that occurs chiefly on inspiration. Indicates obstruction of the larynx or trachea.",
      nursing:
        "Nursing: Immediate assessment of airway patency. Keep patient calm. Prepare for emergency airway management if needed.",
    },
    Bronchial: {
      general:
        "Loud, high-pitched, hollow sounds normally heard over the manubrium. Expiration is longer than inspiration.",
      nursing:
        "Nursing: If heard in peripheral lung fields, assess for consolidation (pneumonia). Monitor temperature and WBC count.",
    },
  };

export const nursingSounds = [
  "Wheezes",
  "Fine Crackle",
  "Coarse Crackle",
  "Ronchi Crackle",
  "Stridor",
  "Bronchial",
  "Vesicular",
];

export const audioMap: Record<string, string> = {
  Wheezes: "/audios/wheezes.mp3",
  "Fine Crackle": "/audios/finecrackle.mp3",
  "Coarse Crackle": "/audios/coarsecrackle.mp3",
  "Ronchi Crackle": "/audios/ronchicrackle.mp3",
  Stridor: "/audios/stridor.mp3",
  Bronchial: "/audios/bronchial.mp3",
  Vesicular: "/audios/vesicular.mp3",
};

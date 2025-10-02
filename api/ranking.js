export default async function handler(req, res) {
  const canal = req.query.canal || "c13ement";
  try {
    const resp = await fetch(`https://twitchtracker.com/api/channels/summary/${canal}`);
    if (!resp.ok) {
      throw new Error(`TwitchTracker API devolvió status ${resp.status}`);
    }
    const data = await resp.json();
    const subs = data.subscribers || 0;

    const topHispano = [
      { canal: "auronplay", subs: 50000 },
      { canal: "ibai", subs: 48000 },
      { canal: "elrubius", subs: 45000 },
      { canal: "xokas", subs: 42000 },
      { canal: "illojuan", subs: 40000 },
      { canal: "karchez", subs: 38000 },
      { canal: "elspreen", subs: 36000 },
      { canal: "werlyb", subs: 34000 },
      { canal: "elorri", subs: 33000 },
      { canal: "otros", subs: 32000 }
    ];

    const todos = [...topHispano, { canal, subs }].sort((a, b) => b.subs - a.subs);
    const posicion = todos.findIndex(c => c.canal === canal) + 1;

    const subsTop10 = topHispano[topHispano.length - 1].subs;
    const faltan = subsTop10 > subs ? subsTop10 - subs : 0;

    res.status(200).json({ canal, subs, posicion, faltan });
  } catch (error) {
    console.error("Error en api/ranking:", error);
    res.status(500).json({ error: error.message });
  }
}
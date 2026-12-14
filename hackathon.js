(() => {
  const el = id => document.getElementById(id);
  const key = "aiscia-pair-challenge-v1";
  const stages = ["Learn", "Spot clues", "Compare", "Judge"];
  let pair, entryFile;
  try { pair = JSON.parse(localStorage.getItem(key)); } catch {}
  const openGame = id => { location.hash = id; };
  function save() {
    try { localStorage.setItem(key, JSON.stringify(pair)); }
    catch { el("pairStatus").textContent = "Draft storage is unavailable. Keep this page open until you download your entry."; }
  }
  function clock() {
    if (!pair) return;
    const elapsed = Math.max(0, Math.floor(((pair.finished || Date.now()) - pair.start) / 1000));
    const seconds = Math.max(0, 1800 - elapsed);
    const stage = elapsed < 300 ? 0 : elapsed < 720 ? 1 : elapsed < 1200 ? 2 : 3;
    el("pairClock").textContent = pair.finished ? "Team entry ready" : seconds ?
      stages[stage] + " · " + Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0") + " · Return to pair" :
      "Time is up · Finish your entry";
    Array.from(el("pairStages").children).forEach((li,i) => li.classList.toggle("current", i === stage && !pair.finished));
  }
  function pin() {
    el("pin").hidden = !pair.point;
    if (pair.point) {
      el("pin").style.left = pair.point.x * 100 + "%";
      el("pin").style.top = pair.point.y * 100 + "%";
    }
  }
  function render() {
    el("pairSetup").hidden = !!pair;
    el("pairWork").hidden = el("pairClock").hidden = !pair;
    if (!pair) return;
    el("pairTitle").textContent = pair.team + " · " + pair.a + " & " + pair.b;
    el("pairVerdict").value = pair.verdict;
    el("evidence").value = pair.note;
    el("pairEntry").hidden = !!pair.finished;
    el("pairReceipt").hidden = !pair.finished;
    el("markFrame").disabled = !!pair.finished;
    pin(); clock();
  }
  el("pairSetup").onsubmit = e => {
    e.preventDefault();
    const names = ["teamName","observer","reviewer"].map(id => el(id).value.trim());
    if (names.some(s => !s)) { el("pairStatus").textContent = "Enter a team name and both nicknames."; return; }
    pair = {team:names[0], a:names[1], b:names[2], start:Date.now(), point:null, verdict:"", note:""};
    el("pairStatus").textContent = ""; save(); render();
  };
  el("pairClock").onclick = () => { openGame("hackathon"); el("hackathon").scrollIntoView(); };
  document.querySelectorAll("[data-game]").forEach(b => b.onclick = () => openGame(b.dataset.game));
  const clamp = v => Math.max(0,Math.min(1,v));
  function mark(x,y) { pair.point = {x:clamp(x),y:clamp(y)}; pin(); save(); }
  el("markFrame").onclick = e => {
    const rect = el("recorded").getBoundingClientRect();
    mark(e.detail ? (e.clientX-rect.left)/rect.width : .5, e.detail ? (e.clientY-rect.top)/rect.height : .5);
  };
  el("markFrame").onkeydown = e => {
    const move = {ArrowLeft:[-.02,0], ArrowRight:[.02,0], ArrowUp:[0,-.02], ArrowDown:[0,.02]}[e.key];
    if (move) { e.preventDefault(); const p = pair.point || {x:.5,y:.5}; mark(p.x+move[0],p.y+move[1]); }
  };
  el("pairEntry").oninput = () => { pair.note = el("evidence").value; pair.verdict = el("pairVerdict").value; save(); };
  async function makeFile() {
    const frame = el("recorded");
    await frame.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 920;
    const ctx = canvas.getContext("2d");
    const lines = [];
    function wrap(value) {
      let line = "";
      for (const ch of value.replace(/\s+/g," ").trim()) {
        if (ctx.measureText(line+ch).width > 820) {
          const split = line.lastIndexOf(" ");
          lines.push(split > 0 ? line.slice(0,split) : line);
          line = split > 0 ? line.slice(split+1) : "";
        }
        line += ch;
      }
      lines.push(line);
    }
    ctx.font = "26px sans-serif";
    [pair.team, pair.a+" & "+pair.b, "Verdict: "+pair.verdict, pair.note].forEach(wrap);
    canvas.height = 780 + 38*lines.length;
    ctx.fillStyle = "white"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#10131a"; ctx.fillRect(0,0,920,72);
    ctx.fillStyle = "white"; ctx.font = "bold 28px sans-serif"; ctx.fillText("AISCIA Informatics | Microscopy Hackathon",40,47);
    ctx.drawImage(frame,40,100,840,600);
    const x=40+840*pair.point.x, y=100+600*pair.point.y;
    ctx.beginPath(); ctx.arc(x,y,14,0,Math.PI*2);
    ctx.strokeStyle="white"; ctx.lineWidth=7; ctx.stroke(); ctx.strokeStyle="#205f9f"; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle="#10131a"; ctx.font="22px sans-serif"; ctx.fillText("Recorded frame 201 | Compared with frame 131 repeated as a prediction",40,738);
    ctx.font="26px sans-serif"; lines.forEach((s,i)=>ctx.fillText(s,40,780+i*38));
    const blob = await new Promise(resolve => canvas.toBlob(resolve,"image/png"));
    if (!blob) throw Error();
    return new File([blob],"microscopy-"+(pair.team.replace(/[^a-z0-9_-]/gi,"-") || "team")+"-"+pair.start+".png",{type:"image/png"});
  }
  async function prepareEntry() {
    entryFile = undefined;
    el("downloadPair").disabled = el("sharePair").disabled = true;
    try {
      entryFile = await makeFile();
      el("downloadPair").disabled = false;
      el("sharePair").hidden = !navigator.canShare?.({files:[entryFile]});
      el("sharePair").disabled = false;
      return true;
    } catch { el("pairStatus").textContent = "The frame could not be exported. Reload and try again."; return false; }
  }
  el("pairEntry").onsubmit = async e => {
    e.preventDefault();
    if (!pair.point || !pair.note.trim()) { el("pairStatus").textContent = "Tap a spot on the recorded frame and describe the evidence."; return; }
    if (!(await prepareEntry())) return;
    pair.finished = Date.now(); el("pairStatus").textContent="Entry ready to send."; save(); render();
  };
  el("downloadPair").onclick = () => {
    const url = URL.createObjectURL(entryFile), a = document.createElement("a");
    a.href=url; a.download=entryFile.name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  el("sharePair").onclick = async () => {
    try { await navigator.share({files:[entryFile],title:"Microscopy challenge entry"}); }
    catch (err) { if (err.name !== "AbortError") el("pairStatus").textContent="Use Download entry to send your PNG."; }
  };
  el("editPair").onclick = () => { delete pair.finished; entryFile = null; el("pairStatus").textContent=""; save(); render(); };
  el("newPair").onclick = () => {
    if (!confirm("Clear this pair's draft and start a new challenge? Download any finished entry first.")) return;
    pair=null; entryFile=null; save(); el("pairSetup").reset(); el("pairStatus").textContent=""; render();
  };
  el("pairCertificate").onclick = () => {
    let award=el("pairAward");
    if (!award) { award=document.createElement("section"); award.id="pairAward"; document.body.append(award); }
    award.className="award";
    award.replaceChildren(document.querySelector(".aiscia-logo").cloneNode());
    for (const [tag,style,s] of [["p","award-level","Microscopy Hackathon"],["h1","award-title","Certificate of Participation"],["h2","award-name",pair.a+" & "+pair.b],["p","","Team "+pair.team+" completed the Microscopy Hackathon frame review."],["p","award-congrats","Congratulations from AISCIA Informatics"],["p","",new Date(pair.finished).toLocaleDateString()]]) {
      const node=document.createElement(tag); node.className=style; node.textContent=s; award.append(node);
    }
    document.body.classList.add("printPair"); window.print();
  };
  window.addEventListener("afterprint",()=>document.body.classList.remove("printPair"));
  render(); if (pair?.finished) prepareEntry();
  setInterval(clock,1000);
})();

const lista = document.getElementById("lista-treninga");
console.log(lista);
const brojac = document.getElementById("brojac");

 
function prikaziTreninge(niz){
    lista.innerHTML = "";
    niz.forEach(trening => {
        lista.innerHTML += `
        <article class="kartica" data-kategorija="joga" data-id="${trening.id}">
          <span class="oznaka">${trening.kategorija}</span>
          <h3>${trening.naziv}</h3>
          <ul class="detalji">
            <li>${trening.dan}, ${trening.vreme}</li>
            <li>Trener: ${trening.trener}</li>
            <li>Trajanje: ${trening.trajanje} min</li>
          </ul>
          <div class="kartica-dno">
            <span class="cena">${trening.cena} din</span>
            <span class="mesta">${trening.mesta} mesta</span>
          </div>
          <a href="rezervacija.html" class="dugme">Rezerviši</a>
        </article>
        `;
    });
    brojac.textContent = `Prikazano ${niz.length} od ${treninzi.length} treninga`;
}
prikaziTreninge(treninzi);
const dugmad = document.querySelectorAll("#filter button");

dugmad.forEach( (dugme) =>{
    dugme.addEventListener("click", ()=>{
      dugmad.forEach(d  => d.classList.remove("aktivan"));
      dugme.classList.add("aktivan");

      const kategorija=dugme.dataset.kategorija;

      if(kategorija == "sve"){
        prikaziTreninge(treninzi);
      }else {
        const izabrani = treninzi.filter((t) => t.kategorija === kategorija);
        prikaziTreninge(izabrani);
      }
    });
});

const pretraga=document.querySelector("#pretraga");

pretraga.addEventListener("input", ()=>{
  const tekst=pretraga.value.toLowerCase();
  const pronadjeno = treninzi.filter((t) => 
    t.naziv.toLowerCase().includes(tekst) || t.trener.toLowerCase().includes(tekst)
  );
  prikaziTreninge(pronadjeno);
});
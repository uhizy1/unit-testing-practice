# Ühiktestimine JavaScripti ja Jestiga

## 1. Mida me selles töös õpime?

Selles praktikumis tutvume ühiktestimisega. Saad valmis JavaScripti programmi ning sinu ülesanne on kirjutada testid, mis kontrollivad, kas programmi funktsioonid töötavad õigesti.

Praktikumi lõpuks oskad:
- selgitada, mis on JavaScript;
- selgitada, mis on funktsioon;
- eristada funktsiooni nime ja funktsiooni väljakutset;
- selgitada, mis on ühiktestimine;
- kasutada Jest raamistikku testide kirjutamiseks ja käivitamiseks;
- leida testi abil programmis vea.

---

## 2. Mis on JavaScript?

**JavaScript** on programmeerimiskeel, mida kasutatakse peamiselt veebilehtede ja veebirakenduste muutmiseks interaktiivseks. Näiteks saab JavaScripti abil:
- kontrollida vormi sisestatud andmeid;
- reageerida nupuvajutustele;
- arvutada hindu ja summasid;
- muuta veebilehe sisu;
- luua veebirakenduste funktsionaalsust.

JavaScripti kasutatakse ka serveripoolel, näiteks Node.js-i abil. Selles praktikumis käivitame JavaScripti programmi Node.js-i keskkonnas, mitte veebilehitsejas.

### Mis on Node.js?

**Node.js** on keskkond, mis võimaldab JavaScripti koodi käivitada väljaspool veebilehitsejat, näiteks arvutis või serveris.

Kontrollimiseks kirjuta terminali:

```bash
node -v
npm -v
```

Kui kuvatakse versiooninumbrid, on Node.js ja npm tõenäoliselt kasutamiseks valmis.

### Mis on npm?

**npm** on JavaScripti pakettide haldur. Selle abil saab projekti lisada teiste arendajate loodud teeke ja tööriistu. Me kasutame npm-i Jest-i paigaldamiseks.

---

## 3. Mis on funktsioon?

**Funktsioon** on programmi eraldi osa, mis täidab kindlat ülesannet. Funktsioonile võib anda sisendandmeid ehk parameetreid ning funktsioon võib tagastada tulemuse.

Näide:

```javascript
function add(a, b) {
    return a + b;
}
```

Selles näites:
- `function` – märksõna, millega JavaScriptis funktsioon luuakse;
- `add` – funktsiooni nimi;
- `a` ja `b` – parameetrid ehk sisendid;
- `return` – tagastab funktsiooni tulemuse;
- `a + b` – tehtav arvutus.

Funktsiooni käivitamiseks ehk väljakutsumiseks kirjutame nime järele sulud ja anname vajadusel väärtused:

```javascript
add(2, 3);
```

Tulemus on `5`.

### Funktsiooni nimi ja funktsiooni väljakutse

Need ei tähenda päris sama asja:

- `add` – funktsiooni nimi;
- `add(2, 3)` – funktsiooni väljakutse ehk funktsiooni käivitamine;
- `a` ja `b` – parameetrid funktsiooni kirjelduses;
- `2` ja `3` – argumendid, mis antakse funktsioonile väljakutse ajal.

### Milliseid funktsioone selles projektis testime?

Failis `calculator.js` on järgmised funktsioonid:

| Funktsiooni nimi | Mida see teeb? | Näide |
|---|---|---|
| `add(a, b)` | Liidab kaks arvu. | `add(2, 3)` → `5` |
| `subtract(a, b)` | Lahutab teise arvu esimesest. | `subtract(5, 2)` → `3` |
| `multiply(a, b)` | Korrutab kaks arvu. | `multiply(4, 3)` → `12` |
| `divide(a, b)` | Jagab esimese arvu teisega. | `divide(10, 2)` → `5` |
| `isPositive(number)` | Kontrollib, kas arv on suurem kui null. | `isPositive(5)` → `true` |
| `isEven(number)` | Kontrollib, kas arv jagub kahega jäägita. | `isEven(4)` → `true` |
| `getDiscount(price)` | Arvutab hinna pärast 10% allahindlust. | `getDiscount(100)` peaks andma `90` |

`true` tähendab tõene ja `false` tähendab väär.

---

## 4. Mis on ühiktestimine?

**Ühiktestimine** (inglise keeles *unit testing*) on tarkvara testimise viis, mille käigus kontrollitakse programmi väikseid eraldiseisvaid osi, näiteks üksikuid funktsioone.

Näiteks kontrollime, kas:
- `add(2, 3)` tagastab tulemuse `5`;
- `isPositive(-4)` tagastab `false`;
- `isEven(6)` tagastab `true`.

Ühiktesti eesmärk on leida vigu võimalikult vara ja kontrollida, et funktsioon käitub nii, nagu on ette nähtud.

### Miks me teste kirjutame?

Testid aitavad:
- leida programmis vigu;
- kontrollida, kas funktsioon annab õige tulemuse;
- veenduda, et koodi muutmine ei rikkunud varem töötanud funktsionaalsust;
- muuta programmi arendamist turvalisemaks;
- dokumenteerida, kuidas funktsioon peaks töötama.

Oluline: test ei tõesta, et kogu programm on täiesti veatu. Test kontrollib ainult neid olukordi, mille jaoks oleme testi kirjutanud.

---

## 5. Mis on Jest?

**Jest** on JavaScripti testimisraamistik (*testing framework*). See aitab kirjutada, käivitada ja tulemusi näha testide puhul.

Me kasutame Jest-i, sest:
- see sobib JavaScripti funktsioonide testimiseks;
- testide kirjutamine on suhteliselt lihtne;
- see näitab, millised testid läbisid ja millised ebaõnnestusid;
- see võimaldab kontrollida funktsioonide tagastatud väärtusi.

Jest ei ole programmeerimiskeel. JavaScript on keel, milles kirjutame programmi ja testid. Jest on tööriist, millega neid teste käivitame.

### Olulisemad Jest-i käsud

| Käsk | Tähendus |
|---|---|
| `test()` | Määrab ühe testi ja selle, mida kontrollitakse. |
| `expect()` | Määrab väärtuse või tulemuse, mida soovime kontrollida. |
| `.toBe()` | Kontrollib, kas tulemus on täpselt oodatud väärtus. |

Näide:

```javascript
test('Liitmine: 2 + 3 = 5', () => {
    expect(add(2, 3)).toBe(5);
});
```

Mida see tähendab?
1. `test()` loob ühe testi.
2. `'Liitmine: 2 + 3 = 5'` on testi nimi. See kirjeldab, mida kontrollime.
3. `add(2, 3)` käivitab testitava funktsiooni.
4. `expect(...)` võtab funktsiooni tulemuse kontrollimiseks.
5. `.toBe(5)` ütleb, et oodatav tulemus peab olema `5`.

Kui funktsioon tagastab `5`, test läbib. Kui funktsioon tagastab midagi muud, test ebaõnnestub.

### Mis vahe on `test`, `expect` ja `toBe`?

- `test` – mida me testime;
- `expect` – millist tulemust me kontrollime;
- `toBe` – milline tulemus peab olema.

---

## 6. Kuidas test töötab?

Testi kirjutamisel mõtle kolmele sammule:

1. **Arrange (ettevalmistus):** valmistame ette sisendandmed.
2. **Act (tegevus):** käivitame testitava funktsiooni.
3. **Assert (kontroll):** võrdleme saadud tulemust oodatud tulemusega.

Näide:

```javascript
test('Korrutamine: 4 * 3 = 12', () => {
    // Arrange – sisendandmed on 4 ja 3
    // Act – käivitame funktsiooni
    const result = multiply(4, 3);

    // Assert – kontrollime tulemust
    expect(result).toBe(12);
});
```

---

## 7. Projekti failid

Selles projektis on järgmised failid ja kaustad:

```text
unit-testing-practice/
├── README.md
├── calculator.js
├── package.json
├── .gitignore
└── tests/
    └── README.md
```

- `README.md` – see juhend ja teooria.
- `calculator.js` – valmis JavaScripti funktsioonid, mida hakkad testima.
- `package.json` – projekti info, käsud ja vajalikud paketid.
- `.gitignore` – määrab failid ja kaustad, mida GitHubi ei lisata.
- `tests/` – siia lood oma testifaili.

### Kus minu testid asuvad?

Loo kausta `tests` uus fail nimega:

`calculator.test.js`

Failinimes peab olema `.test.js`, et Jest tunneks selle vaikimisi testifailina ära.

Testifaili alguses impordi funktsioonid:

```javascript
const {
    add,
    subtract,
    multiply,
    divide,
    isPositive,
    isEven,
    getDiscount
} = require('../calculator');
```

`require('../calculator')` tähendab, et võtame funktsioonid ühe taseme võrra kõrgemal asuvast failist `calculator.js`.

---

## 8. Kuidas projekt käivitada?

Ava projekti kaust terminalis.

### Samm 1. Paigalda vajalikud paketid

```bash
npm install
```

See paigaldab projektile vajalikud paketid, sealhulgas Jest-i.

### Samm 2. Käivita testid

```bash
npm test
```

Jest otsib projektist testifaile ja käivitab leitud testid.

### Samm 3. Loe tulemust

- **PASS** – test läbis kontrolli.
- **FAIL** – test ebaõnnestus. Tulemust tuleb uurida.
- **Tests: ... passed** – mitu testi läbis.
- **Tests: ... failed** – mitu testi ebaõnnestus.

Kui muudad koodi või teste, käivita `npm test` uuesti.

---

## 9. Sinu praktiline ülesanne

Sulle on antud valmis funktsioonid failis `calculator.js`. Sinu ülesanne on kirjutada nende kontrollimiseks testid.

### Ülesanne A. Kirjuta testid

Loo fail `tests/calculator.test.js`.

Kirjuta iga järgmise funktsiooni kohta vähemalt kaks testi:
- `add`
- `subtract`
- `multiply`
- `divide`
- `isPositive`
- `isEven`

Mõtle erinevatele sisenditele. Näiteks liitmise puhul kontrolli nii positiivseid arve kui ka nulliga liitmist.

### Ülesanne B. Leia viga

Testi funktsiooni `getDiscount(price)`.

Funktsioon peaks arvutama hinna pärast 10% allahindlust. Näiteks:

- algne hind: `100`;
- allahindlus: `10%`;
- õige lõpphind: `90`.

Kirjuta test, mis kontrollib, et `getDiscount(100)` tagastab `90`.

Praegu on funktsioonis tahtlik viga. Kui test ebaõnnestub, uuri faili `calculator.js`, leia vea põhjus ja paranda funktsioon.

### Ülesanne C. Kontrolli tulemust

1. Käivita `npm test`.
2. Paranda kõik ebaõnnestunud testid või funktsioonid.
3. Käivita testid uuesti.
4. Veendu, et kõik testid läbivad.

### Ülesanne D. Esita töö

Lisa GitHubi repositooriumisse:
- muudetud `calculator.js`;
- fail `tests/calculator.test.js`;
- vajalikud projekti failid.

Esitamisel lisa:
1. GitHubi repositooriumi link;
2. ekraanipilt terminalist, kus on näha testide tulemus;
3. lühike vastus: millise vea leidsid funktsioonist `getDiscount` ja kuidas selle parandasid?

---

## 10. Enesekontroll

Vasta pärast praktilise töö tegemist järgmistele küsimustele:

1. Mis on JavaScript?
2. Milleks kasutatakse Node.js-i?
3. Mis on funktsioon?
4. Mis on funktsiooni nimi ja mis on funktsiooni väljakutse?
5. Mis on ühiktestimine?
6. Mis on Jest?
7. Milleks kasutatakse `test()` käsku?
8. Milleks kasutatakse `expect()` ja `.toBe()`?
9. Mida tähendab testitulemus `PASS`?
10. Miks on kasulik kirjutada teste enne või pärast funktsiooni muutmist?

## 10. Enesekontroll
Vastus:
1. Mis on JavaScript?
See on programmeerimiskeel, mida kasutatakse peamiselt veebilehtede interaktiivseks muutmiseks, aga ka serverirakenduste loomiseks
2. Milleks kasutatakse Node.js-i?
See on keskkond, mis võimaldab käivitada JavaScripti koodi väljaspool veebibrauserit (näiteks serverites või sinu arvuti terminalis)
3. Mis on funktsioon?
See on korduvkasutatav koodiplokk, mis täidab kindlat ülesannet, võtab vajadusel vastu sisendandmeid (parameetreid) ja tagastab tulemuse
4. Mis on funktsiooni nimi ja mis on funktsiooni väljakutse?
Funktsiooni nimi on identifikaator, mille abil funktsioon defineeritakse ja ära tuntakse (nt liida)
Funktsiooni väljakutse on käsk, mis paneb selle funktsiooni tööle (nt liida(2, 3))
5. Mis on ühiktestimine (unit testing)?
See on tarkvara testimise viis, kus kontrollitakse programmi kõige väiksemaid osi (nt üksikuid funktsioone) eraldiseisvalt, et veenduda nende õiges töös
6. Mis on Jest?
See on populaarne JavaScripti testimisraamistik (tööriist), millega on lihtne kirjutada ja käivitada automaatteste
7. Milleks kasutatakse test() käsku?
Seda kasutatakse Jestis ühe konkreetse testjuhtumi määratlemiseks ja kirjeldamiseks
8. Milleks kasutatakse expect() ja .toBe()?
expect() võtab vastu väärtuse, mida sinu kood tootis
toBe() võrdleb seda väärtust oodatud tulemusega, et kontrollida, kas need on täpselt võrdsed
9. Mida tähendab testitulemus PASS?
See tähendab, et test läks edukalt läbi – kood töötas täpselt nii, nagu oodati
10. Miks on kasulik kirjutada teste enne või pärast funktsiooni muutmist?
Testid annavad kiire kindlustunde, et muudatused parandasid koodi ega lõhkunud kogemata olemasolevat ja varem töötanud funktsionaalsust

**Pea meeles:** JavaScript on programmeerimiskeel, funktsioon on kontrollitav programmi osa, ühiktestimine on selle osa kontrollimine ning Jest on tööriist, millega teste käivitame.
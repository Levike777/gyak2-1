# React alkalmazások fejlesztése Frontend óra | 4. alkalom

## Miket tanulunk meg ebben a blokkban?

+ Default export/import vagy Named export/import:

	```
    Default:
        Export utasítás:
            export default function Button() {}
        Import utasítás:
            import Button from './Button.js';

    Named:
        Export utasítás:
            export function Button() {}
        Import utasítás:
            import { Button } from './Button.js';
	```
	
+ Komponens és children (type|interface kiegészítéssel)

    ```
    Komponens használata: 
        <Childrenkomponens>
            <h2>Children</h2>
            <Masodikkomponens>
            <Harmadikkomponens>
        </Childrenkomponens>

    Komponens elkészítése:
        type Props = {
            children: string | JSX.Element | JSX.Element[] | ( () => JSX.Element )
        }

        export function Childrenkomponens( {children} : Props ){
            return <>
                <h2>Valamilyen tartalom</h2>
                { children }
            </>
        }    

        Megjegyzés: A komponensben a sorrend nem számít,
        akár többször is meghívható a { children } rész.
	```

+ Komponens, props és interface használata

	```
        // adatszerkezet:
            const Termekek = [
	            'Apple Iphone 16 Pro Max',
	            'Apple Watch Ultra 2'
	        ];

        // komponens meghívása:
            <Termek termeknev={Termekek[0]} ar={600000} />
            <Termek termeknev={Termekek[1]} ar={400000} />

        // interface a komponens elekére:
        	interface TermekProps {
		        termeknev: string;
		        ar: number;
	        }

        // Prop-ok átadása interface használatával
            export function Termek(props: TermekProps){

            // props használata a komponensen belül
		        const nev = props.termeknev;
	```

+ MAP-elés

	```
        <h2>Terméklista</h2>
 	    <ul>
		    {
			    Termekek.map(konyv => <Termek 
                    termeknev={Termekek} 
                    ar={0} 
                    leiras='Nincs' 
                    />
                )
		    }
	    </ul>       
	```

+ Side effect

	```
        let guest = 0;

        function Cup() {
            guest = guest + 1; // hibás kód: mert meglévő változót használunk!
            return <h2>Tea cup for guest #{guest}</h2>;
        }

        export default function TeaSet() {
            return (
                <>
                    <Cup />
                    <Cup />
                    <Cup />
                </>
            );
        }

        Megjegyzés: ezt a részt csak a props-k létjogosultsága miatt hagyom itt.
	```
	
+ Interaktivitás (eseménykezelés):

    ```
    <button onClick={ ()=>{ alert('Ide kattintott!')} }>Kattints ide!</button>
    ```

+ Komponens memória, azaz useState-ek:
    ```
        const [count, setCount] = useState(0)

        <button onClick={ ()=>{ setCount(count => count+1) } }>Növel</button>

        <p>{count}</p>        

        Megjegyzés: typeScript esetén: const [count, setCount] = useState<Number>(0)

    ```

+ Komponens memória és egyszerű űrlapmező:

    ```
        const [name, setName] = useState("");
        <input 
            type="text" 
            placeholder="Név" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
        />

        <p>Név: {name}</p>
    ```
    
+ Lista kezelése useState segítségével:

    ```
        const [items, setItems] = useState([]);
        const [input, setInput] = useState("");

        const addItem = () => {

            if (input) {
                setItems([...items, input]);
                setInput("");
            }
        };

        return (
            <div>
                <input 
                    type="text" 
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    placeholder="Adj hozzá egy elemet" 
                />
                <button onClick={addItem}>Hozzáadás</button>
                <ul>
                    {
                        items.map((item, index) => (
                            <li key={index}>{item}</li>
                            )
                        )
                    }
                </ul>
            </div>
        );
    ```

+ Filterezés:

    ```
        const [items] = useState(['Alma', 'Banán', 'Narancs', 'Körte', 'Szőlő']);
        const [filter, setFilter] = useState('');

        const filteredItems = items.filter(item => 
            item.toLowerCase().includes(filter.toLowerCase())
        );    

        return (
            <div>
                <input 
                type="text" 
                placeholder="Keresés..." 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)} 
                />
                <ul>
                    {
                    filteredItems.map( (item, index) => ( <li key={index}>{item}</li> ) )
                    }
                </ul>
            </div>
        );        
    ```

## FELADATOK useState-tel kapcsolatban:



1. feladat: komponensek létrehozásának gyakorlására:

	Hozz létre egy új Vites React alkalmazást 'ItalReceptek' névvel!<br>

	A feladat az alábbi feltételeknek feleljen meg:

    + **Fejlec** komponens tartalma: &lt;h1&gt;Fűszeres Chai recept!&lt;/h1&gt;
    + **Recept** komponens tartalma:<br>
        A lehetséges kimenet alapján készítse el a komponenst,<br>
        de úgy alakítsa át, hogy a komponensek használatakor<br>
        paraméterekkel (alcím és fő) tudja állítani hány személyre írja át a receptet,
        vagyis újrahasznosítható, paraméterezhető komponenst kell készítenie!
        A mintának megfelelő módon kétszer használja a Recept komponenst!

        Lehetséges kimenet:

        ```
        Fűszeres Chai recept

        Kettő személyre:
            Forraljon fel 2 csésze vizet.
            Adjunk hozzá 2 kanál (tetszőleges) teát és 1 kanál fűszert.
            Adjunk hozzá 1 csésze tejet, hogy felforraljuk, és ízlés szerint cukrot.

        Egy összejövetelre
            Forraljon fel 4 csésze vizet.
            Adjunk hozzá 4 kanál (tetszőleges) teát és 2 kanál fűszert.
            Adjunk hozzá 2 csésze tejet forralni és ízlés szerint cukrot.
        ```
    
    + **Lablec** 

        komponensre vonatkozó utasítások:<br>
        újra felhasználható komponens legyen,<br>
        a lényegi adatokat props-ként kapja meg!<br>

        A komponens részletes tartalma:<br> 
        
        &lt;p&gt;Az oldalt készítette: Gipsz Jakab&lt;/p&gt;<br>
        &lt;p&gt;A készítés dátuma: 2024.09.30.&lt;/p&gt;<br>
        &lt;p&gt;A feladatra fordított idő: XY perc.&lt;/p&gt;<br>    
        &lt;p&gt;Nyilatkozat MI használatáról.<br>
        Nem használtam MI-t a feladatmegoldáshoz.<br>
        vagy:<br>
        A feladatmegoldásban használtam MI-t, a felelősséget vállalom az elkészült tartalmakért.<br>
        Az alábbi részeket készítettem MI-vel:&lt;/p&gt;

        + erre használtam
        + arra használtam
        + pontosan megfogalmazva...

    + **Haladó feladatok:**<br>
        + egészítse ki a feladatot és háttérszín és betűszín megadással
        + hívja meg a komponenst valamilyen ciklussal, amit 1-től ötig kiírja a receptet,<br>
        a háttér- és betűszín ebben az esetben random történjenek
        + hozzon létre egy összetett adatszerkezetet a háttér- és betűszín párokra.<br>
        ebből véletlenszerűen jelenjen meg valamelyik

    + **Középhaladó feladatok:**<br>
        + Készítsen legördülő menüt, amiben megadhatja hány személyre kéri a felhasználó a receptet (1-5)
        + Készítsen egy olyan táblázatot, amiben a háttér- és betűszínek vannak,<br>
        amelyikre kattint, olyan színben jelenjenek meg a kiírt recept kártyák!<br>
        + az oldalt igényesen formázza meg, a képernyőt arányosan használja fel!

-----

2. feladat: useState-re:

    Hozz létre egy új Vites React alkalmazást 'Kapcsolo' névvel!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;Feladat Szövegfüggvényekkel kapcsolatban&lt;/h1&gt;    

    + **ReactKapcsolo** komponens tartalma<br>
    + Készítsen egy egyszerű kapcsolót, amely egy gomb megnyomásával váltogatja az állapotot "Be" és "Ki" között.
    + Keressen az interneten olyan kép párost, ahol kikapcsolt és bekapcsolt állapotban van egy izzó!
        Készítsen egy 'kepBetolto' komponenst, ami props-ként veszi át a kép nevét és a megfelelő képet tölti be!
        (Használhatja a W3school oldaláról az alábbi képet: <br>
        https://www.w3schools.com/js/tryit.asp?filename=tryjs_lightbulb)

    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!

-----

3. feladat: useState gyakorlására:

    Hozz létre egy új Vites React alkalmazást 'colorChanger' névvel!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;Color Changer&lt;/h1&gt;    

    + **ColorChanger** komponens tartalma:<br>
    Készítsen egy olyan komponenst, amely lehetővé teszi a felhasználó számára,<br>
    hogy egy gomb segítségével egy véletlenszerű színt állítson be a háttérhez.<br>
    A háttér színe a gomb minden kattintásakor változzon meg!

    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!

-----

4. feladat: useState-re, újrahasznosítható komponensek létrehozására és szövegkezelő függvények gyakorlásása:

	Hozz létre egy új Vites React alkalmazást 'szovegFuggvenyek' névvel!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;Feladat Szövegfüggvényekkel kapcsolatban&lt;/h1&gt;    

    + **SzovegkezekoFuggvenyek** komponens tartalma<br>

        + hozzon létre egy inputot, amibe szöveget írhat be
        + a beviteli mező alatt hozzon létre egy eredménymegjelenítő mezőt (paragrafust)
        + interaktivitás: billentyűleütés esetén írja ki hány karakternél tart a felhasználó
            + még egy karaktert sem írt be a felhasználó
            + XY számú karaktert írt be a felhasználó
        + készítsen nyomógombot '**Nagybetűs**' felírattal,<br>
            erre kattintva az eredménymegjelenítőben lévő szöveget alakítsa csupa nagybetűssé
        + készítsen nyomógombot '**Kisbetűs**' felírattal,<br>
            erre kattintva az eredménymegjelenítőben lévő szöveget alakítsa csupa nagybetűssé
        + készítsen nyomógombot '**Visszaállít**' felírattal,<br>
            erre kattintva mind az input, mint az eredménymegjelenítőben lévő szöveget állítsa alap helyzetbe
        + az oldalt igényesen formázza meg, a képernyőt arányosan használja fel!

        + haladó szintű feladatok:<br>
            * button: '**Szókezdő nagybetűs**', erre kattintva minden szó nagy kezdőbetűsre alakuljon
            * button: '**Mondatkezdő nagybetűs**',<br>
                erre kattintva az összes szó kisbetűs lesz, a mondat első szava nagybetűs
            * button: '**Szövegirány visszafelé**', erre kattintva a szöveget fordított sorrendben írja ki
            * button: '**Szövegirány normál**.', erre kattintva a szöveget eredeti állapotba írja ki
            * button: '**Szövegirány kapcsoló**', erre kattintva a szöveget normál|visszafelé állapot között képes változtatni

    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!

-----

5. feladat: useState gyakorlására:

    Hozz létre egy új Vites React alkalmazást 'Szamologep' névvel!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;Számológép&lt;/h1&gt;    

    + **Calculator** komponens tartalma:<br>
    Készítsen egy egyszerű számológépet, amely két számot fogad be két bevitel mezőn keresztül,<br>
    és egy művelet választása után kiírja az eredményt.<br>
    A számológép támogatja az összeadást, kivonást, szorzást és osztást.

    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!

    + az oldalt igényesen formázza meg, a képernyőt arányosan használja fel!

-----

6. feladat: useState gyakorlására haladó feladatok:

    Hozz létre egy új Vites React alkalmazást 'ComplexCalculator' névvel!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;ComplexCalculator&lt;/h1&gt;    

    + Feladatleírás:<br>
        * Készítsen komplex számológépet a megadott kép alapján:<br>
        https://www.shutterstock.com/image-vector/calculator-vector-icon-260nw-183959492.jpg 
        * az oldalt igényesen formázza meg, a képernyőt arányosan használja fel!

    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!

-----

7. házi feladat:
    
    Hozz létre egy új Vites React alkalmazást 'SajatTema' névvel!<br>
    A feladat neve az órán kiadott téma legyen!<br>

    + **Fejlec** komponens tartalma: &lt;h1&gt;ComplexCalculator&lt;/h1&gt;    

    + **SajatTemasFeladat** komponens tartalma:<br>
        + az órán kapott témában hozzon létre egy tömböt,<br>
        amiben legalább 5 minta-rekord és rekordonként 5 mező található!
        + Írassa ki egy fejléccel és lábléccel ellátott táblázatban a mintarekordokat!
        + Készítsen kereső mezőt és keresés gombot, tudjon a témára szűrni!
        + Legalább egy fejlécmezőre készítsen toggle tipusú kapcsolót,<br>
        amivel csökkenő, vagy növekvő sorrendbe tudja rendezni listát valós időben!
        + Készítsen új adatok felvételére űrlapot és valósítsa is meg az adatfelvételt!
        + Az adatfelvételnél validációt is készítsen, hibaüzenetekkel!
        + plusz pont jár, ha az egész feladatot igényesen, bootstrap segítségével valósítja meg!
    
    + **Lablec** Hasznosítja újra a korábban elkészített 'Lábléc' komponenst az aktuális adatokkal!
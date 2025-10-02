import { useState } from "react";

export function Recept () {
    const [szemely, setUserName] =  useState<number>(0);
    



    
    return (
        <>

        
        
    <h2>{szemely} Személyre: </h2>
    <input type="text" value={szemely} onChange= { (e) => setUserName(Number(e.target.value))}/>


    <ul>
       <ol>Forraljon fel {szemely * 1} csésze vizet.</ol> 
     <ol>Adjunk hozzá {szemely * 1} kanál (tetszőleges) teát és 1 kanál fűszert.</ol>
     <ol>Adjunk hozzá {szemely * 0.5} csésze tejet, hogy felforraljuk, és ízlés szerint cukrot.</ol>
    </ul>


    <h2>Egy összejövetelre:</h2>

    <ul>
       <ol>Forraljon fel 4 csésze vizet.</ol> 
     <ol>Adjunk hozzá 4 kanál (tetszőleges) teát és 2 kanál fűszert.</ol>
     <ol>Adjunk hozzá 2 csésze tejet, hogy felforraljuk, és ízlés szerint cukrot.</ol>
    </ul>

        </>
    )
}
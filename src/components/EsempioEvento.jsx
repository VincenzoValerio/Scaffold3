import { useState } from "react"

export default function EsempioEvento() {

	function onButtonClick() {
		const nuovoValore = numeroClick + 1
		setnumeroClick(nuovoValore)
		// console.log("Numero di click: ", numeroClick)
	}

	const [numeroClick, setnumeroClick] = useState(3)

	return (
		<div className="component">
			<p>Elemento cliccato {numeroClick} volte</p>
			<div>{numeroClick > 6 ? "Superato" : ""}</div>
			<button onClick={onButtonClick}>Cliccami</button>
		</div>
	)
}
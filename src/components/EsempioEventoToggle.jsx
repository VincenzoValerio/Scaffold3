import { useState } from "react"

export default function EsempioEvento() {

	function onButtonClick() {
		const nuovoValore = !isOpen
		setisOpen(nuovoValore)
	}

	let [isOpen, setisOpen] = useState(false)

	return (
		<div className="component">
			<button onClick={onButtonClick}>Cliccami</button>
			<div>{isOpen ? "Elemento aperto bla bla bla" : ""}</div>
		</div>
	)
}
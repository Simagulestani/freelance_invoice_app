// get saved clients from browser memory

export let clients = JSON.parse(localStorage.getItem("clients"))||[] // it means if local storage is empty use empty arrays instead 
export let invoices = JSON.parse(localStorage.getItem("invoices"))|| []
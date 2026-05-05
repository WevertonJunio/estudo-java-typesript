export function limparpage() {
    (document.getElementById("nome") as HTMLInputElement).value = "";
    (document.getElementById("DatadeNascimento") as HTMLInputElement).value = "";
    (document.getElementById("Telefone") as HTMLInputElement).value = "";
    (document.getElementById("nomepai") as HTMLInputElement).value = "";
    (document.getElementById("nomemae") as HTMLInputElement).value = "";
    (document.getElementById("bar") as HTMLInputElement).value = "";
    (document.getElementById("rua") as HTMLInputElement).value = "";
    (document.getElementById("uf") as HTMLSelectElement).value = "";
    (document.getElementById("cidade") as HTMLSelectElement).value = "";


    ;(window as any).linhaEditando = null
}
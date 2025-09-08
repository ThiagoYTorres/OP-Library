const addLivro = document.querySelector('.criarLivro')
const estante = document.querySelector('.estante')
const reset = document.querySelector('.reset')
const myLibrary = [];
// Criar o livro
const nomeLivro = document.querySelector('#nome')
const autorLivro = document.querySelector('#autor')
const paginasLivro = document.querySelector('#paginas')
const apagarLivro = document.querySelector('.apagarLivro')
// Modal
const fecharModal = document.querySelector('.fechar')
const abrirModal = document.querySelector('.abrirmodal')
const modal = document.querySelector('.book')
const bod = document.querySelector('.conteudo')

// Cria a classe livro + this.nome dos atributos, e no argumento da classe construtora
// Onde serão definidos dinamicamente os atributos
function Book(nome,autor,paginas) {
    this.nome = nome
    this.autor = autor
    this.paginas = paginas
    this.id = crypto.randomUUID()
}



// O valor dos inputs serão colocados dentro do argumento de new Book para criar um objeto do tipo 
// Book
function addBookToLibrary() {
    myLibrary.push(new Book( nomeLivro.value, autorLivro.value, paginasLivro.value ))
}

addLivro.addEventListener('click', (e)=>{
    e.preventDefault()
    addBookToLibrary()
    displayBook()
})

function displayBook(){
    estante.innerHTML = ''
    myLibrary.forEach((livro,index) => {

        const livroN = document.createElement('div')
        livroN.classList.add('livroadd')

        const livroConteudo = document.createElement('p')
        livroConteudo.innerHTML = `
        <h5 class='l'>LIVRO ${index + 1}</h5>
        <p>Nome: ${livro.nome}</p>
        <p>Autor: ${livro.autor}</p> 
        <p>Paginas: ${livro.paginas}</p>
        `
        

        const remove = document.createElement('button')
        remove.classList.add('removeBook')
        remove.textContent = 'REMOVE BOOK'

        remove.addEventListener('click' ,()=>{
            console.log(livro,index) 
            myLibrary.splice(index,1) 
            displayBook()
        })
        estante.appendChild(livroN)
        livroN.appendChild(livroConteudo)
        livroN.appendChild(remove)
    })
}

reset.addEventListener('click', ()=>{
    estante.innerHTML = ''
})

abrirModal.addEventListener('click', ()=>{
    modal.classList.toggle('modal')
    bod.classList.toggle('blur')
})

fecharModal.addEventListener('click', ()=>{
    modal.classList.toggle('modal')
    bod.classList.toggle('blur')
})

const Arrayteste = ['A','B','C','D']
Arrayteste.splice(1, Arrayteste.length)
console.log(Arrayteste)
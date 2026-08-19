// ==========================================================
// BANNER DE PRODUTOS
// ==========================================================

const botaoAnterior = document.getElementById("anterior");
const botaoProximo = document.getElementById("proximo");

const itensBanner = document.querySelectorAll(".item-banner");
const pontosBanner = document.querySelectorAll(".ponto");
const numeroBanner = document.querySelector(".numero-banner");

let indiceAtivo = 0;
let intervaloBanner;

// Atualiza o slide do banner
function atualizarBanner(direcao) {
	itensBanner[indiceAtivo].classList.remove("ativo");
	pontosBanner[indiceAtivo].classList.remove("ativo");
	
	if(direcao > 0) {
		indiceAtivo++;
		
		if(indiceAtivo >= itensBanner.length) {
			indiceAtivo = 0;
		}
	} else {
		indiceAtivo--;
		
		if(indiceAtivo < 0) {
			indiceAtivo = itensBanner.length - 1;
		}
	}
	
	itensBanner[indiceAtivo].classList.add("ativo");
	pontosBanner[indiceAtivo].classList.add("ativo");
	
	numeroBanner.textContent = String(indiceAtivo + 1).padStart(2, "0");
	
	reiniciarTemporizador();
}

// Inicia a troca automática
function iniciarTemporizador() {
	intervaloBanner = setInterval(() => {
		atualizarBanner(1);
	}, 5000);
}

// Reinicia o tempo quando o usuário clica nas setas
function reiniciarTemporizador() {
	clearInterval(intervaloBanner);
	iniciarTemporizador();
}

botaoAnterior.addEventListener("click", () => {
	atualizarBanner(-1);
});

botaoProximo.addEventListener("click", () => {
	atualizarBanner(1);
});

// Permite clicar diretamente nos indicadores
pontosBanner.forEach((ponto, indice) => {
	ponto.addEventListener("click", () => {
		itensBanner[indiceAtivo].classList.remove("ativo");
		pontosBanner[indiceAtivo].classList.remove("ativo");
		
		indiceAtivo = indice;
		
		itensBanner[indiceAtivo].classList.add("ativo");
		pontosBanner[indiceAtivo].classList.add("ativo");
		numeroBanner.textContent = String(indiceAtivo + 1).padStart(2, "0");
		
		reiniciarTemporizador();
	});
});

iniciarTemporizador();

// ==========================================================
// PESQUISA DE PRODUTOS
// ==========================================================

const campoPesquisa = document.getElementById("campo-pesquisa");
const cardsProdutos = document.querySelectorAll(".card-produto");
const mensagemNenhumProduto = document.getElementById("nenhum-produto");

campoPesquisa.addEventListener("input", () => {
	const textoPesquisa = campoPesquisa.value
		.toLowerCase()
		.trim();
		
	let quantidadeEncontrada = 0;
	
	cardsProdutos.forEach((card) => {
		const nomeProduto = card.dataset.produto.toLowerCase();
		
		if(nomeProduto.includes(textoPesquisa)) {
			card.style.display = "";
			quantidadeEncontrada++;
		} else {
			card.style.display = "none";
		}
	});
	
	mensagemNenhumProduto.style.display = 
		quantidadeEncontrada === 0 ? "block" : "none"; 
});

// ==========================================================
// MENU MOBILE
// ==========================================================

const botaoMenu = document.getElementById("botao-menu");
const menuMobile = document.getElementById("menu-mobile");

botaoMenu.addEventListener("click", () => {
	menuMobile.classList.toggle("aberto");
});

const linksMenu = menuMobile.querySelectorAll("a");

linksMenu.forEach((link) => {
	link.addEventListener("click", () => {
		menuMobile.classList.remove("aberto");
	});
});

// ==========================================================
// PAUSA O BANNER QUANDO O MOUSE ESTÁ SOBRE ELE
// ==========================================================

const areaBanner = document.getElementById("banner");

areaBanner.addEventListener("mouseenter", () => {
	clearInterval(intervaloBanner);
});

areaBanner.addEventListener("mouseleave", () => {
	iniciarTemporizador();
});
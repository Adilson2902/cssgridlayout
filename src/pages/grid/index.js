import { useState } from 'react'
import './grid.css'
import { Link } from 'react-router-dom'
import Logo from '../../assets/brafe.png'
import foto1 from '../../assets/cafe-1.jpg'
import foto2 from '../../assets/cafe-2.jpg'
import foto3 from '../../assets/botafogo.jpg'
import foto4 from '../../assets/iguatemi.jpg'
import foto5 from '../../assets/mineirao.jpg'

function Grid(){
    const [message, setMessage] = useState("")
    function preview(event) {
        event.preventDefault()
        setMessage("E-mail válido. Este exemplo não envia dados.")
    }

    return(
        <div className="div-trol">
        <header className="menu-grid">
            <div className="container-grid">
          <Link className="menu-logo-grid grid-4" to='/'> <img src={Logo} alt="Brafé" /> </Link>
     
            <nav className="menu-nav-grid grid-8">
                <ul >
                    <li>  <a className="linki" href="#sobre">Sobre</a></li>
                    <li>  <a className="linki" href="#produtos">Cafés</a></li>
                    <li>  <a className="linki" href="#locais">Lojas</a></li>
                    <li>  <a className="linki" href="#assine">Newsletter</a></li>
                </ul>
            </nav>
            </div>
        </header>
         <main className="intro-grid ">
             <h1>Cafés com a cara <br/>do Brasil</h1>
             <p>Direto das fazendas de Minas Gerais</p>
         </main>
     
             <section id="sobre" className="sobre-grid  container-grid">
                 <h2>Uma Mistura de</h2>
     
                 <div >
                     <div className="sobre-item-grid grid-6">
                         <img src={foto1} alt="Café da casa" />
                         <h3>amor</h3>
                     </div>
                     <div className="sobre-item-grid grid-6">
                         <img src={foto2} alt="Preparo do café" />
                         <h3>perfeição</h3>
                     </div>
                 </div>
                 <p>O café é uma bebida produzida a partir de grãos torrados do fruto cafeeiro.
                     É servidor tradicionalmente quente, mas também pode ser consumido gelado.Ele É
                     um estimulante, por possuir cafeína - geralmente 80 a 140mg para cada 207ml dependendo
                     do método de preparação
                 </p>
     
             </section>
             <section id="produtos" className="produtos-grid">
                 <div className="container-grid">
                     <div className="produtos-item-grid grid-4">
     
                         <h2 className="produtos-paulista-grid ">Paulista</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                     <div className="produtos-item-grid grid-4">
                         <h2 className="produtos-carioca-grid ">Carioca</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                     <div className="produtos-item-grid grid-4">
                         <h2 className="produtos-mineiro-grid ">Mineiro</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                 </div>
                 <a href="#locais" className="produtos-btn-grid">Ver lojas</a>
     
             </section>
             <section id="locais" className="locais-grid " >
                 <div className="locais-item-grid container-grid ">
                 <div className="grid-6">
                     <img src={foto3} alt="Loja de Botafogo" /> 
                     </div>   
                     <div className="grid-6">
                         <h2>Botafogo</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-grid" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Botafogo">Buscar no mapa</a>
                     </div>
     
                 </div>
                 <div className="locais-item-grid container-grid">
                     <div className="grid-6">
                     <img src={foto4} alt="Loja do Iguatemi" />
                     </div>    
                     <div className="grid-6">
                         <h2>Iguatemi</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-grid" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Iguatemi">Buscar no mapa</a>
                     </div>
     
                 </div>
                 <div className="locais-item-grid container-grid">
                 <div className="grid-6">
                     <img src={foto5} alt="Loja do Mineirão" />
                     </div>    
                     <div className="grid-6">
                         <h2>Mineirão</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-grid" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Mineirão">Buscar no mapa</a>
                     </div>
     
                 </div>
             </section>
     
             <section id="assine" className="assine-grid">
     
                 <div className="container-grid">
                     <div className="assine-info-grid grid-6">
                         <h2>Assine Nossa Newsletter</h2>
                         <p>promoções e eventos mensais</p>
                     </div>
                     <form className="grid-6" onSubmit={preview} onChange={() => setMessage("")}> 
                         <label htmlFor="email">E-mail</label>
                         <input id="email" type="email" autoComplete="email" required aria-label="E-mail de demonstração" placeholder="Digite seu e-mail" />
                         <button type="submit">Validar</button>
                     </form>
                <p className="notice" role="status">{message}</p>
                 </div>
             </section>
     
             <footer className="footer-grid">
                 <div className="container-grid">
                 <div className="grid-8">
                     <p>Este é um projeto da origamid. Mais em origamid.com<br></br>
                     Praia do Botafogo,300,5 andar , Botafogo - RJ
                     </p>
                     </div>
                     <div className="grid-4">
                     <img src={Logo} alt="Brafé" />
                     </div>
                 </div>
             </footer>
     
        </div>
    )
}




export default Grid

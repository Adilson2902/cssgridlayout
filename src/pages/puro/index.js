import { useState } from 'react'
import { Link } from 'react-router-dom'
import './puro.css'
import Logo from '../../assets/brafe.png'
import foto1 from '../../assets/cafe-1.jpg'
import foto2 from '../../assets/cafe-2.jpg'
import foto3 from '../../assets/botafogo.jpg'
import foto4 from '../../assets/iguatemi.jpg'
import foto5 from '../../assets/mineirao.jpg'
function Puro(){
    const [message, setMessage] = useState("")
    function preview(event) {
        event.preventDefault()
        setMessage("E-mail válido. Este exemplo não envia dados.")
    }

return(
    <div>
   <header className="header menu">
       <div className="menu-container">
     <Link className="menu-logo" to='/'> <img src={Logo} alt="Brafé" /> </Link>

       <nav className="menu-nav">
           <ul className="">
               <li>  <a className="linki" href="#sobre">Sobre</a></li>
               <li>  <a className="linki" href="#produtos">Cafés</a></li>
               <li>  <a className="linki" href="#locais">Lojas</a></li>
               <li>  <a className="linki" href="#assine">Newsletter</a></li>
           </ul>
       </nav>
       </div>
   </header>
    <main className="intro">
        <h1>Cafés com a cara <br/>do Brasil</h1>
        <p>Direto das fazendas de Minas Gerais</p>
    </main>

        <section id="sobre" className="sobre">
            <h2>Uma Mistura de</h2>

            <div className="sobre-container">
                <div className="sobre-item">
                    <img src={foto1} alt="Café da casa" />
                    <h3>amor</h3>
                </div>
                <div className="sobre-item">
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
        <section id="produtos" className="produtos">
            <div className="produtos-container">
                <div className="produtos-item">

                    <h2 className="produtos-paulista">Paulista</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha
                        e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                        Castelo Branco trouxe mudas do Pará
                    </p>
                </div>
                <div className="produtos-item">
                    <h2 className="produtos-carioca">Carioca</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha
                        e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                        Castelo Branco trouxe mudas do Pará
                    </p>
                </div>
                <div className="produtos-item">
                    <h2 className="produtos-mineiro">Mineiro</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha
                        e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                        Castelo Branco trouxe mudas do Pará
                    </p>
                </div>
            </div>
            <a href="#locais" className="produtos-btn">Ver lojas</a>

        </section>
        <section id="locais" className="locais" >
            <div className="locais-item">
                <img src={foto3} alt="Loja de Botafogo" />    
                <div>
                    <h2>Botafogo</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                        1800 e 1850,tentou-se o cultivo
                    </p>
                    <a className="locais-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Botafogo">Buscar no mapa</a>
                </div>

            </div>
            <div className="locais-item">
                <img src={foto4} alt="Loja do Iguatemi" />    
                <div>
                    <h2>Iguatemi</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                        1800 e 1850,tentou-se o cultivo
                    </p>
                    <a className="locais-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Iguatemi">Buscar no mapa</a>
                </div>

            </div>
            <div className="locais-item">
                <img src={foto5} alt="Loja do Mineirão" />    
                <div>
                    <h2>Mineirão</h2>
                    <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                        1800 e 1850,tentou-se o cultivo
                    </p>
                    <a className="locais-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Mineirão">Buscar no mapa</a>
                </div>

            </div>
        </section>

        <section id="assine" className="assine">

            <div className="assine-container">
                <div className="assine-info">
                    <h2>Assine Nossa Newsletter</h2>
                    <p>promoções e eventos mensais</p>
                </div>
                <form onSubmit={preview} onChange={() => setMessage("")}>
                    <label htmlFor="email">E-mail</label>
                    <input id="email" type="email" autoComplete="email" required aria-label="E-mail de demonstração" placeholder="Digite seu e-mail" />
                    <button type="submit">Validar</button>
                </form>
                <p className="notice" role="status">{message}</p>
            </div>
        </section>

        <footer className="footer">
            <div className="footer-container">
                <p>Este é um projeto da origamid. Mais em origamid.com<br></br>
                Praia do Botafogo,300,5 andar , Botafogo - RJ
                </p>
                <img src={Logo} alt="Brafé" />
            </div>
        </footer>

   </div>
)
}



export default Puro

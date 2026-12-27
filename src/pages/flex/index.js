import { useState } from 'react'
import './flex.css'
import Logo from '../../assets/brafe.png'
import foto1 from '../../assets/cafe-1.jpg'
import foto2 from '../../assets/cafe-2.jpg'
import foto3 from '../../assets/botafogo.jpg'
import foto4 from '../../assets/iguatemi.jpg'
import foto5 from '../../assets/mineirao.jpg'
import { Link } from 'react-router-dom'


function Flex(){
    const [message, setMessage] = useState("")
    function preview(event) {
        event.preventDefault()
        setMessage("E-mail válido. Este exemplo não envia dados.")
    }



    return(
       <div>
            <header className="menu-flex">
            <div className="container-flex" >
          <Link className="menu-logo-flex" to='/'> <img src={Logo} alt="Brafé" /> </Link>
     
            <nav className="menu-nav-flex">
                <ul >
                    <li>  <a className="linki" href="#sobre">Sobre</a></li>
                    <li>  <a className="linki" href="#produtos">Cafés</a></li>
                    <li>  <a className="linki" href="#locais">Lojas</a></li>
                    <li>  <a className="linki" href="#assine">Newsletter</a></li>
                </ul>
            </nav>
            </div>
        </header>
         <main className="intro-flex ">
             <h1>Cafés com a cara <br/>do Brasil</h1>
             <p>Direto das fazendas de Minas Gerais</p>
         </main>
     
             <section id="sobre" className="sobre-flex">
                 <h2>Uma Mistura de</h2>
     
                 <div className="container-flex">
                     <div className="sobre-item-flex">
                         <img src={foto1} alt="Café da casa" />
                         <h3>amor</h3>
                     </div>
                     <div className="sobre-item-flex">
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
             <section id="produtos" className="produtos-flex">
                 <div className="container-flex">
                     <div className="produtos-item-flex">
     
                         <h2 className="produtos-paulista-flex ">Paulista</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                     <div className="produtos-item-flex">
                         <h2 className="produtos-carioca-flex ">Carioca</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                     <div className="produtos-item-flex">
                         <h2 className="produtos-mineiro-flex ">Mineiro</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha
                             e, entre 1800 e 1850,tentou-se o cultivo outras regiões: o João Alberto
                             Castelo Branco trouxe mudas do Pará
                         </p>
                     </div>
                 </div>
                 <a href="#locais" className="produtos-btn-flex">Ver lojas</a>
     
             </section>
             <section id="locais" className="locais-flex " >
                 <div className="locais-item-flex container-flex">
                 <div className="locais-img-flex">
                     <img src={foto3} alt="Loja de Botafogo" /> 
                     </div>   
                     <div className="locais-info-flex">
                         <h2>Botafogo</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-flex " href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Botafogo">Buscar no mapa</a>
                     </div>
     
                 </div>
                 <div className="locais-item-flex container-flex">
                     <div className="locais-img-flex">
                     <img src={foto4} alt="Loja do Iguatemi" />
                     </div>    
                     <div className="locais-info-flex">
                         <h2>Iguatemi</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-flex" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Iguatemi">Buscar no mapa</a>
                     </div>
     
                 </div>
                 <div className="locais-item-flex container-flex">
                 <div className="locais-img-flex">
                     <img src={foto5} alt="Loja do Mineirão" />
                     </div>    
                     <div className="locais-info-flex">
                         <h2>Mineirão</h2>
                         <p>As condições climaticas não eram as melhores nessa primeira escolha e, entre
                             1800 e 1850,tentou-se o cultivo
                         </p>
                         <a className="locais-btn-flex" href="https://www.google.com/maps/search/?api=1&amp;query=Braf%C3%A9+Mineirão">Buscar no mapa</a>
                     </div>
     
                 </div>
             </section>
     
             <section id="assine" className="assine-flex">
     
                 <div className="container-flex">
                     <div className="assine-info-flex">
                         <h2>Assine Nossa Newsletter</h2>
                         <p>promoções e eventos mensais</p>
                     </div>
                     <form className="" onSubmit={preview} onChange={() => setMessage("")}> 
                         <label htmlFor="email">E-mail</label>
                         <input id="email" type="email" autoComplete="email" required aria-label="E-mail de demonstração" placeholder="Digite seu e-mail" />
                         <button type="submit">Validar</button>
                     </form>
                <p className="notice" role="status">{message}</p>
                 </div>
             </section>
     
             <footer className="footer-flex">
                 <div className="container-flex">
                
                     <p>Este é um projeto da origamid. Mais em origamid.com<br></br>
                     Praia do Botafogo,300,5 andar , Botafogo - RJ
                     </p>
                  
                     <div className="footter-img-flex">
                     <img src={Logo} alt="Brafé" />
                     </div>
                 </div>
             </footer>
     
       </div>
    )


}


export default Flex

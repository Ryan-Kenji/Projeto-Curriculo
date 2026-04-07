import fotoPerfil from './logo.svg'
import './App.css'
function App() {
  return (
    <div>
     <header>
    <h1> Olá seja bem-vindo ao meu Curriculo Virtual</h1>
    <img src={fotoPerfil}></img>
    <h2>Ryan Kenji</h2>
      </header> 

      <main>
        <section>
          <h2>Objetivo: Quero Adquerir  conhecimentos em investimentos/empreendedorismo</h2>
        </section>
         <section>
         <h1> Dados para contato</h1>
         <h2>Ryan Kenji</h2>
         <p>44 99754-4412</p>
         <p>E-mail: ryan.nishimura.melo@escola.pr.gov.br</p>
         <p>Linkdin: https://www.linkedin.com/in/ryan-kenji-337512355?utm_source=share_via&utm_content=profile&utm_medium=member_android</p>
         <p>GitHub: https://github.com/Ryan-Kenji</p>
         </section>
       
       <section>
          <h1>Formação</h1>
          <div>
            <article>
              <h2>Ensino médio Profissionalizante em Desenvolvimento de Sistemas</h2>
              <p>Instituição: Colégio Santa Maria Goretti</p>
              <p>Ano de Conclusão: 2027</p>
            </article>
          </div>
       </section>
       <section>
        <h1>Experiencia Profissional</h1>
        <div>
          <article>
            <h2>empresa: Agricase Maringá</h2>
            <p>Função/cargo: Auxialiar Administrativo</p>
            <p>Periodo: desde  2026</p>
          </article>
        </div>
       </section>
       


      </main>

      <footer>
        <div>Desenvolvido por Ryan Kenji</div>
      </footer>
    </div>
  );
}

export default App;

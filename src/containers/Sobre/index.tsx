import Titulo from '../../components/Titulo'
import Paragrafo from '../../components/Paragrafo'
import { GithubSecao } from './styles'

const Sobre = () => (
  <section>
    <Titulo fontSize={16}>Sobre mim</Titulo>
    <Paragrafo tipo="principal">
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquid odit
      suscipit, corrupti ullam nostrum asperiores exercitationem error amet
      quibusdam veritatis, vel voluptate. Enim dolores deleniti ad autem esse,
      possimus ipsa.
    </Paragrafo>
    <GithubSecao>
      <img
        src="https://github-readme-stats.vercel.app/api?username=brunocarvalho0612&show_icons=true&theme=dracula&include_all_commits=true&count_private=true"
        alt="GitHub stats de Bruno Carvalho"
      />
      <img
        src="https://github-readme-stats.vercel.app/api/top-langs/?username=brunocarvalho0612&layout=compact&langs_count=7&theme=dracula"
        alt="Linguagens mais usadas no GitHub"
      />
    </GithubSecao>
  </section>
)

export default Sobre

import ProjectCta from "../components/ProjectCta";
import { pageMeta } from "../seo";

export const meta = () =>
  pageMeta({
    path: "/innovations",
    title: "Concevoir un bâtiment d'élevage en montagne | Stab'Alp",
    description:
      "Grange à l'étage, fosse sous la fumière, caillebotis : comment la pente et le manque de place façonnent un bâtiment d'élevage en montagne.",
  });

export default function Innovations() {
    return (
      <>
      <section className="bloc texte">
        <h1>Concevoir un bâtiment d'élevage en montagne</h1>
        <h2>Des références...</h2>
        <p>
          Un bâtiment agricole est toujours réalisé sur la base de références
          établies par les organismes de développement comme les Chambres
          d&apos;Agriculture ou l&apos;Institut de l&apos;Élevage. De nombreuses
          publications existent sous la forme de livres très complets ou
          d&apos;articles dans la presse agricole ou sur le web.
        </p>
        <h2>... adaptées à un contexte</h2>
        <p>
          Toutefois, chaque cas est différent, car un bâtiment va voir sa
          configuration varier d&apos;abord en fonction de ce qu&apos;on y produit
          (élevage, stockage, transformation), de la taille de l&apos;atelier, de
          l&apos;orientation du terrain par rapport au soleil et aux vents
          dominants, de la pente de la parcelle, des accès, des règles de distance
          à respecter par rapport au voisinage ou aux cours d&apos;eau... Bref, un
          bâtiment agricole est rarement l&apos;exact semblable de celui du voisin
          ou d&apos;un plan repris sur une publication. Et la montagne est le
          parfait exemple de toutes ces contraintes qui font qu&apos;un bâtiment
          réussi est forcément adapté au site.
        </p>
        <h2>... où l&apos;innovation a toute sa place</h2>
        <p>
          Pour concevoir un bâtiment agricole, il faut donc bénéficier de
          références et s&apos;adapter au site. C&apos;est pourquoi on retrouve en
          montagne des stabulations avec des granges à l&apos;étage ou des fosses
          à purin sous les fumières (ce qui ne se fait plus depuis la deuxième
          moitié du siècle précédent dans des régions d&apos;élevage au relief peu
          accidenté ou là où on dispose de beaucoup de place). Ces organisations
          que je ne comprenais pas quand j&apos;ai débarqué de ma Vendée natale
          relèvent aujourd&apos;hui pour moi de l&apos;évidence. C&apos;est donc
          en montagne qu&apos;on retrouve des bâtiments aux conditions de travail
          difficiles et d&apos;autres parmi les plus efficaces.
        </p>
        <p>
          Ainsi, puisqu&apos;on manque de place pour faire la fosse à purin
          ailleurs que sous la plateforme, pourquoi ne pas y mettre des
          caillebotis pour favoriser l&apos;égouttage du fumier. On peut aussi
          créer des caniveaux sous la chaîne à fumier ou sous l&apos;axe du
          racleur pour séparer les jus des bouses dans le bâtiment ce qui évite
          d&apos;obtenir un fumier trop mou. Il existe aujourd&apos;hui des
          pailleuses automatiques qui permettent de fait un paillage fréquent et
          très bien réparti.
        </p>
        </section>
        <ProjectCta title="Votre terrain a ses contraintes ?" />
      </>
    );
  }
  
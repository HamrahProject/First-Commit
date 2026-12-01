import ContributorCard from "./ContributorCard";
export default function ContributorList(){
    return(
        <div className="contributors-list">
        <ContributorCard name="Yasaman" lastName="Nasiri" image="" slug="yasaman-nasiri" />
        <ContributorCard name="Mahsa" lastName="Mousavinia" image="" slug="mahsa-mousavinia" />
        <ContributorCard name="Elina" lastName="Hozhabri" image="" slug="elina-hozhabri" />
        <ContributorCard name="Sara" lastName="Moradkhani" image="" slug="sara-moradkhani" />
        </div>
    )

}
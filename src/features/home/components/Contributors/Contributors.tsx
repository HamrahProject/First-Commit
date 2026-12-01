
import ContactCard from "./ContactCard";
import ContributorsHeader from "./ContributorsHeader";
import ContributorList from "./ContributorsList";
import TeamIntro from "./TeamIntro";

export default function Contributors() {
    return (
        <>
            <ContributorsHeader />
            <TeamIntro />
            <ContactCard />
            <ContributorList />
        </>
    )
}
import { CardContainer } from "../components/CardContainer";

export const LatestPhones = ({ handleRecentPhones }) => {
  return (
    <>
      <h2>LatestPhones Page</h2>
      <CardContainer
        url={"https://phone-specs-api.vercel.app/latest"}
        handleRecentPhones={handleRecentPhones}
      ></CardContainer>
    </>
  );
};

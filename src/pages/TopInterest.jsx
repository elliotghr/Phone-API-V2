import { CardContainer } from "../components/CardContainer";

export const TopInterest = () => {
  return (
    <>
      <h2>Top Interest Page</h2>
      <CardContainer
        url={"https://phone-specs-api.vercel.app/top-by-interest"}
      ></CardContainer>
    </>
  );
};

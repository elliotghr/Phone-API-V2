import { CardContainer } from "../components/CardContainer";

export const TopInterest = ({ data, setData }) => {
  return (
    <>
      <h2>Top Interest Page</h2>
      <CardContainer data={data} setData={setData}></CardContainer>
    </>
  );
};

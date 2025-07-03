import { CardContainer } from "../components/CardContainer";

export const LatestPhones = ({ data, setData }) => {
  return (
    <>
      <h2>LatestPhones Page</h2>
      <CardContainer
        data={data}
        setData={setData}
        url={"https://phone-specs-api.vercel.app/latest"}
      ></CardContainer>
    </>
  );
};

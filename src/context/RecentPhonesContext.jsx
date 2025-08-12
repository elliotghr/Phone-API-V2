import { createContext, useState } from "react";

const RecentPhonesContext = createContext();

const recentPhonesInitial = localStorage.getItem("recentPhones")
  ? JSON.parse(localStorage.getItem("recentPhones"))
  : [];

export const RecentPhonesProvider = ({ children }) => {
  const [recentPhones, setRecentPhones] = useState(recentPhonesInitial);

  const handleRecentPhones = (phones) => {
    setRecentPhones((prevPhones) => {
      const isPhoneExist = prevPhones.some(
        (phone) => phone.slug === phones.slug
      );
      if (isPhoneExist) return prevPhones;

      const updatedPhones = [phones, ...prevPhones];
      if (updatedPhones.length > 6) updatedPhones.pop();

      localStorage.setItem("recentPhones", JSON.stringify(updatedPhones));

      return updatedPhones;
    });
  };

  const data = {
    recentPhones,
    handleRecentPhones,
  };

  return (
    <RecentPhonesContext.Provider value={data}>
      {children}
    </RecentPhonesContext.Provider>
  );
};

export default RecentPhonesContext;

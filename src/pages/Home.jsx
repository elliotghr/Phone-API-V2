import { useContext } from "react";
import { Card } from "../components/Card";
import RecentPhonesContext from "../context/RecentPhonesContext";
import "./Home.css";

export const Home = () => {
  const { recentPhones, handleRecentPhones } = useContext(RecentPhonesContext);
  return (
    <>
      <section className="home-content">
        <section className="phone-content">
          <h2>Home Page</h2>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Inventore
            labore libero modi debitis impedit, eveniet, aliquid sapiente dolor
            soluta, similique ea qui eaque velit dolore delectus consectetur.
            Pariatur, debitis numquam?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            voluptatibus, cumque, quod, veritatis voluptates quibusdam
            distinctio asperiores doloremque deleniti, unde incidunt. Doloribus
            cumque, quod, veritatis voluptates quibusdam distinctio asperiores
            doloremque deleniti, unde incidunt.
          </p>
          <img src="path/to/image.jpg" alt="Description of image" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam
            voluptatibus, cumque, quod, veritatis voluptates quibusdam
            distinctio asperiores doloremque deleniti, unde incidunt. Doloribus
            cumque, quod, veritatis voluptates quibusdam distinctio asperiores
            doloremque deleniti, unde incidunt.
          </p>
        </section>
        <section className="recent-phones">
          <h3>Recently Viewed Phones</h3>
          {recentPhones.length > 0 ? (
            <ul>
              {recentPhones.map((phone) => (
                <li key={phone.slug}>
                  <Card {...phone} handleRecentPhones={handleRecentPhones} />
                </li>
              ))}
            </ul>
          ) : (
            <p>No recently viewed phones.</p>
          )}
        </section>
      </section>
    </>
  );
};

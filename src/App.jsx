import Header from "./assets/components/Header";
import Numbers from "./assets/components/Numbers";
import TeamMembers from "./assets/components/Team";
import img2 from "./assets/download.jpeg";

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="numbers">
          <div className="container">
            <div className="row">
              <div className="col">
                <Numbers iconName="test name" team="development" title="45" />
              </div>

              <div className="col">
                <Numbers iconName="code" team="design" title="30" />
              </div>

              <div className="col">
                <Numbers iconName="rocket" team="marketing" title="20" />
              </div>
              <div className="col">
                <Numbers
                  iconName="test name 4"
                  team="development"
                  title="105"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="TeamMembers">
          <div className="container">
            <div className="row">
              <div className="col">
                <TeamMembers
                  img={img2}
                  title="Anna Smith"
                  paragraph="Backend Developer"
                  description="Node.js expert"
                  icon="🔥"
                />
              </div>
              <div className="col">
                <TeamMembers
                  img={img3}
                  title="Mark Lee"
                  paragraph="UI/UX Designer"
                  description="Design systems lover"
                  icon="🎨"
                />
              </div>
              <div className="col">
                <TeamMembers
                  img={img4}
                  title="Sara Ali"
                  paragraph="Full Stack"
                  description="React + Node developer"
                  icon="🚀"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;

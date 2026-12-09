import React, { useState, useEffect } from "react";
import { portfolioData } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Services from "./components/Services";
import About from "./components/About";
import ResumeModal from "./components/ResumeModal";
import ContactFooter from "./components/ContactFooter";

function App() {
  const [darkMode, setDarkMode] = useState(
    Boolean(portfolioData.darkModeDefault)
  );
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const socialsList = Array.isArray(portfolioData.socials)
    ? portfolioData.socials
    : [];

  const emailSocial = socialsList.find(
    (s) =>
      s?.title?.toLowerCase() === "email" ||
      (typeof s?.link === "string" && s.link.startsWith("mailto:"))
  );

  const contactEmail =
    portfolioData.email ||
    (emailSocial?.link
      ? emailSocial.link.replace(/^mailto:/i, "")
      : "hafsaabrar56@gmail.com");

  return (
    <>
      <Navbar
        name={portfolioData.name}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main>
        <Hero
          data={portfolioData}
          onOpenResume={() => setIsResumeOpen(true)}
        />
        <Projects projects={portfolioData.projects || []} />
        <Services services={portfolioData.services || []} />
        <About
          aboutText={portfolioData.aboutpara}
          resume={portfolioData.resume}
        />
      </main>

      <ContactFooter
        name={portfolioData.name}
        email={contactEmail}
        socials={socialsList}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        name={portfolioData.name}
        resume={portfolioData.resume}
      />
    </>
  );
}

export default App;
import Contact from "@/components/sections/Contact";
export const metadata = { title: "Contact | Nanthish S" };
export default function Reach() {
  return (
    <main className="folio wrap">
      <span className="kicker">Tamil Nadu, India</span>
      <h1>Let’s work together.</h1>
      <p>
        For an internship, include the role and dates. For a project or
        workshop, tell me about your audience and what you want to build.
      </p>
      <section className="blockSection">
        <div className="entry contact">
          <div>
            <h2>Contact Nanthish</h2>
            <a href="mailto:nanthishvaran17@gmail.com">
              nanthishvaran17@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/nanthish-s/">LinkedIn ↗</a>
            <a href="https://github.com/nanthishvaran17">GitHub ↗</a>
            <a href="/profile">Recruiter profile →</a>
            <p>
              Form submissions go through FormSubmit. Please keep confidential
              information out of your message.
            </p>
          </div>
          <Contact />
        </div>
      </section>
    </main>
  );
}

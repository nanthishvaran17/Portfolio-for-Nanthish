export default function Footer() {
  return (
    <footer className="siteEnd">
      <div className="wrap">
        <a href="/">Nanthish S</a>
        <a href="/#postcards">My postcards</a>
        <a href="/#ride">Train journey</a>
        <a href="/projects">Work</a>
        <a href="/labs">Student lab</a>
        <a href="/studio">Studio</a>
        <a href="/systems">Engineering replay</a>
        <a href="/profile">Recruiter brief</a>
        <a href="/contact">Contact</a>
        <a href="#top">Back to top ↑</a>
      </div>
      <div className="endNotes">
        <span>
          © {new Date().getFullYear()} Nanthish S · Tamil Nadu, India
        </span>
        <details id="credits">
          <summary>Credits &amp; privacy</summary>
          <p>
            My writing and personal artwork © Nanthish S. Project teams and
            third-party creators retain their own credits.{" "}
            <a href="mailto:nanthishvaran17@gmail.com?subject=Portfolio%20credit">
              Ask about reuse or correct a credit
            </a>
            .
          </p>
          <p>
            Type by the{" "}
            <a href="/type/OFL.txt">Plus Jakarta Sans Project Authors</a>. Icons
            by Lucide contributors and Cole Bemis.{" "}
            <a href="/notices.txt">Icon and software licences</a> ·{" "}
            <a href="https://github.com/nanthishvaran17/Portfolio-for-Nanthish">
              Site source
            </a>
          </p>
          <p>
            This browser remembers your theme, story language and saved
            projects. Clearing site data removes those choices. Sending the
            contact form shares your name, email, topic, subject and message
            with FormSubmit for delivery. You can also{" "}
            <a href="mailto:nanthishvaran17@gmail.com">email me directly</a>.
          </p>
        </details>
      </div>
    </footer>
  );
}
